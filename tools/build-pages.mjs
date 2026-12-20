import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const OUT = join(ROOT, 'dist-pages');

// GitHub Pages project subpath (normalized: '' or '/repo-name', no trailing slash)
const rawBase = process.env.PAGES_BASE_PATH ?? '/abdullah-arrayah-goated-version';
const BASE = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

console.log(`[build-pages] Building static GitHub Pages bundle (base: "${BASE || '/'}") -> ${OUT}`);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// 1. Copy static asset folders & root assets
for (const dir of ['assets', 'files', 'film', '_static_fn']) {
  const src = join(SITE, dir);
  if (existsSync(src)) cpSync(src, join(OUT, dir), { recursive: true });
}
cpSync(join(SITE, 'arrayah-logo.jpg'), join(OUT, 'arrayah-logo.jpg'));

// Ensure GitHub Pages serves underscore-prefixed folders like _static_fn/
writeFileSync(join(OUT, '.nojekyll'), '');

// 2. Rewrite /files/ inside _static_fn/*.json when deployed under a subpath
const staticFnDir = join(OUT, '_static_fn');
if (BASE && existsSync(staticFnDir)) {
  for (const file of readdirSync(staticFnDir)) {
    if (!file.endsWith('.json')) continue;
    const p = join(staticFnDir, file);
    const txt = readFileSync(p, 'utf8').replaceAll('"/files/', `"${BASE}/files/`);
    writeFileSync(p, txt);
  }
}

// 3. Patch JS bundles for static GitHub Pages subpath & offline read-only serverFn snapshots
{
  const idxPath = join(OUT, 'assets', 'index-BalnLUoS.js');
  let js = readFileSync(idxPath, 'utf8');

  const replaceExact = (label, target, replacement) => {
    if (!js.includes(target)) {
      throw new Error(`[build-pages] Expected pattern not found in index-BalnLUoS.js: ${label}`);
    }
    js = js.replace(target, replacement);
  };

  if (BASE) {
    replaceExact(
      'bc/xc root asset paths',
      'var bc = `/assets/index-CEmT4fR8.css`,\n  xc = `/arrayah-logo.jpg`,',
      `var bc = \`${BASE}/assets/index-CEmT4fR8.css\`,\n  xc = \`${BASE}/arrayah-logo.jpg\`,`,
    );
    replaceExact(
      'Vc vite preload base',
      'Vc = function (e) {\n    return `/` + e;\n  },',
      `Vc = function (e) {\n    return \`${BASE}/\` + e;\n  },`,
    );
    replaceExact(
      'TanStack Router basepath',
      'e.update({ basepath: ``, serializationAdapters: t }),',
      `e.update({ basepath: \`${BASE}\`, serializationAdapters: t }),`,
    );
    js = js.replaceAll('window.location.href = `/`', `window.location.href = \`${BASE}/\``);
  }

  writeFileSync(idxPath, js);
}

{
  const routesPath = join(OUT, 'assets', 'routes-DvjPcenH.js');
  let js = readFileSync(routesPath, 'utf8');
  if (BASE) {
    js = js.replaceAll('`/film/billabong-grey.mp4`', `\`${BASE}/film/billabong-grey.mp4\``);
    js = js.replaceAll('"/film/billabong-grey.mp4"', `"${BASE}/film/billabong-grey.mp4"`);
  }
  writeFileSync(routesPath, js);
}

{
  const csfPath = join(OUT, 'assets', 'createServerFn-B12sKbEx.js');
  let js = readFileSync(csfPath, 'utf8');
  const target = `function zi(e) {
  let t = \`/_serverFn/\` + e;
  return Object.assign(
    (...e) => {
      let n = m()?.serverFns?.fetch;
      return Ni(t, e, n ?? fetch);
    },
    { url: t, serverFnMeta: { id: e }, [p]: !0 },
  );
}`;
  if (!js.includes(target)) {
    throw new Error('[build-pages] Expected zi(e) pattern not found in createServerFn-B12sKbEx.js');
  }
  const replacement = `function zi(e) {
  let t = \`/_serverFn/\` + e;
  let staticFetch = async (url, init) => {
    let method = (init?.method || 'GET').toUpperCase();
    if (method === 'GET') {
      let res = await fetch(\`${BASE}/_static_fn/\${e}.json\`, { signal: init?.signal });
      if (res.ok) {
        return new Response(await res.text(), {
          status: 200,
          headers: { 'content-type': 'application/json', 'x-tss-serialized': 'true' },
        });
      }
    }
    return new Response(
      JSON.stringify({ error: 'Static GitHub Pages showcase — live auction writes are disabled.' }),
      { status: 403, headers: { 'content-type': 'application/json' } },
    );
  };
  return Object.assign(
    (...e) => {
      let n = m()?.serverFns?.fetch;
      return Ni(t, e, n ?? staticFetch);
    },
    { url: t, serverFnMeta: { id: e }, [p]: !0 },
  );
}`;
  js = js.replace(target, replacement);
  writeFileSync(csfPath, js);
}

// 4. Transform HTML snapshots into static GitHub Pages routes
function rewriteHtml(html) {
  if (!BASE) return html;
  return html
    .replaceAll('href="/assets/', `href="${BASE}/assets/`)
    .replaceAll('src="/assets/', `src="${BASE}/assets/`)
    .replaceAll('href="/arrayah-logo.jpg"', `href="${BASE}/arrayah-logo.jpg"`)
    .replaceAll('src="/arrayah-logo.jpg"', `src="${BASE}/arrayah-logo.jpg"`)
    .replaceAll('content="/arrayah-logo.jpg"', `content="${BASE}/arrayah-logo.jpg"`)
    .replaceAll('href="/sponsors"', `href="${BASE}/sponsors"`)
    .replaceAll('href="/login"', `href="${BASE}/login"`)
    .replaceAll('href="/admin"', `href="${BASE}/admin"`)
    .replaceAll('"/files/', `"${BASE}/files/`);
}

const indexHtml = rewriteHtml(readFileSync(join(SITE, '_pages', 'index.html'), 'utf8'));
writeFileSync(join(OUT, 'index.html'), indexHtml);
writeFileSync(join(OUT, '404.html'), indexHtml);

for (const page of ['sponsors', 'login']) {
  const src = join(SITE, '_pages', `${page}.html`);
  if (!existsSync(src)) continue;
  const dir = join(OUT, page);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), rewriteHtml(readFileSync(src, 'utf8')));
}

console.log('[build-pages] Done! Output ready in dist-pages/');
