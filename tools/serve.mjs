// Local dev server for the mirrored site.
//
//   node tools/serve.mjs                 -> http://localhost:4321, writes to the live backend BLOCKED
//   ALLOW_WRITES=1 node tools/serve.mjs  -> also forwards bids / login / uploads / admin actions to LIVE
//   PORT=8080 node tools/serve.mjs       -> different port
//   NO_RELOAD=1 node tools/serve.mjs     -> turn off auto-reload on file save
//
// What it does:
//   - serves files from ./site (the readable working copy you edit)
//   - "/", "/sponsors", "/login", "/admin" -> the server-rendered HTML snapshots in site/_pages/
//   - read-only server functions (GET /_serverFn/...) are proxied to the live site, so data is real
//   - write server functions (POST) and /api/* are blocked unless ALLOW_WRITES=1
//   - anything not found locally (e.g. a sponsor logo uploaded after the mirror) is proxied live
//   - watches ./site and reloads the browser when you save

import http from 'node:http';
import { createReadStream, watch, existsSync, readFileSync } from 'node:fs';
import { stat, readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const manifestPath = join(ROOT, 'original', '_manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const ORIGIN = process.env.ARRAYAH_ORIGIN || manifest.origin || 'https://arrayah-new-house-auction.vercel.app';
const PORT = Number(process.env.PORT || 4321);
const ALLOW_WRITES = process.env.ALLOW_WRITES === '1';
const RELOAD = process.env.NO_RELOAD !== '1';

const PAGES = { '/': 'index', '/sponsors': 'sponsors', '/login': 'login', '/admin': 'admin' };
const SERVER_FNS = manifest.serverFns || {};

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.wasm': 'application/wasm',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8',
};

// ---------- auto reload ----------
const clients = new Set();
const RELOAD_SNIPPET =
  `<script>document.currentScript.remove();(()=>{const s=new EventSource('/__reload');` +
  `s.onmessage=e=>{if(e.data==='css'){for(const l of document.querySelectorAll('link[rel=stylesheet]')){` +
  `if(l.href.startsWith(location.origin)){const u=new URL(l.href);u.searchParams.set('t',Date.now());l.href=u}}}` +
  `else location.reload()}})()</script>`;

if (RELOAD) {
  let timer, cssOnly = true;
  watch(SITE, { recursive: true }, (_evt, file) => {
    if (!file) return;
    if (!String(file).endsWith('.css')) cssOnly = false;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const msg = cssOnly ? 'css' : 'reload';
      cssOnly = true;
      for (const c of clients) c.write(`data: ${msg}\n\n`);
      console.log(`[reload] ${msg} (${file})`);
    }, 120);
  });
}

// ---------- helpers ----------
function log(tag, req, extra = '') {
  console.log(`[${tag}] ${req.method} ${req.url}${extra ? '  ' + extra : ''}`);
}

function safeLocalPath(urlPath) {
  const p = normalize(join(SITE, decodeURIComponent(urlPath)));
  return p.startsWith(SITE + sep) ? p : null;
}

async function readBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

async function proxy(req, res, tag) {
  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (['host', 'connection', 'accept-encoding', 'content-length', 'origin', 'referer'].includes(k)) continue;
    headers[k] = v;
  }
  headers.origin = ORIGIN;
  headers.referer = ORIGIN + '/';
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : await readBody(req);
  let up;
  try {
    up = await fetch(ORIGIN + req.url, { method: req.method, headers, body, redirect: 'manual' });
  } catch (e) {
    log(tag, req, `upstream error: ${e.message}`);
    res.writeHead(502, { 'content-type': 'text/plain' });
    return res.end(`could not reach ${ORIGIN}: ${e.message}`);
  }
  const out = {};
  up.headers.forEach((v, k) => {
    if (['content-encoding', 'content-length', 'transfer-encoding', 'set-cookie', 'strict-transport-security', 'connection'].includes(k)) return;
    out[k] = v;
  });
  // Cookies set by the live site: drop Domain so the browser stores them for localhost.
  const cookies = up.headers.getSetCookie?.() || [];
  if (cookies.length) out['set-cookie'] = cookies.map((c) => c.replace(/;\s*Domain=[^;]*/i, ''));
  if (out.location?.startsWith(ORIGIN)) out.location = out.location.slice(ORIGIN.length) || '/';
  res.writeHead(up.status, out);
  log(tag, req, String(up.status));
  if (!up.body || req.method === 'HEAD') return res.end();
  for await (const chunk of up.body) res.write(chunk);
  res.end();
}

async function sendFile(req, res, file) {
  const info = await stat(file);
  const type = MIME[extname(file).toLowerCase()] || 'application/octet-stream';
  const base = { 'content-type': type, 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
  const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
  if (range) {
    const start = range[1] ? Number(range[1]) : info.size - Number(range[2]);
    const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start >= info.size || start > end) {
      res.writeHead(416, { 'content-range': `bytes */${info.size}` });
      return res.end();
    }
    res.writeHead(206, { ...base, 'content-range': `bytes ${start}-${end}/${info.size}`, 'content-length': end - start + 1 });
    return createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(200, { ...base, 'content-length': info.size });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
}

async function sendPage(req, res, name) {
  let html = await readFile(join(SITE, '_pages', `${name}.html`), 'utf8');
  if (RELOAD) html = html.replace('<head>', '<head>' + RELOAD_SNIPPET);
  res.writeHead(200, { 'content-type': MIME['.html'], 'cache-control': 'no-store' });
  res.end(html);
  log('page', req);
}

// ---------- server ----------
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;

    if (path === '/__reload') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
      res.write(': ok\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }

    // Server functions and API routes: reads go live, writes are blocked unless ALLOW_WRITES=1.
    if (path.startsWith('/_serverFn/') || path.startsWith('/api/')) {
      const isWrite = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
      if (isWrite && !ALLOW_WRITES) {
        const id = path.split('/')[2];
        const meta = SERVER_FNS[id];
        log('BLOCKED', req, meta ? `(write${meta.authed ? ', admin' : ''})` : '');
        res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
        return res.end('local copy: writes to the live auction are disabled. restart with ALLOW_WRITES=1 to send them.');
      }
      return proxy(req, res, isWrite ? 'WRITE' : 'read');
    }

    const page = PAGES[path.replace(/\/+$/, '') || '/'];
    if (page && req.method === 'GET') return sendPage(req, res, page);

    const local = safeLocalPath(path);
    if (local && existsSync(local) && (await stat(local)).isFile()) return sendFile(req, res, local);

    // Not mirrored (a route without a snapshot, or a logo uploaded after mirroring): fetch it live.
    return proxy(req, res, 'live');
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' });
    res.end(String(e?.stack || e));
  }
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n  port ${PORT} is already in use: the site is probably already running in another terminal.`);
    console.error(`  open http://localhost:${PORT}, or close that terminal, or run on another port:`);
    console.error(`    $env:PORT=4322; npm run dev\n`);
    process.exit(1);
  }
  throw e;
});

server.listen(PORT, () => {
  console.log(`\n  arrayah local copy  ->  http://localhost:${PORT}`);
  console.log(`  serving ./site, live data from ${ORIGIN}`);
  console.log(`  writes (bids, login, uploads, admin): ${ALLOW_WRITES ? 'FORWARDED TO LIVE' : 'blocked'}`);
  console.log(`  auto-reload: ${RELOAD ? 'on' : 'off'}\n`);
});
