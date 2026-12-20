import { V as e, W as t, c as n, n as r } from "./createServerFn-B12sKbEx.js";
import { t as i } from "./useServerFn-BdJppHaT.js";
import { x as a } from "./index-BalnLUoS.js";
import { t as o } from "./BrandMark-BSUwCjK7.js";
var s = t(e(), 1),
  c = new Set([`/login`, `/register`, `/forgot-password`, `/reset-password`]);
function l(e) {
  if (typeof window > `u`) return `/`;
  let t = new URLSearchParams(e ?? window.location.search);
  return u(t.get(`returnTo`) || t.get(`from_url`));
}
function u(e) {
  if (!e || typeof window > `u`) return `/`;
  try {
    let t = new URL(e, window.location.origin);
    if (t.origin !== window.location.origin) return `/`;
    for (let e of [
      `access_token`,
      `clear_access_token`,
      `app_id`,
      `app_base_url`,
      `functions_version`,
      `from_url`,
      `returnTo`,
    ])
      t.searchParams.delete(e);
    if (c.has(t.pathname.replace(/\/+$/, ``) || `/`)) return `/`;
    let n = t.pathname + t.search;
    return !n.startsWith(`/`) || n.startsWith(`//`) || n.includes(`\\`) ? `/` : n;
  } catch {
    return `/`;
  }
}
var d = n();
function f() {
  let e = i(a),
    [t, n] = (0, s.useState)(``),
    [c, u] = (0, s.useState)(!1),
    [f, p] = (0, s.useState)(``);
  async function m(n) {
    if ((n.preventDefault(), !c && t)) {
      (u(!0), p(``));
      try {
        let n = await e({ data: { password: t } });
        if (n && n.ok) {
          let e = l();
          window.location.href = e === `/` ? `/admin` : e;
          return;
        }
        p((n && n.error) || `that password is not right.`);
      } catch {
        p(`could not sign in. try again.`);
      }
      u(!1);
    }
  }
  return (0, d.jsxs)(`main`, {
    className: `mx-auto flex min-h-screen w-full max-w-[420px] flex-col justify-center gap-6 px-5 py-10`,
    children: [
      (0, d.jsx)(o, {}),
      (0, d.jsxs)(`div`, {
        children: [
          (0, d.jsx)(`span`, { className: `mono-label text-ink/45`, children: `admin` }),
          (0, d.jsx)(`h1`, { className: `mt-1 text-[34px] leading-[1.02]`, children: `the back of house.` }),
        ],
      }),
      (0, d.jsxs)(`form`, {
        onSubmit: m,
        className: `flex flex-col gap-3`,
        children: [
          (0, d.jsxs)(`label`, {
            className: `flex flex-col gap-1.5 text-[13px] font-semibold text-ink/70`,
            children: [
              `password`,
              (0, d.jsx)(`input`, {
                type: `password`,
                autoComplete: `current-password`,
                autoFocus: !0,
                value: t,
                onChange: (e) => n(e.target.value),
                className: `rounded-xl border border-ink/20 bg-paper px-3.5 py-3 text-[16px] font-normal text-ink outline-none focus:border-ink/50`,
              }),
            ],
          }),
          f ? (0, d.jsx)(`p`, { className: `text-[13.5px] text-magenta`, children: f }) : null,
          (0, d.jsx)(`button`, {
            type: `submit`,
            disabled: c || !t,
            className: `rounded-full bg-ink px-4 py-3 text-[14px] font-bold text-cream disabled:opacity-50`,
            children: c ? `signing in…` : `sign in`,
          }),
        ],
      }),
      (0, d.jsx)(r, {
        to: `/`,
        className: `text-[13px] text-ink/55 underline underline-offset-4`,
        children: `back to the house`,
      }),
    ],
  });
}
var p = f;
export { p as component };
