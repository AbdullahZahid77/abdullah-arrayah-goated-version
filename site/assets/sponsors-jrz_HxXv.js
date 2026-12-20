import { V as e, W as t, c as n, n as r } from "./createServerFn-B12sKbEx.js";
import { S as i, t as a } from "./index-BalnLUoS.js";
import { n as o } from "./format-B23p9AXV.js";
import { t as s } from "./BrandMark-BSUwCjK7.js";
var c = t(e(), 1),
  l = { "media.base44.com": `/images/public/`, "static.wixstatic.com": `/media/` },
  u = { OPTIMIZED: `optimized`, ORIGINAL: `original`, FALLBACK: `fallback` },
  d = [1, 2, 3],
  f = 6e3;
function p(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e)) r.startsWith(`data-`) ? (t[r] = i) : (n[r] = i);
  return { wrapperProps: t, imageProps: n };
}
function m(e, t, n) {
  let r = new Set((e || ``).split(/\s+/)),
    i = new Set(n.split(/\s+/));
  return t
    .split(/\s+/)
    .filter((e) => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e))
    .join(` `);
}
function h(e) {
  try {
    let t = new URL(e);
    if (t.protocol !== `https:` || t.username || t.password || (t.port && t.port !== `443`)) return null;
    let n = l[t.hostname];
    if (!n) return null;
    let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
      i = r ? r[1] : t.pathname,
      a = i.split(`/`).pop();
    return !i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a)
      ? null
      : { baseUrl: `${t.origin}${i}`, filename: a };
  } catch {
    return null;
  }
}
var g = (e) => Math.min(Math.max(Math.round(e), 1), f),
  _ = (e) => Math.min(1, Math.max(0, e));
function v({ baseUrl: e, filename: t }, { width: n, height: r, crop: i, focalPoint: a, quality: o }) {
  let s = [`w_${g(n)}`, `h_${g(r || n)}`];
  i && s.push(a ? `fp_${_(a.x).toFixed(2)}_${_(a.y).toFixed(2)}` : `al_c`);
  let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
  return (
    s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
  );
}
function y(e, t) {
  return d
    .map((n) => `${v(e, { ...t, width: t.width * n, height: t.height ? t.height * n : void 0 })} ${n}x`)
    .join(`, `);
}
function b(e, t) {
  return t?.baseUrl || e;
}
function x(e) {
  return e === u.OPTIMIZED ? u.ORIGINAL : u.FALLBACK;
}
function S(e) {
  let [t, n] = c.useState(null);
  return (
    c.useLayoutEffect(() => {
      let t = e.current;
      if (!t) return;
      let r = t.getBoundingClientRect();
      n({ width: r.width, height: r.height });
      let i = new ResizeObserver(([e]) => {
        let { width: t, height: r } = e.contentRect;
        n({ width: t, height: r });
      });
      return (i.observe(t), () => i.disconnect());
    }, [e]),
    t
  );
}
function C(
  { parsed: e, fittingType: t, focalPoint: n, quality: r, className: a, onLoad: o, onSourceChange: s },
  l,
) {
  let u = c.useRef(null),
    d = c.useRef(null),
    f = S(u),
    [p, h] = c.useState(!1);
  (c.useImperativeHandle(l, () => d.current),
    c.useEffect(() => h(!1), [e.baseUrl]),
    c.useEffect(() => {
      let e = u.current,
        t = (t) => s(t.detail.src, m(a, e.className, i(`inline-block relative`, a)));
      return (
        e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
      );
    }, [a, s]));
  let g = t !== `fit`;
  return {
    wrapperRef: u,
    imgRef: d,
    loaded: p,
    options: f && {
      width: f.width || 1024,
      height: f.height || void 0,
      crop: g,
      focalPoint: g ? n : void 0,
      quality: r,
    },
    handleLoad: (e) => {
      (h(!0), o?.(e));
    },
  };
}
var w = n(),
  T = c.forwardRef(
    (
      {
        src: e,
        parsed: t,
        fittingType: n,
        focalPoint: r,
        quality: a,
        className: o,
        style: s,
        aspectRatio: c,
        onLoad: l,
        onSourceChange: u,
        ...d
      },
      f,
    ) => {
      let {
          wrapperRef: m,
          imgRef: h,
          loaded: g,
          options: _,
          handleLoad: b,
        } = C(
          {
            parsed: t,
            fittingType: n,
            focalPoint: r,
            quality: a,
            className: o,
            onLoad: l,
            onSourceChange: u,
          },
          f,
        ),
        { wrapperProps: x, imageProps: S } = p(d);
      return (0, w.jsx)(`span`, {
        ref: m,
        className: i(`inline-block relative`, o),
        style: { aspectRatio: c, ...s },
        ...x,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0, w.jsxs)(`span`, {
          "data-source-location": void 0,
          className: `block relative w-full h-full overflow-hidden`,
          children: [
            _ &&
              !g &&
              (0, w.jsx)(`img`, {
                "data-source-location": void 0,
                src: v(t, {
                  ..._,
                  width: 20,
                  height: _.height ? Math.max(1, Math.round((20 * _.height) / _.width)) : void 0,
                  quality: 20,
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                  objectFit: n === `fit` ? `contain` : `cover`,
                  filter: `blur(10px)`,
                  transform: `scale(1.1)`,
                },
              }),
            _ &&
              (0, w.jsx)(`img`, {
                "data-source-location": void 0,
                ref: h,
                src: v(t, _),
                srcSet: y(t, _),
                loading: `lazy`,
                className: i(
                  `w-full h-full inset-0 absolute`,
                  n === `fit` ? `object-contain` : `object-cover`,
                ),
                onLoad: b,
                ...S,
              }),
          ],
        }),
      });
    },
  );
