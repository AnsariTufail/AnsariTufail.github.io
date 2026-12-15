import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactSubmission, readJsonBody } from './server/brevoMailer.js';

const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
].join('; ');

const DEV_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' ws: wss:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
].join('; ');

const BASE_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

function brevoContactDevPlugin(env) {
  return {
    name: 'brevo-contact-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('X-Content-Type-Options', 'nosniff');

        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Allow', 'POST');
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
          return;
        }

        let body;
        try {
          body = await readJsonBody(req);
        } catch (error) {
          const isTooLarge = error instanceof Error && error.message === 'PAYLOAD_TOO_LARGE';
          res.statusCode = isTooLarge ? 413 : 400;
          res.end(
            JSON.stringify({
              ok: false,
              error: isTooLarge ? 'Request payload is too large.' : 'Invalid JSON request body.',
            })
          );
          return;
        }

        const result = await processContactSubmission({
          body,
          env,
          clientIp: req.socket?.remoteAddress || '127.0.0.1',
        });

        res.statusCode = result.status;
        res.end(JSON.stringify(result.payload));
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), brevoContactDevPlugin(env)],
    resolve: {
      preserveSymlinks: true,
    },
    build: {
      sourcemap: false,
    },
    server: {
      host: '127.0.0.1',
      fs: {
        strict: true,
        deny: ['.env', '.env.*', '.git', '*.pem', '*.key'],
      },
      headers: {
        ...BASE_SECURITY_HEADERS,
        'Content-Security-Policy': DEV_CSP,
      },
    },
    preview: {
      host: '127.0.0.1',
      headers: {
        ...BASE_SECURITY_HEADERS,
        'Content-Security-Policy': STRICT_CSP,
      },
    },
  };
});
