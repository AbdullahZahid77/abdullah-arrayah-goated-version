import { I as e, V as t, W as n, f as r, i, r as a } from "./createServerFn-B12sKbEx.js";
var o = `__root__`,
  s = n(t(), 1),
  c = s.createContext(void 0),
  l = s.createContext(void 0),
  u = {};
function d(t, n) {
  let r = s.useRef();
  return (i) => {
    let a = t?.select ? t.select(i) : i;
    return (t?.structuralSharing ?? n.options.defaultStructuralSharing) ? (r.current = e(r.current, a)) : a;
  };
}
function f(e) {
  let t = i(),
    n = s.useContext(e.from ? l : c),
    o = e.from ?? n,
    f = t.stores.getMatchStore(o),
    p = d(e, t),
    m = a(f, (e) => (e ? p(e) : u));
  if (m !== u) return m;
  (e.shouldThrow ?? !0) && r();
}
export { c as n, o as r, f as t };
