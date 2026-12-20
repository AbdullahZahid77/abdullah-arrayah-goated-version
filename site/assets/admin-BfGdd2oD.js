import { V as e, W as t, c as n, n as r } from "./createServerFn-B12sKbEx.js";
import { t as i } from "./useServerFn-BdJppHaT.js";
import {
  a,
  b as o,
  c as s,
  d as c,
  f as l,
  l as u,
  m as d,
  o as f,
  p,
  s as m,
  u as h,
} from "./index-BalnLUoS.js";
import { h as g, i as _, n as v, t as y, u as b } from "./format-B23p9AXV.js";
import { t as x } from "./BrandMark-BSUwCjK7.js";
var S = t(e(), 1),
  C = n();
function w(e) {
  if (!e) return ``;
  let t = new Date(e);
  if (Number.isNaN(t.getTime())) return ``;
  let n = (e) => String(e).padStart(2, `0`);
  return (
    t.getFullYear() +
    `-` +
    n(t.getMonth() + 1) +
    `-` +
    n(t.getDate()) +
    `T` +
    n(t.getHours()) +
    `:` +
    n(t.getMinutes())
  );
}
function T({ closeDate: e, onSave: t }) {
  let n = w(e),
    [r, i] = (0, S.useState)(n),
    [a, o] = (0, S.useState)(!1);
  async function s() {
    (await t(r ? new Date(r).toISOString() : ``), o(!0), setTimeout(() => o(!1), 1800));
  }
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsx)(`h2`, { className: `text-xl`, children: `bidding closes` }),
      (0, C.jsx)(`p`, {
        className: `mt-1 text-[13.5px] text-ink/60`,
        children: e ? `leaders become winners at ` + y(e) + `.` : `no close date set, so bidding stays open.`,
      }),
      (0, C.jsxs)(`div`, {
        className: `mt-3 flex flex-wrap items-center gap-2`,
        children: [
          (0, C.jsx)(`input`, {
            type: `datetime-local`,
            value: r,
            onChange: (e) => i(e.target.value),
            className: `rounded-xl border border-ink/20 bg-white px-3 py-2 text-[14px] outline-none focus:border-ink`,
          }),
          (0, C.jsx)(`button`, {
            onClick: s,
            className: `rounded-full bg-ink px-4 py-2 text-[13.5px] font-bold text-cream`,
            children: a ? `saved` : `save`,
          }),
          r
            ? (0, C.jsx)(`button`, {
                onClick: () => {
                  (i(``), t(``).then(() => o(!0)));
                },
                className: `text-[12.5px] text-ink/50 underline underline-offset-4`,
                children: `clear`,
              })
            : null,
        ],
      }),
    ],
  });
}
function E({ mode: e, onSave: t }) {
  let [n, r] = (0, S.useState)(!1);
  async function i(i) {
    if (!(i === e || n)) {
      r(!0);
      try {
        await t(i);
      } finally {
        r(!1);
      }
    }
  }
  return (0, C.jsx)(`section`, {
    className: `rounded-2xl border border-hairline bg-paper p-4 md:p-5`,
    children: (0, C.jsxs)(`div`, {
      className: `flex flex-wrap items-center justify-between gap-3`,
      children: [
        (0, C.jsxs)(`div`, {
          children: [
            (0, C.jsx)(`span`, { className: `mono-label text-ink/45`, children: `payments · pinch` }),
            (0, C.jsx)(`p`, {
              className: `mt-1 max-w-[46ch] text-[13.5px] leading-relaxed text-ink/65`,
              children:
                e === `live`
                  ? `live. bidders are charged for real, and the money lands in your pinch account.`
                  : `test mode. no real money moves. pay with card 4242 4242 4242 4242, any future expiry.`,
            }),
          ],
        }),
        (0, C.jsx)(`div`, {
          className: `flex gap-2`,
          children: [`test`, `live`].map((t) =>
            (0, C.jsx)(
              `button`,
              {
                type: `button`,
                disabled: n,
                onClick: () => i(t),
                className:
                  `rounded-full px-4 py-2 text-[12.5px] font-bold transition disabled:opacity-60 ` +
                  (e === t ? `bg-ink text-cream` : `border border-ink/20 text-ink/70 hover:border-ink/40`),
                children: t,
              },
              t,
            ),
          ),
        }),
      ],
    }),
  });
}
var D = {
  paid: `bg-grass/20 text-grass`,
  pending: `bg-amber/25 text-[#8a5310]`,
  refunded: `bg-magenta/15 text-magenta`,
  removed: `bg-ink/10 text-ink/50`,
};
function O({ bids: e, items: t, onStatus: n }) {
  let r = Object.fromEntries((t || []).map((e) => [e.key, e])),
    i = [...e].sort((e, t) => t.amount - e.amount);
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsxs)(`div`, {
        className: `flex items-baseline justify-between gap-3`,
        children: [
          (0, C.jsx)(`h2`, { className: `text-xl`, children: `bids` }),
          (0, C.jsxs)(`span`, {
            className: `font-mono text-[11px] text-ink/45`,
            children: [e.length, ` total`],
          }),
        ],
      }),
      (0, C.jsx)(`div`, {
        className: `mt-3 overflow-x-auto`,
        children: (0, C.jsxs)(`table`, {
          className: `w-full min-w-[720px] border-collapse text-left text-[13.5px]`,
          children: [
            (0, C.jsx)(`thead`, {
              children: (0, C.jsxs)(`tr`, {
                className: `border-b border-ink/15 font-mono text-[10.5px] uppercase tracking-wider text-ink/45`,
                children: [
                  (0, C.jsx)(`th`, { className: `py-2 pr-3 font-normal`, children: `item` }),
                  (0, C.jsx)(`th`, { className: `py-2 pr-3 font-normal`, children: `company` }),
                  (0, C.jsx)(`th`, { className: `py-2 pr-3 font-normal`, children: `email` }),
                  (0, C.jsx)(`th`, { className: `py-2 pr-3 font-normal`, children: `bid` }),
                  (0, C.jsx)(`th`, { className: `py-2 pr-3 font-normal`, children: `status` }),
                  (0, C.jsx)(`th`, { className: `py-2 font-normal`, children: `actions` }),
                ],
              }),
            }),
            (0, C.jsxs)(`tbody`, {
              children: [
                i.map((e) =>
                  (0, C.jsxs)(
                    `tr`,
                    {
                      className: `border-b border-ink/8 align-middle`,
                      children: [
                        (0, C.jsxs)(`td`, {
                          className: `py-2.5 pr-3`,
                          children: [
                            (0, C.jsx)(`b`, {
                              className: `font-semibold`,
                              children: r[e.item_key] ? r[e.item_key].name : e.item_key,
                            }),
                            (0, C.jsx)(`span`, {
                              className: `block font-mono text-[10.5px] text-ink/40`,
                              children: e.item_key,
                            }),
                          ],
                        }),
                        (0, C.jsx)(`td`, { className: `py-2.5 pr-3`, children: e.company }),
                        (0, C.jsx)(`td`, { className: `py-2.5 pr-3 text-ink/60`, children: e.email }),
                        (0, C.jsxs)(`td`, {
                          className: `py-2.5 pr-3 font-mono`,
                          children: [
                            _(e.amount),
                            e.status !== `removed` &&
                            g(
                              r[e.item_key] || { kind: e.item_key.endsWith(`.space`) ? `space` : `thing` },
                              e.amount,
                            )
                              ? (0, C.jsx)(`span`, {
                                  title: `a room, or a thing past $250: set up a call with this sponsor`,
                                  className: `ml-2 rounded-full bg-magenta/15 px-2 py-1 font-sans text-[10px] font-bold text-magenta`,
                                  children: `call`,
                                })
                              : null,
                          ],
                        }),
                        (0, C.jsx)(`td`, {
                          className: `py-2.5 pr-3`,
                          children: (0, C.jsx)(`span`, {
                            className: `rounded-full px-2 py-1 font-mono text-[10px] ` + (D[e.status] || ``),
                            children: e.status === `pending` ? `live` : e.status,
                          }),
                        }),
                        (0, C.jsx)(`td`, {
                          className: `py-2.5`,
                          children: (0, C.jsxs)(`div`, {
                            className: `flex flex-wrap gap-1.5`,
                            children: [
                              e.status === `paid`
                                ? null
                                : (0, C.jsx)(`button`, {
                                    onClick: () => n(e.id, `paid`),
                                    className: `rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-cream`,
                                    children: `mark paid`,
                                  }),
                              e.status === `removed`
                                ? null
                                : (0, C.jsx)(`button`, {
                                    onClick: () => n(e.id, `removed`),
                                    className: `rounded-full border border-ink/25 px-2.5 py-1 text-[11px] text-ink/60`,
                                    children: `remove`,
                                  }),
                            ],
                          }),
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
                i.length
                  ? null
                  : (0, C.jsx)(`tr`, {
                      children: (0, C.jsx)(`td`, {
                        colSpan: 6,
                        className: `py-6 text-center text-ink/45`,
                        children: `no bids yet.`,
                      }),
                    }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function k({ onDone: e }) {
  let t = i(m),
    [n, r] = (0, S.useState)(!1),
    [a, o] = (0, S.useState)(``),
    [s, c] = (0, S.useState)([]);
  async function l() {
    (r(!0), o(``));
    try {
      let n = await t({ data: { origin: window.location.origin } });
      (c(n.links || []),
        o(
          n.sent
            ? `made ` + n.sent + (n.sent === 1 ? ` payment link.` : ` payment links.`)
            : `nothing to charge, every leader already has a link.`,
        ),
        e && e());
    } catch {
      o(`that did not go through. check the pinch keys and try again.`);
    } finally {
      r(!1);
    }
  }
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsxs)(`div`, {
        className: `flex flex-wrap items-start justify-between gap-3`,
        children: [
          (0, C.jsxs)(`div`, {
            children: [
              (0, C.jsx)(`h2`, { className: `text-xl`, children: `charge the winners` }),
              (0, C.jsx)(`p`, {
                className: `mt-1 max-w-[56ch] text-[13.5px] leading-relaxed text-ink/60`,
                children: `nothing is charged while bidding is open. when you close it, this makes a pinch payment link for every leader and emails it to them. any link that could not be emailed is listed here to send by hand.`,
              }),
            ],
          }),
          (0, C.jsx)(`button`, {
            type: `button`,
            onClick: l,
            disabled: n,
            className: `rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-bold text-cream transition hover:bg-deep disabled:opacity-60`,
            children: n ? `making links…` : `make the links`,
          }),
        ],
      }),
      a ? (0, C.jsx)(`p`, { className: `mt-3 text-[12.5px] font-medium text-ink/70`, children: a }) : null,
      s.length
        ? (0, C.jsx)(`ul`, {
            className: `mt-3 flex flex-col gap-2`,
            children: s.map((e) =>
              (0, C.jsxs)(
                `li`,
                {
                  className: `flex flex-wrap items-baseline gap-2 text-[12.5px]`,
                  children: [
                    (0, C.jsx)(`b`, { className: `font-semibold`, children: e.company }),
                    (0, C.jsx)(`span`, { className: `text-ink/50`, children: e.item }),
                    (0, C.jsx)(`a`, {
                      href: e.url,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `text-ink underline underline-offset-4`,
                      children: `payment link`,
                    }),
                    (0, C.jsx)(`span`, {
                      className: `font-mono text-[10.5px] text-ink/40`,
                      children: e.emailed ? `emailed` : `send it yourself`,
                    }),
                  ],
                },
                e.url,
              ),
            ),
          })
        : null,
    ],
  });
}
function A({ bids: e, items: t, onDone: n }) {
  let r = i(f),
    [a, o] = (0, S.useState)(``),
    [s, c] = (0, S.useState)(``),
    l = {};
  (e || [])
    .filter((e) => e.status === `pending`)
    .forEach((e) => {
      (l[e.item_key] = l[e.item_key] || []).push(e);
    });
  let u = Object.entries(l)
    .map(([e, n]) => {
      let r = [...n].sort((e, t) => t.amount - e.amount),
        i = (t || []).find((t) => t.key === e);
      return { key: e, name: i ? i.name : e, leader: r[0], next: r[1] };
    })
    .filter((e) => e.leader && e.leader.payment_ref && e.next);
  async function d(e) {
    (o(e.key), c(``));
    try {
      let t = await r({ data: { itemKey: e.key, origin: window.location.origin } });
      t && t.ok
        ? (c(
            t.company +
              ` now has the link for ` +
              t.item +
              `. ` +
              (t.emailed ? `emailed to them.` : `send it yourself.`),
          ),
          n && n())
        : c((t && t.error) || `that did not go through.`);
    } catch {
      c(`that did not go through.`);
    } finally {
      o(``);
    }
  }
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsx)(`h2`, { className: `text-xl`, children: `if the first doesn't pay` }),
      (0, C.jsx)(`p`, {
        className: `mt-1 max-w-[58ch] text-[13.5px] leading-relaxed text-ink/60`,
        children: `once a leader has been sent a link and still hasn't paid, hand it to the next highest bidder. the leader steps aside and the next bid gets its own payment link. every bid stays on the record.`,
      }),
      s ? (0, C.jsx)(`p`, { className: `mt-3 text-[12.5px] font-medium text-ink/70`, children: s }) : null,
      u.length
        ? (0, C.jsx)(`ul`, {
            className: `mt-3 flex flex-col gap-2`,
            children: u.map((e) =>
              (0, C.jsxs)(
                `li`,
                {
                  className: `flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/12 px-3 py-2.5`,
                  children: [
                    (0, C.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, C.jsx)(`b`, { className: `block text-[13.5px] font-semibold`, children: e.name }),
                        (0, C.jsxs)(`span`, {
                          className: `block text-[12px] text-ink/55`,
                          children: [e.leader.company, ` · `, _(e.leader.amount), ` · link sent, unpaid`],
                        }),
                        (0, C.jsxs)(`span`, {
                          className: `block text-[12px] text-ink/55`,
                          children: [`next up: `, e.next.company, ` · `, _(e.next.amount)],
                        }),
                      ],
                    }),
                    (0, C.jsx)(`button`, {
                      type: `button`,
                      disabled: a === e.key,
                      onClick: () => d(e),
                      className: `rounded-full bg-ink px-3.5 py-2 text-[12px] font-bold text-cream transition hover:bg-deep disabled:opacity-60`,
                      children: a === e.key ? `sending…` : `charge ` + e.next.company,
                    }),
                  ],
                },
                e.key,
              ),
            ),
          })
        : (0, C.jsx)(`p`, {
            className: `mt-3 text-[12.5px] text-ink/45`,
            children: `nothing waiting. this fills in once leaders have links and a second bidder is behind them.`,
          }),
    ],
  });
}
function j({ sponsors: e, onApprove: t, onRemove: n }) {
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsxs)(`div`, {
        className: `flex items-baseline justify-between gap-3`,
        children: [
          (0, C.jsx)(`h2`, { className: `text-xl`, children: `sponsors` }),
          (0, C.jsx)(`span`, {
            className: `font-mono text-[11px] text-ink/45`,
            children: `approve a logo, or it shows as initials`,
          }),
        ],
      }),
      (0, C.jsxs)(`div`, {
        className: `mt-3 grid gap-2 sm:grid-cols-2`,
        children: [
          e.map((e) =>
            (0, C.jsxs)(
              `div`,
              {
                className: `flex items-center gap-3 rounded-2xl border border-ink/12 bg-white/60 p-3`,
                children: [
                  (0, C.jsx)(`span`, {
                    className: `grid h-11 w-11 flex-none place-items-center overflow-hidden rounded-xl bg-white`,
                    children: e.logo_url
                      ? (0, C.jsx)(`img`, {
                          src: e.logo_url,
                          alt: ``,
                          className: `h-full w-full object-contain`,
                        })
                      : (0, C.jsx)(`b`, {
                          className: `font-display text-[13px] text-ink`,
                          children: v(e.company),
                        }),
                  }),
                  (0, C.jsxs)(`span`, {
                    className: `min-w-0 flex-1`,
                    children: [
                      (0, C.jsx)(`b`, { className: `block truncate text-[14px]`, children: e.company }),
                      (0, C.jsx)(`span`, {
                        className: `block truncate font-mono text-[10.5px] text-ink/45`,
                        children: e.email,
                      }),
                    ],
                  }),
                  (0, C.jsx)(`button`, {
                    onClick: () => t(e.id, e.approved === !1),
                    className:
                      `flex-none rounded-full px-3 py-1.5 text-[11px] font-bold ` +
                      (e.approved === !1 ? `bg-magenta text-white` : `border border-ink/25 text-ink/60`),
                    children: e.approved === !1 ? `approve` : `approved`,
                  }),
                  n
                    ? (0, C.jsx)(`button`, {
                        onClick: () => n(e),
                        "aria-label": `remove ` + e.company,
                        className: `flex-none rounded-full border border-ink/20 px-2 py-1 text-[11px] font-bold text-ink/45 transition hover:border-magenta hover:text-magenta`,
                        children: `remove`,
                      })
                    : null,
                ],
              },
              e.id,
            ),
          ),
          e.length
            ? null
            : (0, C.jsx)(`p`, { className: `text-[13.5px] text-ink/45`, children: `no sponsors yet.` }),
        ],
      }),
    ],
  });
}
function M({ item: e, onSave: t }) {
  let [n, r] = (0, S.useState)(e.name),
    [i, a] = (0, S.useState)(e.description || ``),
    [o, s] = (0, S.useState)(String(e.min_bid)),
    [c, l] = (0, S.useState)(!1),
    u = n !== e.name || i !== (e.description || ``) || Number(o) !== e.min_bid;
  async function d() {
    (await t(e.id, { name: n, description: i, min_bid: Number(o) || 1 }),
      l(!0),
      setTimeout(() => l(!1), 1500));
  }
  return (0, C.jsxs)(`div`, {
    className: `grid gap-2 border-b border-ink/10 py-3 md:grid-cols-[1.1fr_1.8fr_auto_auto] md:items-center`,
    children: [
      (0, C.jsxs)(`div`, {
        children: [
          (0, C.jsx)(`input`, {
            value: n,
            onChange: (e) => r(e.target.value),
            className: `w-full rounded-lg border border-ink/15 bg-white px-2 py-1.5 text-[13.5px] outline-none focus:border-ink`,
          }),
          (0, C.jsx)(`span`, { className: `mt-1 block font-mono text-[10px] text-ink/40`, children: e.key }),
        ],
      }),
      (0, C.jsx)(`input`, {
        value: i,
        onChange: (e) => a(e.target.value),
        className: `w-full rounded-lg border border-ink/15 bg-white px-2 py-1.5 text-[13px] outline-none focus:border-ink`,
      }),
      (0, C.jsxs)(`div`, {
        className: `flex items-center gap-1`,
        children: [
          (0, C.jsx)(`span`, { className: `font-mono text-[11px] text-ink/45`, children: `min` }),
          (0, C.jsx)(`input`, {
            value: o,
            onChange: (e) => s(e.target.value),
            className: `w-20 rounded-lg border border-ink/15 bg-white px-2 py-1.5 font-mono text-[12.5px] outline-none focus:border-ink`,
          }),
        ],
      }),
      (0, C.jsx)(`button`, {
        onClick: d,
        disabled: !u,
        className: `rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-bold text-cream disabled:opacity-30`,
        children: c ? `saved` : `save`,
      }),
    ],
  });
}
function N({ items: e, onSave: t }) {
  let n = (e || []).filter((e) => e.is_active !== !1),
    [r, i] = (0, S.useState)(!1);
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsxs)(`button`, {
        onClick: () => i(!r),
        className: `flex w-full items-baseline justify-between gap-3 text-left`,
        children: [
          (0, C.jsx)(`h2`, { className: `text-xl`, children: `spaces and things` }),
          (0, C.jsxs)(`span`, {
            className: `font-mono text-[11px] text-ink/45`,
            children: [n.length, ` · `, r ? `hide` : `edit`],
          }),
        ],
      }),
      r
        ? (0, C.jsxs)(`div`, {
            className: `mt-3`,
            children: [
              n.map((e) => (0, C.jsx)(M, { item: e, onSave: t }, e.id)),
              (0, C.jsxs)(`p`, {
                className: `mt-3 font-mono text-[10.5px] text-ink/40`,
                children: [
                  `rooms start at `,
                  _(b),
                  ` and outbid by `,
                  _(100),
                  `. things start at `,
                  _(10),
                  ` and outbid by `,
                  _(10),
                  `.`,
                ],
              }),
            ],
          })
        : null,
    ],
  });
}
var P = {
    confirm: {
      label: `bid confirmation`,
      when: `sent to the bidder as soon as their bid goes in.`,
      subject: `you're in the lead. {amount} on {item}`,
      body: `hello {company},

your bid of {amount} on {item} is in, and your name is on it.

nothing is charged now. if someone outbids you we email you a link to take it back. if you are still winning when bidding closes, we send an invoice and a time to meet the arrayah team.

win it and you get:
{includes}

your share card, ready to save or post:
{card_link}

watch your cutscene, and save it as a video:
{cutscene_link}

share it on linkedin:
{share_link}

put your name on more of the house:
{more_link}

every bid helps build a place where ambitious humans flourish. thank you for being part of it.

arrayah

for any enquiries, email daniel@malc.partners or hello@arrayah.city.`,
      fields: {
        company: `who the email is going to`,
        item: `the room or thing they bid on`,
        amount: `their bid`,
        includes: `what the bid comes with, one line each (a room lists more than a thing)`,
        card_link: `opens their share card, to save or post`,
        cutscene_link: `opens the house and plays their cutscene`,
        share_link: `opens linkedin with the cutscene link ready to post`,
        more_link: `opens the house on the sponsor stage`,
      },
      sample: {
        company: `Northwind`,
        item: `the podcast table`,
        amount: `$40`,
        includes: `- a plaque on it with your name and logo, for the house's first year
- your logo at the housewarming party
- invites to arrayah's open events, and to some of the private ones
- the sponsors' newsletter, with private news and announcements`,
        card_link: `https://arrayah-billabong.vercel.app/?card=studio.mics`,
        cutscene_link: `https://arrayah-billabong.vercel.app/?cine=studio.mics`,
        share_link: `https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Farrayah-billabong.vercel.app%2F%3Fcine%3Dstudio.mics`,
        more_link: `https://arrayah-billabong.vercel.app/?at=sponsor`,
      },
    },
    outbid: {
      label: `outbid`,
      when: `sent to the bidder who was leading, the moment someone bids past them.`,
      subject: `{bidder} just knocked you off {item}`,
      body: `hello {company},

{bidder} bid {their_bid} on {item}. your {your_bid} is no longer on top, and their name is where yours was.

{next_bid} takes it straight back:
{link}

still yours to win: your name on the house for a year, your logo at the housewarming, and a place on the invite list.

every bid helps build a place where ambitious humans flourish. thank you for being part of it.

arrayah

for any enquiries, email daniel@malc.partners or hello@arrayah.city.`,
      fields: {
        company: `who the email is going to`,
        bidder: `who just outbid them`,
        item: `the room or thing`,
        your_bid: `what they had bid`,
        their_bid: `the new top bid`,
        next_bid: `the least they can bid to take it back`,
        link: `opens the house on that item's bid form`,
      },
      sample: {
        company: `Northwind`,
        bidder: `Acme`,
        item: `the podcast table`,
        your_bid: `$40`,
        their_bid: `$60`,
        next_bid: `$70`,
        link: `https://arrayah-billabong.vercel.app/?bid=studio.mics`,
      },
    },
    winner: {
      label: `winner`,
      when: `sent to each leader when you close bidding and make the payment links.`,
      subject: `it's yours. {item} at billabong ii`,
      body: `hello {company},

the bidding is closed, the dust has settled, and {item} is yours at {amount}. nicely played.

here is your invoice. once it is paid, your name goes on the house for its first year:
{link}

what comes with it: your logo at the housewarming party, invites to arrayah's open events and some of the private ones, and the sponsors' newsletter. if you won a room, you also get six months of talent access and arrayah as your scouting partner. and if you are a tech product or platform, we put your product in front of the residency cohorts as well.

we will also be in touch with a time to meet the arrayah team and sort out what goes up, and where.

see you at the house,
arrayah

for any enquiries, email daniel@malc.partners or hello@arrayah.city.`,
      fields: {
        company: `who the email is going to`,
        item: `the room or thing they won`,
        amount: `their winning bid`,
        link: `the pinch payment link (their invoice)`,
      },
      sample: {
        company: `Acme`,
        item: `the bar`,
        amount: `$1,100`,
        link: `https://pay.getpinch.com.au/example`,
      },
    },
    next: {
      label: `next in line`,
      when: `sent to the second bidder when a winner has not paid and you pass the item on.`,
      subject: `you are next in line for {item} at billabong ii`,
      body: `hello {company},

the bid ahead of you has not been paid, so {item} is yours at {amount}.

here is your invoice. pay it and your name goes on the house for its first year:
{link}

what comes with it: your logo at the housewarming party, invites to arrayah's open events and some of the private ones, and the sponsors' newsletter. if it is a room, you also get six months of talent access and arrayah as your scouting partner. and if you are a tech product or platform, we put your product in front of the residency cohorts as well.

we will also be in touch with a time to meet the arrayah team and sort out what goes up.

arrayah

for any enquiries, email daniel@malc.partners or hello@arrayah.city.`,
      fields: {
        company: `who the email is going to`,
        item: `the room or thing`,
        amount: `their bid`,
        link: `the pinch payment link (their invoice)`,
      },
      sample: {
        company: `Northwind`,
        item: `the bar`,
        amount: `$1,000`,
        link: `https://pay.getpinch.com.au/example`,
      },
    },
    notify: {
      label: `new bid alert`,
      when: `sent to you (the address in BID_NOTIFY_TO) for every bid. when bids come in fast it arrives as a summary of ten.`,
      subject: `new bid: {company} put {amount} on {item}`,
      body: `{company} just bid {amount} on {item}.

their email: {email}
they went past: {previous}
bids in the last hour: {hour_count}

see every bid:
{admin_link}`,
      fields: {
        company: `who placed the bid`,
        email: `their email`,
        item: `the room or thing`,
        amount: `their bid`,
        previous: `who was leading before, and at how much (or "nobody")`,
        hour_count: `how many bids came in over the last hour`,
        admin_link: `opens the admin page`,
      },
      sample: {
        company: `Acme`,
        email: `sam@acme.com`,
        item: `the podcast table`,
        amount: `$60`,
        previous: `Northwind at $40`,
        hour_count: `3`,
        admin_link: `https://arrayah-billabong.vercel.app/admin`,
      },
    },
  },
  F = Object.keys(P);
