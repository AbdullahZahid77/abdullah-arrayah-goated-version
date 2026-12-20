import { L as e, V as t, W as n, i as r } from "./createServerFn-B12sKbEx.js";
var i = n(t(), 1);
function a(t) {
  let n = r();
  return i.useCallback(
    async (...r) => {
      try {
        let n = await t(...r);
        if (e(n)) throw n;
        return n;
      } catch (t) {
        if (e(t))
          return (
            (t.options._fromLocation = n.stores.location.get()),
            n.navigate(n.resolveRedirect(t).options)
          );
        throw t;
      }
    },
    [n, t],
  );
}
export { a as t };