T.displayName = `ResponsiveImage`;
var E = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
  D = c.forwardRef(
    (
      {
        src: e,
        fittingType: t = `fill`,
        originWidth: n,
        originHeight: r,
        focalPointX: i,
        focalPointY: a,
        quality: o = 90,
        onError: s,
        ...l
      },
      d,
    ) => {
      let [f, p] = c.useState(null),
        m = f?.source === e ? f : null,
        g = m ? m.value : e,
        _ = (t, n) => p({ source: e, value: t, className: n, sourceClassName: l.className });
      c.useEffect(() => p(null), [e]);
      let v = g && g !== E ? h(g) : null,
        y = v ? u.OPTIMIZED : u.ORIGINAL,
        [S, C] = c.useState({ src: g, mode: y }),
        D = S.src === g ? S.mode : y;
      c.useEffect(() => {
        C({ src: g, mode: y });
      }, [g, y]);
      let O = (e) => {
          if (D === u.FALLBACK) return;
          let t = x(D);
          (C({ src: g, mode: t }), t === u.FALLBACK && s?.(e));
        },
        k = {
          ...l,
          className: m && m.sourceClassName === l.className ? m.className : l.className,
          onError: O,
        };
      if (!g) return (0, w.jsx)(`img`, { ref: d, src: E, ...k, "data-empty-image": !0 });
      let A = D === u.OPTIMIZED ? v : null;
      if (!A) {
        let e = D === u.FALLBACK,
          t = e ? E : b(g, v);
        return (0, w.jsx)(`img`, { ref: d, src: t, ...k, "data-error-image": e || void 0 });
      }
      let j = typeof i == `number` && typeof a == `number` ? { x: i, y: a } : void 0,
        M = n && r ? `${n} / ${r}` : void 0;
      return (0, w.jsx)(T, {
        ref: d,
        src: g,
        parsed: A,
        onSourceChange: _,
        fittingType: t,
        focalPoint: j,
        quality: o,
        aspectRatio: M,
        ...k,
      });
    },
  );
