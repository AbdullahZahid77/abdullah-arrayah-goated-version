var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)), t.exports),
  s = (e, n) => {
    let r = {};
    for (var i in e) t(r, i, { get: e[i], enumerable: !0 });
    return (n || t(r, Symbol.toStringTag, { value: `Module` }), r);
  },
  c = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, { get: ((e) => i[e]).bind(null, d), enumerable: !(s = n(i, d)) || s.enumerable }));
    return e;
  },
  l = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    c(
      r || !n || !n.__esModule || !a.call(n, `default`) ? t(o, `default`, { value: n, enumerable: !0 }) : o,
      n,
    )
  ),
  u = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.iterator;
    function ee(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (p && e[p]) || e[`@@iterator`]), typeof e == `function` ? e : null);
    }
    var te = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      m = Object.assign,
      ne = {};
    function h(e, t, n) {
      ((this.props = e), (this.context = t), (this.refs = ne), (this.updater = n || te));
    }
    ((h.prototype.isReactComponent = {}),
      (h.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (h.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function g() {}
    g.prototype = h.prototype;
    function _(e, t, n) {
      ((this.props = e), (this.context = t), (this.refs = ne), (this.updater = n || te));
    }
    var v = (_.prototype = new g());
    ((v.constructor = _), m(v, h.prototype), (v.isPureReactComponent = !0));
    var re = Array.isArray;
    function y() {}
    var b = { H: null, A: null, T: null, S: null },
      ie = Object.prototype.hasOwnProperty;
    function ae(e, n, r) {
      var i = r.ref;
      return { $$typeof: t, type: e, key: n, ref: i === void 0 ? null : i, props: r };
    }
    function x(e, t) {
      return ae(e.type, t, e.props);
    }
    function S(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function C(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var oe = /\/+/g;
    function w(e, t) {
      return typeof e == `object` && e && e.key != null ? C(`` + e.key) : t.toString(36);
    }
    function se(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(y, y)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` && ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` && ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function T(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), T(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + w(e, 0) : a),
          re(o)
            ? ((i = ``),
              c != null && (i = c.replace(oe, `$&/`) + `/`),
              T(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (S(o) &&
                (o = x(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key) ? `` : (`` + o.key).replace(oe, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (re(e)) for (var u = 0; u < e.length; u++) ((a = e[u]), (s = l + w(a, u)), (c += T(a, r, i, s, o)));
      else if (((u = ee(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done;)
          ((a = a.value), (s = l + w(a, u++)), (c += T(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return T(se(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function E(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        T(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function ce(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (t) {
              (e._status === 0 || e._status === -1) && ((e._status = 1), (e._result = t));
            },
            function (t) {
              (e._status === 0 || e._status === -1) && ((e._status = 2), (e._result = t));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var D =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (typeof process == `object` && typeof process.emit == `function`) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      O = {
        map: E,
        forEach: function (e, t, n) {
          E(
            e,
            function () {
              t.apply(this, arguments);
            },
            n,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            E(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            E(e, function (e) {
              return e;
            }) || []
          );
        },
        only: function (e) {
          if (!S(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
          return e;
        },
      };
    ((e.Activity = f),
      (e.Children = O),
      (e.Component = h),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = _),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = b),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return b.H.useMemoCache(e);
        },
      }),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null) throw Error(`The argument must be a React element, but you passed ` + e + `.`);
        var r = m({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !ie.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return ae(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            ie.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps) for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return ae(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = S),
      (e.lazy = function (e) {
        return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: ce };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = function (e) {
        var t = b.T,
          n = {};
        b.T = n;
        try {
          var r = e(),
            i = b.S;
          (i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(y, D));
        } catch (e) {
          D(e);
        } finally {
          (t !== null && n.types !== null && (t.types = n.types), (b.T = t));
        }
      }),
      (e.unstable_useCacheRefresh = function () {
        return b.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return b.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return b.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return b.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return b.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return b.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return b.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return b.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return b.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return b.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return b.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return b.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return b.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return b.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return b.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return b.H.useRef(e);
      }),
      (e.useState = function (e) {
        return b.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return b.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return b.H.useTransition();
      }),
      (e.version = `19.2.8`));
  }),
  d = o((e, t) => {
    t.exports = u();
  }),
  f = `__TSS_CONTEXT`,
  p = Symbol.for(`TSS_SERVER_FUNCTION`),
  ee = Symbol.for(`TSS_SERVER_FUNCTION_FACTORY`),
  te = `application/x-tss-framed`;
`${te}`;
var m = () => window.__TSS_START_OPTIONS__;
function ne(e) {
  return e?.isNotFound === !0;
}
function h(e) {
  e.statusCode = e.statusCode || e.code || 307;
  let t = new Headers(e.headers);
  e.href && t.get(`Location`) === null && t.set(`Location`, e.href);
  let n = new Response(null, { status: e.statusCode, headers: t });
  if (((n.options = e), e.throw)) throw n;
  return n;
}
function g(e) {
  return e instanceof Response && !!e.options;
}
function _(e) {
  if (typeof e == `object` && e && e.isSerializedRedirect) return h(e);
}
function v(e) {
  return e[e.length - 1];
}
function re(e, t) {
  return typeof e == `function` ? e(t) : e;
}
var y = Object.prototype.hasOwnProperty;
function b(e) {
  for (let t in e) if (y.call(e, t)) return !0;
  return !1;
}
var ie = () => Object.create(null),
  ae = (e, t) => x(e, t, !0);
function x(e, t, n, r = 0) {
  if (e === t) return e;
  if (r++ > 500) return t;
  let i = Array.isArray(e) && Array.isArray(t);
  if (!i && !(S(e) && S(t))) return t;
  let a = Object.keys(e),
    o = a.length,
    s = Object.keys(t),
    c = s.length;
  if (
    i
      ? o !== e.length || c !== t.length || (o && v(a) !== `${o - 1}`) || (c && v(s) !== `${c - 1}`)
      : o !== Object.getOwnPropertyNames(e).length ||
        c !== Object.getOwnPropertyNames(t).length ||
        Object.getOwnPropertySymbols(t).length
  )
    return t;
  let l = 0,
    u,
    d,
    f;
  if (i) {
    for (
      ;
      l < c &&
      ((f = l),
      (d = e[f]),
      (u = t[f]),
      (u = d === u ? d : typeof d == `object` ? x(d, u, n, r) : u),
      u === d);
      l++
    );
    if (l === c && o === c) return e;
  } else {
    let i = o === c,
      p = !0;
    for (; l < c; l++) {
      ((f = s[l]), (d = e[f]));
      let o = t[f];
      ((u = d === o ? d : typeof d == `object` ? x(d, o, n, r) : o),
        (i &&= u === d && (a[l] === f || y.call(e, f))),
        (p &&= Object.is(u, o)),
        (a[l] = u));
    }
    if (i) return Object.getOwnPropertySymbols(e).length ? t : e;
    if (p) return t;
  }
  let p = i ? s.fill(0) : n ? ie() : {};
  for (let o = 0; o < c; o++)
    ((f = i ? o : s[o]),
      i
        ? ((d = e[f]),
          o > l && ((u = t[f]), (u = d === u ? d : typeof d == `object` ? x(d, u, n, r) : u)),
          (p[f] = o < l ? d : u))
        : (p[f] = a[o]));
  return p;
}
function S(e) {
  return !e || typeof e != `object` ? !1 : (Object.getPrototypeOf(e)?.constructor ?? Object) === Object;
}
function C(e, t, n, r) {
  if (e === t) return !0;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (let i = 0, a = e.length; i < a; i++) {
      let a = e[i],
        o = t[i];
      if (a !== o && !C(a, o, n, r)) return !1;
    }
    return !0;
  }
  if (S(e) && S(t)) {
    if (n) {
      for (let i in t) if ((r || t[i] !== void 0) && !C(e[i], t[i], n, r)) return !1;
      return !0;
    }
    let i = 0;
    if (r) i = Object.keys(e).length;
    else for (let t in e) e[t] !== void 0 && i++;
    for (let a in t) if ((r || t[a] !== void 0) && (i-- === 0 || !C(e[a], t[a], n, r))) return !1;
    return i === 0;
  }
  return !1;
}
function oe(e) {
  return typeof e?.message == `string`
    ? e.message.startsWith(`Failed to fetch dynamically imported module`) ||
        e.message.startsWith(`error loading dynamically imported module`) ||
        e.message.startsWith(`Importing a module script failed`)
    : !1;
}
var w = /[\x00-\x1f\x7f"<>`{}]/g;
function se(e) {
  return e.replace(w, (e) => `%` + e.charCodeAt(0).toString(16).toUpperCase().padStart(2, `0`));
}
function T(e) {
  let t;
  try {
    t = decodeURI(e);
  } catch {
    t = e.replaceAll(/%[0-9A-F]{2}/gi, (e) => {
      try {
        return decodeURI(e);
      } catch {
        return e;
      }
    });
  }
  return se(t);
}
var E = [`http:`, `https:`, `mailto:`, `tel:`];
function ce(e) {
  if (e[0] !== `/` && e.includes(`:`))
    return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i
      .exec(e)?.[1]
      ?.replace(/[\t\n\r]/g, ``)
      .toLowerCase();
}
var D = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
function O(e, t) {
  if (!e) return !1;
  if (D.test(e)) return !0;
  let n = ce(e);
  return n ? !t.has(n) : !1;
}
var le = { "&": `\\u0026`, ">": `\\u003e`, "<": `\\u003c`, "\u2028": `\\u2028`, "\u2029": `\\u2029` },
  k = /[&><\u2028\u2029]/g;
function A(e) {
  return e.replace(k, (e) => le[e]);
}
function ue(e) {
  if (!e) return e;
  let t = e;
  if (/[%\\\x00-\x1f\x7f]/.test(e)) {
    let n = /%25|%5C/gi,
      r = 0,
      i;
    for (t = ``; (i = n.exec(e)) !== null;) ((t += T(e.slice(r, i.index)) + i[0]), (r = n.lastIndex));
    t += T(r ? e.slice(r) : e);
  }
  return t;
}
function de(e) {
  return /[\s\u0080-\uFFFF]/.test(e) ? e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : e;
}
function fe(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function pe(e) {
  return e.replace(/\/{2,}/g, `/`);
}
function me(e) {
  return e === `/` ? e : e.replace(/^\/+/, ``);
}
function he(e) {
  let t = e.length;
  return t > 1 && e[t - 1] === `/` ? e.replace(/\/+$/, ``) : e;
}
function ge(e) {
  return he(me(e));
}
function _e(e, t) {
  return e?.endsWith(`/`) && e !== `/` && e !== `${t}/` ? e.slice(0, -1) : e;
}
function ve(e, t, n = `never`, r) {
  if ((t.includes(`//`) && (t = pe(t)), t.startsWith(`/`)))
    return t.length === 1 || n === `preserve`
      ? t
      : n === `always`
        ? t.endsWith(`/`)
          ? t
          : `${t}/`
        : t.endsWith(`/`)
          ? t.slice(0, -1)
          : t;
  let i = t === `.`,
    a;
  if (r) {
    a = i ? e : e + `\0` + t;
    let n = r.get(a);
    if (n) return n;
  }
  let o;
  if (i) o = e.split(`/`);
  else {
    for (e.includes(`//`) && (e = pe(e)), o = e.split(`/`); o.length > 1 && v(o) === ``;) o.pop();
    let n = t.split(`/`);
    for (let e = 0, t = n.length; e < t; e++) {
      let r = n[e];
      r === ``
        ? e
          ? e === t - 1 && o.push(r)
          : (o = [r])
        : r === `..`
          ? o.length > 1
            ? o.pop()
            : (o = [``])
          : r === `.` || o.push(r);
    }
  }
  o.length > 1 && (v(o) === `` ? n === `never` && o.pop() : n === `always` && o.push(``));
  let s = o.join(`/`),
    c = (i ? pe(s) : s) || `/`;
  return (a && r && r.set(a, c), c);
}
function ye(e) {
  let t = new Map(e.map((e) => [encodeURIComponent(e), e])),
    n = new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g, `\\$&`), `g`);
  return (e) => e.replace(n, (e) => t.get(e) ?? e);
}
function be(e) {
  return e == null || e === ``;
}
function xe(e, t, n) {
  if (typeof t != `string`) return `` + (t ?? void 0);
  let r = e === `_splat`;
  if (r && (!t || /^[a-zA-Z0-9\-._~!/]*$/.test(t))) return t;
  let i = encodeURIComponent(t);
  return (r && (i = i.replaceAll(`%2F`, `/`)), n ? n(i) : i);
}
function Se(e, t, n, r, i) {
  let a = e.endsWith(`/`) ? `/` : ``,
    o = ``;
  for (let e of t) {
    if (typeof e == `string`) {
      o += e;
      continue;
    }
    let [t, s, c, l] = e,
      u = t === 2,
      d = u && l !== void 0 ? l + a : l,
      f = n[s];
    if (t !== 3 || f != null) {
      if ((i && ((i[s] = f), u && (i[`*`] = f)), u && be(f))) {
        if (c === `/` && !d) continue;
        f = ``;
      }
      o += c + xe(s, f, r) + (d || ``);
    }
  }
  return o + a || `/`;
}
function Ce() {
  throw Error(`Invariant failed`);
}
function we(e, t = String) {
  let n;
  for (let r in e) {
    let i = e[r];
    i !== void 0 && (n ||= new URLSearchParams()).set(r, t(i));
  }
  return n ? n.toString() : ``;
}
function Te(e) {
  return e ? (e === `false` ? !1 : e === `true` ? !0 : e * 0 == 0 && +e + `` === e ? +e : e) : ``;
}
function Ee(e) {
  let t = new URLSearchParams(e),
    n = Object.create(null);
  for (let [e, r] of t.entries()) {
    let t = n[e];
    t == null ? (n[e] = Te(r)) : Array.isArray(t) ? t.push(Te(r)) : (n[e] = [t, Te(r)]);
  }
  return n;
}
var j = Symbol.asyncIterator,
  De = Symbol.hasInstance,
  M = Symbol.isConcatSpreadable,
  N = Symbol.iterator,
  Oe = Symbol.match,
  ke = Symbol.matchAll,
  Ae = Symbol.replace,
  je = Symbol.search,
  Me = Symbol.species,
  Ne = Symbol.split,
  Pe = Symbol.toPrimitive,
  P = Symbol.toStringTag,
  Fe = Symbol.unscopables,
  Ie = {
    [j]: 0,
    [De]: 1,
    [M]: 2,
    [N]: 3,
    [Oe]: 4,
    [ke]: 5,
    [Ae]: 6,
    [je]: 7,
    [Me]: 8,
    [Ne]: 9,
    [Pe]: 10,
    [P]: 11,
    [Fe]: 12,
  },
  Le = { 0: j, 1: De, 2: M, 3: N, 4: Oe, 5: ke, 6: Ae, 7: je, 8: Me, 9: Ne, 10: Pe, 11: P, 12: Fe },
  Re = { 2: !0, 3: !1, 1: void 0, 0: null, 4: -0, 5: 1 / 0, 6: -1 / 0, 7: NaN },
  ze = {
    0: `Error`,
    1: `EvalError`,
    2: `RangeError`,
    3: `ReferenceError`,
    4: `SyntaxError`,
    5: `TypeError`,
    6: `URIError`,
  },
  Be = {
    0: Error,
    1: EvalError,
    2: RangeError,
    3: ReferenceError,
    4: SyntaxError,
    5: TypeError,
    6: URIError,
  };
function F(e, t, n, r, i, a, o, s, c, l, u, d) {
  return { t: e, i: t, s: n, c: r, m: i, p: a, e: o, a: s, f: c, b: l, o: u, l: d };
}
function I(e) {
  return F(2, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
var Ve = I(2),
  He = I(3),
  Ue = I(1),
  We = I(0),
  Ge = I(4),
  Ke = I(5),
  qe = I(6),
  Je = I(7),
  Ye = 64,
  Xe = /[\x00-\x07\x0b\x0e-\x1f<\u2028\u2029\ud800-\udfff]/;
function Ze(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `\b`:
      return `\\b`;
    case `	`:
      return `\\t`;
    case `\f`:
      return `\\f`;
    case `<`:
      return `\\x3C`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return;
  }
}
function L(e) {
  if (e.length >= Ye && !Xe.test(e)) return JSON.stringify(e).slice(1, -1);
  let t = ``,
    n = 0,
    r;
  for (let i = 0, a = e.length; i < a; i++) ((r = Ze(e[i])), r && ((t += e.slice(n, i) + r), (n = i + 1)));
  return (n === 0 ? (t = e) : (t += e.slice(n)), t);
}
function Qe(e) {
  switch (e) {
    case `\\\\`:
      return `\\`;
    case `\\"`:
      return `"`;
    case `\\n`:
      return `
`;
    case `\\r`:
      return `\r`;
    case `\\b`:
      return `\b`;
    case `\\t`:
      return `	`;
    case `\\f`:
      return `\f`;
    case `\\x3C`:
      return `<`;
    case `\\u2028`:
      return `\u2028`;
    case `\\u2029`:
      return `\u2029`;
    default:
      return e;
  }
}
function R(e) {
  return typeof e == `string` && !e.includes(`\\`)
    ? e
    : e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, Qe);
}
var { toString: $e } = Object.prototype,
  et = { parsing: 1, serialization: 2, deserialization: 3 };
function tt(e) {
  return `Seroval Error (step: ${et[e]})`;
}
var nt = (e, t) => tt(e),
  rt = class extends Error {
    constructor(e, t) {
      (super(nt(e, t)), (this.cause = t));
    }
  },
  it = class extends rt {
    constructor(e) {
      super(`parsing`, e);
    }
  },
  at = class extends rt {
    constructor(e) {
      super(`deserialization`, e);
    }
  };
function z(e) {
  return `Seroval Error (specific: ${e})`;
}
var B = class extends Error {
    constructor(e) {
      (super(z(1)), (this.value = e));
    }
  },
  ot = class extends Error {
    constructor(e) {
      super(z(2));
    }
  },
  st = class extends Error {
    constructor(e) {
      super(z(3));
    }
  },
  ct = class extends Error {
    constructor(e) {
      super(z(4));
    }
  },
  lt = class extends Error {
    constructor(e) {
      (super(z(5)), (this.value = e));
    }
  },
  ut = class extends Error {
    constructor(e) {
      super(z(6));
    }
  },
  dt = class extends Error {
    constructor(e) {
      super(z(7));
    }
  },
  V = class extends Error {
    constructor(e) {
      super(z(8));
    }
  },
  ft = class extends Error {
    constructor(e) {
      super(z(9));
    }
  },
  pt = `__SEROVAL_REFS__`,
  mt = new Map(),
  H = new Map();
function ht(e) {
  return mt.has(e);
}
function gt(e) {
  return H.has(e);
}
function _t(e) {
  if (ht(e)) return mt.get(e);
  throw new lt(e);
}
function vt(e) {
  if (gt(e)) return H.get(e);
  throw new ut(e);
}
typeof globalThis < `u`
  ? Object.defineProperty(globalThis, pt, { value: H, configurable: !0, writable: !1, enumerable: !1 })
  : typeof window < `u`
    ? Object.defineProperty(window, pt, { value: H, configurable: !0, writable: !1, enumerable: !1 })
    : typeof self < `u`
      ? Object.defineProperty(self, pt, { value: H, configurable: !0, writable: !1, enumerable: !1 })
      : typeof global < `u` &&
        Object.defineProperty(global, pt, { value: H, configurable: !0, writable: !1, enumerable: !1 });
function yt(e) {
  return e instanceof EvalError
    ? 1
    : e instanceof RangeError
      ? 2
      : e instanceof ReferenceError
        ? 3
        : e instanceof SyntaxError
          ? 4
          : e instanceof TypeError
            ? 5
            : e instanceof URIError
              ? 6
              : 0;
}
function bt(e) {
  let t = ze[yt(e)];
  return e.name === t ? (e.constructor.name === t ? {} : { name: e.constructor.name }) : { name: e.name };
}
function xt(e, t) {
  let n = bt(e),
    r = Object.getOwnPropertyNames(e);
  for (let i = 0, a = r.length, o; i < a; i++)
    ((o = r[i]),
      o !== `name` &&
        o !== `message` &&
        (o === `stack` ? t & 4 && ((n ||= {}), (n[o] = e[o])) : ((n ||= {}), (n[o] = e[o]))));
  return n;
}
function St(e) {
  return Object.isFrozen(e) ? 3 : Object.isSealed(e) ? 2 : +!Object.isExtensible(e);
}
function Ct(e) {
  switch (e) {
    case `Int8Array`:
      return Int8Array;
    case `Int16Array`:
      return Int16Array;
    case `Int32Array`:
      return Int32Array;
    case `Uint8Array`:
      return Uint8Array;
    case `Uint16Array`:
      return Uint16Array;
    case `Uint32Array`:
      return Uint32Array;
    case `Uint8ClampedArray`:
      return Uint8ClampedArray;
    case `Float32Array`:
      return Float32Array;
    case `Float64Array`:
      return Float64Array;
    case `BigInt64Array`:
      return BigInt64Array;
    case `BigUint64Array`:
      return BigUint64Array;
    default:
      throw new dt(e);
  }
}
var wt;
function Tt(e) {
  return (
    (wt ||= Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(Int8Array.prototype),
      Symbol.toStringTag,
    ).get),
    wt.call(e)
  );
}
function Et(e) {
  switch (e) {
    case 1 / 0:
      return Ke;
    case -1 / 0:
      return qe;
  }
  return e === e
    ? Object.is(e, -0)
      ? Ge
      : F(0, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0)
    : Je;
}
function Dt(e) {
  return F(1, void 0, L(e), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Ot(e) {
  return F(3, void 0, `` + e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function kt(e) {
  return F(4, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function At(e, t) {
  let n = t.valueOf();
  return F(
    5,
    e,
    n === n ? t.toISOString() : ``,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function U(e, t, n) {
  return F(36, e, n.toString(), t, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function jt(e, t) {
  return F(6, e, void 0, L(t.source), t.flags, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Mt(e, t) {
  return F(17, e, Ie[t], void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Nt(e, t) {
  return F(18, e, L(_t(t)), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Pt(e, t, n) {
  return F(25, e, n, L(t), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Ft(e, t, n) {
  return F(9, e, void 0, void 0, void 0, void 0, void 0, n, void 0, void 0, St(t), void 0);
}
function It(e, t) {
  return F(21, e, void 0, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0);
}
var Lt = 1e6;
function Rt(e, t, n) {
  if (t.length > Lt) throw new B(t);
  return F(15, e, void 0, Tt(t), void 0, void 0, void 0, void 0, n, t.byteOffset, void 0, t.length);
}
function zt(e, t, n) {
  if (t.length > Lt) throw new B(t);
  return F(16, e, void 0, Tt(t), void 0, void 0, void 0, void 0, n, t.byteOffset, void 0, t.length);
}
function Bt(e, t, n) {
  if (t.byteLength > Lt) throw new B(t);
  return F(20, e, void 0, void 0, void 0, void 0, void 0, void 0, n, t.byteOffset, void 0, t.byteLength);
}
function Vt(e, t, n) {
  return F(13, e, yt(t), void 0, L(t.message), n, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Ht(e, t, n) {
  return F(14, e, yt(t), void 0, L(t.message), n, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Ut(e, t) {
  return F(7, e, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0, void 0);
}
function Wt(e, t) {
  return F(28, void 0, void 0, void 0, void 0, void 0, void 0, [e, t], void 0, void 0, void 0, void 0);
}
function Gt(e, t) {
  return F(30, void 0, void 0, void 0, void 0, void 0, void 0, [e, t], void 0, void 0, void 0, void 0);
}
function Kt(e, t, n) {
  return F(31, e, void 0, void 0, void 0, void 0, void 0, n, t, void 0, void 0, void 0);
}
function qt(e, t) {
  return F(32, e, void 0, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0);
}
function Jt(e, t) {
  return F(33, e, void 0, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0);
}
function Yt(e, t) {
  return F(34, e, void 0, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0);
}
function Xt(e, t, n, r) {
  return F(35, e, n, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0, r);
}
var Zt = class {
    constructor(e, t) {
      ((this.value = e), (this.replacement = t));
    }
  },
  Qt = () => {
    let e = { p: 0, s: 0, f: 0 };
    return (
      (e.p = new Promise((t, n) => {
        ((e.s = t), (e.f = n));
      })),
      e
    );
  },
  $t = (e) => (t) => () => {
    let n = 0,
      r = {
        [e]() {
          return r;
        },
        next() {
          if (n > t.d) return { done: !0, value: void 0 };
          let e = n++,
            r = t.v[e];
          if (e === t.t) throw r;
          return { done: e === t.d, value: r };
        },
      };
    return r;
  },
  en = (e, t) => (n) => () => {
    let r = 0,
      i = -1,
      a = !1,
      o = [],
      s = [],
      c = {
        finalize(e = 0, t = s.length) {
          for (; e < t; e++) s[e].s({ done: !0, value: void 0 });
        },
      };
    n.on({
      next(e) {
        let t = s.shift();
        (t && t.s({ done: !1, value: e }), o.push(e));
      },
      throw(e) {
        let t = s.shift();
        (t && t.f(e), c.finalize(), (i = o.length), (a = !0), o.push(e));
      },
      return(e) {
        let t = s.shift();
        (t && t.s({ done: !0, value: e }), c.finalize(), (i = o.length), o.push(e));
      },
    });
    let l = {
      [e]() {
        return l;
      },
      next() {
        if (i === -1) {
          let e = r++;
          if (e >= o.length) {
            let e = t();
            return (s.push(e), e.p);
          }
          return { done: !1, value: o[e] };
        }
        if (r > i) return { done: !0, value: void 0 };
        let e = r++,
          n = o[e];
        if (e !== i) return { done: !1, value: n };
        if (a) throw n;
        return { done: !0, value: n };
      },
    };
    return l;
  },
  tn = (e) => {
    let t = atob(e),
      n = t.length,
      r = new Uint8Array(n);
    for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
    return r.buffer;
  },
  nn = class {
    constructor(e, t, n) {
      ((this.v = e), (this.t = t), (this.d = n));
    }
  };
function rn(e) {
  return e instanceof nn;
}
function an(e, t, n) {
  return new nn(e, t, n);
}
function on(e) {
  let t = [],
    n = -1,
    r = -1,
    i = e[N]();
  for (;;)
    try {
      let e = i.next();
      if ((t.push(e.value), e.done)) {
        r = t.length - 1;
        break;
      }
    } catch (e) {
      ((n = t.length), (r = n), t.push(e));
      break;
    }
  return an(t, n, r);
}
var sn = $t(N);
function cn(e) {
  return sn(e);
}
var ln = {},
  un = {},
  dn = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} },
  fn = class {
    constructor() {
      ((this.buffer = []), (this.listeners = []), (this.alive = !0), (this.success = !1), (this.count = 0));
    }
    flush(e, t) {
      for (let r = 0; r < this.count; r++) {
        var n;
        (n = this.listeners[r]) == null || n[t](e);
      }
    }
    replay(e) {
      for (let t = 0, n = this.buffer.length; t < n; t++) {
        let r = this.buffer[t];
        !this.alive && t === n - 1 ? e[this.success ? `return` : `throw`](r) : e.next(r);
      }
    }
    on(e) {
      let t = this.alive,
        n = 0;
      if (t) {
        for (; n < this.count && this.listeners[n]; n++);
        (n === this.count && this.count++, (this.listeners[n] = e));
      }
      return (
        this.replay(e),
        () => {
          if (this.alive && t) {
            for (t = !1, this.listeners[n] = void 0; this.count > 0 && !this.listeners[this.count - 1];)
              this.count--;
            this.listeners.length = this.count;
          }
        }
      );
    }
    next(e) {
      this.alive && (this.buffer.push(e), this.flush(e, `next`));
    }
    throw(e) {
      this.alive &&
        (this.buffer.push(e),
        this.flush(e, `throw`),
        (this.alive = !1),
        (this.success = !1),
        (this.listeners.length = 0));
    }
    return(e) {
      this.alive &&
        (this.buffer.push(e),
        this.flush(e, `return`),
        (this.alive = !1),
        (this.success = !0),
        (this.listeners.length = 0));
    }
  };
function pn(e) {
  return e instanceof fn;
}
function mn() {
  return new fn();
}
function hn(e, t) {
  let n = mn(),
    r = e[j](),
    i = !1,
    a = !1;
  t?.push(() => {
    a ||
      i ||
      ((i = !0),
      Promise.resolve()
        .then(() => r.return?.call(r))
        .catch(() => {}));
  });
  async function o() {
    try {
      for (; !i;) {
        let e = await r.next();
        if (i) return;
        if (e.done) {
          ((a = !0), n.return(e.value));
          break;
        }
        n.next(e.value);
      }
    } catch (e) {
      ((a = !0), i || n.throw(e));
    }
  }
  return (o().catch(() => {}), n);
}
var gn = en(j, Qt);
function _n(e) {
  return gn(e);
}
async function vn(e) {
  try {
    return [1, await e];
  } catch (e) {
    return [0, e];
  }
}
function yn(e, t) {
  return {
    plugins: t.plugins,
    mode: e,
    marked: new Set(),
    features: 127 ^ (t.disabledFeatures || 0),
    refs: t.refs || new Map(),
    depthLimit: t.depthLimit || 1e3,
    compactArrayBufferViews: t.compactArrayBufferViews ?? !1,
  };
}
function bn(e, t) {
  e.marked.add(t);
}
function xn(e, t) {
  let n = e.refs.size;
  return (e.refs.set(t, n), n);
}
function Sn(e, t) {
  let n = e.refs.get(t);
  return n == null ? { type: 0, value: xn(e, t) } : (bn(e, n), { type: 1, value: kt(n) });
}
function Cn(e, t) {
  let n = Sn(e, t);
  return n.type === 1 ? n : ht(t) ? { type: 2, value: Nt(n.value, t) } : n;
}
function W(e, t) {
  let n = Cn(e, t);
  if (n.type !== 0) return n.value;
  if (t in Ie) return Mt(n.value, t);
  throw new B(t);
}
function wn(e, t) {
  let n = Sn(e, dn[t]);
  return n.type === 1
    ? n.value
    : F(26, n.value, t, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Tn(e) {
  let t = Sn(e, ln);
  return t.type === 1
    ? t.value
    : F(27, t.value, void 0, void 0, void 0, void 0, void 0, void 0, W(e, N), void 0, void 0, void 0);
}
function En(e) {
  let t = Sn(e, un);
  return t.type === 1
    ? t.value
    : F(
        29,
        t.value,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        [wn(e, 1), W(e, j)],
        void 0,
        void 0,
        void 0,
        void 0,
      );
}
function Dn(e, t, n, r) {
  return F(n ? 11 : 10, e, void 0, void 0, void 0, r, void 0, void 0, void 0, void 0, St(t), void 0);
}
function On(e, t, n, r) {
  return F(8, t, void 0, void 0, void 0, void 0, { k: n, v: r }, void 0, wn(e, 0), void 0, void 0, void 0);
}
function kn(e, t) {
  if (!e.compactArrayBufferViews) return t;
  let n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer;
  return new (t instanceof DataView ? DataView : Ct(Tt(t)))(n);
}
function An(e) {
  if (typeof Buffer < `u`) return Buffer.from(e).toString(`base64`);
  let t = new Uint8Array(e);
  if (typeof t.toBase64 == `function`) return t.toBase64();
  let n = ``;
  for (let e = 0, r = t.length; e < r; e++) n += String.fromCharCode(t[e]);
  return btoa(n);
}
function jn(e, t, n) {
  return F(19, t, An(n), void 0, void 0, void 0, void 0, void 0, wn(e, 5), void 0, void 0, void 0);
}
function Mn(e, t) {
  return { base: yn(e, t), child: void 0 };
}
var Nn = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  parse(e) {
    return G(this._p, this.depth, e);
  }
};
async function Pn(e, t, n) {
  let r = [];
  for (let i = 0, a = n.length; i < a; i++) i in n ? (r[i] = await G(e, t, n[i])) : (r[i] = 0);
  return r;
}
async function Fn(e, t, n, r) {
  return Ft(n, r, await Pn(e, t, r));
}
async function In(e, t, n) {
  let r = Object.entries(n),
    i = [],
    a = [];
  for (let n = 0, o = r.length; n < o; n++) (i.push(L(r[n][0])), a.push(await G(e, t, r[n][1])));
  return (
    N in n && (i.push(W(e.base, N)), a.push(Wt(Tn(e.base), await G(e, t, on(n))))),
    j in n && (i.push(W(e.base, j)), a.push(Gt(En(e.base), await G(e, t, hn(n))))),
    P in n && (i.push(W(e.base, P)), a.push(Dt(n[P]))),
    M in n && (i.push(W(e.base, M)), a.push(n[M] ? Ve : He)),
    { k: i, v: a }
  );
}
async function Ln(e, t, n, r, i) {
  return Dn(n, r, i, await In(e, t, r));
}
async function Rn(e, t, n, r) {
  return It(n, await G(e, t, r.valueOf()));
}
async function zn(e, t, n, r) {
  return ((r = kn(e.base, r)), Rt(n, r, await G(e, t, r.buffer)));
}
async function Bn(e, t, n, r) {
  return ((r = kn(e.base, r)), zt(n, r, await G(e, t, r.buffer)));
}
async function Vn(e, t, n, r) {
  return ((r = kn(e.base, r)), Bt(n, r, await G(e, t, r.buffer)));
}
async function Hn(e, t, n, r) {
  let i = xt(r, e.base.features);
  return Vt(n, r, i ? await In(e, t, i) : void 0);
}
async function Un(e, t, n, r) {
  let i = xt(r, e.base.features);
  return Ht(n, r, i ? await In(e, t, i) : void 0);
}
async function Wn(e, t, n, r) {
  let i = [],
    a = [];
  for (let [n, o] of r.entries()) (i.push(await G(e, t, n)), a.push(await G(e, t, o)));
  return On(e.base, n, i, a);
}
async function Gn(e, t, n, r) {
  let i = [];
  for (let n of r.keys()) i.push(await G(e, t, n));
  return Ut(n, i);
}
async function Kn(e, t, n, r) {
  let i = e.base.plugins;
  if (i)
    for (let a = 0, o = i.length; a < o; a++) {
      let o = i[a];
      if (o.parse.async && o.test(r)) return Pt(n, o.tag, await o.parse.async(r, new Nn(e, t), { id: n }));
    }
}
async function qn(e, t, n, r) {
  let [i, a] = await vn(r);
  return F(12, n, i, void 0, void 0, void 0, void 0, void 0, await G(e, t, a), void 0, void 0, void 0);
}
function Jn(e, t, n, r, i) {
  let a = [],
    o = n.on({
      next: (n) => {
        (bn(this.base, t),
          G(this, e, n).then(
            (e) => {
              a.push(qt(t, e));
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      throw: (n) => {
        (bn(this.base, t),
          G(this, e, n).then(
            (e) => {
              (a.push(Jt(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      return: (n) => {
        (bn(this.base, t),
          G(this, e, n).then(
            (e) => {
              (a.push(Yt(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
    });
}
async function Yn(e, t, n, r) {
  return Kt(n, wn(e.base, 4), await new Promise(Jn.bind(e, t, n, r)));
}
async function Xn(e, t, n, r) {
  let i = [];
  for (let n = 0, a = r.v.length; n < a; n++) i[n] = await G(e, t, r.v[n]);
  return Xt(n, i, r.t, r.d);
}
async function Zn(e, t, n, r) {
  if (Array.isArray(r)) return Fn(e, t, n, r);
  if (pn(r)) return Yn(e, t, n, r);
  if (rn(r)) return Xn(e, t, n, r);
  let i = r.constructor;
  if (i !== void 0 && typeof i != `function`) {
    let e = Object.getPrototypeOf(r);
    i = e === null ? void 0 : e.constructor;
  }
  if (i === Zt) return G(e, t, r.replacement);
  let a = await Kn(e, t, n, r);
  if (a) return a;
  switch (i) {
    case Object:
      return Ln(e, t, n, r, !1);
    case void 0:
      return Ln(e, t, n, r, !0);
    case Date:
      return At(n, r);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return Hn(e, t, n, r);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return Rn(e, t, n, r);
    case ArrayBuffer:
      return jn(e.base, n, r);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return zn(e, t, n, r);
    case DataView:
      return Vn(e, t, n, r);
    case Map:
      return Wn(e, t, n, r);
    case Set:
      return Gn(e, t, n, r);
  }
  if (i === Promise || r instanceof Promise) return qn(e, t, n, r);
  let o = e.base.features;
  if (o & 32 && i === RegExp) return jt(n, r);
  if (o & 16)
    switch (i) {
      case BigInt64Array:
      case BigUint64Array:
        return Bn(e, t, n, r);
    }
  if (o & 1 && typeof AggregateError < `u` && (i === AggregateError || r instanceof AggregateError))
    return Un(e, t, n, r);
  if (o & 64 && typeof Temporal < `u`)
    switch (i) {
      case Temporal.Instant:
        return U(n, 0, r);
      case Temporal.Duration:
        return U(n, 1, r);
      case Temporal.PlainDate:
        return U(n, 2, r);
      case Temporal.PlainDateTime:
        return U(n, 3, r);
      case Temporal.PlainMonthDay:
        return U(n, 4, r);
      case Temporal.PlainTime:
        return U(n, 5, r);
      case Temporal.PlainYearMonth:
        return U(n, 6, r);
      case Temporal.ZonedDateTime:
        return U(n, 7, r);
    }
  if (r instanceof Error) return Hn(e, t, n, r);
  if (N in r || j in r) return Ln(e, t, n, r, !!i);
  throw new B(r);
}
async function Qn(e, t, n) {
  let r = Cn(e.base, n);
  if (r.type !== 0) return r.value;
  let i = await Kn(e, t, r.value, n);
  if (i) return i;
  throw new B(n);
}
async function G(e, t, n) {
  if (t >= e.base.depthLimit) throw new ft(e.base.depthLimit);
  switch (typeof n) {
    case `boolean`:
      return n ? Ve : He;
    case `undefined`:
      return Ue;
    case `string`:
      return Dt(n);
    case `number`:
      return Et(n);
    case `bigint`:
      return Ot(n);
    case `object`:
      if (n) {
        let r = Cn(e.base, n);
        return r.type === 0 ? await Zn(e, t + 1, r.value, n) : r.value;
      }
      return We;
    case `symbol`:
      return W(e.base, n);
    case `function`:
      return Qn(e, t, n);
    default:
      throw new B(n);
  }
}
async function $n(e, t) {
  try {
    return await G(e, 0, t);
  } catch (e) {
    throw e instanceof it ? e : new it(e);
  }
}
function K(e) {
  return e;
}
function er(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && er(e, r.extends));
  }
}
function tr(e) {
  if (e) {
    let t = new Set();
    return (er(t, e), [...t]);
  }
}
function nr(e) {
  switch (e) {
    case `constructor`:
    case `__proto__`:
    case `prototype`:
    case `__defineGetter__`:
    case `__defineSetter__`:
    case `__lookupGetter__`:
    case `__lookupSetter__`:
      return !1;
    default:
      return !0;
  }
}
function rr(e) {
  switch (e) {
    case j:
    case M:
    case P:
    case N:
      return !0;
    default:
      return !1;
  }
}
var ir = 1e6,
  ar = 512,
  or = 1e4,
  sr = 2e4;
function cr(e, t) {
  switch (t) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
var lr = 1e3;
function ur(e, t) {
  let n = t.maxBase64Length ?? ir;
  if (!Number.isSafeInteger(n) || n < 0)
    throw RangeError(`maxBase64Length must be a non-negative safe integer`);
  let r = t.refs || new Map();
  return (
    `types` in r || Object.assign(r, { types: new Map() }),
    {
      mode: e,
      plugins: t.plugins,
      refs: r,
      features: t.features ?? 127 ^ (t.disabledFeatures || 0),
      depthLimit: t.depthLimit || lr,
      maxBase64Length: n,
    }
  );
}
function dr(e) {
  return { mode: 2, base: ur(2, e), child: void 0 };
}
var fr = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  deserialize(e) {
    return Y(this._p, this.depth, e);
  }
};
function pr(e, t) {
  if (t < 0 || !Number.isFinite(t) || !Number.isInteger(t)) throw new V({ t: 4, i: t });
  if (e.refs.has(t)) throw Error(`Conflicted ref id: ` + t);
}
function mr(e) {
  return (
    !!e && (typeof e == `object` || typeof e == `function`) && `then` in e && typeof e.then == `function`
  );
}
function hr(e, t, n) {
  return (pr(e.base, t), e.state.marked.has(t) && e.base.refs.set(t, n), n);
}
function gr(e, t, n) {
  return (pr(e.base, t), e.base.refs.set(t, n), n);
}
function q(e, t, n) {
  return e.mode === 1 ? hr(e, t, n) : gr(e, t, n);
}
function _r(e, t, n) {
  if (Object.hasOwn(t, n)) return t[n];
  throw new V(e);
}
function vr(e, t) {
  return q(e, t.i, vt(R(t.s)));
}
function J(e, t) {
  if (!Array.isArray(t)) throw new V(e);
}
function yr(e, t, n) {
  let r = n.a;
  J(n, r);
  let i = r.length,
    a = q(e, n.i, Array(i));
  for (let n = 0, o; n < i; n++) ((o = r[n]), o && (a[n] = Y(e, t, o)));
  return (cr(a, n.o), a);
}
function br(e, t, n) {
  nr(t)
    ? (e[t] = n)
    : Object.defineProperty(e, t, { value: n, configurable: !0, enumerable: !0, writable: !0 });
}
function xr(e, t, n, r, i) {
  if (typeof r == `string`) br(n, R(r), Y(e, t, i));
  else {
    let a = Y(e, t, r);
    switch (typeof a) {
      case `string`:
        br(n, a, Y(e, t, i));
        break;
      case `symbol`:
        rr(a) && (n[a] = Y(e, t, i));
        break;
      default:
        throw new V(r);
    }
  }
}
function Sr(e, t, n) {
  e.base.refs.types.set(t, n);
}
function Cr(e, t, n, r) {
  if (e.base.refs.types.get(n) !== r) throw new V(t);
}
function wr(e, t, n, r) {
  let i = n.k;
  if ((J(n, i), J(n, n.v), i.length > 0))
    for (let a = 0, o = n.v, s = i.length; a < s; a++) xr(e, t, r, i[a], o[a]);
  return r;
}
function Tr(e, t, n) {
  let r = q(e, n.i, n.t === 10 ? {} : Object.create(null));
  return (wr(e, t, n.p, r), cr(r, n.o), r);
}
function Er(e, t) {
  return q(e, t.i, new Date(t.s));
}
function Dr(e, t) {
  if (!(e.base.features & 64)) throw new ot(t);
  let n;
  switch (t.c) {
    case 0:
      n = Temporal.Instant.from(t.s);
      break;
    case 1:
      n = Temporal.Duration.from(t.s);
      break;
    case 2:
      n = Temporal.PlainDate.from(t.s);
      break;
    case 3:
      n = Temporal.PlainDateTime.from(t.s);
      break;
    case 4:
      n = Temporal.PlainMonthDay.from(t.s);
      break;
    case 5:
      n = Temporal.PlainTime.from(t.s);
      break;
    case 6:
      n = Temporal.PlainYearMonth.from(t.s);
      break;
    case 7:
      n = Temporal.ZonedDateTime.from(t.s);
      break;
    default:
      throw new V(t);
  }
  return q(e, t.i, n);
}
function Or(e, t) {
  if (e.base.features & 32) {
    let n = R(t.c);
    if (n.length > sr) throw new V(t);
    return q(e, t.i, new RegExp(n, t.m));
  }
  throw new ot(t);
}
function kr(e, t, n) {
  let r = q(e, n.i, new Set());
  J(n, n.a);
  for (let i = 0, a = n.a, o = a.length; i < o; i++) r.add(Y(e, t, a[i]));
  return r;
}
function Ar(e, t, n) {
  let r = q(e, n.i, new Map());
  (J(n, n.e.k), J(n, n.e.v));
  for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++) r.set(Y(e, t, a[i]), Y(e, t, o[i]));
  return r;
}
function jr(e, t) {
  if (typeof t.s != `string`) throw new V(t);
  if (t.s.length > e.base.maxBase64Length)
    throw RangeError(`ArrayBuffer exceeds maxBase64Length (` + e.base.maxBase64Length + `)`);
  let n = R(t.s),
    r;
  if (n.length < ar || typeof Buffer > `u`) r = tn(n);
  else {
    let e = atob(n);
    ((r = new ArrayBuffer(e.length)), Buffer.from(r).write(e, `latin1`));
  }
  return q(e, t.i, r);
}
function Mr(e, t, n) {
  let r = Ct(n.c),
    i = Y(e, t, n.f);
  if (!(i instanceof ArrayBuffer)) throw new V(n);
  let a = n.b ?? 0;
  if (a < 0 || a > i.byteLength) throw new V(n);
  return q(e, n.i, new r(i, a, n.l));
}
function Nr(e, t, n) {
  let r = Y(e, t, n.f);
  if (!(r instanceof ArrayBuffer)) throw new V(n);
  let i = n.b ?? 0;
  if (i < 0 || i > r.byteLength) throw new V(n);
  return q(e, n.i, new DataView(r, i, n.l));
}
function Pr(e, t, n, r) {
  if (n.p) {
    let i = wr(e, t, n.p, {});
    Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
  }
  return r;
}
function Fr(e, t, n) {
  return Pr(e, t, n, q(e, n.i, AggregateError([], R(n.m))));
}
function Ir(e, t, n) {
  let r = _r(n, Be, n.s);
  return Pr(e, t, n, q(e, n.i, new r(R(n.m))));
}
function Lr(e, t, n) {
  let r = Qt(),
    i = q(e, n.i, r.p),
    a = Y(e, t, n.f);
  if (mr(a)) throw new V(n.f);
  return (n.s ? r.s(a) : r.f(a), i);
}
function Rr(e, t, n) {
  return q(e, n.i, Object(Y(e, t, n.f)));
}
function zr(e, t, n) {
  let r = e.base.plugins;
  if (r) {
    let i = R(n.c);
    for (let a = 0, o = r.length; a < o; a++) {
      let o = r[a];
      if (o.tag === i) return q(e, n.i, o.deserialize(n.s, new fr(e, t), { id: n.i }));
    }
  }
  throw new st(n.c);
}
function Br(e, t) {
  let n = q(e, t.i, q(e, t.s, Qt()).p);
  return (Sr(e, t.s, 22), n);
}
function Vr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    Cr(e, n, n.i, 22);
    let i = Y(e, t, n.a[1]);
    if (mr(i)) throw new V(n.a[1]);
    n.t === 23 ? r.s(i) : r.f(i);
  } else throw new ct(`Promise`);
}
function Hr(e, t, n) {
  Y(e, t, n.a[0]);
  let r = Y(e, t, n.a[1]);
  if (!rn(r)) throw new V(n.a[1]);
  return cn(r);
}
function Ur(e, t, n) {
  Y(e, t, n.a[0]);
  let r = Y(e, t, n.a[1]);
  if (!pn(r)) throw new V(n.a[1]);
  return _n(r);
}
function Wr(e, t, n) {
  let r = q(e, n.i, mn());
  Sr(e, n.i, 31);
  let i = n.a;
  J(n, i);
  let a = i.length;
  if (a) for (let n = 0; n < a; n++) Y(e, t, i[n]);
  return r;
}
function Gr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) (Cr(e, n, n.i, 31), r.next(Y(e, t, n.f)));
  else throw new ct(`Stream`);
}
function Kr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) (Cr(e, n, n.i, 31), r.throw(Y(e, t, n.f)));
  else throw new ct(`Stream`);
}
function qr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) (Cr(e, n, n.i, 31), r.return(Y(e, t, n.f)));
  else throw new ct(`Stream`);
}
function Jr(e, t, n) {
  Y(e, t, n.f);
}
function Yr(e, t, n) {
  Y(e, t, n.a[1]);
}
function Xr(e, t) {
  return Number.isInteger(e) && e >= -1 && e < t;
}
function Zr(e, t, n) {
  J(n, n.a);
  let r = n.a.length;
  if (!(Xr(n.s, r) && Xr(n.l, r))) throw new V(n);
  let i = q(e, n.i, an([], n.s, n.l));
  for (let a = 0; a < r; a++) i.v[a] = Y(e, t, n.a[a]);
  return i;
}
function Y(e, t, n) {
  if (t > e.base.depthLimit) throw new ft(e.base.depthLimit);
  switch (((t += 1), n.t)) {
    case 2:
      return _r(n, Re, n.s);
    case 0:
      return Number(n.s);
    case 1:
      return R(String(n.s));
    case 3:
      if (String(n.s).length > or) throw new V(n);
      return BigInt(n.s);
    case 4:
      return e.base.refs.get(n.i);
    case 18:
      return vr(e, n);
    case 9:
      return yr(e, t, n);
    case 10:
    case 11:
      return Tr(e, t, n);
    case 5:
      return Er(e, n);
    case 6:
      return Or(e, n);
    case 7:
      return kr(e, t, n);
    case 8:
      return Ar(e, t, n);
    case 19:
      return jr(e, n);
    case 16:
    case 15:
      return Mr(e, t, n);
    case 20:
      return Nr(e, t, n);
    case 14:
      return Fr(e, t, n);
    case 13:
      return Ir(e, t, n);
    case 12:
      return Lr(e, t, n);
    case 17:
      return _r(n, Le, n.s);
    case 21:
      return Rr(e, t, n);
    case 25:
      return zr(e, t, n);
    case 22:
      return Br(e, n);
    case 23:
    case 24:
      return Vr(e, t, n);
    case 28:
      return Hr(e, t, n);
    case 30:
      return Ur(e, t, n);
    case 31:
      return Wr(e, t, n);
    case 32:
      return Gr(e, t, n);
    case 33:
      return Kr(e, t, n);
    case 34:
      return qr(e, t, n);
    case 27:
      return Jr(e, t, n);
    case 29:
      return Yr(e, t, n);
    case 35:
      return Zr(e, t, n);
    case 36:
      return Dr(e, n);
    default:
      throw new ot(n);
  }
}
function Qr(e, t) {
  try {
    return Y(e, 0, t);
  } catch (e) {
    throw new at(e);
  }
}
function $r(e, t) {
  let n = tr(t.plugins);
  return Qr(
    dr({
      maxBase64Length: t.maxBase64Length,
      plugins: n,
      refs: t.refs,
      features: t.features,
      disabledFeatures: t.disabledFeatures,
      depthLimit: t.depthLimit,
    }),
    e,
  );
}
async function ei(e, t = {}) {
  let n = tr(t.plugins),
    r = Mn(1, {
      compactArrayBufferViews: t.compactArrayBufferViews,
      plugins: n,
      disabledFeatures: t.disabledFeatures,
    });
  return { t: await $n(r, e), f: r.base.features, m: Array.from(r.base.marked) };
}
function ti(e) {
  return K({
    tag: `$TSR/t/` + e.key,
    test: e.test,
    parse: {
      sync(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
      async async(t, n) {
        return { v: await n.parse(e.toSerializable(t)) };
      },
      stream(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
    },
    serialize: void 0,
    deserialize(t, n) {
      return e.fromSerializable(n.deserialize(t.v));
    },
  });
}
function ni(e) {
  if (Array.isArray(e)) return e.flatMap((e) => ni(e));
  if (typeof e != `string`) return [];
  let t = [],
    n = 0,
    r,
    i,
    a,
    o,
    s,
    c = () => {
      for (; n < e.length && /\s/.test(e.charAt(n));) n += 1;
      return n < e.length;
    },
    l = () => ((i = e.charAt(n)), i !== `=` && i !== `;` && i !== `,`);
  for (; n < e.length;) {
    for (r = n, s = !1; c();)
      if (((i = e.charAt(n)), i === `,`)) {
        for (a = n, n += 1, c(), o = n; n < e.length && l();) n += 1;
        n < e.length && e.charAt(n) === `=`
          ? ((s = !0), (n = o), t.push(e.slice(r, a)), (r = n))
          : (n = a + 1);
      } else n += 1;
    (!s || n >= e.length) && t.push(e.slice(r));
  }
  return t;
}
function ri(e) {
  return e instanceof Headers ? e : Array.isArray(e) || typeof e == `object` ? new Headers(e) : null;
}
function ii(...e) {
  return e.reduce((e, t) => {
    let n = ri(t);
    if (!n) return e;
    for (let [t, r] of n.entries())
      t === `set-cookie` ? ni(r).forEach((t) => e.append(`set-cookie`, t)) : e.set(t, r);
    return e;
  }, new Headers());
}
var ai = K({
    tag: `$TSR/Error`,
    test(e) {
      return e instanceof Error;
    },
    parse: {
      sync(e, t) {
        return { message: t.parse(e.message) };
      },
      async async(e, t) {
        return { message: await t.parse(e.message) };
      },
      stream(e, t) {
        return { message: t.parse(e.message) };
      },
    },
    serialize(e, t) {
      return `new Error(` + t.serialize(e.message) + `)`;
    },
    deserialize(e, t) {
      return Error(t.deserialize(e.message));
    },
  }),
  oi = class {
    constructor(e, t) {
      ((this.stream = e), (this.hint = t?.hint ?? `binary`));
    }
  };
function si(e) {
  let t = [];
  for (let n = 0; n < e.length; n += 32768) t.push(String.fromCharCode.apply(null, e.subarray(n, n + 32768)));
  return btoa(t.join(``));
}
var ci = new TextDecoder(`utf-8`, { fatal: !0, ignoreBOM: !0 });
function li(e) {
  try {
    return `t` + ci.decode(e);
  } catch {
    return `b` + si(e);
  }
}
function ui(e, t, n) {
  n?.throwIfAborted();
  let r = mn(),
    i = e.getReader(),
    a = !0,
    o = () => {
      ((a = !1), n?.removeEventListener(`abort`, c), i.releaseLock());
    },
    s = (e) => (a ? (i.cancel(e).catch(() => {}), o(), !0) : !1),
    c = () => {
      s(n.reason) && r.throw(n.reason);
    };
  return (
    n?.addEventListener(`abort`, c),
    (async () => {
      try {
        for (; a;) {
          let { done: e, value: n } = await i.read();
          if (!a) return;
          if (e) {
            (o(), r.return(void 0));
            return;
          }
          r.next(t(n));
        }
      } catch (e) {
        s(e) && r.throw(e);
      }
    })(),
    [r, s]
  );
}
function di(e) {
  return K({
    tag: `tss/RawStream`,
    test: (e) => e instanceof oi,
    parse: {
      async: async (t, n) => {
        let r = await n.parse(t.hint === `text`),
          [i] = ui(t.stream, t.hint === `text` ? li : si, e);
        return { text: r, stream: await n.parse(i) };
      },
    },
    serialize: void 0,
    deserialize: void 0,
  });
}
var fi = di(),
  X = {},
  pi = (e) =>
    new ReadableStream({
      start(t) {
        e.on({
          next(e) {
            try {
              t.enqueue(e);
            } catch {}
          },
          throw(e) {
            t.error(e);
          },
          return() {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  mi = K({
    tag: `seroval-plugins/web/ReadableStreamFactory`,
    test(e) {
      return e === X;
    },
    parse: {
      sync() {
        return X;
      },
      async async() {
        return await Promise.resolve(X);
      },
      stream() {
        return X;
      },
    },
    serialize() {
      return pi.toString();
    },
    deserialize() {
      return X;
    },
  });
async function hi(e, t) {
  try {
    for (;;) {
      let n = await t.read();
      if (n.done) {
        (e.return(n.value), t.releaseLock());
        break;
      }
      e.next(n.value);
    }
  } catch (n) {
    (t.releaseLock(), e.throw(n));
  }
}
function gi(e) {
  (e.cancel().catch(() => {}), e.releaseLock());
}
function _i(e) {
  let t = mn(),
    n = e.getReader(),
    r = gi.bind(null, n);
  return (hi(t, n).catch(r), [t, r]);
}
var vi = K({
  tag: `seroval/plugins/web/ReadableStream`,
  extends: [mi],
  test(e) {
    return typeof ReadableStream > `u` ? !1 : e instanceof ReadableStream;
  },
  parse: {
    sync(e, t) {
      return { factory: t.parse(X), stream: t.parse(mn()) };
    },
    async async(e, t) {
      return { factory: await t.parse(X), stream: await t.parse(_i(e)[0]) };
    },
    stream(e, t) {
      let [n, r] = _i(e);
      return (t.addCleanup(r), { factory: t.parse(X), stream: t.parse(n) });
    },
  },
  serialize(e, t) {
    return `(` + t.serialize(e.factory) + `)(` + t.serialize(e.stream) + `)`;
  },
  deserialize(e, t) {
    let n = t.deserialize(e.stream);
    if (!n || typeof n != `object` || !pn(n)) throw Error(`Expected a stream source.`);
    return pi(n);
  },
});
function yi(e) {
  return [ai, e ? di(e) : fi, vi];
}
[...yi()];
function bi(e) {
  return K({
    tag: `tss/RawStream`,
    test: () => !1,
    parse: {},
    serialize: void 0,
    deserialize(t, n) {
      return e(n.deserialize(t.streamId));
    },
  });
}
function xi(e) {
  return [...(m()?.serializationAdapters?.map(ti) ?? []), ...e];
}
function Si(e) {
  return xi(yi(e));
}
var Ci = new TextDecoder(),
  Z = new Uint8Array(),
  wi = new ByteLengthQueuingStrategy({ highWaterMark: 0 });
function Ti(e) {
  let t = e.getReader(),
    n = new Map(),
    r = 0,
    i,
    a,
    o = () => {
      (i?.(), (i = void 0));
    },
    s = (e, t) => {
      let n = e[1];
      ((e[1] = !1), n && (t === 1 ? n.close() : n.error(t[0])));
    },
    c = new ReadableStream({
      start(e) {
        a = e;
      },
      pull: o,
      cancel(e) {
        let i = [e === void 0 ? Error(`Framed response cancelled`) : e];
        ((r = i), o(), t.cancel(e).catch(() => {}));
        for (let e of n.values()) s(e, i);
      },
    });
  function l(e) {
    let t = n.get(e);
    if (t) return t;
    if (n.size >= 1024) throw Error(`Too many raw streams`);
    let i,
      a = [
        new ReadableStream(
          {
            start(e) {
              i = e;
            },
            cancel() {
              a[1] !== !1 && (a[1] = null);
            },
          },
          wi,
        ),
        i,
      ];
    return (n.set(e, a), r !== 0 && s(a, r), a);
  }
  function u(e) {
    if (e === 0 || e >>> 0 !== e) throw RangeError(`Invalid raw stream ID`);
    return l(e)[0];
  }
  return (
    (async () => {
      let e = Z,
        o = 0;
      async function c() {
        for (; o === e.byteLength;) {
          ((e = Z), (o = 0));
          let n = await t.read();
          if (r !== 0 || n.done) return !1;
          e = n.value;
        }
        return !0;
      }
      async function u(t, n) {
        if (t === 0) return Z;
        if (!(await c())) {
          if (n) return;
          throw Error(`Incomplete frame`);
        }
        if (e.byteLength - o >= t) {
          let n = e.subarray(o, o + t);
          return ((o += t), o === e.byteLength && ((e = Z), (o = 0)), n);
        }
        let r = new Uint8Array(t),
          i = 0;
        for (; i < t;) {
          if (!(await c())) throw Error(`Incomplete frame`);
          let n = Math.min(t - i, e.byteLength - o);
          (r.set(e.subarray(o, o + n), i), (o += n), (i += n));
        }
        return (o === e.byteLength && ((e = Z), (o = 0)), r);
      }
      try {
        for (; r === 0;) {
          let e = await u(9, !0);
          if (r !== 0) return;
          if (!e) {
            for (let e of n.values()) if (e[1]) throw Error(`Incomplete raw stream`);
            ((r = 1), a.close());
            return;
          }
          let t = e[0],
            o = ((e[1] << 24) | (e[2] << 16) | (e[3] << 8) | e[4]) >>> 0,
            c = ((e[5] << 24) | (e[6] << 16) | (e[7] << 8) | e[8]) >>> 0;
          if (((e = Z), t > 3 || (t === 0) != (o === 0) || c > 16777216 || (t === 2 && c !== 0)))
            throw Error(`Invalid frame`);
          let d = t === 0 ? void 0 : l(o);
          if (d?.[1] === !1) throw Error(`Raw stream already ended`);
          let f = await u(c);
          if (r !== 0) return;
          if (!d) {
            let e = Ci.decode(f);
            for (f = Z, a.enqueue(e); r === 0 && a.desiredSize <= 0;)
              await new Promise((e) => {
                i = e;
              });
          } else if (t === 1) {
            let e = d[1];
            if (e) {
              if (-e.desiredSize > 134217728) {
                (e.error(Error(`Raw stream ${o} has too many unread bytes`)), (d[1] = null), (f = Z));
                continue;
              }
              let t = f.byteLength * 4 < f.buffer.byteLength ? f.slice() : f;
              ((f = Z), e.enqueue(t));
            }
          } else s(d, t === 2 ? 1 : [Error(Ci.decode(f))]);
        }
      } catch (e) {
        if (r === 0) {
          let i = [e];
          ((r = i), t.cancel(e).catch(() => {}), a.error(e));
          for (let e of n.values()) s(e, i);
        }
      } finally {
        ((e = Z), t.releaseLock());
      }
    })(),
    [c, u]
  );
}
var Ei = `Error preloading route! ☝️`,
  Di;
function Oi(e, t, n) {
  try {
    return $r(e, t);
  } catch (e) {
    throw (Ai(n), e);
  }
}
async function ki(e) {
  e.length > 0 && (await Promise.allSettled(e), (e.length = 0));
}
function Ai(e) {
  for (let t of e) t.catch(() => {});
  e.length = 0;
}
var ji = Object.prototype.hasOwnProperty;
function Mi(e) {
  for (let t in e) if (ji.call(e, t)) return !0;
  return !1;
}
async function Ni(e, t, n) {
  Di ||= Si();
  let r = t[0],
    i = r.fetch ?? n,
    a = r.data instanceof FormData,
    o = new Headers(r.headers);
  if (
    (o.set(`x-tsr-serverFn`, `true`),
    a || o.set(`accept`, `${te}, application/x-ndjson, application/json`),
    r.method === `GET`)
  ) {
    if (a) throw Error(`FormData is not supported with GET requests`);
    let t = await Pi(r);
    if (t !== void 0) {
      let n = we({ payload: t });
      e.includes(`?`) ? (e += `&${n}`) : (e += `?${n}`);
    }
  }
  let s;
  return (
    r.method === `POST` &&
      ((s = await Ii(r)), typeof s == `string` && o.set(`content-type`, `application/json`)),
    Li(() => i(e, { method: r.method, headers: o, signal: r.signal, body: s }))
  );
}
async function Pi(e) {
  let t;
  return (
    e.data !== void 0 && (t = { data: e.data }),
    e.context && Mi(e.context) && ((t ??= {}).context = e.context),
    t ? Fi(t, e.signal) : void 0
  );
}
async function Fi(e, t) {
  t?.throwIfAborted();
  let n;
  try {
    n = await ei(e, { plugins: t ? Si(t) : Di });
  } finally {
    t?.throwIfAborted();
  }
  return JSON.stringify(n);
}
async function Ii(e) {
  if (e.data instanceof FormData) {
    let t;
    return (
      e.context && Mi(e.context) && (t = await Fi(e.context, e.signal)),
      t !== void 0 && e.data.set(f, t),
      e.data
    );
  }
  return Pi(e);
}
async function Li(e) {
  let t;
  try {
    t = await e();
  } catch (e) {
    if (e instanceof Response) t = e;
    else throw e;
  }
  if (t.headers.get(`x-tss-raw`) === `true`) return t;
  let n = t.headers.get(`content-type`);
  if ((n || Ce(), t.headers.get(`x-tss-serialized`))) {
    let e;
    if (n.includes(`application/x-tss-framed`)) {
      let r = /;\s*v=(\d+)/.exec(n)?.[1];
      if (r && +r != 1) throw Error(`Unsupported framed protocol version ${r}`);
      if (!t.body) throw Error(`No response body for framed response`);
      let [i, a] = Ti(t.body);
      e = await Ri(i, [bi(a), ...Di]);
    } else if (n.includes(`application/json`)) {
      let n = await t.json(),
        r = [];
      ((e = Oi(n, { plugins: Di }, r)), await ki(r));
    }
    if ((e || Ce(), e instanceof Error)) throw e;
    return e;
  }
  if (n.includes(`application/json`)) {
    let e = await t.json(),
      n = _(e);
    if (n) throw n;
    if (ne(e)) throw e;
    return e;
  }
  if (!t.ok) throw Error(await t.text());
  return t;
}
async function Ri(e, t) {
  let n = e.getReader(),
    r = { refs: new Map(), plugins: t },
    i = (e) => {
      n.cancel(e).catch(() => {});
    },
    a,
    o = [];
  try {
    let e = await n.read();
    if (e.done) throw Error(`Stream ended before first object`);
    a = Oi(JSON.parse(e.value), r, o);
  } catch (e) {
    throw (i(e), n.releaseLock(), e);
  }
  return (
    (async () => {
      let e = [];
      try {
        for (;;) {
          let t = await n.read();
          if (t.done) return;
          (Oi(JSON.parse(t.value), r, e), Ai(e));
        }
      } catch (e) {
        (i(e), console.error(`Stream processing error:`, e));
      } finally {
        n.releaseLock();
      }
    })(),
    await ki(o),
    a
  );
}
function zi(e) {
  let t = `/_serverFn/` + e;
  return Object.assign(
    (...e) => {
      let n = m()?.serverFns?.fetch;
      return Ni(t, e, n ?? fetch);
    },
    { url: t, serverFnMeta: { id: e }, [p]: !0 },
  );
}
var Bi = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if ((r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n))
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return ((n = r.ref), { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r });
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  Vi = o((e, t) => {
    t.exports = Bi();
  }),
  Q = l(d(), 1),
  Hi = Vi(),
  Ui = () => !0,
  Wi = () => !1;
function Gi({ children: e, fallback: t = null }) {
  return (0, Hi.jsx)(Q.Fragment, { children: Ki() ? e : t });
}
function Ki(e = !0) {
  return Q.useSyncExternalStore(qi, Ui, e ? Wi : Ui);
}
function qi() {
  return () => {};
}
var Ji = Q.createContext(null);
function Yi(e) {
  return Q.useContext(Ji);
}
var Xi = o((e) => {
    var t = d();
    function n(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var r = typeof Object.is == `function` ? Object.is : n,
      i = t.useState,
      a = t.useEffect,
      o = t.useLayoutEffect,
      s = t.useDebugValue;
    function c(e, t) {
      var n = t(),
        r = i({ inst: { value: n, getSnapshot: t } }),
        c = r[0].inst,
        u = r[1];
      return (
        o(
          function () {
            ((c.value = n), (c.getSnapshot = t), l(c) && u({ inst: c }));
          },
          [e, n, t],
        ),
        a(
          function () {
            return (
              l(c) && u({ inst: c }),
              e(function () {
                l(c) && u({ inst: c });
              })
            );
          },
          [e],
        ),
        s(n),
        n
      );
    }
    function l(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !r(e, n);
      } catch {
        return !0;
      }
    }
    function u(e, t) {
      return t();
    }
    var f =
      typeof window > `u` || window.document === void 0 || window.document.createElement === void 0 ? u : c;
    e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
  }),
  Zi = o((e, t) => {
    t.exports = Xi();
  }),
  Qi = o((e) => {
    var t = d(),
      n = Zi();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useSyncExternalStore,
      o = t.useRef,
      s = t.useEffect,
      c = t.useMemo,
      l = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, u) {
      var d = o(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = c(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (o = e), (e = r(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (s = t);
              }
              return (s = e);
            }
            if (((t = s), i(o, e))) return t;
            var n = r(e);
            return u !== void 0 && u(t, n) ? ((o = e), t) : ((o = e), (s = n));
          }
          var a = !1,
            o,
            s,
            c = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            c === null
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, n, r, u],
      );
      var p = a(e, d[0], d[1]);
      return (
        s(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        l(p),
        p
      );
    };
  }),
  $i = o((e, t) => {
    t.exports = Qi();
  })();
function ea(e, t) {
  return e === t;
}
function ta(e, t = (e) => e, n) {
  let r = n?.compare ?? ea,
    i = (0, Q.useCallback)(
      (t) => {
        let { unsubscribe: n } = e.subscribe(t);
        return n;
      },
      [e],
    ),
    a = (0, Q.useCallback)(() => e.get(), [e]);
  return (0, $i.useSyncExternalStoreWithSelector)(i, a, a, t, r);
}
function na(...e) {
  let t = Q.useRef(e),
    n = t.current;
  return (
    e.forEach((e, t) => {
      C(n[t], e, !1, !0) || (n[t] = e);
    }),
    t.current
  );
}
function ra(e, t) {
  e.preloadRoute(t).catch((e) => {
    (console.warn(e), console.warn(Ei));
  });
}
var ia = { compare: (e, t) => e[0] === t[0] && e[1] === t[1] };
function aa(e, t) {
  let n = typeof e == `string` && ce(e);
  if (n) return t.has(n) ? e : null;
}
function oa(e, t, n, r, i) {
  let a = _e(e.pathname, r),
    o = _e(t.pathname, r);
  return (n?.exact ? a !== o : !a.startsWith(o) || (a.length !== o.length && a[o.length] !== `/`)) ||
    ((n?.includeSearch ?? !0) && !C(e.search, t.search, !n?.exact, n?.explicitUndefined))
    ? !1
    : !n?.includeHash || (i && e.hash === t.hash);
}
function sa(e, t, n) {
  let r = Yi(),
    i = Q.useRef(null),
    a = Q.useCallback(
      (e) => {
        if (((i.current = e), typeof t == `function`)) return t(e);
        t && (t.current = e);
      },
      [t],
    ),
    {
      activeOptions: o,
      to: s,
      preload: c,
      preloadDelay: l,
      hashScrollIntoView: u,
      replace: d,
      startTransition: f,
      resetScroll: p,
      viewTransition: ee,
      ignoreBlocker: te,
      disabled: m,
      target: ne,
      onClick: h,
      onBlur: g,
      onFocus: _,
      onMouseEnter: v,
      onMouseLeave: re,
      onTouchStart: y,
    } = e,
    b = Ki(!!o?.includeHash),
    [ie, ae, x] = na(e.search, e.params, o),
    [S, C] = Q.useMemo(
      () => [e, { ...e }],
      [r, e.from, e._fromLocation, e.hash, e.to, ie, ae, e.state, e.mask, e.unsafeRelative],
    ),
    oe = Q.useMemo(() => {
      let e = aa(s, r.protocolAllowlist);
      if (e !== void 0) {
        let t = [e ?? void 0];
        return () => t;
      }
      let t, n;
      return (e) => {
        S._fromLocation || (C._fromLocation = e);
        let i = r.buildLocation(C),
          a = ha(i, r, m);
        return (
          (t && t[0] === a) || ((t = [a, !(m || (a && !ce(a))) && void 0]), (n = [a, !0])),
          t[1] !== void 0 && oa(e, i, x, r.basepath, b) ? n : t
        );
      };
    }, [x, m, b, S, C, r, s]),
    [w, se] = ta(r.stores.location, oe, ia),
    T = se === void 0 && w,
    E = m || w === void 0,
    D = Q.useRef(!1),
    O = e.reloadDocument || T || E ? !1 : (c ?? r.options.defaultPreload),
    le = l ?? r.options.defaultPreloadDelay ?? 0,
    k = Q.useCallback(
      (e) => {
        let t = e?.isIntersecting;
        (t ?? O === `intent`)
          ? le
            ? pa.has(i) ||
              pa.set(
                i,
                setTimeout(() => {
                  (pa.delete(i), ra(r, S));
                }, le),
              )
            : ra(r, S)
          : t === !1 && ma(i);
      },
      [r, S, i, O, le],
    );
  Q.useEffect(() => {
    if (!O) return;
    O === `render` && !D.current && ((D.current = !0), ra(r, S));
    let e = !0,
      t;
    return (
      O === `viewport` &&
        i.current &&
        typeof IntersectionObserver == `function` &&
        ((t = new IntersectionObserver(
          (t) => {
            e && k(t.pop());
          },
          { rootMargin: `100px` },
        )),
        t.observe(i.current)),
      () => {
        ((e = !1), t?.disconnect(), ma(i));
      }
    );
  }, [r, S, O, k, i]);
  let A = da(e, n);
  if (((A.ref = t ? a : i), T)) return ((A.href = T), A);
  let ue = (e) => {
      let t = ne ?? e.currentTarget.getAttribute(`target`);
      E ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.defaultPrevented ||
        (t && t !== `_self`) ||
        e.button !== 0 ||
        (e.preventDefault(),
        r.navigate({
          ...S,
          replace: d,
          resetScroll: p,
          hashScrollIntoView: u,
          startTransition: f,
          viewTransition: ee,
          ignoreBlocker: te,
        }));
    },
    de = () => {
      O === `intent` && ra(r, S);
    },
    fe = () => {
      O === `intent` && ma(i);
    };
  return (
    (A.onClick = $(h, ue)),
    (A.onBlur = $(g, fe)),
    (A.onFocus = $(_, k)),
    (A.onMouseEnter = $(v, k)),
    (A.onMouseLeave = $(re, fe)),
    (A.onTouchStart = $(y, de)),
    fa(A, e, se, w, E, n)
  );
}
var ca = {},
  la = { className: `active` },
  ua = new Set([
    `to`,
    `params`,
    `search`,
    `hash`,
    `state`,
    `mask`,
    `from`,
    `unsafeRelative`,
    `_fromLocation`,
    `reloadDocument`,
    `preload`,
    `preloadDelay`,
    `preloadIntentProximity`,
    `hashScrollIntoView`,
    `replace`,
    `startTransition`,
    `resetScroll`,
    `viewTransition`,
    `ignoreBlocker`,
    `activeProps`,
    `inactiveProps`,
    `activeOptions`,
    `_asChild`,
  ]);
function da(e, t) {
  let n = {};
  for (let r in e)
    ua.has(r) || (r === `type` && t !== void 0) || (r === `disabled` && t === `a`) || (n[r] = e[r]);
  return n;
}
function fa(e, t, n, r, i, a) {
  let { activeProps: o, inactiveProps: s, className: c, style: l, target: u } = t,
    d = re(n ? o : s, {}) ?? (n ? la : ca);
  (Object.assign(e, d), (e.href = r), a !== `a` && (e.disabled = i), (e.target = u));
  let f = d.style;
  (l || f) && (e.style = l && f ? { ...l, ...f } : l || f);
  let p = d.className;
  return (
    (c || p) && (e.className = c ? (p ? `${c} ${p}` : c) : p),
    i && ((e.role = `link`), (e[`aria-disabled`] = !0)),
    n && ((e[`data-status`] = `active`), (e[`aria-current`] = `page`)),
    e
  );
}
var pa = new WeakMap(),
  ma = (e) => {
    (clearTimeout(pa.get(e)), pa.delete(e));
  },
  $ = (e, t) => (e ? (n) => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t);
function ha(e, t, n) {
  if (n) return;
  let r = e.maskedLocation ?? e,
    i = r.external ? r.publicHref : t.history.createHref(r.publicHref) || `/`;
  if ((!r.external && i === r.publicHref) || !O(i, t.protocolAllowlist)) return i;
}
var ga = Q.memo(
  Q.forwardRef((e, t) => {
    let n = e._asChild || `a`,
      r = sa(e, t, n),
      i =
        typeof e.children == `function`
          ? e.children({ isActive: r[`data-status`] === `active` })
          : e.children;
    return Q.createElement(n, r, i);
  }),
  _a,
);
function _a(e, t) {
  let n = 0;
  for (let r in t) if ((n++, e[r] !== t[r] && (!ua.has(r) || !C(e[r], t[r], !1, !0)))) return !1;
  for (let t in e) n--;
  return n === 0;
}
function va(e) {
  return e !== `__proto__` && e !== `constructor` && e !== `prototype`;
}
function ya(e, t) {
  let n = Object.create(null);
  if (e) for (let t of Object.keys(e)) va(t) && (n[t] = e[t]);
  if (t && typeof t == `object`) for (let e of Object.keys(t)) va(e) && (n[e] = t[e]);
  return n;
}
function ba(e) {
  if (!e) return Object.create(null);
  let t = Object.create(null);
  for (let n of Object.keys(e)) va(n) && (t[n] = e[n]);
  return t;
}
var xa = () => {
    throw Error(`createServerOnlyFn() functions can only be called on the server!`);
  },
  Sa = (e, t) => {
    let n = t || e || {};
    n.method === void 0 && (n.method = `GET`);
    let r = (e) => Sa(void 0, { ...n, validator: e, inputValidator: e });
    return Object.assign((e) => Sa(void 0, { ...n, ...e }), {
      options: n,
      middleware: (e) => {
        let t = [...(n.middleware || [])];
        e.forEach((e) => {
          ee in e ? e.options.middleware && t.push(...e.options.middleware) : t.push(e);
        });
        let r = Sa(void 0, { ...n, middleware: t });
        return ((r[ee] = !0), r);
      },
      validator: r,
      inputValidator: r,
      handler: (...e) => {
        let [t, r] = e,
          i = { ...n, extractedFn: t, serverFn: r },
          a = [...(i.middleware || []), Ea(i)];
        return (
          (t.method = n.method),
          Object.assign(
            async (e) => {
              let n = await Ca(a, `client`, {
                  ...t,
                  ...i,
                  data: e?.data,
                  headers: e?.headers,
                  signal: e?.signal,
                  fetch: e?.fetch,
                  context: ba(),
                }),
                r = _(n.error);
              if (r) throw r;
              if (n.error) throw n.error;
              return n.result;
            },
            {
              ...t,
              method: n.method,
              __executeServer: async (e) => {
                let r = xa(),
                  i = r.contextAfterGlobalMiddlewares;
                return await Ca(a, `server`, {
                  ...t,
                  data: e.data,
                  method: e.method ?? n.method,
                  serverFnMeta: t.serverFnMeta,
                  context: ya(e.context, i),
                  request: r.request,
                }).then((e) => ({ result: e.result, error: e.error, context: e.sendContext }));
              },
            },
          )
        );
      },
    });
  };
async function Ca(e, t, n) {
  let r = wa([...(m()?.functionMiddleware || []), ...e]);
  if (t === `server`) {
    let e = xa({ throwIfNotFound: !1 });
    e?.executedRequestMiddlewares && (r = r.filter((t) => !e.executedRequestMiddlewares.has(t)));
  }
  let i = async (e) => {
    let n = r.shift();
    if (!n) return e;
    try {
      let r = `validator` in n.options ? n.options.validator : void 0;
      (!r && `inputValidator` in n.options && (r = n.options.inputValidator),
        r && t === `server` && (e.data = await Ta(r, e.data)));
      let a;
      if (
        (t === `client`
          ? `client` in n.options && (a = n.options.client)
          : `server` in n.options && (a = n.options.server),
        a)
      ) {
        let t = async (t = {}) => {
            let n = await i({
              ...e,
              ...t,
              context: ya(e.context, t.context),
              sendContext: ya(e.sendContext, t.sendContext),
              headers: ii(e.headers, t.headers),
              _callSiteFetch: e._callSiteFetch,
              fetch: e._callSiteFetch ?? t.fetch ?? e.fetch,
              result: t.result === void 0 ? (t instanceof Response ? t : e.result) : t.result,
              error: t.error ?? e.error,
            });
            if (n.error) throw n.error;
            return n;
          },
          n = await a({ ...e, next: t });
        if (g(n)) return { ...e, error: n };
        if (n instanceof Response) return { ...e, result: n };
        if (!n)
          throw Error(
            `User middleware returned undefined. You must call next() or return a result in your middlewares.`,
          );
        return n;
      }
      return i(e);
    } catch (t) {
      return { ...e, error: t };
    }
  };
  return i({
    ...n,
    headers: n.headers || {},
    sendContext: n.sendContext || {},
    context: n.context || ba(),
    _callSiteFetch: n.fetch,
  });
}
function wa(e, t = 100) {
  let n = new Set(),
    r = [],
    i = (e, a) => {
      if (a > t)
        throw Error(`Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`);
      e.forEach((e) => {
        (e.options.middleware && i(e.options.middleware, a + 1), n.has(e) || (n.add(e), r.push(e)));
      });
    };
  return (i(e, 0), r);
}
async function Ta(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = await e[`~standard`].validate(t);
    if (n.issues) throw Error(JSON.stringify(n.issues, void 0, 2));
    return n.value;
  }
  if (`parse` in e) return e.parse(t);
  if (typeof e == `function`) return e(t);
  throw Error(`Invalid validator type!`);
}
function Ea(e) {
  return {
    "~types": void 0,
    options: {
      inputValidator: e.validator ?? e.inputValidator,
      client: async ({ next: t, sendContext: n, fetch: r, ...i }) => {
        let a = { ...i, context: n, fetch: r };
        return t(await e.extractedFn?.(a));
      },
      server: async ({ next: t, ...n }) => {
        let r = await e.serverFn?.(n);
        return t({ ...n, result: r });
      },
    },
  };
}
export {
  y as A,
  p as B,
  ue as C,
  re as D,
  A as E,
  D as F,
  o as H,
  x as I,
  g as L,
  oe as M,
  v as N,
  ce as O,
  ae as P,
  h as R,
  ie as S,
  de as T,
  s as U,
  d as V,
  l as W,
  ge as _,
  Ji as a,
  E as b,
  Vi as c,
  we as d,
  Ce as f,
  ve as g,
  Se as h,
  Yi as i,
  O as j,
  b as k,
  zi as l,
  ye as m,
  ga as n,
  Gi as o,
  pe as p,
  ta as r,
  Ki as s,
  Sa as t,
  Ee as u,
  me as v,
  C as w,
  fe as x,
  he as y,
  ne as z,
};
