// Downloads the live site into ./original (byte-for-byte as served).
// Usage: node tools/mirror.mjs
// Follows every JS/CSS chunk and root-relative static file it can find, recursively.

import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = process.env.ARRAYAH_ORIGIN || 'https://arrayah-new-house-auction.vercel.app';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'original');

// Routes that are server-rendered pages. Each is saved as original/_pages/<name>.html
const PAGES = { index: '/', sponsors: '/sponsors', login: '/login', admin: '/admin' };

// Paths that are dynamic (uploaded sponsor logos etc.) and are proxied live instead of mirrored.
const DYNAMIC_PREFIXES = ['/_serverFn/', '/api/', '/images/public/', '/media/'];

const STATIC_EXT = 'js|mjs|css|glb|gltf|bin|png|jpe?g|webp|avif|gif|svg|hdr|exr|ktx2|woff2?|ttf|otf|mp3|mp4|webm|wav|ogg|json|wasm|ico|txt';

const seen = new Set();
const queue = [];
const files = [];
const missing = [];

function enqueue(path) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return;
  path = path.split('#')[0].split('?')[0];
  if (DYNAMIC_PREFIXES.some((p) => path.startsWith(p))) return;
  if (!new RegExp(`\\.(${STATIC_EXT})$`, 'i').test(path)) return;
  if (seen.has(path)) return;
  seen.add(path);
  queue.push(path);
}

function scanText(text, fromPath) {
  const dir = fromPath.slice(0, fromPath.lastIndexOf('/') + 1);
  const ext = STATIC_EXT;
  // root-relative: "/assets/x.js", `/film/x.mp4`, '/logo.jpg'
  for (const m of text.matchAll(new RegExp(`["'\`(](/[A-Za-z0-9_.\\-/]+\\.(?:${ext}))(?=["'\`)?#])`, 'gi'))) enqueue(m[1]);
  // Vite preload deps: "assets/x.js" (relative to site root)
  for (const m of text.matchAll(new RegExp(`["'\`](assets/[A-Za-z0-9_.\\-/]+\\.(?:${ext}))["'\`]`, 'gi'))) enqueue('/' + m[1]);
  // relative imports inside chunks: "./x.js"
  for (const m of text.matchAll(new RegExp(`["'\`(]\\./([A-Za-z0-9_.\\-/]+\\.(?:${ext}))["'\`)]`, 'gi'))) enqueue(dir + m[1]);
  // CSS url(...) relative refs
  for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    const u = m[1];
    if (u.startsWith('data:') || /^https?:/i.test(u)) continue;
    enqueue(u.startsWith('/') ? u : dir + u.replace(/^\.\//, ''));
  }
}

async function get(path) {
  const res = await fetch(ORIGIN + path, { redirect: 'follow' });
  const buf = Buffer.from(await res.arrayBuffer());
  return { res, buf };
}

async function save(rel, buf) {
  const p = join(OUT, rel);
  await mkdir(dirname(p), { recursive: true });
  await writeFile(p, buf);
}

await rm(OUT, { recursive: true, force: true });

for (const [name, route] of Object.entries(PAGES)) {
  const { res, buf } = await get(route);
  if (!res.ok) { missing.push(`${route} -> ${res.status}`); continue; }
  await save(`_pages/${name}.html`, buf);
  files.push({ path: route, file: `_pages/${name}.html`, bytes: buf.length });
  scanText(buf.toString('utf8'), '/');
  console.log(`page  ${route}  (${buf.length} B)`);
}

while (queue.length) {
  const batch = queue.splice(0, 8);
  await Promise.all(batch.map(async (path) => {
    const { res, buf } = await get(path);
    const type = res.headers.get('content-type') || '';
    // Vercel answers unknown paths with an HTML 404 page; don't keep those.
    if (!res.ok || (type.includes('text/html') && !path.endsWith('.html'))) {
      missing.push(`${path} -> ${res.status}`);
      return;
    }
    await save(path.slice(1), buf);
    files.push({ path, file: path.slice(1), bytes: buf.length });
    console.log(`file  ${path}  (${buf.length} B)`);
    if (/\.(m?js|css|json|svg|html)$/i.test(path)) scanText(buf.toString('utf8'), path);
  }));
}

// Record the server functions so the local server knows which are reads (GET) vs writes (POST).
const serverFns = {};
for (const f of files.filter((f) => f.path.endsWith('.js'))) {
  const { readFile } = await import('node:fs/promises');
  const src = await readFile(join(OUT, f.file), 'utf8');
  for (const m of src.matchAll(/method:`(GET|POST)`\}\)(?:\.middleware\(\[[^\]]*\]\))?\.handler\([A-Za-z_$]+\(`([a-f0-9]{64})`\)/g)) {
    serverFns[m[2]] = { method: m[1], authed: m[0].includes('.middleware(') };
  }
}

files.sort((a, b) => a.path.localeCompare(b.path));
await writeFile(join(OUT, '_manifest.json'), JSON.stringify({
  origin: ORIGIN,
  fetchedAt: new Date().toISOString(),
  pages: PAGES,
  dynamicPrefixes: DYNAMIC_PREFIXES,
  files,
  missing,
  serverFns,
}, null, 2));

console.log(`\n${files.length} files saved to original/, ${missing.length} missing, ${Object.keys(serverFns).length} server functions recorded.`);
if (missing.length) console.log('missing:\n  ' + missing.join('\n  '));