D.displayName = `Image`;
function O(e) {
  return e.kind === `space` ? e.what : e.room ? e.what + ` · ` + e.room : e.what;
}
function k() {
  let { list: e } = a.useLoaderData();
  return (0, w.jsxs)(`main`, {
    className: `mx-auto w-full max-w-[1320px] px-4 py-5 pb-16 md:px-6 md:py-8`,
    children: [
      (0, w.jsxs)(`header`, {
        className: `flex items-center justify-between gap-4`,
        children: [
          (0, w.jsx)(s, {}),
          (0, w.jsx)(r, {
            to: `/`,
            className: `rounded-full border border-ink/20 px-4 py-2 text-[13px] font-bold text-ink/70 transition hover:border-ink/50 hover:text-ink`,
            children: `← the house`,
          }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `mt-10 md:mt-16`,
        children: [
          (0, w.jsx)(`span`, {
            className: `mono-label text-ink/45`,
            children: `billabong ii · the sponsors`,
          }),
          (0, w.jsxs)(`h1`, {
            className: `mt-3 max-w-[16ch] text-[clamp(38px,6.4vw,76px)] leading-[0.94]`,
            children: [
              `the people who `,
              (0, w.jsx)(`em`, { className: `italic text-amber`, children: `got in first.` }),
            ],
          }),
          (0, w.jsx)(`p`, {
            className: `mt-4 max-w-[54ch] text-[16px] leading-relaxed text-ink/65`,
            children: e.length
              ? e.length +
                (e.length === 1 ? ` name is on the house` : ` names are on the house`) +
                `. every one of them is there for the house's first year.`
              : `no names on the house yet. the first one goes up here.`,
          }),
        ],
      }),
      e.length
        ? (0, w.jsx)(`div`, {
            className: `mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3`,
            children: e.map((e) =>
              (0, w.jsxs)(
                `article`,
                {
                  className: `rise flex flex-col rounded-[24px] border border-ink/15 bg-paper p-4 shadow-[0_8px_24px_rgba(15,42,50,.06)]`,
                  children: [
                    (0, w.jsx)(`div`, {
                      className: `grid h-36 place-items-center overflow-hidden rounded-2xl bg-white p-4`,
                      children: e.logo
                        ? (0, w.jsx)(D, {
                            src: e.logo,
                            alt: e.company,
                            fittingType: `fit`,
                            className: `h-full w-full object-contain`,
                          })
                        : (0, w.jsx)(`span`, {
                            className: `font-display text-4xl font-bold text-ink/60`,
                            children: o(e.company),
                          }),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `mt-3 flex flex-1 flex-col`,
                      children: [
                        (0, w.jsx)(`b`, {
                          className: `font-display text-[21px] leading-tight`,
                          children: e.company,
                        }),
                        (0, w.jsx)(`span`, {
                          className: `mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/45`,
                          children: O(e),
                        }),
                        e.kind === `space`
                          ? (0, w.jsx)(`span`, {
                              className: `mt-2 self-start rounded-full border border-amber/70 bg-amber/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/75`,
                              children: `scouting partner`,
                            })
                          : null,
                      ],
                    }),
                  ],
                },
                e.key,
              ),
            ),
          })
        : (0, w.jsxs)(`div`, {
            className: `mt-8 rounded-[24px] border-2 border-dashed border-ink/20 p-10 text-center`,
            children: [
              (0, w.jsx)(`p`, {
                className: `font-display text-2xl`,
                children: `this wall is empty, for now.`,
              }),
              (0, w.jsx)(`p`, {
                className: `mx-auto mt-2 max-w-[42ch] text-[15px] text-ink/60`,
                children: `rooms start at $1,000 and the things inside them at $10. whatever you take is yours for the house's first year.`,
              }),
              (0, w.jsx)(r, {
                to: `/`,
                className: `mt-5 inline-flex rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-cream transition hover:bg-deep`,
                children: `be the first name on the house`,
              }),
            ],
          }),
      (0, w.jsxs)(`footer`, {
        className: `mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6`,
        children: [
          (0, w.jsx)(`p`, {
            className: `text-[15px] text-ink/60`,
            children: `want a room, or something in it, with your name and logo on it?`,
          }),
          (0, w.jsx)(r, {
            to: `/`,
            className: `rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-cream transition hover:bg-deep`,
            children: `walk through the house`,
          }),
        ],
      }),
    ],
  });
}
export { k as component };
