import {
  isValidEmail,
  sanitizeMessage,
  sanitizeSingleLine,
} from '../src/utils/security.js';

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitStore = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isRateLimited(clientIp, now = Date.now()) {
  if (!clientIp) return false;

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now - entry.windowStart > RATE_WINDOW_MS) {
        rateLimitStore.delete(key);
      }
    }
  }

  const record = rateLimitStore.get(clientIp);
  if (!record || now - record.windowStart > RATE_WINDOW_MS) {
    rateLimitStore.set(clientIp, { count: 1, windowStart: now });
    return false;
  }

  if (record.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

function buildEmailHtml({ cleanName, cleanEmail, cleanSubject, cleanMessage }) {
  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, '<br />');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0b1120; color: #e2e8f0; border-radius: 12px; border: 1px solid #1e293b;">
      <h2 style="margin: 0 0 16px; color: #38bdf8; font-size: 20px;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></p>
      <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
      <div style="padding: 16px; background: #111827; border-radius: 8px; border: 1px solid #1f2937; line-height: 1.6; color: #f8fafc;">
        ${safeMessage}
      </div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #94a3b8;">
        Sent from your portfolio contact form. Reply directly to respond to ${safeName}.
      </p>
    </div>
  `.trim();
}

export async function processContactSubmission({ body, env = process.env, clientIp = '' }) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      status: 400,
      payload: { ok: false, error: 'Invalid request payload.' },
    };
  }

  // Silently accept honeypot submissions so automated bots do not adapt
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    return {
      status: 200,
      payload: { ok: true, message: 'Inquiry sent successfully.' },
    };
  }

  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      payload: {
        ok: false,
        error: 'Too many inquiries sent recently. Please try again in a few minutes.',
      },
    };
  }

  const cleanName = sanitizeSingleLine(body.name, 80);
  const cleanEmail = sanitizeSingleLine(body.email, 254);
  const cleanSubject = sanitizeSingleLine(body.subject, 120);
  const cleanMessage = sanitizeMessage(body.message, 1500);

  if (cleanName.length < 2) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter your name (at least 2 characters).' },
    };
  }

  if (!isValidEmail(cleanEmail)) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter a valid email address.' },
    };
  }

  if (cleanSubject.length < 3) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter a clear subject (at least 3 characters).' },
    };
  }

  if (cleanMessage.length < 10) {
    return {
      status: 400,
      payload: { ok: false, error: 'Please enter a brief message (at least 10 characters).' },
    };
  }

  const apiKey = (env.BREVO_API_KEY || '').trim();
  if (!apiKey) {
    return {
      status: 500,
      payload: {
        ok: false,
        error: 'Email service is not configured on the server.',
      },
    };
  }

  const senderEmail = (env.BREVO_SENDER_EMAIL || 'tufailansari79@gmail.com').trim();
  const senderName = (env.BREVO_SENDER_NAME || 'Mohd Tufail Ansari Portfolio').trim();
  const recipientEmail = (env.BREVO_RECIPIENT_EMAIL || 'tufailansari79@gmail.com').trim();
  const recipientName = (env.BREVO_RECIPIENT_NAME || 'Mohd Tufail Ansari').trim();

  const emailPayload = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: recipientEmail, name: recipientName }],
    replyTo: { email: cleanEmail, name: cleanName },
    subject: `[Portfolio Inquiry] ${cleanSubject}`,
    textContent: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\n${cleanMessage}`,
    htmlContent: buildEmailHtml({ cleanName, cleanEmail, cleanSubject, cleanMessage }),
  };

  try {
    const response = await fetch(BREVO_ENDPOINT, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(emailPayload),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      console.error(
        JSON.stringify({ event: 'brevo_api_error', status: response.status, detail: errText })
      );
      return {
        status: 502,
        payload: {
          ok: false,
          error: 'Unable to send inquiry right now. Please try emailing directly.',
        },
      };
    }

    console.log(JSON.stringify({ event: 'contact_email_sent', subject: cleanSubject }));
    return {
      status: 200,
      payload: {
        ok: true,
        message: 'Your inquiry has been sent successfully!',
      },
    };
  } catch (error) {
    console.error(
      JSON.stringify({
        event: 'brevo_request_failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      })
    );
    return {
      status: 502,
      payload: {
        ok: false,
        error: 'Email service could not be reached. Please try again or email directly.',
      },
    };
  }
}

export async function readJsonBody(req, maxBytes = 16384) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    return req.body;
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}
