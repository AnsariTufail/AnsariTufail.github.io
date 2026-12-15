import { processContactSubmission, readJsonBody } from '../server/brevoMailer.js';

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    const isTooLarge = error instanceof Error && error.message === 'PAYLOAD_TOO_LARGE';
    return res.status(isTooLarge ? 413 : 400).json({
      ok: false,
      error: isTooLarge ? 'Request payload is too large.' : 'Invalid JSON request body.',
    });
  }

  const forwardedFor = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : '') ||
    req.socket?.remoteAddress ||
    '';

  const result = await processContactSubmission({
    body,
    env: process.env,
    clientIp,
  });

  return res.status(result.status).json(result.payload);
}
