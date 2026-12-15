import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactSubmission, readJsonBody } from './server/brevoMailer.js';

function buildCsp({ isDev, contactApiOrigin }) {
  const connectSources = ["'self'"];
  if (contactApiOrigin) connectSources.push(contactApiOrigin);
  if (isDev) connectSources.push('ws:', 'wss:');

  return [
    "default-src 'self'",
    isDev ? "script-src 'self' 'unsafe-inline'" : "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    `connect-src ${connectSources.join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
    "frame-ancestors 'none'",
  ].join('; ');
}

function getContactApiOrigin(rawUrl) {
  if (!rawUrl || rawUrl.startsWith('/')) return '';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
  } catch {
    return '';
  }
  return '';
}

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
  const contactApiOrigin = getContactApiOrigin((env.VITE_CONTACT_API_URL || '').trim());
  const basePath = (env.VITE_BASE_PATH || '/').trim() || '/';

  return {
    base: basePath,
    plugins: [react(), brevoContactDevPlugin(env)],
    resolve: {
      preserveSymlinks: true,
    },
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            motion: ['framer-motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
    server: {
      host: '127.0.0.1',
      fs: {
        strict: true,
        deny: ['.env', '.env.*', '.git', '*.pem', '*.key'],
      },
      headers: {
        ...BASE_SECURITY_HEADERS,
        'Content-Security-Policy': buildCsp({ isDev: true, contactApiOrigin }),
      },
    },
    preview: {
      host: '127.0.0.1',
      headers: {
        ...BASE_SECURITY_HEADERS,
        'Content-Security-Policy': buildCsp({ isDev: false, contactApiOrigin }),
      },
    },
  };
});
