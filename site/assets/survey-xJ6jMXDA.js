import { n as e, r as t, t as n } from "./scene-BjpkfWbE.js";
var r = 1440,
  i = 900,
  a = 0.62,
  o = (e) => Math.round(e * 100) / 100,
  s = (e) => [o(e.x), o(e.y), o(e.z)];
async function c({ scene: c, rooms: l, items: u, hiddenFor: d, poseFor: f, only: p }) {
  let m = new e(),
    h = new t(),
    g = new n(52, r / i, 0.08, 2600),
    _ = { rooms: {}, cine: {}, report: [] },
    v = () => new Promise((e) => setTimeout(e, 0));
  function y(e) {
    let t = new Set(d(e)),
      n = [];
    return (
      c.traverse((e) => {
        if (!e.isMesh || e.isSprite || e.userData.skipDump) return;
        let r = e.material;
        if (!(!r || Array.isArray(r) || r.transparent || r.opacity < 1 || r.side === 1)) {
          for (let n = e; n; n = n.parent) if (t.has(n)) return;
          n.push(e);
        }
      }),
      n
    );
  }
  function b(e, t, n, r) {
    let i = t.distanceTo(n);
    return (
      i <= r ||
      (m.set(t, h.copy(n).sub(t).normalize()),
      (m.near = 0.05),
      (m.far = i - r),
      m.intersectObjects(e, !1).length === 0)
    );
  }
  let x = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
    [0, 1, 0],
    [0, -1, 0],
  ].map((e) => new t(...e));
  function S(e, t, n = 0.4) {
    ((m.near = 0), (m.far = n));
    for (let n of x) if ((m.set(t, n), m.intersectObjects(e, !1).length)) return !1;
    return !0;
  }
  let C = new t();
  function w(e, t, n, r = 1.7) {
    let i = Math.hypot(n.x - t.x, n.z - t.z),
      a = Math.atan2(n.x - t.x, n.z - t.z);
    ((m.near = 0), (m.far = Math.max(0.3, Math.min(r, i - 0.9))));
    for (let n of [-0.42, -0.2, 0, 0.2, 0.42])
      for (let r of [0, -0.4])
        if (
          (m.set(C.set(t.x, t.y + r, t.z), h.set(Math.sin(a + n), 0, Math.cos(a + n))),
          m.intersectObjects(e, !1).length)
        )
          return !1;
    return !0;
  }
  for (let e of l) {
    if (p && !p.includes(e.id)) continue;
    await v();
    let n = y(e),
      [i, c, l, d, , m] = e.box,
      h = new t((i + d) / 2, c + 0.9, (l + m) / 2),
      x = Math.max(d - i, m - l),
      C = e.level !== `out`,
      T = u.filter((t) => t.kind === `thing` && t.room_key === e.id),
      E = (e) => {
        let n = new t();
        return (
          e.x - i < 0.7 && (n.x += 1),
          d - e.x < 0.7 && --n.x,
          e.z - l < 0.7 && (n.z += 1),
          m - e.z < 0.7 && --n.z,
          n.lengthSq() ? n.normalize() : null
        );
      },
      D = (e, t, r = 0.9) => {
        let i = C ? E(t) : null;
        return i && ((e.x - t.x) * i.x + (e.z - t.z) * i.z) / (Math.hypot(e.x - t.x, e.z - t.z) || 1) < -0.3
          ? !1
          : b(n, e, t, r);
      },
      O = (e, t) => e.x > i + t && e.x < d - t && e.z > l + t && e.z < m - t,
      k = T.map((e) => ({ key: e.key, name: e.name, v: new t(...e.p) })),
      A = [0.25, 0.75].flatMap((e) =>
        [0.25, 0.75].map((n) => new t(i + (d - i) * e, c + 0.5, l + (m - l) * n)),
      ),
      j = [
        [i, l],
        [d, l],
        [i, m],
        [d, m],
      ].map(([e, n]) => new t(e, c, n)),
      M = new t(),
      N = new t(),
      P = new t(),
      F = (t, n, i) => {
        (f(e, t, n, i, M, N),
          g.position.copy(M),
          g.lookAt(N),
          g.updateMatrixWorld(),
          g.matrixWorldInverse.copy(g.matrixWorld).invert());
        let a = (1052 / r) * 0.9;
        for (let e of [...j, ...k.map((e) => e.v)])
          if ((P.copy(e).project(g), P.z > 1 || Math.abs(P.x) > a || P.y > 0.74 || P.y < -0.84)) return !1;
        return !0;
      },
      I = null;
    for (let t of [0.85, 0.98, 0.7, 1.12, 0.56]) {
      for (let r = 0; r < 24; r++) {
        let i = a + (r / 24) * Math.PI * 2,
          o = 0.4;
        for (; o < 3 && !F(i, t, o);) o += 0.05;
        f(e, i, t, o, M, N);
        let s = k.filter((e) => D(M, e.v)),
          c =
            s.length * 2 +
            +!!b(n, M, h, 0.5) +
            A.filter((e) => b(n, M, e, 0.4)).length * 0.5 -
            Math.abs(t - 0.85) * 0.6 -
            Math.min(r, 24 - r) * 0.015 -
            o * 0.2;
        (!I || c > I.score) && (I = { az: i, el: t, rk: o, score: c, seen: s.map((e) => e.key) });
      }
      await v();
    }
    let L = k.filter((e) => !I.seen.includes(e.key)).map((e) => e.key);
    ((_.rooms[e.id] = { az: o(I.az), el: I.el, rk: o(I.rk) }),
      _.report.push({ room: e.id, view: _.rooms[e.id], blocked: L }));
    let R = c + 1.55,
      z = [];
    if (C)
      for (let e = 0; e <= 6; e++)
        for (let n = 0; n <= 6; n++)
          z.push(new t(i + 0.5 + ((d - i - 1) * e) / 6, R, l + 0.5 + ((m - l - 1) * n) / 6));
    let B = z.filter((e) => S(n, e)),
      V = [{ key: e.id + `.space`, v: h.clone().setY(c + 1), space: !0 }, ...k];
    for (let e of V) {
      await v();
      let r = {},
        i = B;
      if (!C) {
        i = [];
        for (let r of [7, 5, 3.5])
          for (let a = 0; a < 16; a++) {
            let o = (a / 16) * Math.PI * 2,
              s = new t(e.v.x + Math.sin(o) * r, c + 1.7, e.v.z + Math.cos(o) * r);
            S(n, s) && i.push(s);
          }
      }
      let a = null;
      for (let t of i) {
        let r = Math.hypot(t.x - e.v.x, t.z - e.v.z);
        if (r < (e.space ? 1.6 : 2) || r > 7.5 || !D(t, e.v, e.space ? 0.4 : 0.9) || !w(n, t, e.v)) continue;
        let i = r + (e.space ? A.filter((e) => b(n, t, e, 0.4)).length : 0);
        (!a || i > a.sc) && (a = { p: t, sc: i });
      }
      if (a) {
        let i = new t(-(e.v.z - a.p.z), 0, e.v.x - a.p.x).normalize(),
          o = a.p.clone().addScaledVector(i, -0.45),
          c = a.p.clone().addScaledVector(i, 0.45),
          l = (t) => (!C || O(t, 0.3)) && S(n, t, 0.3) && D(t, e.v, e.space ? 0.4 : 0.9) && w(n, t, e.v);
        ((l(o) && l(c)) || ((o = a.p.clone()), (c = a.p.clone().lerp(e.v, 0.12).setY(R))),
          (r.in = { p0: s(o), p1: s(c), l: s(e.v) }));
      }
      let l = e.space
        ? [
            [x * 0.5 + 3.2, 0.55 * (x * 0.5 + 3.2) + 1.2],
            [x * 0.5 + 4.5, 0.8 * (x * 0.5 + 4.5)],
          ]
        : C
          ? [
              [3.1, 0.8],
              [3.7, 1.1],
              [2.5, 0.7],
              [4.3, 1.5],
              [2, 0.75],
              [3.2, 2.2],
              [2.4, 1.6],
            ]
          : [
              [5.2, 1.6],
              [6.5, 2.2],
              [4.2, 1.3],
              [8, 3.2],
              [3.2, 1.2],
            ];
      for (let [i, a] of l) {
        let c = [];
        for (let r = 0; r < 24; r++) {
          let o = (r / 24) * Math.PI * 2,
            s = new t(e.v.x + Math.sin(o) * i, e.v.y + a, e.v.z + Math.cos(o) * i);
          c.push(
            (e.space || !C || O(s, 0.25)) &&
              S(n, s, 0.3) &&
              D(s, e.v, e.space ? 0.4 : 0.9) &&
              (e.space || w(n, s, e.v, 1.2)) &&
              (!e.space || k.filter((e) => D(s, e.v)).length >= Math.ceil(k.length / 2)),
          );
        }
        let l = null;
        for (let e = 0; e < 24; e++) {
          if (!c[e] || c[(e + 24 - 1) % 24]) continue;
          let t = 1;
          for (; t < 24 && c[(e + t) % 24];) t++;
          (!l || t > l.n) && (l = { s: e, n: t });
        }
        if ((!l && c.every(Boolean) && (l = { s: 0, n: 24 }), l && l.n >= 3)) {
          let t = (Math.PI * 2) / 24,
            n = (l.s + (l.n - 1) / 2) * t,
            c = Math.min(0.5, ((l.n - 1) * t) / 2);
          r.hero = { c: s(e.v), r: o(i), y: o(e.v.y + a), a0: o(n - c), a1: o(n + c) };
          break;
        }
      }
      ((r.in && r.hero) ||
        _.report.push({ item: e.key, missing: [!r.in && `inside`, !r.hero && `hero`].filter(Boolean) }),
        (_.cine[e.key] = r));
    }
  }
  return _;
}
export { c as survey };
