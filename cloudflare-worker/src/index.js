import { processContactSubmission } from '../../server/brevoMailer.js';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://tufailansari.pages.dev',
  'https://tufail-portfolio.pages.dev',
  'https://tufailansari.github.io',
  'https://ansaritufail.github.io',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
];

const MAX_BODY_BYTES = 16384;

function getAllowedOrigins(env) {
  const raw = typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS : '';
  const parsed = raw
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return parsed.length > 0 ? parsed : DEFAULT_ALLOWED_ORIGINS;
}

function buildCorsHeaders(origin, allowedOrigins) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };

  if (origin && allowedOrigins.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

function jsonResponse(payload, status, corsHeaders, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const requestOrigin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
    const allowedOrigins = getAllowedOrigins(env);
    const corsHeaders = buildCorsHeaders(requestOrigin, allowedOrigins);

    if (request.method === 'OPTIONS') {
      if (requestOrigin && !allowedOrigins.includes(requestOrigin)) {
        return new Response(null, { status: 403, headers: corsHeaders });
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse(
        { ok: true, service: 'tufail-portfolio-contact' },
        200,
        corsHeaders
      );
    }

    if (url.pathname !== '/' && url.pathname !== '/api/contact') {
      return jsonResponse({ ok: false, error: 'Not found.' }, 404, corsHeaders);
    }

    if (request.method !== 'POST') {
      return jsonResponse(
        { ok: false, error: 'Method not allowed.' },
        405,
        corsHeaders,
        { Allow: 'POST, OPTIONS' }
      );
    }

    if (requestOrigin && !allowedOrigins.includes(requestOrigin)) {
      return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403, corsHeaders);
    }

    let rawText;
    try {
      rawText = await request.text();
    } catch {
      return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400, corsHeaders);
    }

    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413, corsHeaders);
    }

    let body;
    try {
      body = rawText ? JSON.parse(rawText) : {};
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400, corsHeaders);
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || '';
    const result = await processContactSubmission({
      body,
      env,
      clientIp,
    });

    return jsonResponse(result.payload, result.status, corsHeaders);
  },
};
