# arrayah · billabong ii: local copy

A local copy of https://arrayah-new-house-auction.vercel.app, for UI and 3D polish.

## Run it

```
npm run dev
```

Open http://localhost:4321. No install is needed: Node 18 or newer is enough.

- Save any file in `site/` and the browser reloads. CSS-only changes swap in without a reload.
- Auction data (rooms, items, bids, sponsors) is read **live** from the real site, so what you see is current.
- **Writes are blocked.** Placing a bid, admin login, logo upload and admin actions return
  "writes to the live auction are disabled". To send them to the live site on purpose, run
  `ALLOW_WRITES=1 npm run dev` (PowerShell: `$env:ALLOW_WRITES=1; npm run dev`). Those are real bids.

## Folders

| path | what it is |
|---|---|
| `site/` | **The working copy you edit.** Same files as the live site, with JS and CSS reformatted to be readable. |
| `original/` | Untouched byte-for-byte copy of what the live site serves. Use it as a baseline to diff against. Don't edit it. |
| `original/_manifest.json` | Every file fetched, when, and the list of server functions (GET = read, POST = write). |
| `tools/serve.mjs` | The local server. |
| `tools/mirror.mjs` | Re-downloads the live site into `original/` (`npm run mirror`). |

## What is where

This is a **built** app (TanStack Start: React + Vite + three.js). The live site doesn't publish source maps,
so there are no original `.tsx` source files here: the code is the compiled output, reformatted. Names of
variables and components are minified (`Ff`, `Nf`, ...), but strings, class names, numbers and structure are intact.

### Pages
| route | HTML snapshot | code |
|---|---|---|
| `/` (the house + 3D walkthrough + bidding) | `site/_pages/index.html` | `site/assets/routes-*.js` (UI), `site/assets/scene-*.js` (3D) |
| `/sponsors` | `site/_pages/sponsors.html` | `site/assets/sponsors-*.js` |
| `/login` | `site/_pages/login.html` | `site/assets/login-*.js` |
| `/admin` | `site/_pages/admin.html` | `site/assets/admin-*.js` (needs login, which is a write, so blocked by default) |

### Styling: `site/assets/index-*.css`
- About lines 1–2350: Tailwind base and utility classes.
- About line 2352 onwards: the site's own styles. `.vision` is the 3D page and the `.v-*` classes are its UI: `.v-nav`, `.v-loader`,
  `.v-map`, `.v-btn`, `.v-passcard`, `.v-timer`, `.v-rail` and others. The `.vision.cine` rules are for cutscene mode.

### 3D: `site/assets/scene-*.js`
- Lines 1 to about 22,800: **three.js** itself. You will rarely need to touch it.
- About 22,826 to the end: **the scene**: house geometry, rooms, furniture, garden, neighbours, skyline, materials,
  canvas-drawn signs and textures.
  - `Nf = {` (about line 25,913): **camera keyframes** for each scroll section (`hero`, `meaning`, `why`, `life`, `commons`, ...).
    `p` = camera position, `l` = look-at target.
  - `Pf = [` (about line 26,006): **time-of-day / sun** presets (azimuth, elevation, sun colour, ...).
  - Around line 25,744: per-room orbit views (`kitchen: { az, el, rk }`) and per-item views (`"kitchen.fridge"`).
  - `function Ff(` (about line 26,116): `createVision`, the entry point that builds the renderer, scene and scroll loop.
  - `userData.part = ...` tags group meshes (`vision_garden`, `neighbours`, `skyline`, ...).
- There are no model or texture files. Every object and texture is generated in code. Builders (line numbers are approximate):

  | what | where |
  |---|---|
  | material helpers: `q(color, {rough, metal, emissive, ei, opacity})` = standard material, `nd` = glow, `rd(texture, opts)` = textured | 23,027 / 23,045 / 23,053 |
  | procedural textures: `yd` timber, `bd` tiles, `xd` panels, `Sd` brick, `Cd` render/plaster, `wd` lace | 23,249–23,360 |
  | `kd`: **house shell**: walls, floors, roof, spiral stair, and the house material palette (`ext`, `int`, `timber`, `tile`, `brick`, `roof` ...) | 23,419 |
  | `yf`: **interiors**: furniture, people and props on both floors, interior lights | 24,175 |
  | `Sf`: **the shed / lab**: robot arm, compute rack | 24,688 |
  | `Ef`: **the site**: garden, pool, harbour water, boathouse, trees, neighbouring houses, skyline | 25,214 |
  | `Ff`: scene setup (sky, sun rays, hemisphere and sun lights, shadows), then the calls to the builders above | 26,116 |

  Colours are written as decimal numbers because of minification: `16183524` = `0xf6f1e4`. You can write hex (`0xf6f1e4`) when you edit.
- `survey-*.js` and `dump-*.js` are dev-only helpers (scene export and camera survey). The live site doesn't use them.

### Other
- `site/film/billabong-grey.mp4`: the cutscene film. `site/arrayah-logo.jpg`: logo and favicon.
- `site/files/*`: sponsor logos uploaded at the time of mirroring. Newer ones are fetched live automatically.
- Fonts (Fraunces, Inter, Space Mono) load from Google Fonts, so you need to be online.

## Things to know while editing

- **Don't rename files in `site/assets/`.** Chunks import each other by these exact file names (`./scene-BjpkfWbE.js` and so on).
- The HTML pages are server-rendered snapshots with the data inlined. React "hydrates" them, so if you change what a
  component renders you may see a hydration warning in the console. The page still works because React re-renders on the client.
  The data in the snapshot is refreshed with live values once the page loads.
- If the live site is redeployed, its file names change. Your copy keeps working because it serves its own files.
  `npm run mirror` refreshes `original/` only. Your `site/` edits are never overwritten.
- Routes without a snapshot (for example `/?cine=...` share links, which use the `/` snapshot, or `/register`) work as
  well: the `/` snapshot handles query strings, and other unknown paths are fetched from the live site.
