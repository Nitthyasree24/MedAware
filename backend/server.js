'use strict';
/* MEDAWARE backend: zero-dependency Node.js server (Node 18+).
   Serves the website and a small JSON API. DEMO DATA ONLY. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const D = require('./lib/data');
const { answer } = require('./lib/assistant');
const openfda = require('./lib/openfda');

const PORT = Number(process.env.PORT) || 3000;
const SITE = path.join(__dirname, '..');
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://127.0.0.1:5500,http://localhost:5500').split(',').map(s => s.trim());

/* Only these files are served publicly, so backend code and the database are never exposed. */
const STATIC = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8']
};

// <readStatic>
const readStatic = file => new Promise((resolve, reject) => fs.readFile(path.join(SITE, file), (e, b) => (e ? reject(e) : resolve(b))));
// </readStatic>

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'"
};

/* Simple in-memory rate limit: 60 requests/minute per IP */
const hits = new Map();
const WINDOW = 60000, LIMIT = 60;
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.start > WINDOW) hits.delete(k); }, WINDOW).unref();
function limited(ip) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.start > WINDOW) { hits.set(ip, { start: now, n: 1 }); return false; }
  h.n++;
  return h.n > LIMIT;
}

function send(res, status, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  res.writeHead(status, { ...SECURITY_HEADERS, ...(isObj ? { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } : {}), ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}
const fail = (res, status, code, message, extra = {}) => send(res, status, { error: code, message, ...extra });

function readJson(req, limit = 10 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(Object.assign(new Error('too large'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
      catch { reject(Object.assign(new Error('invalid json'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

const cleanStr = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

const medicineView = d => ({
  id: d.id, name: d.name, class: d.cls, aliases: d.aliases, general_use: d.use,
  common_side_effects: d.common, serious_side_effects: d.serious, precautions: d.precautions,
  warnings: d.warnings, seek_help_if: d.seek,
  interactions: d.interactions.map(i => ({ with: i.with, severity: i.severity, severity_label: D.SEVERITY[i.severity].label, note: i.note }))
});

async function handleApi(req, res, url) {
  const p = url.pathname;

  if (req.method === 'GET' && p === '/api/health') return send(res, 200, { status: 'ok', data_status: 'sample', medicines: D.DRUGS.length });

  if (req.method === 'GET' && p === '/api/medicines') {
    return send(res, 200, { data_status: 'sample', count: D.DRUGS.length,
      medicines: D.DRUGS.map(d => ({ id: d.id, name: d.name, class: d.cls, aliases: d.aliases })), disclaimer: D.DISCLAIMER });
  }

  let m = p.match(/^\/api\/medicines\/([^/]+)$/);
  if (req.method === 'GET' && m) {
    const name = cleanStr(decodeURIComponent(m[1]), 60);
    const r = D.findDrug(name);
    if (!r.drug) return fail(res, 404, 'not_identified', 'This medicine could not be identified, so its information could not be verified.', { suggestions: r.suggestions.slice(0, 3).map(x => ({ id: x.id, name: D.shortName(x) })) });
    return send(res, 200, { data_status: 'sample', verified: false, medicine: medicineView(r.drug), disclaimer: D.DISCLAIMER });
  }

  if (req.method === 'POST' && p === '/api/interactions') {
    const body = await readJson(req);
    const list = Array.isArray(body.medicines) ? body.medicines.map(x => cleanStr(x, 60)).filter(Boolean) : [];
    if (list.length < 2 || list.length > 6) return fail(res, 422, 'invalid_input', 'Send "medicines" as an array of 2 to 6 names.');
    const result = D.checkInteractions(list);
    if (result.identified.length < 2) return send(res, 422, { error: 'not_enough_identified', message: 'At least two medicines must be identified. Unidentified names could not be verified.', ...result, disclaimer: D.DISCLAIMER });
    return send(res, 200, { data_status: 'sample', ...result, disclaimer: D.DISCLAIMER, emergency: D.EMERGENCY });
  }

  if (req.method === 'POST' && p === '/api/chat') {
    const body = await readJson(req);
    const message = cleanStr(body.message, 500);
    if (!message) return fail(res, 422, 'invalid_input', 'Send a non-empty "message" (up to 500 characters).');
    return send(res, 200, { ...answer(message), disclaimer: D.DISCLAIMER });
  }

  m = p.match(/^\/api\/openfda\/([^/]+)$/);
  if (req.method === 'GET' && m) {
    const name = cleanStr(decodeURIComponent(m[1]), 60);
    if (!/^[A-Za-z0-9][A-Za-z0-9 \-]{1,59}$/.test(name)) return fail(res, 422, 'invalid_input', 'Use letters, numbers, spaces and hyphens only (2 to 60 characters).');
    try {
      const out = await openfda.lookup(name);
      return send(res, out.found ? 200 : 404, { ...out, disclaimer: D.DISCLAIMER });
    } catch (e) {
      return fail(res, 502, 'upstream_unavailable', 'The openFDA service could not be reached. The information could not be verified.');
    }
  }

  return fail(res, 404, 'not_found', 'Unknown API route.');
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  const corsHeaders = origin && ALLOWED_ORIGINS.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } : {};
  const url = new URL(req.url, 'http://localhost');
  const ip = req.socket.remoteAddress || 'unknown';
  /* Privacy: log method, path and status only, never request bodies (health-related text). */
  res.on('finish', () => console.log(`${req.method} ${url.pathname} ${res.statusCode}`));

  try {
    if (req.method === 'OPTIONS') return send(res, 204, '', corsHeaders);
    if (url.pathname.startsWith('/api/')) {
      Object.entries(corsHeaders).forEach(([k, v]) => res.setHeader(k, v));
      if (limited(ip)) return fail(res, 429, 'rate_limited', 'Too many requests. Please wait a minute and try again.');
      await handleApi(req, res, url);
    } else if (req.method === 'GET' && STATIC[url.pathname]) {
      const [file, type] = STATIC[url.pathname];
      readStatic(file).then(buf => send(res, 200, buf, { 'Content-Type': type })).catch(() => fail(res, 404, 'not_found', 'File not found.'));
    } else {
      fail(res, 404, 'not_found', 'Not found.');
    }
  } catch (err) {
    if (!res.headersSent) fail(res, err.status || 500, err.status === 413 ? 'payload_too_large' : err.status === 400 ? 'invalid_json' : 'server_error', err.status ? err.message : 'Something went wrong.');
  }
});

server.listen(PORT, () => console.log(`MEDAWARE running at http://localhost:${PORT}  (demo data, not for medical decisions)`));