function I(e, t) {
  return String(e || ``).replace(/\{(\w+)\}/g, (e, n) =>
    Object.prototype.hasOwnProperty.call(t, n) ? String(t[n]) : e,
  );
}
function L(e, t) {
  let n = P[e] ? P[e].fields : {},
    r = String(t || ``).match(/\{(\w+)\}/g) || [];
  return [...new Set(r.map((e) => e.slice(1, -1)).filter((e) => !(e in n)))];
}
function R({ kind: e, saved: t, onSave: n }) {
  let r = P[e],
    [i, a] = (0, S.useState)(t.subject),
    [o, s] = (0, S.useState)(t.body),
    [c, l] = (0, S.useState)(``),
    u = i !== t.subject || o !== t.body,
    d = i === r.subject && o === r.body,
    f = L(e, i + ` ` + o),
    p = !i.trim() || !o.trim();
  async function m() {
    l(`saving`);
    try {
      (await n(e, i, o), l(`saved`), setTimeout(() => l(``), 1800));
    } catch {
      l(`failed`);
    }
  }
  return (0, C.jsxs)(`div`, {
    className: `grid gap-4 border-t border-ink/10 pt-4 md:grid-cols-2`,
    children: [
      (0, C.jsxs)(`div`, {
        className: `flex flex-col gap-2.5`,
        children: [
          (0, C.jsx)(`p`, { className: `text-[13px] text-ink/60`, children: r.when }),
          (0, C.jsxs)(`label`, {
            className: `flex flex-col gap-1 font-mono text-[10.5px] uppercase tracking-wider text-ink/45`,
            children: [
              `subject`,
              (0, C.jsx)(`input`, {
                value: i,
                onChange: (e) => a(e.target.value),
                className: `rounded-xl border border-ink/20 bg-white px-3 py-2 font-sans text-[14px] normal-case tracking-normal text-ink outline-none focus:border-ink`,
              }),
            ],
          }),
          (0, C.jsxs)(`label`, {
            className: `flex flex-col gap-1 font-mono text-[10.5px] uppercase tracking-wider text-ink/45`,
            children: [
              `words`,
              (0, C.jsx)(`textarea`, {
                value: o,
                onChange: (e) => s(e.target.value),
                rows: 12,
                className: `rounded-xl border border-ink/20 bg-white px-3 py-2 font-sans text-[14px] normal-case leading-relaxed tracking-normal text-ink outline-none focus:border-ink`,
              }),
            ],
          }),
          (0, C.jsxs)(`div`, {
            children: [
              (0, C.jsx)(`span`, {
                className: `font-mono text-[10.5px] uppercase tracking-wider text-ink/45`,
                children: `these get swapped for the real thing`,
              }),
              (0, C.jsx)(`ul`, {
                className: `mt-1.5 flex flex-col gap-1 text-[12.5px] text-ink/65`,
                children: Object.entries(r.fields).map(([e, t]) =>
                  (0, C.jsxs)(
                    `li`,
                    {
                      children: [
                        (0, C.jsx)(`code`, {
                          className: `rounded bg-ink/8 px-1.5 py-0.5 font-mono text-[11.5px] text-ink`,
                          children: `{` + e + `}`,
                        }),
                        ` `,
                        t,
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          f.length
            ? (0, C.jsxs)(`p`, {
                className: `rounded-xl bg-magenta/10 px-3 py-2 text-[12.5px] text-magenta`,
                children: [
                  f.map((e) => `{` + e + `}`).join(`, `),
                  ` `,
                  f.length === 1 ? `is` : `are`,
                  ` not one of the words above, so `,
                  f.length === 1 ? `it` : `they`,
                  ` will be sent exactly as typed.`,
                ],
              })
            : null,
          (0, C.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2`,
            children: [
              (0, C.jsx)(`button`, {
                onClick: m,
                disabled: !u || p || c === `saving`,
                className: `rounded-full bg-ink px-4 py-2 text-[13.5px] font-bold text-cream disabled:opacity-30`,
                children: c === `saving` ? `saving…` : c === `saved` ? `saved` : `save`,
              }),
              d
                ? null
                : (0, C.jsx)(`button`, {
                    onClick: () => {
                      (a(r.subject), s(r.body));
                    },
                    className: `text-[12.5px] text-ink/50 underline underline-offset-4`,
                    children: `put the original back`,
                  }),
              c === `failed`
                ? (0, C.jsx)(`span`, {
                    className: `text-[12.5px] text-magenta`,
                    children: `that did not save. try again.`,
                  })
                : null,
              t.custom && !u
                ? (0, C.jsx)(`span`, { className: `font-mono text-[10.5px] text-ink/40`, children: `edited` })
                : null,
            ],
          }),
        ],
      }),
      (0, C.jsxs)(`div`, {
        children: [
          (0, C.jsx)(`span`, {
            className: `font-mono text-[10.5px] uppercase tracking-wider text-ink/45`,
            children: `how it will read`,
          }),
          (0, C.jsxs)(`div`, {
            className: `mt-1.5 rounded-2xl border border-ink/15 bg-white p-4`,
            children: [
              (0, C.jsx)(`b`, {
                className: `block text-[14.5px] leading-snug`,
                children: I(i, r.sample).replace(/\s+/g, ` `),
              }),
              (0, C.jsx)(`p`, {
                className: `mt-3 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-ink/75`,
                children: I(o, r.sample),
              }),
            ],
          }),
          (0, C.jsx)(`p`, {
            className: `mt-2 text-[11.5px] text-ink/45`,
            children: `an example with made-up names. emails are sent as plain text.`,
          }),
        ],
      }),
    ],
  });
}
function z({ emails: e, onSave: t }) {
  let [n, r] = (0, S.useState)(!1),
    [i, a] = (0, S.useState)(F[0]),
    o = F.filter((t) => e && e[t] && e[t].custom).length;
  return (0, C.jsxs)(`section`, {
    className: `rounded-3xl border border-ink/15 bg-paper p-5`,
    children: [
      (0, C.jsxs)(`button`, {
        onClick: () => r(!n),
        className: `flex w-full items-baseline justify-between gap-3 text-left`,
        children: [
          (0, C.jsx)(`h2`, { className: `text-xl`, children: `emails` }),
          (0, C.jsxs)(`span`, {
            className: `font-mono text-[11px] text-ink/45`,
            children: [F.length, o ? ` · ` + o + ` edited` : ``, ` · `, n ? `hide` : `edit`],
          }),
        ],
      }),
      n
        ? (0, C.jsxs)(`div`, {
            className: `mt-3`,
            children: [
              (0, C.jsx)(`div`, {
                className: `mb-3 flex flex-wrap gap-1.5`,
                children: F.map((e) =>
                  (0, C.jsx)(
                    `button`,
                    {
                      onClick: () => a(e),
                      className:
                        `rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ` +
                        (e === i ? `bg-ink text-cream` : `border border-ink/20 text-ink/70`),
                      children: P[e].label,
                    },
                    e,
                  ),
                ),
              }),
              (0, C.jsx)(R, { kind: i, saved: e[i], onSave: t }, i),
            ],
          })
        : null,
    ],
  });
}
function B(e) {
  return e.map((e) =>
    e
      .map((e) => {
        let t = e == null ? `` : String(e);
        return /[",\n]/.test(t) ? `"` + t.replace(/"/g, `""`) + `"` : t;
      })
      .join(`,`),
  ).join(`
`);
}
function V() {
  let { user: e, logout: t } = o(),
    n = i(s),
    f = i(h),
    m = i(a),
    v = i(u),
    y = i(c),
    b = i(d),
    w = i(p),
    D = i(l),
    [M, P] = (0, S.useState)(null),
    [F, I] = (0, S.useState)(``),
    L = (0, S.useCallback)(async () => {
      try {
        let e = await n();
        (P(e), I(``));
      } catch (e) {
        I(e?.status === 403 ? `this page is for admins only.` : `could not load the admin data.`);
      }
    }, [n]);
  (0, S.useEffect)(() => {
    L();
  }, [L]);
  function R() {
    if (!M) return;
    let e = [[`company`, `email`, `item`, `amount`, `status`, `created`, `needs_call`]];
    M.bids.forEach((t) => {
      let n = M.items.find((e) => e.key === t.item_key),
        r = n ? n.kind : t.item_key.endsWith(`.space`) ? `space` : `thing`;
      e.push([
        t.company,
        t.email,
        n ? n.name : t.item_key,
        t.amount,
        t.status,
        t.created_date,
        g({ kind: r }, t.amount) ? `yes` : `no`,
      ]);
    });
    let t = new Blob([B(e)], { type: `text/csv;charset=utf-8` }),
      n = document.createElement(`a`);
    ((n.href = URL.createObjectURL(t)),
      (n.download = `arrayah-sponsors.csv`),
      n.click(),
      URL.revokeObjectURL(n.href));
  }
  return (0, C.jsxs)(`main`, {
    className: `mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-4 py-5 pb-16 md:px-6`,
    children: [
      (0, C.jsxs)(`header`, {
        className: `flex flex-wrap items-center justify-between gap-3`,
        children: [
          (0, C.jsx)(x, {}),
          (0, C.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [
              (0, C.jsx)(r, {
                to: `/`,
                className: `rounded-full border border-ink/20 px-3.5 py-2 text-[12.5px] font-semibold`,
                children: `the house`,
              }),
              (0, C.jsx)(`button`, {
                onClick: R,
                className: `rounded-full border border-ink/20 px-3.5 py-2 text-[12.5px] font-semibold`,
                children: `export csv`,
              }),
              (0, C.jsx)(`button`, {
                onClick: () => t(),
                className: `rounded-full bg-ink px-3.5 py-2 text-[12.5px] font-bold text-cream`,
                children: `sign out`,
              }),
            ],
          }),
        ],
      }),
      (0, C.jsxs)(`div`, {
        children: [
          (0, C.jsxs)(`span`, { className: `mono-label text-ink/45`, children: [`admin · `, e?.email] }),
          (0, C.jsx)(`h1`, { className: `mt-1 text-[34px] leading-[1.02]`, children: `the back of house.` }),
          M
            ? (0, C.jsxs)(`p`, {
                className: `mt-1 text-[14px] text-ink/60`,
                children: [
                  M.bids.filter((e) => e.status === `pending`).length,
                  ` live bids ·`,
                  ` `,
                  M.bids.filter((e) => e.status === `paid`).length,
                  ` paid ·`,
                  ` `,
                  _(
                    M.bids
                      .filter((e) => e.status === `pending` || e.status === `paid`)
                      .reduce((e, t) => e + (t.amount || 0), 0),
                  ),
                  ` `,
                  `on the table`,
                ],
              })
            : null,
        ],
      }),
      F
        ? (0, C.jsx)(`p`, {
            className: `rounded-2xl bg-magenta/10 p-4 text-[14px] text-magenta`,
            children: F,
          })
        : null,
      M
        ? (0, C.jsxs)(C.Fragment, {
            children: [
              (0, C.jsx)(E, {
                mode: M.pinchMode || `test`,
                onSave: (e) => w({ data: { value: e } }).then(L),
              }),
              (0, C.jsx)(T, { closeDate: M.closeDate, onSave: (e) => y({ data: { value: e } }).then(L) }),
              (0, C.jsx)(k, { onDone: L }),
              (0, C.jsx)(A, { bids: M.bids, items: M.items, onDone: L }),
              (0, C.jsx)(O, {
                bids: M.bids,
                items: M.items,
                onStatus: (e, t) => f({ data: { id: e, status: t } }).then(L),
              }),
              (0, C.jsx)(j, {
                sponsors: M.sponsors,
                onApprove: (e, t) => m({ data: { id: e, approved: t } }).then(L),
                onRemove: (e) => {
                  window.confirm(`remove ` + e.company + ` and every bid they placed?`) &&
                    v({ data: { id: e.id } }).then(L);
                },
              }),
              M.emails
                ? (0, C.jsx)(z, {
                    emails: M.emails,
                    onSave: (e, t, n) => D({ data: { kind: e, subject: t, body: n } }).then(L),
                  })
                : null,
              (0, C.jsx)(N, { items: M.items, onSave: (e, t) => b({ data: { id: e, ...t } }).then(L) }),
            ],
          })
        : (0, C.jsx)(`p`, { className: `text-[14px] text-ink/50`, children: `loading…` }),
    ],
  });
}
export { V as component };
