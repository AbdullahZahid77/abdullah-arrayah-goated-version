var e = (e) => Math.round(e * 1e4) / 1e4;
async function t({ scene: t, lights: n, KF: r, TOD: i }) {
  t.updateMatrixWorld(!0);
  let a = new Map(),
    o = new Map(),
    s = new Map(),
    c = [],
    l = (e) => {
      for (let t = e; t; t = t.parent) if (t.userData && t.userData.part) return t.userData.part;
      return `misc`;
    },
    u = (e) => {
      for (let t = e; t; t = t.parent) if (t.userData && t.userData.skipDump) return !0;
      return !1;
    },
    d = (e) =>
      !e || !e.image || !e.image.toDataURL
        ? null
        : (s.has(e.uuid) ||
            s.set(e.uuid, {
              name: `img_` + String(s.size).padStart(3, `0`) + (e.name ? `_` + e.name : ``),
              tex: e,
            }),
          s.get(e.uuid).name),
    f = (e) => `#` + e.getHexString(),
    p = (t) => {
      if (o.has(t.uuid)) return o.get(t.uuid).id;
      let n = t.map && t.map.wrapS === 1e3,
        r = {
          id: o.size,
          name: t.name || (n && t.map.name) || ``,
          kind: t.isShaderMaterial ? `shader` : t.isMeshBasicMaterial ? `unlit` : `pbr`,
          color: t.color ? f(t.color) : `#ffffff`,
          glow: t.isMeshBasicMaterial && t.color ? e(Math.max(t.color.r, t.color.g, t.color.b)) : 0,
          rough: t.roughness ?? 1,
          metal: t.metalness ?? 0,
          opacity: t.opacity ?? 1,
          transparent: !!t.transparent || (t.alphaTest || 0) > 0,
          emissive: t.emissiveMap ? e(t.emissiveIntensity || 0) : 0,
          double: t.side === 2,
          map: t.map ? d(t.map) : null,
          tiling: n,
          repeat: t.map ? [e(t.map.repeat.x), e(t.map.repeat.y)] : null,
        };
      return (o.set(t.uuid, r), r.id);
    },
    m = (t) => {
      if (a.has(t.uuid)) return a.get(t.uuid).id;
      let n = Array.from(t.attributes.position.array, e),
        r = t.attributes.uv ? Array.from(t.attributes.uv.array, e) : null,
        i = t.index ? Array.from(t.index.array) : null,
        o = { id: a.size, type: t.type, pos: n, uv: r, idx: i };
      return (a.set(t.uuid, o), o.id);
    };
  t.traverse((t) => {
    !t.isMesh ||
      u(t) ||
      Array.isArray(t.material) ||
      c.push({
        g: m(t.geometry),
        m: p(t.material),
        part: l(t),
        w: Array.from(t.matrixWorld.elements, e),
        n: t.material.name || ``,
      });
  });
  let h = (e, t, n = `application/json`) =>
    fetch(`http://localhost:5207/save?name=` + encodeURIComponent(e), {
      method: `POST`,
      headers: { "content-type": n },
      body: t,
    });
  for (let { name: e, tex: t } of s.values())
    await h(e + `.png.b64`, t.image.toDataURL(`image/png`), `text/plain`);
  (await h(
    `scene.json`,
    JSON.stringify({
      note: `three.js space: metres, x east, y up, z south, origin at the north-west corner of the house`,
      geometries: [...a.values()],
      materials: [...o.values()],
      objects: c,
      lights: n,
      KF: r,
      TOD: i,
    }),
  ),
    await h(
      `done.txt`,
      `objects ${c.length} geometries ${a.size} materials ${o.size} images ${s.size}`,
      `text/plain`,
    ),
    console.log(`dumped`, c.length, a.size, o.size, s.size));
}
export { t as dumpScene };
