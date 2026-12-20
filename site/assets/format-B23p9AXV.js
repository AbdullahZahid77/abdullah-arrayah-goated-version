var e = 1e3,
  t = (e) => !!e && e.kind === `space`,
  n = (n) => (t(n) ? e : 10),
  r = (e) => (t(e) ? 100 : 10);
function i(e, n) {
  return t(e) || Number(n) > 250;
}
var a = `past $250, we set up a call to talk about what you want.`,
  o = `the house's first year`,
  s = `six months`,
  c = [
    {
      id: `name`,
      level: `all`,
      label: `your name on it for a year`,
      line: `your name and logo in the house for its first year`,
    },
    { id: `party`, level: `all`, label: `housewarming logo`, line: `your logo at the housewarming party` },
    {
      id: `events`,
      level: `all`,
      label: `event invites`,
      line: `invites to arrayah's open events, and to some of the private ones`,
    },
    {
      id: `news`,
      level: `all`,
      label: `newsletter`,
      line: `the sponsors' newsletter, with private news and announcements`,
    },
    {
      id: `talent`,
      level: `room`,
      label: `talent access`,
      line: `talent access: a personal invite to every private showcase and roundtable`,
    },
    {
      id: `scout`,
      level: `room`,
      label: `scouting partner`,
      line: `scouting partner: you are listed as a partner on arrayah's site, and we actively look for users, hires or founders for you`,
    },
  ],
  l = c.filter((e) => e.level === `all`),
  u = c.filter((e) => e.level === `room`),
  d = {
    all: `your name and logo in the house for its first year: a plaque on a thing, or the room takes your name`,
    thing: `a plaque on it with your name and logo, for the house's first year`,
    space: `the room takes your name for the house's first year, with a poster and a banner in it`,
  },
  f = `a tech product or platform? we put your product in front of the residency cohorts as well.`,
  p = `a plaque for a year, plus the housewarming, event invites and the newsletter.`,
  m = {
    thing: `plus the housewarming, the events and the newsletter`,
    space: `plus talent access and a scouting partner for six months`,
  };
function h(e) {
  let n = e && e.kind === `all` ? `all` : t(e) ? `space` : `thing`,
    r = l.map((e) => (e.id === `name` ? { ...e, line: d[n] } : e));
  return n === `thing` ? r : [...r, ...u];
}
function g(e) {
  return `$` + Math.round(Number(e) || 0).toLocaleString(`en-AU`);
}
function _(e) {
  return (
    (e || `?`)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((e) => e[0] || ``)
      .join(``)
      .toUpperCase() || `?`
  );
}
function v(e) {
  let t = Math.max(0, Math.floor(e / 1e3));
  return {
    days: Math.floor(t / 86400),
    hours: Math.floor((t % 86400) / 3600),
    mins: Math.floor((t % 3600) / 60),
    secs: t % 60,
  };
}
function y(e) {
  if (!e) return ``;
  let t = new Date(e);
  return Number.isNaN(t.getTime())
    ? ``
    : t.toLocaleDateString(`en-AU`, { day: `numeric`, month: `long`, year: `numeric` });
}
function b(e) {
  if (!e) return !1;
  let t = new Date(e).getTime();
  return !Number.isNaN(t) && Date.now() > t;
}
function x(e, t) {
  return t ? t.amount + r(e) : Math.max(Number(e.min_bid) || 0, n(e));
}
export {
  r as _,
  x as a,
  f as c,
  o as d,
  a as f,
  h as g,
  i as h,
  g as i,
  s as l,
  t as m,
  _ as n,
  v as o,
  p,
  b as r,
  m as s,
  y as t,
  e as u,
};
