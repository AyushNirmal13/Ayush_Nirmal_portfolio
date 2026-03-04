(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) u(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const f of d.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && u(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function u(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = o(c);
    fetch(c.href, d);
  }
})();
function Wy(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default")
    ? a.default
    : a;
}
var jr = { exports: {} },
  ul = {};
var fd;
function $y() {
  if (fd) return ul;
  fd = 1;
  var a = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function o(u, c, d) {
    var f = null;
    if (
      (d !== void 0 && (f = "" + d),
        c.key !== void 0 && (f = "" + c.key),
        "key" in c)
    ) {
      d = {};
      for (var m in c) m !== "key" && (d[m] = c[m]);
    } else d = c;
    return (
      (c = d.ref),
      { $$typeof: a, type: u, key: f, ref: c !== void 0 ? c : null, props: d }
    );
  }
  return (ul.Fragment = i), (ul.jsx = o), (ul.jsxs = o), ul;
}
var hd;
function Iy() {
  return hd || ((hd = 1), (jr.exports = $y())), jr.exports;
}
var E = Iy(),
  Vr = { exports: {} },
  it = {};
var dd;
function t3() {
  if (dd) return it;
  dd = 1;
  var a = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    f = Symbol.for("react.context"),
    m = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    y = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    S = Symbol.iterator;
  function _(T) {
    return T === null || typeof T != "object"
      ? null
      : ((T = (S && T[S]) || T["@@iterator"]),
        typeof T == "function" ? T : null);
  }
  var w = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () { },
    enqueueReplaceState: function () { },
    enqueueSetState: function () { },
  },
    B = Object.assign,
    H = {};
  function Y(T, j, Z) {
    (this.props = T),
      (this.context = j),
      (this.refs = H),
      (this.updater = Z || w);
  }
  (Y.prototype.isReactComponent = {}),
    (Y.prototype.setState = function (T, j) {
      if (typeof T != "object" && typeof T != "function" && T != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, T, j, "setState");
    }),
    (Y.prototype.forceUpdate = function (T) {
      this.updater.enqueueForceUpdate(this, T, "forceUpdate");
    });
  function G() { }
  G.prototype = Y.prototype;
  function V(T, j, Z) {
    (this.props = T),
      (this.context = j),
      (this.refs = H),
      (this.updater = Z || w);
  }
  var X = (V.prototype = new G());
  (X.constructor = V), B(X, Y.prototype), (X.isPureReactComponent = !0);
  var k = Array.isArray;
  function P() { }
  var K = { H: null, A: null, T: null, S: null },
    Q = Object.prototype.hasOwnProperty;
  function et(T, j, Z) {
    var $ = Z.ref;
    return {
      $$typeof: a,
      type: T,
      key: j,
      ref: $ !== void 0 ? $ : null,
      props: Z,
    };
  }
  function ft(T, j) {
    return et(T.type, j, T.props);
  }
  function At(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function xt(T) {
    var j = { "=": "=0", ":": "=2" };
    return (
      "$" +
      T.replace(/[=:]/g, function (Z) {
        return j[Z];
      })
    );
  }
  var Xt = /\/+/g;
  function Ft(T, j) {
    return typeof T == "object" && T !== null && T.key != null
      ? xt("" + T.key)
      : j.toString(36);
  }
  function Ht(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (
        (typeof T.status == "string"
          ? T.then(P, P)
          : ((T.status = "pending"),
            T.then(
              function (j) {
                T.status === "pending" &&
                  ((T.status = "fulfilled"), (T.value = j));
              },
              function (j) {
                T.status === "pending" &&
                  ((T.status = "rejected"), (T.reason = j));
              }
            )),
          T.status)
        ) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function R(T, j, Z, $, st) {
    var ht = typeof T;
    (ht === "undefined" || ht === "boolean") && (T = null);
    var Tt = !1;
    if (T === null) Tt = !0;
    else
      switch (ht) {
        case "bigint":
        case "string":
        case "number":
          Tt = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case i:
              Tt = !0;
              break;
            case v:
              return (Tt = T._init), R(Tt(T._payload), j, Z, $, st);
          }
      }
    if (Tt)
      return (
        (st = st(T)),
        (Tt = $ === "" ? "." + Ft(T, 0) : $),
        k(st)
          ? ((Z = ""),
            Tt != null && (Z = Tt.replace(Xt, "$&/") + "/"),
            R(st, j, Z, "", function (pi) {
              return pi;
            }))
          : st != null &&
          (At(st) &&
            (st = ft(
              st,
              Z +
              (st.key == null || (T && T.key === st.key)
                ? ""
                : ("" + st.key).replace(Xt, "$&/") + "/") +
              Tt
            )),
            j.push(st)),
        1
      );
    Tt = 0;
    var ue = $ === "" ? "." : $ + ":";
    if (k(T))
      for (var Yt = 0; Yt < T.length; Yt++)
        ($ = T[Yt]), (ht = ue + Ft($, Yt)), (Tt += R($, j, Z, ht, st));
    else if (((Yt = _(T)), typeof Yt == "function"))
      for (T = Yt.call(T), Yt = 0; !($ = T.next()).done;)
        ($ = $.value), (ht = ue + Ft($, Yt++)), (Tt += R($, j, Z, ht, st));
    else if (ht === "object") {
      if (typeof T.then == "function") return R(Ht(T), j, Z, $, st);
      throw (
        ((j = String(T)),
          Error(
            "Objects are not valid as a React child (found: " +
            (j === "[object Object]"
              ? "object with keys {" + Object.keys(T).join(", ") + "}"
              : j) +
            "). If you meant to render a collection of children, use an array instead."
          ))
      );
    }
    return Tt;
  }
  function q(T, j, Z) {
    if (T == null) return T;
    var $ = [],
      st = 0;
    return (
      R(T, $, "", "", function (ht) {
        return j.call(Z, ht, st++);
      }),
      $
    );
  }
  function F(T) {
    if (T._status === -1) {
      var j = T._result;
      (j = j()),
        j.then(
          function (Z) {
            (T._status === 0 || T._status === -1) &&
              ((T._status = 1), (T._result = Z));
          },
          function (Z) {
            (T._status === 0 || T._status === -1) &&
              ((T._status = 2), (T._result = Z));
          }
        ),
        T._status === -1 && ((T._status = 0), (T._result = j));
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var lt =
    typeof reportError == "function"
      ? reportError
      : function (T) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var j = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof T == "object" &&
                T !== null &&
                typeof T.message == "string"
                ? String(T.message)
                : String(T),
            error: T,
          });
          if (!window.dispatchEvent(j)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", T);
          return;
        }
        console.error(T);
      },
    rt = {
      map: q,
      forEach: function (T, j, Z) {
        q(
          T,
          function () {
            j.apply(this, arguments);
          },
          Z
        );
      },
      count: function (T) {
        var j = 0;
        return (
          q(T, function () {
            j++;
          }),
          j
        );
      },
      toArray: function (T) {
        return (
          q(T, function (j) {
            return j;
          }) || []
        );
      },
      only: function (T) {
        if (!At(T))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return T;
      },
    };
  return (
    (it.Activity = b),
    (it.Children = rt),
    (it.Component = Y),
    (it.Fragment = o),
    (it.Profiler = c),
    (it.PureComponent = V),
    (it.StrictMode = u),
    (it.Suspense = p),
    (it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K),
    (it.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (T) {
        return K.H.useMemoCache(T);
      },
    }),
    (it.cache = function (T) {
      return function () {
        return T.apply(null, arguments);
      };
    }),
    (it.cacheSignal = function () {
      return null;
    }),
    (it.cloneElement = function (T, j, Z) {
      if (T == null)
        throw Error(
          "The argument must be a React element, but you passed " + T + "."
        );
      var $ = B({}, T.props),
        st = T.key;
      if (j != null)
        for (ht in (j.key !== void 0 && (st = "" + j.key), j))
          !Q.call(j, ht) ||
            ht === "key" ||
            ht === "__self" ||
            ht === "__source" ||
            (ht === "ref" && j.ref === void 0) ||
            ($[ht] = j[ht]);
      var ht = arguments.length - 2;
      if (ht === 1) $.children = Z;
      else if (1 < ht) {
        for (var Tt = Array(ht), ue = 0; ue < ht; ue++)
          Tt[ue] = arguments[ue + 2];
        $.children = Tt;
      }
      return et(T.type, st, $);
    }),
    (it.createContext = function (T) {
      return (
        (T = {
          $$typeof: f,
          _currentValue: T,
          _currentValue2: T,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (T.Provider = T),
        (T.Consumer = { $$typeof: d, _context: T }),
        T
      );
    }),
    (it.createElement = function (T, j, Z) {
      var $,
        st = {},
        ht = null;
      if (j != null)
        for ($ in (j.key !== void 0 && (ht = "" + j.key), j))
          Q.call(j, $) &&
            $ !== "key" &&
            $ !== "__self" &&
            $ !== "__source" &&
            (st[$] = j[$]);
      var Tt = arguments.length - 2;
      if (Tt === 1) st.children = Z;
      else if (1 < Tt) {
        for (var ue = Array(Tt), Yt = 0; Yt < Tt; Yt++)
          ue[Yt] = arguments[Yt + 2];
        st.children = ue;
      }
      if (T && T.defaultProps)
        for ($ in ((Tt = T.defaultProps), Tt))
          st[$] === void 0 && (st[$] = Tt[$]);
      return et(T, ht, st);
    }),
    (it.createRef = function () {
      return { current: null };
    }),
    (it.forwardRef = function (T) {
      return { $$typeof: m, render: T };
    }),
    (it.isValidElement = At),
    (it.lazy = function (T) {
      return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: F };
    }),
    (it.memo = function (T, j) {
      return { $$typeof: y, type: T, compare: j === void 0 ? null : j };
    }),
    (it.startTransition = function (T) {
      var j = K.T,
        Z = {};
      K.T = Z;
      try {
        var $ = T(),
          st = K.S;
        st !== null && st(Z, $),
          typeof $ == "object" &&
          $ !== null &&
          typeof $.then == "function" &&
          $.then(P, lt);
      } catch (ht) {
        lt(ht);
      } finally {
        j !== null && Z.types !== null && (j.types = Z.types), (K.T = j);
      }
    }),
    (it.unstable_useCacheRefresh = function () {
      return K.H.useCacheRefresh();
    }),
    (it.use = function (T) {
      return K.H.use(T);
    }),
    (it.useActionState = function (T, j, Z) {
      return K.H.useActionState(T, j, Z);
    }),
    (it.useCallback = function (T, j) {
      return K.H.useCallback(T, j);
    }),
    (it.useContext = function (T) {
      return K.H.useContext(T);
    }),
    (it.useDebugValue = function () { }),
    (it.useDeferredValue = function (T, j) {
      return K.H.useDeferredValue(T, j);
    }),
    (it.useEffect = function (T, j) {
      return K.H.useEffect(T, j);
    }),
    (it.useEffectEvent = function (T) {
      return K.H.useEffectEvent(T);
    }),
    (it.useId = function () {
      return K.H.useId();
    }),
    (it.useImperativeHandle = function (T, j, Z) {
      return K.H.useImperativeHandle(T, j, Z);
    }),
    (it.useInsertionEffect = function (T, j) {
      return K.H.useInsertionEffect(T, j);
    }),
    (it.useLayoutEffect = function (T, j) {
      return K.H.useLayoutEffect(T, j);
    }),
    (it.useMemo = function (T, j) {
      return K.H.useMemo(T, j);
    }),
    (it.useOptimistic = function (T, j) {
      return K.H.useOptimistic(T, j);
    }),
    (it.useReducer = function (T, j, Z) {
      return K.H.useReducer(T, j, Z);
    }),
    (it.useRef = function (T) {
      return K.H.useRef(T);
    }),
    (it.useState = function (T) {
      return K.H.useState(T);
    }),
    (it.useSyncExternalStore = function (T, j, Z) {
      return K.H.useSyncExternalStore(T, j, Z);
    }),
    (it.useTransition = function () {
      return K.H.useTransition();
    }),
    (it.version = "19.2.4"),
    it
  );
}
var md;
function uo() {
  return md || ((md = 1), (Vr.exports = t3())), Vr.exports;
}
var J = uo();
const Sa = Wy(J);
var Br = { exports: {} },
  rl = {},
  Ur = { exports: {} },
  Lr = {};
var pd;
function e3() {
  return (
    pd ||
    ((pd = 1),
      (function (a) {
        function i(R, q) {
          var F = R.length;
          R.push(q);
          t: for (; 0 < F;) {
            var lt = (F - 1) >>> 1,
              rt = R[lt];
            if (0 < c(rt, q)) (R[lt] = q), (R[F] = rt), (F = lt);
            else break t;
          }
        }
        function o(R) {
          return R.length === 0 ? null : R[0];
        }
        function u(R) {
          if (R.length === 0) return null;
          var q = R[0],
            F = R.pop();
          if (F !== q) {
            R[0] = F;
            t: for (var lt = 0, rt = R.length, T = rt >>> 1; lt < T;) {
              var j = 2 * (lt + 1) - 1,
                Z = R[j],
                $ = j + 1,
                st = R[$];
              if (0 > c(Z, F))
                $ < rt && 0 > c(st, Z)
                  ? ((R[lt] = st), (R[$] = F), (lt = $))
                  : ((R[lt] = Z), (R[j] = F), (lt = j));
              else if ($ < rt && 0 > c(st, F))
                (R[lt] = st), (R[$] = F), (lt = $);
              else break t;
            }
          }
          return q;
        }
        function c(R, q) {
          var F = R.sortIndex - q.sortIndex;
          return F !== 0 ? F : R.id - q.id;
        }
        if (
          ((a.unstable_now = void 0),
            typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          a.unstable_now = function () {
            return d.now();
          };
        } else {
          var f = Date,
            m = f.now();
          a.unstable_now = function () {
            return f.now() - m;
          };
        }
        var p = [],
          y = [],
          v = 1,
          b = null,
          S = 3,
          _ = !1,
          w = !1,
          B = !1,
          H = !1,
          Y = typeof setTimeout == "function" ? setTimeout : null,
          G = typeof clearTimeout == "function" ? clearTimeout : null,
          V = typeof setImmediate < "u" ? setImmediate : null;
        function X(R) {
          for (var q = o(y); q !== null;) {
            if (q.callback === null) u(y);
            else if (q.startTime <= R)
              u(y), (q.sortIndex = q.expirationTime), i(p, q);
            else break;
            q = o(y);
          }
        }
        function k(R) {
          if (((B = !1), X(R), !w))
            if (o(p) !== null) (w = !0), P || ((P = !0), xt());
            else {
              var q = o(y);
              q !== null && Ht(k, q.startTime - R);
            }
        }
        var P = !1,
          K = -1,
          Q = 5,
          et = -1;
        function ft() {
          return H ? !0 : !(a.unstable_now() - et < Q);
        }
        function At() {
          if (((H = !1), P)) {
            var R = a.unstable_now();
            et = R;
            var q = !0;
            try {
              t: {
                (w = !1), B && ((B = !1), G(K), (K = -1)), (_ = !0);
                var F = S;
                try {
                  e: {
                    for (
                      X(R), b = o(p);
                      b !== null && !(b.expirationTime > R && ft());

                    ) {
                      var lt = b.callback;
                      if (typeof lt == "function") {
                        (b.callback = null), (S = b.priorityLevel);
                        var rt = lt(b.expirationTime <= R);
                        if (((R = a.unstable_now()), typeof rt == "function")) {
                          (b.callback = rt), X(R), (q = !0);
                          break e;
                        }
                        b === o(p) && u(p), X(R);
                      } else u(p);
                      b = o(p);
                    }
                    if (b !== null) q = !0;
                    else {
                      var T = o(y);
                      T !== null && Ht(k, T.startTime - R), (q = !1);
                    }
                  }
                  break t;
                } finally {
                  (b = null), (S = F), (_ = !1);
                }
                q = void 0;
              }
            } finally {
              q ? xt() : (P = !1);
            }
          }
        }
        var xt;
        if (typeof V == "function")
          xt = function () {
            V(At);
          };
        else if (typeof MessageChannel < "u") {
          var Xt = new MessageChannel(),
            Ft = Xt.port2;
          (Xt.port1.onmessage = At),
            (xt = function () {
              Ft.postMessage(null);
            });
        } else
          xt = function () {
            Y(At, 0);
          };
        function Ht(R, q) {
          K = Y(function () {
            R(a.unstable_now());
          }, q);
        }
        (a.unstable_IdlePriority = 5),
          (a.unstable_ImmediatePriority = 1),
          (a.unstable_LowPriority = 4),
          (a.unstable_NormalPriority = 3),
          (a.unstable_Profiling = null),
          (a.unstable_UserBlockingPriority = 2),
          (a.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (a.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
              )
              : (Q = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (a.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (a.unstable_next = function (R) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var q = 3;
                break;
              default:
                q = S;
            }
            var F = S;
            S = q;
            try {
              return R();
            } finally {
              S = F;
            }
          }),
          (a.unstable_requestPaint = function () {
            H = !0;
          }),
          (a.unstable_runWithPriority = function (R, q) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var F = S;
            S = R;
            try {
              return q();
            } finally {
              S = F;
            }
          }),
          (a.unstable_scheduleCallback = function (R, q, F) {
            var lt = a.unstable_now();
            switch (
            (typeof F == "object" && F !== null
              ? ((F = F.delay),
                (F = typeof F == "number" && 0 < F ? lt + F : lt))
              : (F = lt),
              R)
            ) {
              case 1:
                var rt = -1;
                break;
              case 2:
                rt = 250;
                break;
              case 5:
                rt = 1073741823;
                break;
              case 4:
                rt = 1e4;
                break;
              default:
                rt = 5e3;
            }
            return (
              (rt = F + rt),
              (R = {
                id: v++,
                callback: q,
                priorityLevel: R,
                startTime: F,
                expirationTime: rt,
                sortIndex: -1,
              }),
              F > lt
                ? ((R.sortIndex = F),
                  i(y, R),
                  o(p) === null &&
                  R === o(y) &&
                  (B ? (G(K), (K = -1)) : (B = !0), Ht(k, F - lt)))
                : ((R.sortIndex = rt),
                  i(p, R),
                  w || _ || ((w = !0), P || ((P = !0), xt()))),
              R
            );
          }),
          (a.unstable_shouldYield = ft),
          (a.unstable_wrapCallback = function (R) {
            var q = S;
            return function () {
              var F = S;
              S = q;
              try {
                return R.apply(this, arguments);
              } finally {
                S = F;
              }
            };
          });
      })(Lr)),
    Lr
  );
}
var yd;
function n3() {
  return yd || ((yd = 1), (Ur.exports = e3())), Ur.exports;
}
var Hr = { exports: {} },
  se = {};
var gd;
function a3() {
  if (gd) return se;
  gd = 1;
  var a = uo();
  function i(p) {
    var y = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        y += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      y +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o() { }
  var u = {
    d: {
      f: o,
      r: function () {
        throw Error(i(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o,
    },
    p: 0,
    findDOMNode: null,
  },
    c = Symbol.for("react.portal");
  function d(p, y, v) {
    var b =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: b == null ? null : "" + b,
      children: p,
      containerInfo: y,
      implementation: v,
    };
  }
  var f = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(p, y) {
    if (p === "font") return "";
    if (typeof y == "string") return y === "use-credentials" ? y : "";
  }
  return (
    (se.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
    (se.createPortal = function (p, y) {
      var v =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!y || (y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11))
        throw Error(i(299));
      return d(p, y, null, v);
    }),
    (se.flushSync = function (p) {
      var y = f.T,
        v = u.p;
      try {
        if (((f.T = null), (u.p = 2), p)) return p();
      } finally {
        (f.T = y), (u.p = v), u.d.f();
      }
    }),
    (se.preconnect = function (p, y) {
      typeof p == "string" &&
        (y
          ? ((y = y.crossOrigin),
            (y =
              typeof y == "string"
                ? y === "use-credentials"
                  ? y
                  : ""
                : void 0))
          : (y = null),
          u.d.C(p, y));
    }),
    (se.prefetchDNS = function (p) {
      typeof p == "string" && u.d.D(p);
    }),
    (se.preinit = function (p, y) {
      if (typeof p == "string" && y && typeof y.as == "string") {
        var v = y.as,
          b = m(v, y.crossOrigin),
          S = typeof y.integrity == "string" ? y.integrity : void 0,
          _ = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
        v === "style"
          ? u.d.S(p, typeof y.precedence == "string" ? y.precedence : void 0, {
            crossOrigin: b,
            integrity: S,
            fetchPriority: _,
          })
          : v === "script" &&
          u.d.X(p, {
            crossOrigin: b,
            integrity: S,
            fetchPriority: _,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          });
      }
    }),
    (se.preinitModule = function (p, y) {
      if (typeof p == "string")
        if (typeof y == "object" && y !== null) {
          if (y.as == null || y.as === "script") {
            var v = m(y.as, y.crossOrigin);
            u.d.M(p, {
              crossOrigin: v,
              integrity: typeof y.integrity == "string" ? y.integrity : void 0,
              nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            });
          }
        } else y == null && u.d.M(p);
    }),
    (se.preload = function (p, y) {
      if (
        typeof p == "string" &&
        typeof y == "object" &&
        y !== null &&
        typeof y.as == "string"
      ) {
        var v = y.as,
          b = m(v, y.crossOrigin);
        u.d.L(p, v, {
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          type: typeof y.type == "string" ? y.type : void 0,
          fetchPriority:
            typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
          referrerPolicy:
            typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
          imageSrcSet:
            typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
          imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
          media: typeof y.media == "string" ? y.media : void 0,
        });
      }
    }),
    (se.preloadModule = function (p, y) {
      if (typeof p == "string")
        if (y) {
          var v = m(y.as, y.crossOrigin);
          u.d.m(p, {
            as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
            crossOrigin: v,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          });
        } else u.d.m(p);
    }),
    (se.requestFormReset = function (p) {
      u.d.r(p);
    }),
    (se.unstable_batchedUpdates = function (p, y) {
      return p(y);
    }),
    (se.useFormState = function (p, y, v) {
      return f.H.useFormState(p, y, v);
    }),
    (se.useFormStatus = function () {
      return f.H.useHostTransitionStatus();
    }),
    (se.version = "19.2.4"),
    se
  );
}
var vd;
function i3() {
  if (vd) return Hr.exports;
  vd = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), (Hr.exports = a3()), Hr.exports;
}
var bd;
function l3() {
  if (bd) return rl;
  bd = 1;
  var a = n3(),
    i = uo(),
    o = i3();
  function u(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do (e = t), (e.flags & 4098) !== 0 && (n = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function f(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function p(t) {
    if (d(t) !== t) throw Error(u(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(u(188));
      return e !== t ? null : t;
    }
    for (var n = t, l = e; ;) {
      var s = n.return;
      if (s === null) break;
      var r = s.alternate;
      if (r === null) {
        if (((l = s.return), l !== null)) {
          n = l;
          continue;
        }
        break;
      }
      if (s.child === r.child) {
        for (r = s.child; r;) {
          if (r === n) return p(s), t;
          if (r === l) return p(s), e;
          r = r.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== l.return) (n = s), (l = r);
      else {
        for (var h = !1, g = s.child; g;) {
          if (g === n) {
            (h = !0), (n = s), (l = r);
            break;
          }
          if (g === l) {
            (h = !0), (l = s), (n = r);
            break;
          }
          g = g.sibling;
        }
        if (!h) {
          for (g = r.child; g;) {
            if (g === n) {
              (h = !0), (n = r), (l = s);
              break;
            }
            if (g === l) {
              (h = !0), (l = r), (n = s);
              break;
            }
            g = g.sibling;
          }
          if (!h) throw Error(u(189));
        }
      }
      if (n.alternate !== l) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = v(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var b = Object.assign,
    S = Symbol.for("react.element"),
    _ = Symbol.for("react.transitional.element"),
    w = Symbol.for("react.portal"),
    B = Symbol.for("react.fragment"),
    H = Symbol.for("react.strict_mode"),
    Y = Symbol.for("react.profiler"),
    G = Symbol.for("react.consumer"),
    V = Symbol.for("react.context"),
    X = Symbol.for("react.forward_ref"),
    k = Symbol.for("react.suspense"),
    P = Symbol.for("react.suspense_list"),
    K = Symbol.for("react.memo"),
    Q = Symbol.for("react.lazy"),
    et = Symbol.for("react.activity"),
    ft = Symbol.for("react.memo_cache_sentinel"),
    At = Symbol.iterator;
  function xt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (At && t[At]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Xt = Symbol.for("react.client.reference");
  function Ft(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Xt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case B:
        return "Fragment";
      case Y:
        return "Profiler";
      case H:
        return "StrictMode";
      case k:
        return "Suspense";
      case P:
        return "SuspenseList";
      case et:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case w:
          return "Portal";
        case V:
          return t.displayName || "Context";
        case G:
          return (t._context.displayName || "Context") + ".Consumer";
        case X:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
            ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case K:
          return (
            (e = t.displayName || null), e !== null ? e : Ft(t.type) || "Memo"
          );
        case Q:
          (e = t._payload), (t = t._init);
          try {
            return Ft(t(e));
          } catch { }
      }
    return null;
  }
  var Ht = Array.isArray,
    R = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    q = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    F = { pending: !1, data: null, method: null, action: null },
    lt = [],
    rt = -1;
  function T(t) {
    return { current: t };
  }
  function j(t) {
    0 > rt || ((t.current = lt[rt]), (lt[rt] = null), rt--);
  }
  function Z(t, e) {
    rt++, (lt[rt] = t.current), (t.current = e);
  }
  var $ = T(null),
    st = T(null),
    ht = T(null),
    Tt = T(null);
  function ue(t, e) {
    switch ((Z(ht, e), Z(st, t), Z($, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? jh(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          (e = jh(e)), (t = Vh(e, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    j($), Z($, t);
  }
  function Yt() {
    j($), j(st), j(ht);
  }
  function pi(t) {
    t.memoizedState !== null && Z(Tt, t);
    var e = $.current,
      n = Vh(e, t.type);
    e !== n && (Z(st, t), Z($, n));
  }
  function Dl(t) {
    st.current === t && (j($), j(st)),
      Tt.current === t && (j(Tt), (il._currentValue = F));
  }
  var yo, cf;
  function Wn(t) {
    if (yo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        (yo = (e && e[1]) || ""),
          (cf =
            -1 <
              n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
                ? "@unknown:0:0"
                : "");
      }
    return (
      `
` +
      yo +
      t +
      cf
    );
  }
  var go = !1;
  function vo(t, e) {
    if (!t || go) return "";
    go = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var L = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(L.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                  typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(L, []);
                } catch (O) {
                  var C = O;
                }
                Reflect.construct(t, [], L);
              } else {
                try {
                  L.call();
                } catch (O) {
                  C = O;
                }
                t.call(L.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                C = O;
              }
              (L = t()) &&
                typeof L.catch == "function" &&
                L.catch(function () { });
            }
          } catch (O) {
            if (O && C && typeof O.stack == "string") return [O.stack, C.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      s &&
        s.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var r = l.DetermineComponentFrameRoot(),
        h = r[0],
        g = r[1];
      if (h && g) {
        var x = h.split(`
`),
          z = g.split(`
`);
        for (
          s = l = 0;
          l < x.length && !x[l].includes("DetermineComponentFrameRoot");

        )
          l++;
        for (; s < z.length && !z[s].includes("DetermineComponentFrameRoot");)
          s++;
        if (l === x.length || s === z.length)
          for (
            l = x.length - 1, s = z.length - 1;
            1 <= l && 0 <= s && x[l] !== z[s];

          )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (x[l] !== z[s]) {
            if (l !== 1 || s !== 1)
              do
                if ((l--, s--, 0 > s || x[l] !== z[s])) {
                  var N =
                    `
` + x[l].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                    N.includes("<anonymous>") &&
                    (N = N.replace("<anonymous>", t.displayName)),
                    N
                  );
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      (go = !1), (Error.prepareStackTrace = n);
    }
    return (n = t ? t.displayName || t.name : "") ? Wn(n) : "";
  }
  function zp(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Wn(t.type);
      case 16:
        return Wn("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Wn("Suspense Fallback")
          : Wn("Suspense");
      case 19:
        return Wn("SuspenseList");
      case 0:
      case 15:
        return vo(t.type, !1);
      case 11:
        return vo(t.type.render, !1);
      case 1:
        return vo(t.type, !0);
      case 31:
        return Wn("Activity");
      default:
        return "";
    }
  }
  function ff(t) {
    try {
      var e = "",
        n = null;
      do (e += zp(t, n)), (n = t), (t = t.return);
      while (t);
      return e;
    } catch (l) {
      return (
        `
Error generating stack: ` +
        l.message +
        `
` +
        l.stack
      );
    }
  }
  var bo = Object.prototype.hasOwnProperty,
    So = a.unstable_scheduleCallback,
    xo = a.unstable_cancelCallback,
    Cp = a.unstable_shouldYield,
    wp = a.unstable_requestPaint,
    Se = a.unstable_now,
    Op = a.unstable_getCurrentPriorityLevel,
    hf = a.unstable_ImmediatePriority,
    df = a.unstable_UserBlockingPriority,
    zl = a.unstable_NormalPriority,
    Rp = a.unstable_LowPriority,
    mf = a.unstable_IdlePriority,
    Np = a.log,
    jp = a.unstable_setDisableYieldValue,
    yi = null,
    xe = null;
  function xn(t) {
    if (
      (typeof Np == "function" && jp(t),
        xe && typeof xe.setStrictMode == "function")
    )
      try {
        xe.setStrictMode(yi, t);
      } catch { }
  }
  var Te = Math.clz32 ? Math.clz32 : Up,
    Vp = Math.log,
    Bp = Math.LN2;
  function Up(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((Vp(t) / Bp) | 0)) | 0;
  }
  var Cl = 256,
    wl = 262144,
    Ol = 4194304;
  function $n(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Rl(t, e, n) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var s = 0,
      r = t.suspendedLanes,
      h = t.pingedLanes;
    t = t.warmLanes;
    var g = l & 134217727;
    return (
      g !== 0
        ? ((l = g & ~r),
          l !== 0
            ? (s = $n(l))
            : ((h &= g),
              h !== 0
                ? (s = $n(h))
                : n || ((n = g & ~t), n !== 0 && (s = $n(n)))))
        : ((g = l & ~r),
          g !== 0
            ? (s = $n(g))
            : h !== 0
              ? (s = $n(h))
              : n || ((n = l & ~t), n !== 0 && (s = $n(n)))),
      s === 0
        ? 0
        : e !== 0 &&
          e !== s &&
          (e & r) === 0 &&
          ((r = s & -s),
            (n = e & -e),
            r >= n || (r === 32 && (n & 4194048) !== 0))
          ? e
          : s
    );
  }
  function gi(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Lp(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function pf() {
    var t = Ol;
    return (Ol <<= 1), (Ol & 62914560) === 0 && (Ol = 4194304), t;
  }
  function To(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function vi(t, e) {
    (t.pendingLanes |= e),
      e !== 268435456 &&
      ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function Hp(t, e, n, l, s, r) {
    var h = t.pendingLanes;
    (t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= n),
      (t.entangledLanes &= n),
      (t.errorRecoveryDisabledLanes &= n),
      (t.shellSuspendCounter = 0);
    var g = t.entanglements,
      x = t.expirationTimes,
      z = t.hiddenUpdates;
    for (n = h & ~n; 0 < n;) {
      var N = 31 - Te(n),
        L = 1 << N;
      (g[N] = 0), (x[N] = -1);
      var C = z[N];
      if (C !== null)
        for (z[N] = null, N = 0; N < C.length; N++) {
          var O = C[N];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~L;
    }
    l !== 0 && yf(t, l, 0),
      r !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(h & ~e));
  }
  function yf(t, e, n) {
    (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
    var l = 31 - Te(e);
    (t.entangledLanes |= e),
      (t.entanglements[l] = t.entanglements[l] | 1073741824 | (n & 261930));
  }
  function gf(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n;) {
      var l = 31 - Te(n),
        s = 1 << l;
      (s & e) | (t[l] & e) && (t[l] |= e), (n &= ~s);
    }
  }
  function vf(t, e) {
    var n = e & -e;
    return (
      (n = (n & 42) !== 0 ? 1 : Ao(n)),
      (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    );
  }
  function Ao(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Eo(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function bf() {
    var t = q.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : id(t.type));
  }
  function Sf(t, e) {
    var n = q.p;
    try {
      return (q.p = t), e();
    } finally {
      q.p = n;
    }
  }
  var Tn = Math.random().toString(36).slice(2),
    te = "__reactFiber$" + Tn,
    de = "__reactProps$" + Tn,
    Ta = "__reactContainer$" + Tn,
    Mo = "__reactEvents$" + Tn,
    Yp = "__reactListeners$" + Tn,
    qp = "__reactHandles$" + Tn,
    xf = "__reactResources$" + Tn,
    bi = "__reactMarker$" + Tn;
  function _o(t) {
    delete t[te], delete t[de], delete t[Mo], delete t[Yp], delete t[qp];
  }
  function Aa(t) {
    var e = t[te];
    if (e) return e;
    for (var n = t.parentNode; n;) {
      if ((e = n[Ta] || n[te])) {
        if (
          ((n = e.alternate),
            e.child !== null || (n !== null && n.child !== null))
        )
          for (t = Gh(t); t !== null;) {
            if ((n = t[te])) return n;
            t = Gh(t);
          }
        return e;
      }
      (t = n), (n = t.parentNode);
    }
    return null;
  }
  function Ea(t) {
    if ((t = t[te] || t[Ta])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Si(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(u(33));
  }
  function Ma(t) {
    var e = t[xf];
    return (
      e ||
      (e = t[xf] =
        { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function $t(t) {
    t[bi] = !0;
  }
  var Tf = new Set(),
    Af = {};
  function In(t, e) {
    _a(t, e), _a(t + "Capture", e);
  }
  function _a(t, e) {
    for (Af[t] = e, t = 0; t < e.length; t++) Tf.add(e[t]);
  }
  var Gp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ),
    Ef = {},
    Mf = {};
  function Xp(t) {
    return bo.call(Mf, t)
      ? !0
      : bo.call(Ef, t)
        ? !1
        : Gp.test(t)
          ? (Mf[t] = !0)
          : ((Ef[t] = !0), !1);
  }
  function Nl(t, e, n) {
    if (Xp(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + n);
      }
  }
  function jl(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + n);
    }
  }
  function tn(t, e, n, l) {
    if (l === null) t.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, "" + l);
    }
  }
  function we(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function _f(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Qp(t, e, n) {
    var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof l < "u" &&
      typeof l.get == "function" &&
      typeof l.set == "function"
    ) {
      var s = l.get,
        r = l.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return s.call(this);
          },
          set: function (h) {
            (n = "" + h), r.call(this, h);
          },
        }),
        Object.defineProperty(t, e, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (h) {
            n = "" + h;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function Do(t) {
    if (!t._valueTracker) {
      var e = _f(t) ? "checked" : "value";
      t._valueTracker = Qp(t, e, "" + t[e]);
    }
  }
  function Df(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      l = "";
    return (
      t && (l = _f(t) ? (t.checked ? "true" : "false") : t.value),
      (t = l),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function Vl(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Kp = /[\n"\\]/g;
  function Oe(t) {
    return t.replace(Kp, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function zo(t, e, n, l, s, r, h, g) {
    (t.name = ""),
      h != null &&
        typeof h != "function" &&
        typeof h != "symbol" &&
        typeof h != "boolean"
        ? (t.type = h)
        : t.removeAttribute("type"),
      e != null
        ? h === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
          (t.value = "" + we(e))
          : t.value !== "" + we(e) && (t.value = "" + we(e))
        : (h !== "submit" && h !== "reset") || t.removeAttribute("value"),
      e != null
        ? Co(t, h, we(e))
        : n != null
          ? Co(t, h, we(n))
          : l != null && t.removeAttribute("value"),
      s == null && r != null && (t.defaultChecked = !!r),
      s != null &&
      (t.checked = s && typeof s != "function" && typeof s != "symbol"),
      g != null &&
        typeof g != "function" &&
        typeof g != "symbol" &&
        typeof g != "boolean"
        ? (t.name = "" + we(g))
        : t.removeAttribute("name");
  }
  function zf(t, e, n, l, s, r, h, g) {
    if (
      (r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        typeof r != "boolean" &&
        (t.type = r),
        e != null || n != null)
    ) {
      if (!((r !== "submit" && r !== "reset") || e != null)) {
        Do(t);
        return;
      }
      (n = n != null ? "" + we(n) : ""),
        (e = e != null ? "" + we(e) : n),
        g || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (l = l ?? s),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (t.checked = g ? t.checked : !!l),
      (t.defaultChecked = !!l),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean" &&
      (t.name = h),
      Do(t);
  }
  function Co(t, e, n) {
    (e === "number" && Vl(t.ownerDocument) === t) ||
      t.defaultValue === "" + n ||
      (t.defaultValue = "" + n);
  }
  function Da(t, e, n, l) {
    if (((t = t.options), e)) {
      e = {};
      for (var s = 0; s < n.length; s++) e["$" + n[s]] = !0;
      for (n = 0; n < t.length; n++)
        (s = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== s && (t[n].selected = s),
          s && l && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + we(n), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === n) {
          (t[s].selected = !0), l && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Cf(t, e, n) {
    if (
      e != null &&
      ((e = "" + we(e)), e !== t.value && (t.value = e), n == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + we(n) : "";
  }
  function wf(t, e, n, l) {
    if (e == null) {
      if (l != null) {
        if (n != null) throw Error(u(92));
        if (Ht(l)) {
          if (1 < l.length) throw Error(u(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), (e = n);
    }
    (n = we(e)),
      (t.defaultValue = n),
      (l = t.textContent),
      l === n && l !== "" && l !== null && (t.value = l),
      Do(t);
  }
  function za(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Zp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Of(t, e, n) {
    var l = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? l
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : l
        ? t.setProperty(e, n)
        : typeof n != "number" || n === 0 || Zp.has(e)
          ? e === "float"
            ? (t.cssFloat = n)
            : (t[e] = ("" + n).trim())
          : (t[e] = n + "px");
  }
  function Rf(t, e, n) {
    if (e != null && typeof e != "object") throw Error(u(62));
    if (((t = t.style), n != null)) {
      for (var l in n)
        !n.hasOwnProperty(l) ||
          (e != null && e.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? t.setProperty(l, "")
            : l === "float"
              ? (t.cssFloat = "")
              : (t[l] = ""));
      for (var s in e)
        (l = e[s]), e.hasOwnProperty(s) && n[s] !== l && Of(t, s, l);
    } else for (var r in e) e.hasOwnProperty(r) && Of(t, r, e[r]);
  }
  function wo(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var kp = new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"],
  ]),
    Jp =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Bl(t) {
    return Jp.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function en() { }
  var Oo = null;
  function Ro(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Ca = null,
    wa = null;
  function Nf(t) {
    var e = Ea(t);
    if (e && (t = e.stateNode)) {
      var n = t[de] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (zo(
              t,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
              (e = n.name),
              n.type === "radio" && e != null)
          ) {
            for (n = t; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + Oe("" + e) + '"][type="radio"]'
              ),
              e = 0;
              e < n.length;
              e++
            ) {
              var l = n[e];
              if (l !== t && l.form === t.form) {
                var s = l[de] || null;
                if (!s) throw Error(u(90));
                zo(
                  l,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              (l = n[e]), l.form === t.form && Df(l);
          }
          break t;
        case "textarea":
          Cf(t, n.value, n.defaultValue);
          break t;
        case "select":
          (e = n.value), e != null && Da(t, !!n.multiple, e, !1);
      }
    }
  }
  var No = !1;
  function jf(t, e, n) {
    if (No) return t(e, n);
    No = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (
        ((No = !1),
          (Ca !== null || wa !== null) &&
          (As(), Ca && ((e = Ca), (t = wa), (wa = Ca = null), Nf(e), t)))
      )
        for (e = 0; e < t.length; e++) Nf(t[e]);
    }
  }
  function xi(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var l = n[de] || null;
    if (l === null) return null;
    n = l[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) ||
          ((t = t.type),
            (l = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
          (t = !l);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(u(231, e, typeof n));
    return n;
  }
  var nn = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
    jo = !1;
  if (nn)
    try {
      var Ti = {};
      Object.defineProperty(Ti, "passive", {
        get: function () {
          jo = !0;
        },
      }),
        window.addEventListener("test", Ti, Ti),
        window.removeEventListener("test", Ti, Ti);
    } catch {
      jo = !1;
    }
  var An = null,
    Vo = null,
    Ul = null;
  function Vf() {
    if (Ul) return Ul;
    var t,
      e = Vo,
      n = e.length,
      l,
      s = "value" in An ? An.value : An.textContent,
      r = s.length;
    for (t = 0; t < n && e[t] === s[t]; t++);
    var h = n - t;
    for (l = 1; l <= h && e[n - l] === s[r - l]; l++);
    return (Ul = s.slice(t, 1 < l ? 1 - l : void 0));
  }
  function Ll(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Hl() {
    return !0;
  }
  function Bf() {
    return !1;
  }
  function me(t) {
    function e(n, l, s, r, h) {
      (this._reactName = n),
        (this._targetInst = s),
        (this.type = l),
        (this.nativeEvent = r),
        (this.target = h),
        (this.currentTarget = null);
      for (var g in t)
        t.hasOwnProperty(g) && ((n = t[g]), (this[g] = n ? n(r) : r[g]));
      return (
        (this.isDefaultPrevented = (
          r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1
        )
          ? Hl
          : Bf),
        (this.isPropagationStopped = Bf),
        this
      );
    }
    return (
      b(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
              (this.isDefaultPrevented = Hl));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
              (this.isPropagationStopped = Hl));
        },
        persist: function () { },
        isPersistent: Hl,
      }),
      e
    );
  }
  var ta = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
    Yl = me(ta),
    Ai = b({}, ta, { view: 0, detail: 0 }),
    Fp = me(Ai),
    Bo,
    Uo,
    Ei,
    ql = b({}, Ai, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Ho,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ei &&
            (Ei && t.type === "mousemove"
              ? ((Bo = t.screenX - Ei.screenX), (Uo = t.screenY - Ei.screenY))
              : (Uo = Bo = 0),
              (Ei = t)),
            Bo);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Uo;
      },
    }),
    Uf = me(ql),
    Pp = b({}, ql, { dataTransfer: 0 }),
    Wp = me(Pp),
    $p = b({}, Ai, { relatedTarget: 0 }),
    Lo = me($p),
    Ip = b({}, ta, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    t4 = me(Ip),
    e4 = b({}, ta, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    n4 = me(e4),
    a4 = b({}, ta, { data: 0 }),
    Lf = me(a4),
    i4 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    l4 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    s4 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function o4(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = s4[t])
        ? !!e[t]
        : !1;
  }
  function Ho() {
    return o4;
  }
  var u4 = b({}, Ai, {
    key: function (t) {
      if (t.key) {
        var e = i4[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress"
        ? ((t = Ll(t)), t === 13 ? "Enter" : String.fromCharCode(t))
        : t.type === "keydown" || t.type === "keyup"
          ? l4[t.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ho,
    charCode: function (t) {
      return t.type === "keypress" ? Ll(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress"
        ? Ll(t)
        : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
    },
  }),
    r4 = me(u4),
    c4 = b({}, ql, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Hf = me(c4),
    f4 = b({}, Ai, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ho,
    }),
    h4 = me(f4),
    d4 = b({}, ta, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    m4 = me(d4),
    p4 = b({}, ql, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    y4 = me(p4),
    g4 = b({}, ta, { newState: 0, oldState: 0 }),
    v4 = me(g4),
    b4 = [9, 13, 27, 32],
    Yo = nn && "CompositionEvent" in window,
    Mi = null;
  nn && "documentMode" in document && (Mi = document.documentMode);
  var S4 = nn && "TextEvent" in window && !Mi,
    Yf = nn && (!Yo || (Mi && 8 < Mi && 11 >= Mi)),
    qf = " ",
    Gf = !1;
  function Xf(t, e) {
    switch (t) {
      case "keyup":
        return b4.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Qf(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var Oa = !1;
  function x4(t, e) {
    switch (t) {
      case "compositionend":
        return Qf(e);
      case "keypress":
        return e.which !== 32 ? null : ((Gf = !0), qf);
      case "textInput":
        return (t = e.data), t === qf && Gf ? null : t;
      default:
        return null;
    }
  }
  function T4(t, e) {
    if (Oa)
      return t === "compositionend" || (!Yo && Xf(t, e))
        ? ((t = Vf()), (Ul = Vo = An = null), (Oa = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Yf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var A4 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Kf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!A4[t.type] : e === "textarea";
  }
  function Zf(t, e, n, l) {
    Ca ? (wa ? wa.push(l) : (wa = [l])) : (Ca = l),
      (e = ws(e, "onChange")),
      0 < e.length &&
      ((n = new Yl("onChange", "change", null, n, l)),
        t.push({ event: n, listeners: e }));
  }
  var _i = null,
    Di = null;
  function E4(t) {
    zh(t, 0);
  }
  function Gl(t) {
    var e = Si(t);
    if (Df(e)) return t;
  }
  function kf(t, e) {
    if (t === "change") return e;
  }
  var Jf = !1;
  if (nn) {
    var qo;
    if (nn) {
      var Go = "oninput" in document;
      if (!Go) {
        var Ff = document.createElement("div");
        Ff.setAttribute("oninput", "return;"),
          (Go = typeof Ff.oninput == "function");
      }
      qo = Go;
    } else qo = !1;
    Jf = qo && (!document.documentMode || 9 < document.documentMode);
  }
  function Pf() {
    _i && (_i.detachEvent("onpropertychange", Wf), (Di = _i = null));
  }
  function Wf(t) {
    if (t.propertyName === "value" && Gl(Di)) {
      var e = [];
      Zf(e, Di, t, Ro(t)), jf(E4, e);
    }
  }
  function M4(t, e, n) {
    t === "focusin"
      ? (Pf(), (_i = e), (Di = n), _i.attachEvent("onpropertychange", Wf))
      : t === "focusout" && Pf();
  }
  function _4(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Gl(Di);
  }
  function D4(t, e) {
    if (t === "click") return Gl(e);
  }
  function z4(t, e) {
    if (t === "input" || t === "change") return Gl(e);
  }
  function C4(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ae = typeof Object.is == "function" ? Object.is : C4;
  function zi(t, e) {
    if (Ae(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      l = Object.keys(e);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var s = n[l];
      if (!bo.call(e, s) || !Ae(t[s], e[s])) return !1;
    }
    return !0;
  }
  function $f(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function If(t, e) {
    var n = $f(t);
    t = 0;
    for (var l; n;) {
      if (n.nodeType === 3) {
        if (((l = t + n.textContent.length), t <= e && l >= e))
          return { node: n, offset: e - t };
        t = l;
      }
      t: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = $f(n);
    }
  }
  function t0(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? t0(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function e0(t) {
    t =
      t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Vl(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Vl(t.document);
    }
    return e;
  }
  function Xo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var w4 = nn && "documentMode" in document && 11 >= document.documentMode,
    Ra = null,
    Qo = null,
    Ci = null,
    Ko = !1;
  function n0(t, e, n) {
    var l =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ko ||
      Ra == null ||
      Ra !== Vl(l) ||
      ((l = Ra),
        "selectionStart" in l && Xo(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (Ci && zi(Ci, l)) ||
        ((Ci = l),
          (l = ws(Qo, "onSelect")),
          0 < l.length &&
          ((e = new Yl("onSelect", "select", null, e, n)),
            t.push({ event: e, listeners: l }),
            (e.target = Ra))));
  }
  function ea(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var Na = {
    animationend: ea("Animation", "AnimationEnd"),
    animationiteration: ea("Animation", "AnimationIteration"),
    animationstart: ea("Animation", "AnimationStart"),
    transitionrun: ea("Transition", "TransitionRun"),
    transitionstart: ea("Transition", "TransitionStart"),
    transitioncancel: ea("Transition", "TransitionCancel"),
    transitionend: ea("Transition", "TransitionEnd"),
  },
    Zo = {},
    a0 = {};
  nn &&
    ((a0 = document.createElement("div").style),
      "AnimationEvent" in window ||
      (delete Na.animationend.animation,
        delete Na.animationiteration.animation,
        delete Na.animationstart.animation),
      "TransitionEvent" in window || delete Na.transitionend.transition);
  function na(t) {
    if (Zo[t]) return Zo[t];
    if (!Na[t]) return t;
    var e = Na[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in a0) return (Zo[t] = e[n]);
    return t;
  }
  var i0 = na("animationend"),
    l0 = na("animationiteration"),
    s0 = na("animationstart"),
    O4 = na("transitionrun"),
    R4 = na("transitionstart"),
    N4 = na("transitioncancel"),
    o0 = na("transitionend"),
    u0 = new Map(),
    ko =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  ko.push("scrollEnd");
  function Xe(t, e) {
    u0.set(t, e), In(e, [t]);
  }
  var Xl =
    typeof reportError == "function"
      ? reportError
      : function (t) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var e = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                ? String(t.message)
                : String(t),
            error: t,
          });
          if (!window.dispatchEvent(e)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", t);
          return;
        }
        console.error(t);
      },
    Re = [],
    ja = 0,
    Jo = 0;
  function Ql() {
    for (var t = ja, e = (Jo = ja = 0); e < t;) {
      var n = Re[e];
      Re[e++] = null;
      var l = Re[e];
      Re[e++] = null;
      var s = Re[e];
      Re[e++] = null;
      var r = Re[e];
      if (((Re[e++] = null), l !== null && s !== null)) {
        var h = l.pending;
        h === null ? (s.next = s) : ((s.next = h.next), (h.next = s)),
          (l.pending = s);
      }
      r !== 0 && r0(n, s, r);
    }
  }
  function Kl(t, e, n, l) {
    (Re[ja++] = t),
      (Re[ja++] = e),
      (Re[ja++] = n),
      (Re[ja++] = l),
      (Jo |= l),
      (t.lanes |= l),
      (t = t.alternate),
      t !== null && (t.lanes |= l);
  }
  function Fo(t, e, n, l) {
    return Kl(t, e, n, l), Zl(t);
  }
  function aa(t, e) {
    return Kl(t, null, null, e), Zl(t);
  }
  function r0(t, e, n) {
    t.lanes |= n;
    var l = t.alternate;
    l !== null && (l.lanes |= n);
    for (var s = !1, r = t.return; r !== null;)
      (r.childLanes |= n),
        (l = r.alternate),
        l !== null && (l.childLanes |= n),
        r.tag === 22 &&
        ((t = r.stateNode), t === null || t._visibility & 1 || (s = !0)),
        (t = r),
        (r = r.return);
    return t.tag === 3
      ? ((r = t.stateNode),
        s &&
        e !== null &&
        ((s = 31 - Te(n)),
          (t = r.hiddenUpdates),
          (l = t[s]),
          l === null ? (t[s] = [e]) : l.push(e),
          (e.lane = n | 536870912)),
        r)
      : null;
  }
  function Zl(t) {
    if (50 < Wi) throw ((Wi = 0), (ir = null), Error(u(185)));
    for (var e = t.return; e !== null;) (t = e), (e = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var Va = {};
  function j4(t, e, n, l) {
    (this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
        null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
        null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Ee(t, e, n, l) {
    return new j4(t, e, n, l);
  }
  function Po(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function an(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = Ee(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 65011712),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      (n.refCleanup = t.refCleanup),
      n
    );
  }
  function c0(t, e) {
    t.flags &= 65011714;
    var n = t.alternate;
    return (
      n === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = n.childLanes),
          (t.lanes = n.lanes),
          (t.child = n.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = n.memoizedProps),
          (t.memoizedState = n.memoizedState),
          (t.updateQueue = n.updateQueue),
          (t.type = n.type),
          (e = n.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function kl(t, e, n, l, s, r) {
    var h = 0;
    if (((l = t), typeof t == "function")) Po(t) && (h = 1);
    else if (typeof t == "string")
      h = Hy(t, n, $.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case et:
          return (t = Ee(31, n, e, s)), (t.elementType = et), (t.lanes = r), t;
        case B:
          return ia(n.children, s, r, e);
        case H:
          (h = 8), (s |= 24);
          break;
        case Y:
          return (
            (t = Ee(12, n, e, s | 2)), (t.elementType = Y), (t.lanes = r), t
          );
        case k:
          return (t = Ee(13, n, e, s)), (t.elementType = k), (t.lanes = r), t;
        case P:
          return (t = Ee(19, n, e, s)), (t.elementType = P), (t.lanes = r), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case V:
                h = 10;
                break t;
              case G:
                h = 9;
                break t;
              case X:
                h = 11;
                break t;
              case K:
                h = 14;
                break t;
              case Q:
                (h = 16), (l = null);
                break t;
            }
          (h = 29),
            (n = Error(u(130, t === null ? "null" : typeof t, ""))),
            (l = null);
      }
    return (
      (e = Ee(h, n, e, s)), (e.elementType = t), (e.type = l), (e.lanes = r), e
    );
  }
  function ia(t, e, n, l) {
    return (t = Ee(7, t, l, e)), (t.lanes = n), t;
  }
  function Wo(t, e, n) {
    return (t = Ee(6, t, null, e)), (t.lanes = n), t;
  }
  function f0(t) {
    var e = Ee(18, null, null, 0);
    return (e.stateNode = t), e;
  }
  function $o(t, e, n) {
    return (
      (e = Ee(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var h0 = new WeakMap();
  function Ne(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = h0.get(t);
      return n !== void 0
        ? n
        : ((e = { value: t, source: e, stack: ff(e) }), h0.set(t, e), e);
    }
    return { value: t, source: e, stack: ff(e) };
  }
  var Ba = [],
    Ua = 0,
    Jl = null,
    wi = 0,
    je = [],
    Ve = 0,
    En = null,
    Je = 1,
    Fe = "";
  function ln(t, e) {
    (Ba[Ua++] = wi), (Ba[Ua++] = Jl), (Jl = t), (wi = e);
  }
  function d0(t, e, n) {
    (je[Ve++] = Je), (je[Ve++] = Fe), (je[Ve++] = En), (En = t);
    var l = Je;
    t = Fe;
    var s = 32 - Te(l) - 1;
    (l &= ~(1 << s)), (n += 1);
    var r = 32 - Te(e) + s;
    if (30 < r) {
      var h = s - (s % 5);
      (r = (l & ((1 << h) - 1)).toString(32)),
        (l >>= h),
        (s -= h),
        (Je = (1 << (32 - Te(e) + s)) | (n << s) | l),
        (Fe = r + t);
    } else (Je = (1 << r) | (n << s) | l), (Fe = t);
  }
  function Io(t) {
    t.return !== null && (ln(t, 1), d0(t, 1, 0));
  }
  function tu(t) {
    for (; t === Jl;)
      (Jl = Ba[--Ua]), (Ba[Ua] = null), (wi = Ba[--Ua]), (Ba[Ua] = null);
    for (; t === En;)
      (En = je[--Ve]),
        (je[Ve] = null),
        (Fe = je[--Ve]),
        (je[Ve] = null),
        (Je = je[--Ve]),
        (je[Ve] = null);
  }
  function m0(t, e) {
    (je[Ve++] = Je),
      (je[Ve++] = Fe),
      (je[Ve++] = En),
      (Je = e.id),
      (Fe = e.overflow),
      (En = t);
  }
  var ee = null,
    wt = null,
    gt = !1,
    Mn = null,
    Be = !1,
    eu = Error(u(519));
  function _n(t) {
    var e = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        ""
      )
    );
    throw (Oi(Ne(e, t)), eu);
  }
  function p0(t) {
    var e = t.stateNode,
      n = t.type,
      l = t.memoizedProps;
    switch (((e[te] = t), (e[de] = l), n)) {
      case "dialog":
        mt("cancel", e), mt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        mt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ii.length; n++) mt(Ii[n], e);
        break;
      case "source":
        mt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        mt("error", e), mt("load", e);
        break;
      case "details":
        mt("toggle", e);
        break;
      case "input":
        mt("invalid", e),
          zf(
            e,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0
          );
        break;
      case "select":
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), wf(e, l.value, l.defaultValue, l.children);
    }
    (n = l.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
        e.textContent === "" + n ||
        l.suppressHydrationWarning === !0 ||
        Rh(e.textContent, n)
        ? (l.popover != null && (mt("beforetoggle", e), mt("toggle", e)),
          l.onScroll != null && mt("scroll", e),
          l.onScrollEnd != null && mt("scrollend", e),
          l.onClick != null && (e.onclick = en),
          (e = !0))
        : (e = !1),
      e || _n(t, !0);
  }
  function y0(t) {
    for (ee = t.return; ee;)
      switch (ee.tag) {
        case 5:
        case 31:
        case 13:
          Be = !1;
          return;
        case 27:
        case 3:
          Be = !0;
          return;
        default:
          ee = ee.return;
      }
  }
  function La(t) {
    if (t !== ee) return !1;
    if (!gt) return y0(t), (gt = !0), !1;
    var e = t.tag,
      n;
    if (
      ((n = e !== 3 && e !== 27) &&
        ((n = e === 5) &&
          ((n = t.type),
            (n =
              !(n !== "form" && n !== "button") || br(t.type, t.memoizedProps))),
          (n = !n)),
        n && wt && _n(t),
        y0(t),
        e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      wt = qh(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      wt = qh(t);
    } else
      e === 27
        ? ((e = wt), Yn(t.type) ? ((t = Er), (Er = null), (wt = t)) : (wt = e))
        : (wt = ee ? Le(t.stateNode.nextSibling) : null);
    return !0;
  }
  function la() {
    (wt = ee = null), (gt = !1);
  }
  function nu() {
    var t = Mn;
    return (
      t !== null &&
      (ve === null ? (ve = t) : ve.push.apply(ve, t), (Mn = null)),
      t
    );
  }
  function Oi(t) {
    Mn === null ? (Mn = [t]) : Mn.push(t);
  }
  var au = T(null),
    sa = null,
    sn = null;
  function Dn(t, e, n) {
    Z(au, e._currentValue), (e._currentValue = n);
  }
  function on(t) {
    (t._currentValue = au.current), j(au);
  }
  function iu(t, e, n) {
    for (; t !== null;) {
      var l = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), l !== null && (l.childLanes |= e))
          : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
          t === n)
      )
        break;
      t = t.return;
    }
  }
  function lu(t, e, n, l) {
    var s = t.child;
    for (s !== null && (s.return = t); s !== null;) {
      var r = s.dependencies;
      if (r !== null) {
        var h = s.child;
        r = r.firstContext;
        t: for (; r !== null;) {
          var g = r;
          r = s;
          for (var x = 0; x < e.length; x++)
            if (g.context === e[x]) {
              (r.lanes |= n),
                (g = r.alternate),
                g !== null && (g.lanes |= n),
                iu(r.return, n, t),
                l || (h = null);
              break t;
            }
          r = g.next;
        }
      } else if (s.tag === 18) {
        if (((h = s.return), h === null)) throw Error(u(341));
        (h.lanes |= n),
          (r = h.alternate),
          r !== null && (r.lanes |= n),
          iu(h, n, t),
          (h = null);
      } else h = s.child;
      if (h !== null) h.return = s;
      else
        for (h = s; h !== null;) {
          if (h === t) {
            h = null;
            break;
          }
          if (((s = h.sibling), s !== null)) {
            (s.return = h.return), (h = s);
            break;
          }
          h = h.return;
        }
      s = h;
    }
  }
  function Ha(t, e, n, l) {
    t = null;
    for (var s = e, r = !1; s !== null;) {
      if (!r) {
        if ((s.flags & 524288) !== 0) r = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var h = s.alternate;
        if (h === null) throw Error(u(387));
        if (((h = h.memoizedProps), h !== null)) {
          var g = s.type;
          Ae(s.pendingProps.value, h.value) ||
            (t !== null ? t.push(g) : (t = [g]));
        }
      } else if (s === Tt.current) {
        if (((h = s.alternate), h === null)) throw Error(u(387));
        h.memoizedState.memoizedState !== s.memoizedState.memoizedState &&
          (t !== null ? t.push(il) : (t = [il]));
      }
      s = s.return;
    }
    t !== null && lu(e, t, n, l), (e.flags |= 262144);
  }
  function Fl(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Ae(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function oa(t) {
    (sa = t),
      (sn = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function ne(t) {
    return g0(sa, t);
  }
  function Pl(t, e) {
    return sa === null && oa(t), g0(t, e);
  }
  function g0(t, e) {
    var n = e._currentValue;
    if (((e = { context: e, memoizedValue: n, next: null }), sn === null)) {
      if (t === null) throw Error(u(308));
      (sn = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288);
    } else sn = sn.next = e;
    return n;
  }
  var V4 =
    typeof AbortController < "u"
      ? AbortController
      : function () {
        var t = [],
          e = (this.signal = {
            aborted: !1,
            addEventListener: function (n, l) {
              t.push(l);
            },
          });
        this.abort = function () {
          (e.aborted = !0),
            t.forEach(function (n) {
              return n();
            });
        };
      },
    B4 = a.unstable_scheduleCallback,
    U4 = a.unstable_NormalPriority,
    Qt = {
      $$typeof: V,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function su() {
    return { controller: new V4(), data: new Map(), refCount: 0 };
  }
  function Ri(t) {
    t.refCount--,
      t.refCount === 0 &&
      B4(U4, function () {
        t.controller.abort();
      });
  }
  var Ni = null,
    ou = 0,
    Ya = 0,
    qa = null;
  function L4(t, e) {
    if (Ni === null) {
      var n = (Ni = []);
      (ou = 0),
        (Ya = cr()),
        (qa = {
          status: "pending",
          value: void 0,
          then: function (l) {
            n.push(l);
          },
        });
    }
    return ou++, e.then(v0, v0), e;
  }
  function v0() {
    if (--ou === 0 && Ni !== null) {
      qa !== null && (qa.status = "fulfilled");
      var t = Ni;
      (Ni = null), (Ya = 0), (qa = null);
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function H4(t, e) {
    var n = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (s) {
          n.push(s);
        },
      };
    return (
      t.then(
        function () {
          (l.status = "fulfilled"), (l.value = e);
          for (var s = 0; s < n.length; s++) (0, n[s])(e);
        },
        function (s) {
          for (l.status = "rejected", l.reason = s, s = 0; s < n.length; s++)
            (0, n[s])(void 0);
        }
      ),
      l
    );
  }
  var b0 = R.S;
  R.S = function (t, e) {
    (nh = Se()),
      typeof e == "object" &&
      e !== null &&
      typeof e.then == "function" &&
      L4(t, e),
      b0 !== null && b0(t, e);
  };
  var ua = T(null);
  function uu() {
    var t = ua.current;
    return t !== null ? t : Ct.pooledCache;
  }
  function Wl(t, e) {
    e === null ? Z(ua, ua.current) : Z(ua, e.pool);
  }
  function S0() {
    var t = uu();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var Ga = Error(u(460)),
    ru = Error(u(474)),
    $l = Error(u(542)),
    Il = { then: function () { } };
  function x0(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function T0(t, e, n) {
    switch (
    ((n = t[n]),
      n === void 0 ? t.push(e) : n !== e && (e.then(en, en), (e = n)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), E0(t), t);
      default:
        if (typeof e.status == "string") e.then(en, en);
        else {
          if (((t = Ct), t !== null && 100 < t.shellSuspendCounter))
            throw Error(u(482));
          (t = e),
            (t.status = "pending"),
            t.then(
              function (l) {
                if (e.status === "pending") {
                  var s = e;
                  (s.status = "fulfilled"), (s.value = l);
                }
              },
              function (l) {
                if (e.status === "pending") {
                  var s = e;
                  (s.status = "rejected"), (s.reason = l);
                }
              }
            );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), E0(t), t);
        }
        throw ((ca = e), Ga);
    }
  }
  function ra(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((ca = n), Ga)
        : n;
    }
  }
  var ca = null;
  function A0() {
    if (ca === null) throw Error(u(459));
    var t = ca;
    return (ca = null), t;
  }
  function E0(t) {
    if (t === Ga || t === $l) throw Error(u(483));
  }
  var Xa = null,
    ji = 0;
  function ts(t) {
    var e = ji;
    return (ji += 1), Xa === null && (Xa = []), T0(Xa, t, e);
  }
  function Vi(t, e) {
    (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
  }
  function es(t, e) {
    throw e.$$typeof === S
      ? Error(u(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          u(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t
          )
        ));
  }
  function M0(t) {
    function e(M, A) {
      if (t) {
        var D = M.deletions;
        D === null ? ((M.deletions = [A]), (M.flags |= 16)) : D.push(A);
      }
    }
    function n(M, A) {
      if (!t) return null;
      for (; A !== null;) e(M, A), (A = A.sibling);
      return null;
    }
    function l(M) {
      for (var A = new Map(); M !== null;)
        M.key !== null ? A.set(M.key, M) : A.set(M.index, M), (M = M.sibling);
      return A;
    }
    function s(M, A) {
      return (M = an(M, A)), (M.index = 0), (M.sibling = null), M;
    }
    function r(M, A, D) {
      return (
        (M.index = D),
        t
          ? ((D = M.alternate),
            D !== null
              ? ((D = D.index), D < A ? ((M.flags |= 67108866), A) : D)
              : ((M.flags |= 67108866), A))
          : ((M.flags |= 1048576), A)
      );
    }
    function h(M) {
      return t && M.alternate === null && (M.flags |= 67108866), M;
    }
    function g(M, A, D, U) {
      return A === null || A.tag !== 6
        ? ((A = Wo(D, M.mode, U)), (A.return = M), A)
        : ((A = s(A, D)), (A.return = M), A);
    }
    function x(M, A, D, U) {
      var nt = D.type;
      return nt === B
        ? N(M, A, D.props.children, U, D.key)
        : A !== null &&
          (A.elementType === nt ||
            (typeof nt == "object" &&
              nt !== null &&
              nt.$$typeof === Q &&
              ra(nt) === A.type))
          ? ((A = s(A, D.props)), Vi(A, D), (A.return = M), A)
          : ((A = kl(D.type, D.key, D.props, null, M.mode, U)),
            Vi(A, D),
            (A.return = M),
            A);
    }
    function z(M, A, D, U) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== D.containerInfo ||
        A.stateNode.implementation !== D.implementation
        ? ((A = $o(D, M.mode, U)), (A.return = M), A)
        : ((A = s(A, D.children || [])), (A.return = M), A);
    }
    function N(M, A, D, U, nt) {
      return A === null || A.tag !== 7
        ? ((A = ia(D, M.mode, U, nt)), (A.return = M), A)
        : ((A = s(A, D)), (A.return = M), A);
    }
    function L(M, A, D) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return (A = Wo("" + A, M.mode, D)), (A.return = M), A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case _:
            return (
              (D = kl(A.type, A.key, A.props, null, M.mode, D)),
              Vi(D, A),
              (D.return = M),
              D
            );
          case w:
            return (A = $o(A, M.mode, D)), (A.return = M), A;
          case Q:
            return (A = ra(A)), L(M, A, D);
        }
        if (Ht(A) || xt(A))
          return (A = ia(A, M.mode, D, null)), (A.return = M), A;
        if (typeof A.then == "function") return L(M, ts(A), D);
        if (A.$$typeof === V) return L(M, Pl(M, A), D);
        es(M, A);
      }
      return null;
    }
    function C(M, A, D, U) {
      var nt = A !== null ? A.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return nt !== null ? null : g(M, A, "" + D, U);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case _:
            return D.key === nt ? x(M, A, D, U) : null;
          case w:
            return D.key === nt ? z(M, A, D, U) : null;
          case Q:
            return (D = ra(D)), C(M, A, D, U);
        }
        if (Ht(D) || xt(D)) return nt !== null ? null : N(M, A, D, U, null);
        if (typeof D.then == "function") return C(M, A, ts(D), U);
        if (D.$$typeof === V) return C(M, A, Pl(M, D), U);
        es(M, D);
      }
      return null;
    }
    function O(M, A, D, U, nt) {
      if (
        (typeof U == "string" && U !== "") ||
        typeof U == "number" ||
        typeof U == "bigint"
      )
        return (M = M.get(D) || null), g(A, M, "" + U, nt);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case _:
            return (
              (M = M.get(U.key === null ? D : U.key) || null), x(A, M, U, nt)
            );
          case w:
            return (
              (M = M.get(U.key === null ? D : U.key) || null), z(A, M, U, nt)
            );
          case Q:
            return (U = ra(U)), O(M, A, D, U, nt);
        }
        if (Ht(U) || xt(U)) return (M = M.get(D) || null), N(A, M, U, nt, null);
        if (typeof U.then == "function") return O(M, A, D, ts(U), nt);
        if (U.$$typeof === V) return O(M, A, D, Pl(A, U), nt);
        es(A, U);
      }
      return null;
    }
    function W(M, A, D, U) {
      for (
        var nt = null, vt = null, tt = A, ut = (A = 0), yt = null;
        tt !== null && ut < D.length;
        ut++
      ) {
        tt.index > ut ? ((yt = tt), (tt = null)) : (yt = tt.sibling);
        var bt = C(M, tt, D[ut], U);
        if (bt === null) {
          tt === null && (tt = yt);
          break;
        }
        t && tt && bt.alternate === null && e(M, tt),
          (A = r(bt, A, ut)),
          vt === null ? (nt = bt) : (vt.sibling = bt),
          (vt = bt),
          (tt = yt);
      }
      if (ut === D.length) return n(M, tt), gt && ln(M, ut), nt;
      if (tt === null) {
        for (; ut < D.length; ut++)
          (tt = L(M, D[ut], U)),
            tt !== null &&
            ((A = r(tt, A, ut)),
              vt === null ? (nt = tt) : (vt.sibling = tt),
              (vt = tt));
        return gt && ln(M, ut), nt;
      }
      for (tt = l(tt); ut < D.length; ut++)
        (yt = O(tt, M, ut, D[ut], U)),
          yt !== null &&
          (t &&
            yt.alternate !== null &&
            tt.delete(yt.key === null ? ut : yt.key),
            (A = r(yt, A, ut)),
            vt === null ? (nt = yt) : (vt.sibling = yt),
            (vt = yt));
      return (
        t &&
        tt.forEach(function (Kn) {
          return e(M, Kn);
        }),
        gt && ln(M, ut),
        nt
      );
    }
    function at(M, A, D, U) {
      if (D == null) throw Error(u(151));
      for (
        var nt = null,
        vt = null,
        tt = A,
        ut = (A = 0),
        yt = null,
        bt = D.next();
        tt !== null && !bt.done;
        ut++, bt = D.next()
      ) {
        tt.index > ut ? ((yt = tt), (tt = null)) : (yt = tt.sibling);
        var Kn = C(M, tt, bt.value, U);
        if (Kn === null) {
          tt === null && (tt = yt);
          break;
        }
        t && tt && Kn.alternate === null && e(M, tt),
          (A = r(Kn, A, ut)),
          vt === null ? (nt = Kn) : (vt.sibling = Kn),
          (vt = Kn),
          (tt = yt);
      }
      if (bt.done) return n(M, tt), gt && ln(M, ut), nt;
      if (tt === null) {
        for (; !bt.done; ut++, bt = D.next())
          (bt = L(M, bt.value, U)),
            bt !== null &&
            ((A = r(bt, A, ut)),
              vt === null ? (nt = bt) : (vt.sibling = bt),
              (vt = bt));
        return gt && ln(M, ut), nt;
      }
      for (tt = l(tt); !bt.done; ut++, bt = D.next())
        (bt = O(tt, M, ut, bt.value, U)),
          bt !== null &&
          (t &&
            bt.alternate !== null &&
            tt.delete(bt.key === null ? ut : bt.key),
            (A = r(bt, A, ut)),
            vt === null ? (nt = bt) : (vt.sibling = bt),
            (vt = bt));
      return (
        t &&
        tt.forEach(function (Py) {
          return e(M, Py);
        }),
        gt && ln(M, ut),
        nt
      );
    }
    function zt(M, A, D, U) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === B &&
          D.key === null &&
          (D = D.props.children),
          typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case _:
            t: {
              for (var nt = D.key; A !== null;) {
                if (A.key === nt) {
                  if (((nt = D.type), nt === B)) {
                    if (A.tag === 7) {
                      n(M, A.sibling),
                        (U = s(A, D.props.children)),
                        (U.return = M),
                        (M = U);
                      break t;
                    }
                  } else if (
                    A.elementType === nt ||
                    (typeof nt == "object" &&
                      nt !== null &&
                      nt.$$typeof === Q &&
                      ra(nt) === A.type)
                  ) {
                    n(M, A.sibling),
                      (U = s(A, D.props)),
                      Vi(U, D),
                      (U.return = M),
                      (M = U);
                    break t;
                  }
                  n(M, A);
                  break;
                } else e(M, A);
                A = A.sibling;
              }
              D.type === B
                ? ((U = ia(D.props.children, M.mode, U, D.key)),
                  (U.return = M),
                  (M = U))
                : ((U = kl(D.type, D.key, D.props, null, M.mode, U)),
                  Vi(U, D),
                  (U.return = M),
                  (M = U));
            }
            return h(M);
          case w:
            t: {
              for (nt = D.key; A !== null;) {
                if (A.key === nt)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === D.containerInfo &&
                    A.stateNode.implementation === D.implementation
                  ) {
                    n(M, A.sibling),
                      (U = s(A, D.children || [])),
                      (U.return = M),
                      (M = U);
                    break t;
                  } else {
                    n(M, A);
                    break;
                  }
                else e(M, A);
                A = A.sibling;
              }
              (U = $o(D, M.mode, U)), (U.return = M), (M = U);
            }
            return h(M);
          case Q:
            return (D = ra(D)), zt(M, A, D, U);
        }
        if (Ht(D)) return W(M, A, D, U);
        if (xt(D)) {
          if (((nt = xt(D)), typeof nt != "function")) throw Error(u(150));
          return (D = nt.call(D)), at(M, A, D, U);
        }
        if (typeof D.then == "function") return zt(M, A, ts(D), U);
        if (D.$$typeof === V) return zt(M, A, Pl(M, D), U);
        es(M, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          A !== null && A.tag === 6
            ? (n(M, A.sibling), (U = s(A, D)), (U.return = M), (M = U))
            : (n(M, A), (U = Wo(D, M.mode, U)), (U.return = M), (M = U)),
          h(M))
        : n(M, A);
    }
    return function (M, A, D, U) {
      try {
        ji = 0;
        var nt = zt(M, A, D, U);
        return (Xa = null), nt;
      } catch (tt) {
        if (tt === Ga || tt === $l) throw tt;
        var vt = Ee(29, tt, null, M.mode);
        return (vt.lanes = U), (vt.return = M), vt;
      }
    };
  }
  var fa = M0(!0),
    _0 = M0(!1),
    zn = !1;
  function cu(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function fu(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
      (e.updateQueue = {
        baseState: t.baseState,
        firstBaseUpdate: t.firstBaseUpdate,
        lastBaseUpdate: t.lastBaseUpdate,
        shared: t.shared,
        callbacks: null,
      });
  }
  function Cn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function wn(t, e, n) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (St & 2) !== 0)) {
      var s = l.pending;
      return (
        s === null ? (e.next = e) : ((e.next = s.next), (s.next = e)),
        (l.pending = e),
        (e = Zl(t)),
        r0(t, null, n),
        e
      );
    }
    return Kl(t, l, e, n), Zl(t);
  }
  function Bi(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194048) !== 0))
    ) {
      var l = e.lanes;
      (l &= t.pendingLanes), (n |= l), (e.lanes = n), gf(t, n);
    }
  }
  function hu(t, e) {
    var n = t.updateQueue,
      l = t.alternate;
    if (l !== null && ((l = l.updateQueue), n === l)) {
      var s = null,
        r = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var h = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          r === null ? (s = r = h) : (r = r.next = h), (n = n.next);
        } while (n !== null);
        r === null ? (s = r = e) : (r = r.next = e);
      } else s = r = e;
      (n = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: r,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (t.updateQueue = n);
      return;
    }
    (t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e);
  }
  var du = !1;
  function Ui() {
    if (du) {
      var t = qa;
      if (t !== null) throw t;
    }
  }
  function Li(t, e, n, l) {
    du = !1;
    var s = t.updateQueue;
    zn = !1;
    var r = s.firstBaseUpdate,
      h = s.lastBaseUpdate,
      g = s.shared.pending;
    if (g !== null) {
      s.shared.pending = null;
      var x = g,
        z = x.next;
      (x.next = null), h === null ? (r = z) : (h.next = z), (h = x);
      var N = t.alternate;
      N !== null &&
        ((N = N.updateQueue),
          (g = N.lastBaseUpdate),
          g !== h &&
          (g === null ? (N.firstBaseUpdate = z) : (g.next = z),
            (N.lastBaseUpdate = x)));
    }
    if (r !== null) {
      var L = s.baseState;
      (h = 0), (N = z = x = null), (g = r);
      do {
        var C = g.lane & -536870913,
          O = C !== g.lane;
        if (O ? (pt & C) === C : (l & C) === C) {
          C !== 0 && C === Ya && (du = !0),
            N !== null &&
            (N = N.next =
            {
              lane: 0,
              tag: g.tag,
              payload: g.payload,
              callback: null,
              next: null,
            });
          t: {
            var W = t,
              at = g;
            C = e;
            var zt = n;
            switch (at.tag) {
              case 1:
                if (((W = at.payload), typeof W == "function")) {
                  L = W.call(zt, L, C);
                  break t;
                }
                L = W;
                break t;
              case 3:
                W.flags = (W.flags & -65537) | 128;
              case 0:
                if (
                  ((W = at.payload),
                    (C = typeof W == "function" ? W.call(zt, L, C) : W),
                    C == null)
                )
                  break t;
                L = b({}, L, C);
                break t;
              case 2:
                zn = !0;
            }
          }
          (C = g.callback),
            C !== null &&
            ((t.flags |= 64),
              O && (t.flags |= 8192),
              (O = s.callbacks),
              O === null ? (s.callbacks = [C]) : O.push(C));
        } else
          (O = {
            lane: C,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null,
          }),
            N === null ? ((z = N = O), (x = L)) : (N = N.next = O),
            (h |= C);
        if (((g = g.next), g === null)) {
          if (((g = s.shared.pending), g === null)) break;
          (O = g),
            (g = O.next),
            (O.next = null),
            (s.lastBaseUpdate = O),
            (s.shared.pending = null);
        }
      } while (!0);
      N === null && (x = L),
        (s.baseState = x),
        (s.firstBaseUpdate = z),
        (s.lastBaseUpdate = N),
        r === null && (s.shared.lanes = 0),
        (Vn |= h),
        (t.lanes = h),
        (t.memoizedState = L);
    }
  }
  function D0(t, e) {
    if (typeof t != "function") throw Error(u(191, t));
    t.call(e);
  }
  function z0(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++) D0(n[t], e);
  }
  var Qa = T(null),
    ns = T(0);
  function C0(t, e) {
    (t = yn), Z(ns, t), Z(Qa, e), (yn = t | e.baseLanes);
  }
  function mu() {
    Z(ns, yn), Z(Qa, Qa.current);
  }
  function pu() {
    (yn = ns.current), j(Qa), j(ns);
  }
  var Me = T(null),
    Ue = null;
  function On(t) {
    var e = t.alternate;
    Z(qt, qt.current & 1),
      Z(Me, t),
      Ue === null &&
      (e === null || Qa.current !== null || e.memoizedState !== null) &&
      (Ue = t);
  }
  function yu(t) {
    Z(qt, qt.current), Z(Me, t), Ue === null && (Ue = t);
  }
  function w0(t) {
    t.tag === 22
      ? (Z(qt, qt.current), Z(Me, t), Ue === null && (Ue = t))
      : Rn();
  }
  function Rn() {
    Z(qt, qt.current), Z(Me, Me.current);
  }
  function _e(t) {
    j(Me), Ue === t && (Ue = null), j(qt);
  }
  var qt = T(0);
  function as(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || Tr(n) || Ar(n)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  var un = 0,
    ot = null,
    _t = null,
    Kt = null,
    is = !1,
    Ka = !1,
    ha = !1,
    ls = 0,
    Hi = 0,
    Za = null,
    Y4 = 0;
  function Bt() {
    throw Error(u(321));
  }
  function gu(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ae(t[n], e[n])) return !1;
    return !0;
  }
  function vu(t, e, n, l, s, r) {
    return (
      (un = r),
      (ot = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (R.H = t === null || t.memoizedState === null ? d1 : Nu),
      (ha = !1),
      (r = n(l, s)),
      (ha = !1),
      Ka && (r = R0(e, n, l, s)),
      O0(t),
      r
    );
  }
  function O0(t) {
    R.H = Gi;
    var e = _t !== null && _t.next !== null;
    if (((un = 0), (Kt = _t = ot = null), (is = !1), (Hi = 0), (Za = null), e))
      throw Error(u(300));
    t === null ||
      Zt ||
      ((t = t.dependencies), t !== null && Fl(t) && (Zt = !0));
  }
  function R0(t, e, n, l) {
    ot = t;
    var s = 0;
    do {
      if ((Ka && (Za = null), (Hi = 0), (Ka = !1), 25 <= s))
        throw Error(u(301));
      if (((s += 1), (Kt = _t = null), t.updateQueue != null)) {
        var r = t.updateQueue;
        (r.lastEffect = null),
          (r.events = null),
          (r.stores = null),
          r.memoCache != null && (r.memoCache.index = 0);
      }
      (R.H = m1), (r = e(n, l));
    } while (Ka);
    return r;
  }
  function q4() {
    var t = R.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Yi(e) : e),
      (t = t.useState()[0]),
      (_t !== null ? _t.memoizedState : null) !== t && (ot.flags |= 1024),
      e
    );
  }
  function bu() {
    var t = ls !== 0;
    return (ls = 0), t;
  }
  function Su(t, e, n) {
    (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n);
  }
  function xu(t) {
    if (is) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        e !== null && (e.pending = null), (t = t.next);
      }
      is = !1;
    }
    (un = 0), (Kt = _t = ot = null), (Ka = !1), (Hi = ls = 0), (Za = null);
  }
  function re() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Kt === null ? (ot.memoizedState = Kt = t) : (Kt = Kt.next = t), Kt;
  }
  function Gt() {
    if (_t === null) {
      var t = ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Kt === null ? ot.memoizedState : Kt.next;
    if (e !== null) (Kt = e), (_t = t);
    else {
      if (t === null)
        throw ot.alternate === null ? Error(u(467)) : Error(u(310));
      (_t = t),
        (t = {
          memoizedState: _t.memoizedState,
          baseState: _t.baseState,
          baseQueue: _t.baseQueue,
          queue: _t.queue,
          next: null,
        }),
        Kt === null ? (ot.memoizedState = Kt = t) : (Kt = Kt.next = t);
    }
    return Kt;
  }
  function ss() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Yi(t) {
    var e = Hi;
    return (
      (Hi += 1),
      Za === null && (Za = []),
      (t = T0(Za, t, e)),
      (e = ot),
      (Kt === null ? e.memoizedState : Kt.next) === null &&
      ((e = e.alternate),
        (R.H = e === null || e.memoizedState === null ? d1 : Nu)),
      t
    );
  }
  function os(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Yi(t);
      if (t.$$typeof === V) return ne(t);
    }
    throw Error(u(438, String(t)));
  }
  function Tu(t) {
    var e = null,
      n = ot.updateQueue;
    if ((n !== null && (e = n.memoCache), e == null)) {
      var l = ot.alternate;
      l !== null &&
        ((l = l.updateQueue),
          l !== null &&
          ((l = l.memoCache),
            l != null &&
            (e = {
              data: l.data.map(function (s) {
                return s.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
        n === null && ((n = ss()), (ot.updateQueue = n)),
        (n.memoCache = e),
        (n = e.data[e.index]),
        n === void 0)
    )
      for (n = e.data[e.index] = Array(t), l = 0; l < t; l++) n[l] = ft;
    return e.index++, n;
  }
  function rn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function us(t) {
    var e = Gt();
    return Au(e, _t, t);
  }
  function Au(t, e, n) {
    var l = t.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = n;
    var s = t.baseQueue,
      r = l.pending;
    if (r !== null) {
      if (s !== null) {
        var h = s.next;
        (s.next = r.next), (r.next = h);
      }
      (e.baseQueue = s = r), (l.pending = null);
    }
    if (((r = t.baseState), s === null)) t.memoizedState = r;
    else {
      e = s.next;
      var g = (h = null),
        x = null,
        z = e,
        N = !1;
      do {
        var L = z.lane & -536870913;
        if (L !== z.lane ? (pt & L) === L : (un & L) === L) {
          var C = z.revertLane;
          if (C === 0)
            x !== null &&
              (x = x.next =
              {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: z.action,
                hasEagerState: z.hasEagerState,
                eagerState: z.eagerState,
                next: null,
              }),
              L === Ya && (N = !0);
          else if ((un & C) === C) {
            (z = z.next), C === Ya && (N = !0);
            continue;
          } else
            (L = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null,
            }),
              x === null ? ((g = x = L), (h = r)) : (x = x.next = L),
              (ot.lanes |= C),
              (Vn |= C);
          (L = z.action),
            ha && n(r, L),
            (r = z.hasEagerState ? z.eagerState : n(r, L));
        } else
          (C = {
            lane: L,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null,
          }),
            x === null ? ((g = x = C), (h = r)) : (x = x.next = C),
            (ot.lanes |= L),
            (Vn |= L);
        z = z.next;
      } while (z !== null && z !== e);
      if (
        (x === null ? (h = r) : (x.next = g),
          !Ae(r, t.memoizedState) && ((Zt = !0), N && ((n = qa), n !== null)))
      )
        throw n;
      (t.memoizedState = r),
        (t.baseState = h),
        (t.baseQueue = x),
        (l.lastRenderedState = r);
    }
    return s === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Eu(t) {
    var e = Gt(),
      n = e.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = t;
    var l = n.dispatch,
      s = n.pending,
      r = e.memoizedState;
    if (s !== null) {
      n.pending = null;
      var h = (s = s.next);
      do (r = t(r, h.action)), (h = h.next);
      while (h !== s);
      Ae(r, e.memoizedState) || (Zt = !0),
        (e.memoizedState = r),
        e.baseQueue === null && (e.baseState = r),
        (n.lastRenderedState = r);
    }
    return [r, l];
  }
  function N0(t, e, n) {
    var l = ot,
      s = Gt(),
      r = gt;
    if (r) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = e();
    var h = !Ae((_t || s).memoizedState, n);
    if (
      (h && ((s.memoizedState = n), (Zt = !0)),
        (s = s.queue),
        Du(B0.bind(null, l, s, t), [t]),
        s.getSnapshot !== e || h || (Kt !== null && Kt.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
          ka(9, { destroy: void 0 }, V0.bind(null, l, s, n, e), null),
          Ct === null)
      )
        throw Error(u(349));
      r || (un & 127) !== 0 || j0(l, e, n);
    }
    return n;
  }
  function j0(t, e, n) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = ot.updateQueue),
      e === null
        ? ((e = ss()), (ot.updateQueue = e), (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t));
  }
  function V0(t, e, n, l) {
    (e.value = n), (e.getSnapshot = l), U0(e) && L0(t);
  }
  function B0(t, e, n) {
    return n(function () {
      U0(e) && L0(t);
    });
  }
  function U0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ae(t, n);
    } catch {
      return !0;
    }
  }
  function L0(t) {
    var e = aa(t, 2);
    e !== null && be(e, t, 2);
  }
  function Mu(t) {
    var e = re();
    if (typeof t == "function") {
      var n = t;
      if (((t = n()), ha)) {
        xn(!0);
        try {
          n();
        } finally {
          xn(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rn,
        lastRenderedState: t,
      }),
      e
    );
  }
  function H0(t, e, n, l) {
    return (t.baseState = n), Au(t, _t, typeof l == "function" ? l : rn);
  }
  function G4(t, e, n, l, s) {
    if (fs(t)) throw Error(u(485));
    if (((t = e.action), t !== null)) {
      var r = {
        payload: s,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (h) {
          r.listeners.push(h);
        },
      };
      R.T !== null ? n(!0) : (r.isTransition = !1),
        l(r),
        (n = e.pending),
        n === null
          ? ((r.next = e.pending = r), Y0(e, r))
          : ((r.next = n.next), (e.pending = n.next = r));
    }
  }
  function Y0(t, e) {
    var n = e.action,
      l = e.payload,
      s = t.state;
    if (e.isTransition) {
      var r = R.T,
        h = {};
      R.T = h;
      try {
        var g = n(s, l),
          x = R.S;
        x !== null && x(h, g), q0(t, e, g);
      } catch (z) {
        _u(t, e, z);
      } finally {
        r !== null && h.types !== null && (r.types = h.types), (R.T = r);
      }
    } else
      try {
        (r = n(s, l)), q0(t, e, r);
      } catch (z) {
        _u(t, e, z);
      }
  }
  function q0(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
        function (l) {
          G0(t, e, l);
        },
        function (l) {
          return _u(t, e, l);
        }
      )
      : G0(t, e, n);
  }
  function G0(t, e, n) {
    (e.status = "fulfilled"),
      (e.value = n),
      X0(e),
      (t.state = n),
      (e = t.pending),
      e !== null &&
      ((n = e.next),
        n === e ? (t.pending = null) : ((n = n.next), (e.next = n), Y0(t, n)));
  }
  function _u(t, e, n) {
    var l = t.pending;
    if (((t.pending = null), l !== null)) {
      l = l.next;
      do (e.status = "rejected"), (e.reason = n), X0(e), (e = e.next);
      while (e !== l);
    }
    t.action = null;
  }
  function X0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Q0(t, e) {
    return e;
  }
  function K0(t, e) {
    if (gt) {
      var n = Ct.formState;
      if (n !== null) {
        t: {
          var l = ot;
          if (gt) {
            if (wt) {
              e: {
                for (var s = wt, r = Be; s.nodeType !== 8;) {
                  if (!r) {
                    s = null;
                    break e;
                  }
                  if (((s = Le(s.nextSibling)), s === null)) {
                    s = null;
                    break e;
                  }
                }
                (r = s.data), (s = r === "F!" || r === "F" ? s : null);
              }
              if (s) {
                (wt = Le(s.nextSibling)), (l = s.data === "F!");
                break t;
              }
            }
            _n(l);
          }
          l = !1;
        }
        l && (e = n[0]);
      }
    }
    return (
      (n = re()),
      (n.memoizedState = n.baseState = e),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Q0,
        lastRenderedState: e,
      }),
      (n.queue = l),
      (n = c1.bind(null, ot, l)),
      (l.dispatch = n),
      (l = Mu(!1)),
      (r = Ru.bind(null, ot, !1, l.queue)),
      (l = re()),
      (s = { state: e, dispatch: null, action: t, pending: null }),
      (l.queue = s),
      (n = G4.bind(null, ot, s, r, n)),
      (s.dispatch = n),
      (l.memoizedState = t),
      [e, n, !1]
    );
  }
  function Z0(t) {
    var e = Gt();
    return k0(e, _t, t);
  }
  function k0(t, e, n) {
    if (
      ((e = Au(t, e, Q0)[0]),
        (t = us(rn)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var l = Yi(e);
      } catch (h) {
        throw h === Ga ? $l : h;
      }
    else l = e;
    e = Gt();
    var s = e.queue,
      r = s.dispatch;
    return (
      n !== e.memoizedState &&
      ((ot.flags |= 2048),
        ka(9, { destroy: void 0 }, X4.bind(null, s, n), null)),
      [l, r, t]
    );
  }
  function X4(t, e) {
    t.action = e;
  }
  function J0(t) {
    var e = Gt(),
      n = _t;
    if (n !== null) return k0(e, n, t);
    Gt(), (e = e.memoizedState), (n = Gt());
    var l = n.queue.dispatch;
    return (n.memoizedState = t), [e, l, !1];
  }
  function ka(t, e, n, l) {
    return (
      (t = { tag: t, create: n, deps: l, inst: e, next: null }),
      (e = ot.updateQueue),
      e === null && ((e = ss()), (ot.updateQueue = e)),
      (n = e.lastEffect),
      n === null
        ? (e.lastEffect = t.next = t)
        : ((l = n.next), (n.next = t), (t.next = l), (e.lastEffect = t)),
      t
    );
  }
  function F0() {
    return Gt().memoizedState;
  }
  function rs(t, e, n, l) {
    var s = re();
    (ot.flags |= t),
      (s.memoizedState = ka(
        1 | e,
        { destroy: void 0 },
        n,
        l === void 0 ? null : l
      ));
  }
  function cs(t, e, n, l) {
    var s = Gt();
    l = l === void 0 ? null : l;
    var r = s.memoizedState.inst;
    _t !== null && l !== null && gu(l, _t.memoizedState.deps)
      ? (s.memoizedState = ka(e, r, n, l))
      : ((ot.flags |= t), (s.memoizedState = ka(1 | e, r, n, l)));
  }
  function P0(t, e) {
    rs(8390656, 8, t, e);
  }
  function Du(t, e) {
    cs(2048, 8, t, e);
  }
  function Q4(t) {
    ot.flags |= 4;
    var e = ot.updateQueue;
    if (e === null) (e = ss()), (ot.updateQueue = e), (e.events = [t]);
    else {
      var n = e.events;
      n === null ? (e.events = [t]) : n.push(t);
    }
  }
  function W0(t) {
    var e = Gt().memoizedState;
    return (
      Q4({ ref: e, nextImpl: t }),
      function () {
        if ((St & 2) !== 0) throw Error(u(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function $0(t, e) {
    return cs(4, 2, t, e);
  }
  function I0(t, e) {
    return cs(4, 4, t, e);
  }
  function t1(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function () {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function e1(t, e, n) {
    (n = n != null ? n.concat([t]) : null), cs(4, 4, t1.bind(null, e, t), n);
  }
  function zu() { }
  function n1(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    return e !== null && gu(e, l[1]) ? l[0] : ((n.memoizedState = [t, e]), t);
  }
  function a1(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    if (e !== null && gu(e, l[1])) return l[0];
    if (((l = t()), ha)) {
      xn(!0);
      try {
        t();
      } finally {
        xn(!1);
      }
    }
    return (n.memoizedState = [l, e]), l;
  }
  function Cu(t, e, n) {
    return n === void 0 || ((un & 1073741824) !== 0 && (pt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = n), (t = ih()), (ot.lanes |= t), (Vn |= t), n);
  }
  function i1(t, e, n, l) {
    return Ae(n, e)
      ? n
      : Qa.current !== null
        ? ((t = Cu(t, n, l)), Ae(t, e) || (Zt = !0), t)
        : (un & 42) === 0 || ((un & 1073741824) !== 0 && (pt & 261930) === 0)
          ? ((Zt = !0), (t.memoizedState = n))
          : ((t = ih()), (ot.lanes |= t), (Vn |= t), e);
  }
  function l1(t, e, n, l, s) {
    var r = q.p;
    q.p = r !== 0 && 8 > r ? r : 8;
    var h = R.T,
      g = {};
    (R.T = g), Ru(t, !1, e, n);
    try {
      var x = s(),
        z = R.S;
      if (
        (z !== null && z(g, x),
          x !== null && typeof x == "object" && typeof x.then == "function")
      ) {
        var N = H4(x, l);
        qi(t, e, N, Ce(t));
      } else qi(t, e, l, Ce(t));
    } catch (L) {
      qi(t, e, { then: function () { }, status: "rejected", reason: L }, Ce());
    } finally {
      (q.p = r),
        h !== null && g.types !== null && (h.types = g.types),
        (R.T = h);
    }
  }
  function K4() { }
  function wu(t, e, n, l) {
    if (t.tag !== 5) throw Error(u(476));
    var s = s1(t).queue;
    l1(
      t,
      s,
      e,
      F,
      n === null
        ? K4
        : function () {
          return o1(t), n(l);
        }
    );
  }
  function s1(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: F,
      baseState: F,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rn,
        lastRenderedState: F,
      },
      next: null,
    };
    var n = {};
    return (
      (e.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rn,
          lastRenderedState: n,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function o1(t) {
    var e = s1(t);
    e.next === null && (e = t.alternate.memoizedState),
      qi(t, e.next.queue, {}, Ce());
  }
  function Ou() {
    return ne(il);
  }
  function u1() {
    return Gt().memoizedState;
  }
  function r1() {
    return Gt().memoizedState;
  }
  function Z4(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Ce();
          t = Cn(n);
          var l = wn(e, t, n);
          l !== null && (be(l, e, n), Bi(l, e, n)),
            (e = { cache: su() }),
            (t.payload = e);
          return;
      }
      e = e.return;
    }
  }
  function k4(t, e, n) {
    var l = Ce();
    (n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      fs(t)
        ? f1(e, n)
        : ((n = Fo(t, e, n, l)), n !== null && (be(n, t, l), h1(n, e, l)));
  }
  function c1(t, e, n) {
    var l = Ce();
    qi(t, e, n, l);
  }
  function qi(t, e, n, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (fs(t)) f1(e, s);
    else {
      var r = t.alternate;
      if (
        t.lanes === 0 &&
        (r === null || r.lanes === 0) &&
        ((r = e.lastRenderedReducer), r !== null)
      )
        try {
          var h = e.lastRenderedState,
            g = r(h, n);
          if (((s.hasEagerState = !0), (s.eagerState = g), Ae(g, h)))
            return Kl(t, e, s, 0), Ct === null && Ql(), !1;
        } catch { }
      if (((n = Fo(t, e, s, l)), n !== null))
        return be(n, t, l), h1(n, e, l), !0;
    }
    return !1;
  }
  function Ru(t, e, n, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: cr(),
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        fs(t))
    ) {
      if (e) throw Error(u(479));
    } else (e = Fo(t, n, l, 2)), e !== null && be(e, t, 2);
  }
  function fs(t) {
    var e = t.alternate;
    return t === ot || (e !== null && e === ot);
  }
  function f1(t, e) {
    Ka = is = !0;
    var n = t.pending;
    n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e);
  }
  function h1(t, e, n) {
    if ((n & 4194048) !== 0) {
      var l = e.lanes;
      (l &= t.pendingLanes), (n |= l), (e.lanes = n), gf(t, n);
    }
  }
  var Gi = {
    readContext: ne,
    use: os,
    useCallback: Bt,
    useContext: Bt,
    useEffect: Bt,
    useImperativeHandle: Bt,
    useLayoutEffect: Bt,
    useInsertionEffect: Bt,
    useMemo: Bt,
    useReducer: Bt,
    useRef: Bt,
    useState: Bt,
    useDebugValue: Bt,
    useDeferredValue: Bt,
    useTransition: Bt,
    useSyncExternalStore: Bt,
    useId: Bt,
    useHostTransitionStatus: Bt,
    useFormState: Bt,
    useActionState: Bt,
    useOptimistic: Bt,
    useMemoCache: Bt,
    useCacheRefresh: Bt,
  };
  Gi.useEffectEvent = Bt;
  var d1 = {
    readContext: ne,
    use: os,
    useCallback: function (t, e) {
      return (re().memoizedState = [t, e === void 0 ? null : e]), t;
    },
    useContext: ne,
    useEffect: P0,
    useImperativeHandle: function (t, e, n) {
      (n = n != null ? n.concat([t]) : null),
        rs(4194308, 4, t1.bind(null, e, t), n);
    },
    useLayoutEffect: function (t, e) {
      return rs(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      rs(4, 2, t, e);
    },
    useMemo: function (t, e) {
      var n = re();
      e = e === void 0 ? null : e;
      var l = t();
      if (ha) {
        xn(!0);
        try {
          t();
        } finally {
          xn(!1);
        }
      }
      return (n.memoizedState = [l, e]), l;
    },
    useReducer: function (t, e, n) {
      var l = re();
      if (n !== void 0) {
        var s = n(e);
        if (ha) {
          xn(!0);
          try {
            n(e);
          } finally {
            xn(!1);
          }
        }
      } else s = e;
      return (
        (l.memoizedState = l.baseState = s),
        (t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: t,
          lastRenderedState: s,
        }),
        (l.queue = t),
        (t = t.dispatch = k4.bind(null, ot, t)),
        [l.memoizedState, t]
      );
    },
    useRef: function (t) {
      var e = re();
      return (t = { current: t }), (e.memoizedState = t);
    },
    useState: function (t) {
      t = Mu(t);
      var e = t.queue,
        n = c1.bind(null, ot, e);
      return (e.dispatch = n), [t.memoizedState, n];
    },
    useDebugValue: zu,
    useDeferredValue: function (t, e) {
      var n = re();
      return Cu(n, t, e);
    },
    useTransition: function () {
      var t = Mu(!1);
      return (
        (t = l1.bind(null, ot, t.queue, !0, !1)),
        (re().memoizedState = t),
        [!1, t]
      );
    },
    useSyncExternalStore: function (t, e, n) {
      var l = ot,
        s = re();
      if (gt) {
        if (n === void 0) throw Error(u(407));
        n = n();
      } else {
        if (((n = e()), Ct === null)) throw Error(u(349));
        (pt & 127) !== 0 || j0(l, e, n);
      }
      s.memoizedState = n;
      var r = { value: n, getSnapshot: e };
      return (
        (s.queue = r),
        P0(B0.bind(null, l, r, t), [t]),
        (l.flags |= 2048),
        ka(9, { destroy: void 0 }, V0.bind(null, l, r, n, e), null),
        n
      );
    },
    useId: function () {
      var t = re(),
        e = Ct.identifierPrefix;
      if (gt) {
        var n = Fe,
          l = Je;
        (n = (l & ~(1 << (32 - Te(l) - 1))).toString(32) + n),
          (e = "_" + e + "R_" + n),
          (n = ls++),
          0 < n && (e += "H" + n.toString(32)),
          (e += "_");
      } else (n = Y4++), (e = "_" + e + "r_" + n.toString(32) + "_");
      return (t.memoizedState = e);
    },
    useHostTransitionStatus: Ou,
    useFormState: K0,
    useActionState: K0,
    useOptimistic: function (t) {
      var e = re();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null,
      };
      return (
        (e.queue = n),
        (e = Ru.bind(null, ot, !0, n)),
        (n.dispatch = e),
        [t, e]
      );
    },
    useMemoCache: Tu,
    useCacheRefresh: function () {
      return (re().memoizedState = Z4.bind(null, ot));
    },
    useEffectEvent: function (t) {
      var e = re(),
        n = { impl: t };
      return (
        (e.memoizedState = n),
        function () {
          if ((St & 2) !== 0) throw Error(u(440));
          return n.impl.apply(void 0, arguments);
        }
      );
    },
  },
    Nu = {
      readContext: ne,
      use: os,
      useCallback: n1,
      useContext: ne,
      useEffect: Du,
      useImperativeHandle: e1,
      useInsertionEffect: $0,
      useLayoutEffect: I0,
      useMemo: a1,
      useReducer: us,
      useRef: F0,
      useState: function () {
        return us(rn);
      },
      useDebugValue: zu,
      useDeferredValue: function (t, e) {
        var n = Gt();
        return i1(n, _t.memoizedState, t, e);
      },
      useTransition: function () {
        var t = us(rn)[0],
          e = Gt().memoizedState;
        return [typeof t == "boolean" ? t : Yi(t), e];
      },
      useSyncExternalStore: N0,
      useId: u1,
      useHostTransitionStatus: Ou,
      useFormState: Z0,
      useActionState: Z0,
      useOptimistic: function (t, e) {
        var n = Gt();
        return H0(n, _t, t, e);
      },
      useMemoCache: Tu,
      useCacheRefresh: r1,
    };
  Nu.useEffectEvent = W0;
  var m1 = {
    readContext: ne,
    use: os,
    useCallback: n1,
    useContext: ne,
    useEffect: Du,
    useImperativeHandle: e1,
    useInsertionEffect: $0,
    useLayoutEffect: I0,
    useMemo: a1,
    useReducer: Eu,
    useRef: F0,
    useState: function () {
      return Eu(rn);
    },
    useDebugValue: zu,
    useDeferredValue: function (t, e) {
      var n = Gt();
      return _t === null ? Cu(n, t, e) : i1(n, _t.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Eu(rn)[0],
        e = Gt().memoizedState;
      return [typeof t == "boolean" ? t : Yi(t), e];
    },
    useSyncExternalStore: N0,
    useId: u1,
    useHostTransitionStatus: Ou,
    useFormState: J0,
    useActionState: J0,
    useOptimistic: function (t, e) {
      var n = Gt();
      return _t !== null
        ? H0(n, _t, t, e)
        : ((n.baseState = t), [t, n.queue.dispatch]);
    },
    useMemoCache: Tu,
    useCacheRefresh: r1,
  };
  m1.useEffectEvent = W0;
  function ju(t, e, n, l) {
    (e = t.memoizedState),
      (n = n(l, e)),
      (n = n == null ? e : b({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Vu = {
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var l = Ce(),
        s = Cn(l);
      (s.payload = e),
        n != null && (s.callback = n),
        (e = wn(t, s, l)),
        e !== null && (be(e, t, l), Bi(e, t, l));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var l = Ce(),
        s = Cn(l);
      (s.tag = 1),
        (s.payload = e),
        n != null && (s.callback = n),
        (e = wn(t, s, l)),
        e !== null && (be(e, t, l), Bi(e, t, l));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = Ce(),
        l = Cn(n);
      (l.tag = 2),
        e != null && (l.callback = e),
        (e = wn(t, l, n)),
        e !== null && (be(e, t, n), Bi(e, t, n));
    },
  };
  function p1(t, e, n, l, s, r, h) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(l, r, h)
        : e.prototype && e.prototype.isPureReactComponent
          ? !zi(n, l) || !zi(s, r)
          : !0
    );
  }
  function y1(t, e, n, l) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
      e.componentWillReceiveProps(n, l),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
      e.UNSAFE_componentWillReceiveProps(n, l),
      e.state !== t && Vu.enqueueReplaceState(e, e.state, null);
  }
  function da(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var l in e) l !== "ref" && (n[l] = e[l]);
    }
    if ((t = t.defaultProps)) {
      n === e && (n = b({}, n));
      for (var s in t) n[s] === void 0 && (n[s] = t[s]);
    }
    return n;
  }
  function g1(t) {
    Xl(t);
  }
  function v1(t) {
    console.error(t);
  }
  function b1(t) {
    Xl(t);
  }
  function hs(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function S1(t, e, n) {
    try {
      var l = t.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  function Bu(t, e, n) {
    return (
      (n = Cn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        hs(t, e);
      }),
      n
    );
  }
  function x1(t) {
    return (t = Cn(t)), (t.tag = 3), t;
  }
  function T1(t, e, n, l) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var r = l.value;
      (t.payload = function () {
        return s(r);
      }),
        (t.callback = function () {
          S1(e, n, l);
        });
    }
    var h = n.stateNode;
    h !== null &&
      typeof h.componentDidCatch == "function" &&
      (t.callback = function () {
        S1(e, n, l),
          typeof s != "function" &&
          (Bn === null ? (Bn = new Set([this])) : Bn.add(this));
        var g = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: g !== null ? g : "",
        });
      });
  }
  function J4(t, e, n, l, s) {
    if (
      ((n.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((e = n.alternate),
          e !== null && Ha(e, n, s, !0),
          (n = Me.current),
          n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
            return (
              Ue === null ? Es() : n.alternate === null && Ut === 0 && (Ut = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = s),
              l === Il
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null ? (n.updateQueue = new Set([l])) : e.add(l),
                  or(t, l, s)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              l === Il
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null
                    ? ((e = {
                      transitions: null,
                      markerInstances: null,
                      retryQueue: new Set([l]),
                    }),
                      (n.updateQueue = e))
                    : ((n = e.retryQueue),
                      n === null ? (e.retryQueue = new Set([l])) : n.add(l)),
                  or(t, l, s)),
              !1
            );
        }
        throw Error(u(435, n.tag));
      }
      return or(t, l, s), Es(), !1;
    }
    if (gt)
      return (
        (e = Me.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = s),
            l !== eu && ((t = Error(u(422), { cause: l })), Oi(Ne(t, n))))
          : (l !== eu && ((e = Error(u(423), { cause: l })), Oi(Ne(e, n))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (s &= -s),
            (t.lanes |= s),
            (l = Ne(l, n)),
            (s = Bu(t.stateNode, l, s)),
            hu(t, s),
            Ut !== 4 && (Ut = 2)),
        !1
      );
    var r = Error(u(520), { cause: l });
    if (
      ((r = Ne(r, n)),
        Pi === null ? (Pi = [r]) : Pi.push(r),
        Ut !== 4 && (Ut = 2),
        e === null)
    )
      return !0;
    (l = Ne(l, n)), (n = e);
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (t = s & -s),
            (n.lanes |= t),
            (t = Bu(n.stateNode, l, t)),
            hu(n, t),
            !1
          );
        case 1:
          if (
            ((e = n.type),
              (r = n.stateNode),
              (n.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (r !== null &&
                  typeof r.componentDidCatch == "function" &&
                  (Bn === null || !Bn.has(r)))))
          )
            return (
              (n.flags |= 65536),
              (s &= -s),
              (n.lanes |= s),
              (s = x1(s)),
              T1(s, t, n, l),
              hu(n, s),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Uu = Error(u(461)),
    Zt = !1;
  function ae(t, e, n, l) {
    e.child = t === null ? _0(e, null, n, l) : fa(e, t.child, n, l);
  }
  function A1(t, e, n, l, s) {
    n = n.render;
    var r = e.ref;
    if ("ref" in l) {
      var h = {};
      for (var g in l) g !== "ref" && (h[g] = l[g]);
    } else h = l;
    return (
      oa(e),
      (l = vu(t, e, n, h, r, s)),
      (g = bu()),
      t !== null && !Zt
        ? (Su(t, e, s), cn(t, e, s))
        : (gt && g && Io(e), (e.flags |= 1), ae(t, e, l, s), e.child)
    );
  }
  function E1(t, e, n, l, s) {
    if (t === null) {
      var r = n.type;
      return typeof r == "function" &&
        !Po(r) &&
        r.defaultProps === void 0 &&
        n.compare === null
        ? ((e.tag = 15), (e.type = r), M1(t, e, r, l, s))
        : ((t = kl(n.type, null, l, e, e.mode, s)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((r = t.child), !Ku(t, s))) {
      var h = r.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : zi), n(h, l) && t.ref === e.ref)
      )
        return cn(t, e, s);
    }
    return (
      (e.flags |= 1),
      (t = an(r, l)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function M1(t, e, n, l, s) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (zi(r, l) && t.ref === e.ref)
        if (((Zt = !1), (e.pendingProps = l = r), Ku(t, s)))
          (t.flags & 131072) !== 0 && (Zt = !0);
        else return (e.lanes = t.lanes), cn(t, e, s);
    }
    return Lu(t, e, n, l, s);
  }
  function _1(t, e, n, l) {
    var s = l.children,
      r = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
        l.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((r = r !== null ? r.baseLanes | n : n), t !== null)) {
          for (l = e.child = t.child, s = 0; l !== null;)
            (s = s | l.lanes | l.childLanes), (l = l.sibling);
          l = s & ~r;
        } else (l = 0), (e.child = null);
        return D1(t, e, r, n, l);
      }
      if ((n & 536870912) !== 0)
        (e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Wl(e, r !== null ? r.cachePool : null),
          r !== null ? C0(e, r) : mu(),
          w0(e);
      else
        return (
          (l = e.lanes = 536870912),
          D1(t, e, r !== null ? r.baseLanes | n : n, n, l)
        );
    } else
      r !== null
        ? (Wl(e, r.cachePool), C0(e, r), Rn(), (e.memoizedState = null))
        : (t !== null && Wl(e, null), mu(), Rn());
    return ae(t, e, s, n), e.child;
  }
  function Xi(t, e) {
    return (
      (t !== null && t.tag === 22) ||
      e.stateNode !== null ||
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e.sibling
    );
  }
  function D1(t, e, n, l, s) {
    var r = uu();
    return (
      (r = r === null ? null : { parent: Qt._currentValue, pool: r }),
      (e.memoizedState = { baseLanes: n, cachePool: r }),
      t !== null && Wl(e, null),
      mu(),
      w0(e),
      t !== null && Ha(t, e, l, !0),
      (e.childLanes = s),
      null
    );
  }
  function ds(t, e) {
    return (
      (e = ps({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function z1(t, e, n) {
    return (
      fa(e, t.child, null, n),
      (t = ds(e, e.pendingProps)),
      (t.flags |= 2),
      _e(e),
      (e.memoizedState = null),
      t
    );
  }
  function F4(t, e, n) {
    var l = e.pendingProps,
      s = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (gt) {
        if (l.mode === "hidden")
          return (t = ds(e, l)), (e.lanes = 536870912), Xi(null, t);
        if (
          (yu(e),
            (t = wt)
              ? ((t = Yh(t, Be)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: En !== null ? { id: Je, overflow: Fe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                  (n = f0(t)),
                  (n.return = e),
                  (e.child = n),
                  (ee = e),
                  (wt = null)))
              : (t = null),
            t === null)
        )
          throw _n(e);
        return (e.lanes = 536870912), null;
      }
      return ds(e, l);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var h = r.dehydrated;
      if ((yu(e), s))
        if (e.flags & 256) (e.flags &= -257), (e = z1(t, e, n));
        else if (e.memoizedState !== null)
          (e.child = t.child), (e.flags |= 128), (e = null);
        else throw Error(u(558));
      else if (
        (Zt || Ha(t, e, n, !1), (s = (n & t.childLanes) !== 0), Zt || s)
      ) {
        if (
          ((l = Ct),
            l !== null && ((h = vf(l, n)), h !== 0 && h !== r.retryLane))
        )
          throw ((r.retryLane = h), aa(t, h), be(l, t, h), Uu);
        Es(), (e = z1(t, e, n));
      } else
        (t = r.treeContext),
          (wt = Le(h.nextSibling)),
          (ee = e),
          (gt = !0),
          (Mn = null),
          (Be = !1),
          t !== null && m0(e, t),
          (e = ds(e, l)),
          (e.flags |= 4096);
      return e;
    }
    return (
      (t = an(t.child, { mode: l.mode, children: l.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function ms(t, e) {
    var n = e.ref;
    if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(u(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Lu(t, e, n, l, s) {
    return (
      oa(e),
      (n = vu(t, e, n, l, void 0, s)),
      (l = bu()),
      t !== null && !Zt
        ? (Su(t, e, s), cn(t, e, s))
        : (gt && l && Io(e), (e.flags |= 1), ae(t, e, n, s), e.child)
    );
  }
  function C1(t, e, n, l, s, r) {
    return (
      oa(e),
      (e.updateQueue = null),
      (n = R0(e, l, n, s)),
      O0(t),
      (l = bu()),
      t !== null && !Zt
        ? (Su(t, e, r), cn(t, e, r))
        : (gt && l && Io(e), (e.flags |= 1), ae(t, e, n, r), e.child)
    );
  }
  function w1(t, e, n, l, s) {
    if ((oa(e), e.stateNode === null)) {
      var r = Va,
        h = n.contextType;
      typeof h == "object" && h !== null && (r = ne(h)),
        (r = new n(l, r)),
        (e.memoizedState =
          r.state !== null && r.state !== void 0 ? r.state : null),
        (r.updater = Vu),
        (e.stateNode = r),
        (r._reactInternals = e),
        (r = e.stateNode),
        (r.props = l),
        (r.state = e.memoizedState),
        (r.refs = {}),
        cu(e),
        (h = n.contextType),
        (r.context = typeof h == "object" && h !== null ? ne(h) : Va),
        (r.state = e.memoizedState),
        (h = n.getDerivedStateFromProps),
        typeof h == "function" && (ju(e, n, h, l), (r.state = e.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
        typeof r.getSnapshotBeforeUpdate == "function" ||
        (typeof r.UNSAFE_componentWillMount != "function" &&
          typeof r.componentWillMount != "function") ||
        ((h = r.state),
          typeof r.componentWillMount == "function" && r.componentWillMount(),
          typeof r.UNSAFE_componentWillMount == "function" &&
          r.UNSAFE_componentWillMount(),
          h !== r.state && Vu.enqueueReplaceState(r, r.state, null),
          Li(e, l, r, s),
          Ui(),
          (r.state = e.memoizedState)),
        typeof r.componentDidMount == "function" && (e.flags |= 4194308),
        (l = !0);
    } else if (t === null) {
      r = e.stateNode;
      var g = e.memoizedProps,
        x = da(n, g);
      r.props = x;
      var z = r.context,
        N = n.contextType;
      (h = Va), typeof N == "object" && N !== null && (h = ne(N));
      var L = n.getDerivedStateFromProps;
      (N =
        typeof L == "function" ||
        typeof r.getSnapshotBeforeUpdate == "function"),
        (g = e.pendingProps !== g),
        N ||
        (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
          typeof r.componentWillReceiveProps != "function") ||
        ((g || z !== h) && y1(e, r, l, h)),
        (zn = !1);
      var C = e.memoizedState;
      (r.state = C),
        Li(e, l, r, s),
        Ui(),
        (z = e.memoizedState),
        g || C !== z || zn
          ? (typeof L == "function" && (ju(e, n, L, l), (z = e.memoizedState)),
            (x = zn || p1(e, n, x, l, C, z, h))
              ? (N ||
                (typeof r.UNSAFE_componentWillMount != "function" &&
                  typeof r.componentWillMount != "function") ||
                (typeof r.componentWillMount == "function" &&
                  r.componentWillMount(),
                  typeof r.UNSAFE_componentWillMount == "function" &&
                  r.UNSAFE_componentWillMount()),
                typeof r.componentDidMount == "function" &&
                (e.flags |= 4194308))
              : (typeof r.componentDidMount == "function" &&
                (e.flags |= 4194308),
                (e.memoizedProps = l),
                (e.memoizedState = z)),
            (r.props = l),
            (r.state = z),
            (r.context = h),
            (l = x))
          : (typeof r.componentDidMount == "function" && (e.flags |= 4194308),
            (l = !1));
    } else {
      (r = e.stateNode),
        fu(t, e),
        (h = e.memoizedProps),
        (N = da(n, h)),
        (r.props = N),
        (L = e.pendingProps),
        (C = r.context),
        (z = n.contextType),
        (x = Va),
        typeof z == "object" && z !== null && (x = ne(z)),
        (g = n.getDerivedStateFromProps),
        (z =
          typeof g == "function" ||
          typeof r.getSnapshotBeforeUpdate == "function") ||
        (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
          typeof r.componentWillReceiveProps != "function") ||
        ((h !== L || C !== x) && y1(e, r, l, x)),
        (zn = !1),
        (C = e.memoizedState),
        (r.state = C),
        Li(e, l, r, s),
        Ui();
      var O = e.memoizedState;
      h !== L ||
        C !== O ||
        zn ||
        (t !== null && t.dependencies !== null && Fl(t.dependencies))
        ? (typeof g == "function" && (ju(e, n, g, l), (O = e.memoizedState)),
          (N =
            zn ||
            p1(e, n, N, l, C, O, x) ||
            (t !== null && t.dependencies !== null && Fl(t.dependencies)))
            ? (z ||
              (typeof r.UNSAFE_componentWillUpdate != "function" &&
                typeof r.componentWillUpdate != "function") ||
              (typeof r.componentWillUpdate == "function" &&
                r.componentWillUpdate(l, O, x),
                typeof r.UNSAFE_componentWillUpdate == "function" &&
                r.UNSAFE_componentWillUpdate(l, O, x)),
              typeof r.componentDidUpdate == "function" && (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate == "function" &&
              (e.flags |= 1024))
            : (typeof r.componentDidUpdate != "function" ||
              (h === t.memoizedProps && C === t.memoizedState) ||
              (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate != "function" ||
              (h === t.memoizedProps && C === t.memoizedState) ||
              (e.flags |= 1024),
              (e.memoizedProps = l),
              (e.memoizedState = O)),
          (r.props = l),
          (r.state = O),
          (r.context = x),
          (l = N))
        : (typeof r.componentDidUpdate != "function" ||
          (h === t.memoizedProps && C === t.memoizedState) ||
          (e.flags |= 4),
          typeof r.getSnapshotBeforeUpdate != "function" ||
          (h === t.memoizedProps && C === t.memoizedState) ||
          (e.flags |= 1024),
          (l = !1));
    }
    return (
      (r = l),
      ms(t, e),
      (l = (e.flags & 128) !== 0),
      r || l
        ? ((r = e.stateNode),
          (n =
            l && typeof n.getDerivedStateFromError != "function"
              ? null
              : r.render()),
          (e.flags |= 1),
          t !== null && l
            ? ((e.child = fa(e, t.child, null, s)),
              (e.child = fa(e, null, n, s)))
            : ae(t, e, n, s),
          (e.memoizedState = r.state),
          (t = e.child))
        : (t = cn(t, e, s)),
      t
    );
  }
  function O1(t, e, n, l) {
    return la(), (e.flags |= 256), ae(t, e, n, l), e.child;
  }
  var Hu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Yu(t) {
    return { baseLanes: t, cachePool: S0() };
  }
  function qu(t, e, n) {
    return (t = t !== null ? t.childLanes & ~n : 0), e && (t |= ze), t;
  }
  function R1(t, e, n) {
    var l = e.pendingProps,
      s = !1,
      r = (e.flags & 128) !== 0,
      h;
    if (
      ((h = r) ||
        (h =
          t !== null && t.memoizedState === null ? !1 : (qt.current & 2) !== 0),
        h && ((s = !0), (e.flags &= -129)),
        (h = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
    ) {
      if (gt) {
        if (
          (s ? On(e) : Rn(),
            (t = wt)
              ? ((t = Yh(t, Be)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: En !== null ? { id: Je, overflow: Fe } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                  (n = f0(t)),
                  (n.return = e),
                  (e.child = n),
                  (ee = e),
                  (wt = null)))
              : (t = null),
            t === null)
        )
          throw _n(e);
        return Ar(t) ? (e.lanes = 32) : (e.lanes = 536870912), null;
      }
      var g = l.children;
      return (
        (l = l.fallback),
        s
          ? (Rn(),
            (s = e.mode),
            (g = ps({ mode: "hidden", children: g }, s)),
            (l = ia(l, s, n, null)),
            (g.return = e),
            (l.return = e),
            (g.sibling = l),
            (e.child = g),
            (l = e.child),
            (l.memoizedState = Yu(n)),
            (l.childLanes = qu(t, h, n)),
            (e.memoizedState = Hu),
            Xi(null, l))
          : (On(e), Gu(e, g))
      );
    }
    var x = t.memoizedState;
    if (x !== null && ((g = x.dehydrated), g !== null)) {
      if (r)
        e.flags & 256
          ? (On(e), (e.flags &= -257), (e = Xu(t, e, n)))
          : e.memoizedState !== null
            ? (Rn(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (Rn(),
              (g = l.fallback),
              (s = e.mode),
              (l = ps({ mode: "visible", children: l.children }, s)),
              (g = ia(g, s, n, null)),
              (g.flags |= 2),
              (l.return = e),
              (g.return = e),
              (l.sibling = g),
              (e.child = l),
              fa(e, t.child, null, n),
              (l = e.child),
              (l.memoizedState = Yu(n)),
              (l.childLanes = qu(t, h, n)),
              (e.memoizedState = Hu),
              (e = Xi(null, l)));
      else if ((On(e), Ar(g))) {
        if (((h = g.nextSibling && g.nextSibling.dataset), h)) var z = h.dgst;
        (h = z),
          (l = Error(u(419))),
          (l.stack = ""),
          (l.digest = h),
          Oi({ value: l, source: null, stack: null }),
          (e = Xu(t, e, n));
      } else if (
        (Zt || Ha(t, e, n, !1), (h = (n & t.childLanes) !== 0), Zt || h)
      ) {
        if (
          ((h = Ct),
            h !== null && ((l = vf(h, n)), l !== 0 && l !== x.retryLane))
        )
          throw ((x.retryLane = l), aa(t, l), be(h, t, l), Uu);
        Tr(g) || Es(), (e = Xu(t, e, n));
      } else
        Tr(g)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = x.treeContext),
            (wt = Le(g.nextSibling)),
            (ee = e),
            (gt = !0),
            (Mn = null),
            (Be = !1),
            t !== null && m0(e, t),
            (e = Gu(e, l.children)),
            (e.flags |= 4096));
      return e;
    }
    return s
      ? (Rn(),
        (g = l.fallback),
        (s = e.mode),
        (x = t.child),
        (z = x.sibling),
        (l = an(x, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = x.subtreeFlags & 65011712),
        z !== null ? (g = an(z, g)) : ((g = ia(g, s, n, null)), (g.flags |= 2)),
        (g.return = e),
        (l.return = e),
        (l.sibling = g),
        (e.child = l),
        Xi(null, l),
        (l = e.child),
        (g = t.child.memoizedState),
        g === null
          ? (g = Yu(n))
          : ((s = g.cachePool),
            s !== null
              ? ((x = Qt._currentValue),
                (s = s.parent !== x ? { parent: x, pool: x } : s))
              : (s = S0()),
            (g = { baseLanes: g.baseLanes | n, cachePool: s })),
        (l.memoizedState = g),
        (l.childLanes = qu(t, h, n)),
        (e.memoizedState = Hu),
        Xi(t.child, l))
      : (On(e),
        (n = t.child),
        (t = n.sibling),
        (n = an(n, { mode: "visible", children: l.children })),
        (n.return = e),
        (n.sibling = null),
        t !== null &&
        ((h = e.deletions),
          h === null ? ((e.deletions = [t]), (e.flags |= 16)) : h.push(t)),
        (e.child = n),
        (e.memoizedState = null),
        n);
  }
  function Gu(t, e) {
    return (
      (e = ps({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function ps(t, e) {
    return (t = Ee(22, t, null, e)), (t.lanes = 0), t;
  }
  function Xu(t, e, n) {
    return (
      fa(e, t.child, null, n),
      (t = Gu(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function N1(t, e, n) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), iu(t.return, e, n);
  }
  function Qu(t, e, n, l, s, r) {
    var h = t.memoizedState;
    h === null
      ? (t.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: n,
        tailMode: s,
        treeForkCount: r,
      })
      : ((h.isBackwards = e),
        (h.rendering = null),
        (h.renderingStartTime = 0),
        (h.last = l),
        (h.tail = n),
        (h.tailMode = s),
        (h.treeForkCount = r));
  }
  function j1(t, e, n) {
    var l = e.pendingProps,
      s = l.revealOrder,
      r = l.tail;
    l = l.children;
    var h = qt.current,
      g = (h & 2) !== 0;
    if (
      (g ? ((h = (h & 1) | 2), (e.flags |= 128)) : (h &= 1),
        Z(qt, h),
        ae(t, e, l, n),
        (l = gt ? wi : 0),
        !g && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && N1(t, n, e);
        else if (t.tag === 19) N1(t, n, e);
        else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    switch (s) {
      case "forwards":
        for (n = e.child, s = null; n !== null;)
          (t = n.alternate),
            t !== null && as(t) === null && (s = n),
            (n = n.sibling);
        (n = s),
          n === null
            ? ((s = e.child), (e.child = null))
            : ((s = n.sibling), (n.sibling = null)),
          Qu(e, !1, s, n, r, l);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, s = e.child, e.child = null; s !== null;) {
          if (((t = s.alternate), t !== null && as(t) === null)) {
            e.child = s;
            break;
          }
          (t = s.sibling), (s.sibling = n), (n = s), (s = t);
        }
        Qu(e, !0, n, null, r, l);
        break;
      case "together":
        Qu(e, !1, null, null, void 0, l);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function cn(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
        (Vn |= e.lanes),
        (n & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Ha(t, e, n, !1), (n & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(u(153));
    if (e.child !== null) {
      for (
        t = e.child, n = an(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (n = n.sibling = an(t, t.pendingProps)),
          (n.return = e);
      n.sibling = null;
    }
    return e.child;
  }
  function Ku(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Fl(t)));
  }
  function P4(t, e, n) {
    switch (e.tag) {
      case 3:
        ue(e, e.stateNode.containerInfo),
          Dn(e, Qt, t.memoizedState.cache),
          la();
        break;
      case 27:
      case 5:
        pi(e);
        break;
      case 4:
        ue(e, e.stateNode.containerInfo);
        break;
      case 10:
        Dn(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return (e.flags |= 128), yu(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (On(e), (e.flags |= 128), null)
            : (n & e.child.childLanes) !== 0
              ? R1(t, e, n)
              : (On(e), (t = cn(t, e, n)), t !== null ? t.sibling : null);
        On(e);
        break;
      case 19:
        var s = (t.flags & 128) !== 0;
        if (
          ((l = (n & e.childLanes) !== 0),
            l || (Ha(t, e, n, !1), (l = (n & e.childLanes) !== 0)),
            s)
        ) {
          if (l) return j1(t, e, n);
          e.flags |= 128;
        }
        if (
          ((s = e.memoizedState),
            s !== null &&
            ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
            Z(qt, qt.current),
            l)
        )
          break;
        return null;
      case 22:
        return (e.lanes = 0), _1(t, e, n, e.pendingProps);
      case 24:
        Dn(e, Qt, t.memoizedState.cache);
    }
    return cn(t, e, n);
  }
  function V1(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Zt = !0;
      else {
        if (!Ku(t, n) && (e.flags & 128) === 0) return (Zt = !1), P4(t, e, n);
        Zt = (t.flags & 131072) !== 0;
      }
    else (Zt = !1), gt && (e.flags & 1048576) !== 0 && d0(e, wi, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (((t = ra(e.elementType)), (e.type = t), typeof t == "function"))
            Po(t)
              ? ((l = da(t, l)), (e.tag = 1), (e = w1(null, e, t, l, n)))
              : ((e.tag = 0), (e = Lu(null, e, t, l, n)));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === X) {
                (e.tag = 11), (e = A1(null, e, t, l, n));
                break t;
              } else if (s === K) {
                (e.tag = 14), (e = E1(null, e, t, l, n));
                break t;
              }
            }
            throw ((e = Ft(t) || t), Error(u(306, e, "")));
          }
        }
        return e;
      case 0:
        return Lu(t, e, e.type, e.pendingProps, n);
      case 1:
        return (l = e.type), (s = da(l, e.pendingProps)), w1(t, e, l, s, n);
      case 3:
        t: {
          if ((ue(e, e.stateNode.containerInfo), t === null))
            throw Error(u(387));
          l = e.pendingProps;
          var r = e.memoizedState;
          (s = r.element), fu(t, e), Li(e, l, null, n);
          var h = e.memoizedState;
          if (
            ((l = h.cache),
              Dn(e, Qt, l),
              l !== r.cache && lu(e, [Qt], n, !0),
              Ui(),
              (l = h.element),
              r.isDehydrated)
          )
            if (
              ((r = { element: l, isDehydrated: !1, cache: h.cache }),
                (e.updateQueue.baseState = r),
                (e.memoizedState = r),
                e.flags & 256)
            ) {
              e = O1(t, e, l, n);
              break t;
            } else if (l !== s) {
              (s = Ne(Error(u(424)), e)), Oi(s), (e = O1(t, e, l, n));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                t.nodeType === 9
                  ? (t = t.body)
                  : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                wt = Le(t.firstChild),
                ee = e,
                gt = !0,
                Mn = null,
                Be = !0,
                n = _0(e, null, l, n),
                e.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((la(), l === s)) {
              e = cn(t, e, n);
              break t;
            }
            ae(t, e, l, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          ms(t, e),
          t === null
            ? (n = Zh(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = n)
              : gt ||
              ((n = e.type),
                (t = e.pendingProps),
                (l = Os(ht.current).createElement(n)),
                (l[te] = e),
                (l[de] = t),
                ie(l, n, t),
                $t(l),
                (e.stateNode = l))
            : (e.memoizedState = Zh(
              e.type,
              t.memoizedProps,
              e.pendingProps,
              t.memoizedState
            )),
          null
        );
      case 27:
        return (
          pi(e),
          t === null &&
          gt &&
          ((l = e.stateNode = Xh(e.type, e.pendingProps, ht.current)),
            (ee = e),
            (Be = !0),
            (s = wt),
            Yn(e.type) ? ((Er = s), (wt = Le(l.firstChild))) : (wt = s)),
          ae(t, e, e.pendingProps.children, n),
          ms(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
          gt &&
          ((s = l = wt) &&
            ((l = _y(l, e.type, e.pendingProps, Be)),
              l !== null
                ? ((e.stateNode = l),
                  (ee = e),
                  (wt = Le(l.firstChild)),
                  (Be = !1),
                  (s = !0))
                : (s = !1)),
            s || _n(e)),
          pi(e),
          (s = e.type),
          (r = e.pendingProps),
          (h = t !== null ? t.memoizedProps : null),
          (l = r.children),
          br(s, r) ? (l = null) : h !== null && br(s, h) && (e.flags |= 32),
          e.memoizedState !== null &&
          ((s = vu(t, e, q4, null, null, n)), (il._currentValue = s)),
          ms(t, e),
          ae(t, e, l, n),
          e.child
        );
      case 6:
        return (
          t === null &&
          gt &&
          ((t = n = wt) &&
            ((n = Dy(n, e.pendingProps, Be)),
              n !== null
                ? ((e.stateNode = n), (ee = e), (wt = null), (t = !0))
                : (t = !1)),
            t || _n(e)),
          null
        );
      case 13:
        return R1(t, e, n);
      case 4:
        return (
          ue(e, e.stateNode.containerInfo),
          (l = e.pendingProps),
          t === null ? (e.child = fa(e, null, l, n)) : ae(t, e, l, n),
          e.child
        );
      case 11:
        return A1(t, e, e.type, e.pendingProps, n);
      case 7:
        return ae(t, e, e.pendingProps, n), e.child;
      case 8:
        return ae(t, e, e.pendingProps.children, n), e.child;
      case 12:
        return ae(t, e, e.pendingProps.children, n), e.child;
      case 10:
        return (
          (l = e.pendingProps),
          Dn(e, e.type, l.value),
          ae(t, e, l.children, n),
          e.child
        );
      case 9:
        return (
          (s = e.type._context),
          (l = e.pendingProps.children),
          oa(e),
          (s = ne(s)),
          (l = l(s)),
          (e.flags |= 1),
          ae(t, e, l, n),
          e.child
        );
      case 14:
        return E1(t, e, e.type, e.pendingProps, n);
      case 15:
        return M1(t, e, e.type, e.pendingProps, n);
      case 19:
        return j1(t, e, n);
      case 31:
        return F4(t, e, n);
      case 22:
        return _1(t, e, n, e.pendingProps);
      case 24:
        return (
          oa(e),
          (l = ne(Qt)),
          t === null
            ? ((s = uu()),
              s === null &&
              ((s = Ct),
                (r = su()),
                (s.pooledCache = r),
                r.refCount++,
                r !== null && (s.pooledCacheLanes |= n),
                (s = r)),
              (e.memoizedState = { parent: l, cache: s }),
              cu(e),
              Dn(e, Qt, s))
            : ((t.lanes & n) !== 0 && (fu(t, e), Li(e, null, null, n), Ui()),
              (s = t.memoizedState),
              (r = e.memoizedState),
              s.parent !== l
                ? ((s = { parent: l, cache: l }),
                  (e.memoizedState = s),
                  e.lanes === 0 &&
                  (e.memoizedState = e.updateQueue.baseState = s),
                  Dn(e, Qt, l))
                : ((l = r.cache),
                  Dn(e, Qt, l),
                  l !== s.cache && lu(e, [Qt], n, !0))),
          ae(t, e, e.pendingProps.children, n),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(u(156, e.tag));
  }
  function fn(t) {
    t.flags |= 4;
  }
  function Zu(t, e, n, l, s) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (s & 335544128) === s))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (uh()) t.flags |= 8192;
        else throw ((ca = Il), ru);
    } else t.flags &= -16777217;
  }
  function B1(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Wh(e)))
      if (uh()) t.flags |= 8192;
      else throw ((ca = Il), ru);
  }
  function ys(t, e) {
    e !== null && (t.flags |= 4),
      t.flags & 16384 &&
      ((e = t.tag !== 22 ? pf() : 536870912), (t.lanes |= e), (Wa |= e));
  }
  function Qi(t, e) {
    if (!gt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null;)
            e.alternate !== null && (n = e), (e = e.sibling);
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var l = null; n !== null;)
            n.alternate !== null && (l = n), (n = n.sibling);
          l === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function Ot(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      l = 0;
    if (e)
      for (var s = t.child; s !== null;)
        (n |= s.lanes | s.childLanes),
          (l |= s.subtreeFlags & 65011712),
          (l |= s.flags & 65011712),
          (s.return = t),
          (s = s.sibling);
    else
      for (s = t.child; s !== null;)
        (n |= s.lanes | s.childLanes),
          (l |= s.subtreeFlags),
          (l |= s.flags),
          (s.return = t),
          (s = s.sibling);
    return (t.subtreeFlags |= l), (t.childLanes = n), e;
  }
  function W4(t, e, n) {
    var l = e.pendingProps;
    switch ((tu(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ot(e), null;
      case 1:
        return Ot(e), null;
      case 3:
        return (
          (n = e.stateNode),
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          on(Qt),
          Yt(),
          n.pendingContext &&
          ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
          (La(e)
            ? fn(e)
            : t === null ||
            (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
            ((e.flags |= 1024), nu())),
          Ot(e),
          null
        );
      case 26:
        var s = e.type,
          r = e.memoizedState;
        return (
          t === null
            ? (fn(e),
              r !== null ? (Ot(e), B1(e, r)) : (Ot(e), Zu(e, s, null, l, n)))
            : r
              ? r !== t.memoizedState
                ? (fn(e), Ot(e), B1(e, r))
                : (Ot(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== l && fn(e),
                Ot(e),
                Zu(e, s, t, l, n)),
          null
        );
      case 27:
        if (
          (Dl(e),
            (n = ht.current),
            (s = e.type),
            t !== null && e.stateNode != null)
        )
          t.memoizedProps !== l && fn(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(u(166));
            return Ot(e), null;
          }
          (t = $.current),
            La(e) ? p0(e) : ((t = Xh(s, l, n)), (e.stateNode = t), fn(e));
        }
        return Ot(e), null;
      case 5:
        if ((Dl(e), (s = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== l && fn(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(u(166));
            return Ot(e), null;
          }
          if (((r = $.current), La(e))) p0(e);
          else {
            var h = Os(ht.current);
            switch (r) {
              case 1:
                r = h.createElementNS("http://www.w3.org/2000/svg", s);
                break;
              case 2:
                r = h.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                break;
              default:
                switch (s) {
                  case "svg":
                    r = h.createElementNS("http://www.w3.org/2000/svg", s);
                    break;
                  case "math":
                    r = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    (r = h.createElement("div")),
                      (r.innerHTML = "<script></script>"),
                      (r = r.removeChild(r.firstChild));
                    break;
                  case "select":
                    (r =
                      typeof l.is == "string"
                        ? h.createElement("select", { is: l.is })
                        : h.createElement("select")),
                      l.multiple
                        ? (r.multiple = !0)
                        : l.size && (r.size = l.size);
                    break;
                  default:
                    r =
                      typeof l.is == "string"
                        ? h.createElement(s, { is: l.is })
                        : h.createElement(s);
                }
            }
            (r[te] = e), (r[de] = l);
            t: for (h = e.child; h !== null;) {
              if (h.tag === 5 || h.tag === 6) r.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                (h.child.return = h), (h = h.child);
                continue;
              }
              if (h === e) break t;
              for (; h.sibling === null;) {
                if (h.return === null || h.return === e) break t;
                h = h.return;
              }
              (h.sibling.return = h.return), (h = h.sibling);
            }
            e.stateNode = r;
            t: switch ((ie(r, s, l), s)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && fn(e);
          }
        }
        return (
          Ot(e),
          Zu(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== l && fn(e);
        else {
          if (typeof l != "string" && e.stateNode === null) throw Error(u(166));
          if (((t = ht.current), La(e))) {
            if (
              ((t = e.stateNode),
                (n = e.memoizedProps),
                (l = null),
                (s = ee),
                s !== null)
            )
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            (t[te] = e),
              (t = !!(
                t.nodeValue === n ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                Rh(t.nodeValue, n)
              )),
              t || _n(e, !0);
          } else (t = Os(t).createTextNode(l)), (t[te] = e), (e.stateNode = t);
        }
        return Ot(e), null;
      case 31:
        if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((l = La(e)), n !== null)) {
            if (t === null) {
              if (!l) throw Error(u(318));
              if (
                ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
              )
                throw Error(u(557));
              t[te] = e;
            } else
              la(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Ot(e), (t = !1);
          } else
            (n = nu()),
              t !== null &&
              t.memoizedState !== null &&
              (t.memoizedState.hydrationErrors = n),
              (t = !0);
          if (!t) return e.flags & 256 ? (_e(e), e) : (_e(e), null);
          if ((e.flags & 128) !== 0) throw Error(u(558));
        }
        return Ot(e), null;
      case 13:
        if (
          ((l = e.memoizedState),
            t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((s = La(e)), l !== null && l.dehydrated !== null)) {
            if (t === null) {
              if (!s) throw Error(u(318));
              if (
                ((s = e.memoizedState),
                  (s = s !== null ? s.dehydrated : null),
                  !s)
              )
                throw Error(u(317));
              s[te] = e;
            } else
              la(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Ot(e), (s = !1);
          } else
            (s = nu()),
              t !== null &&
              t.memoizedState !== null &&
              (t.memoizedState.hydrationErrors = s),
              (s = !0);
          if (!s) return e.flags & 256 ? (_e(e), e) : (_e(e), null);
        }
        return (
          _e(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = n), e)
            : ((n = l !== null),
              (t = t !== null && t.memoizedState !== null),
              n &&
              ((l = e.child),
                (s = null),
                l.alternate !== null &&
                l.alternate.memoizedState !== null &&
                l.alternate.memoizedState.cachePool !== null &&
                (s = l.alternate.memoizedState.cachePool.pool),
                (r = null),
                l.memoizedState !== null &&
                l.memoizedState.cachePool !== null &&
                (r = l.memoizedState.cachePool.pool),
                r !== s && (l.flags |= 2048)),
              n !== t && n && (e.child.flags |= 8192),
              ys(e, e.updateQueue),
              Ot(e),
              null)
        );
      case 4:
        return Yt(), t === null && mr(e.stateNode.containerInfo), Ot(e), null;
      case 10:
        return on(e.type), Ot(e), null;
      case 19:
        if ((j(qt), (l = e.memoizedState), l === null)) return Ot(e), null;
        if (((s = (e.flags & 128) !== 0), (r = l.rendering), r === null))
          if (s) Qi(l, !1);
          else {
            if (Ut !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((r = as(t)), r !== null)) {
                  for (
                    e.flags |= 128,
                    Qi(l, !1),
                    t = r.updateQueue,
                    e.updateQueue = t,
                    ys(e, t),
                    e.subtreeFlags = 0,
                    t = n,
                    n = e.child;
                    n !== null;

                  )
                    c0(n, t), (n = n.sibling);
                  return (
                    Z(qt, (qt.current & 1) | 2),
                    gt && ln(e, l.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            l.tail !== null &&
              Se() > xs &&
              ((e.flags |= 128), (s = !0), Qi(l, !1), (e.lanes = 4194304));
          }
        else {
          if (!s)
            if (((t = as(r)), t !== null)) {
              if (
                ((e.flags |= 128),
                  (s = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  ys(e, t),
                  Qi(l, !0),
                  l.tail === null &&
                  l.tailMode === "hidden" &&
                  !r.alternate &&
                  !gt)
              )
                return Ot(e), null;
            } else
              2 * Se() - l.renderingStartTime > xs &&
                n !== 536870912 &&
                ((e.flags |= 128), (s = !0), Qi(l, !1), (e.lanes = 4194304));
          l.isBackwards
            ? ((r.sibling = e.child), (e.child = r))
            : ((t = l.last),
              t !== null ? (t.sibling = r) : (e.child = r),
              (l.last = r));
        }
        return l.tail !== null
          ? ((t = l.tail),
            (l.rendering = t),
            (l.tail = t.sibling),
            (l.renderingStartTime = Se()),
            (t.sibling = null),
            (n = qt.current),
            Z(qt, s ? (n & 1) | 2 : n & 1),
            gt && ln(e, l.treeForkCount),
            t)
          : (Ot(e), null);
      case 22:
      case 23:
        return (
          _e(e),
          pu(),
          (l = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== l && (e.flags |= 8192)
            : l && (e.flags |= 8192),
          l
            ? (n & 536870912) !== 0 &&
            (e.flags & 128) === 0 &&
            (Ot(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Ot(e),
          (n = e.updateQueue),
          n !== null && ys(e, n.retryQueue),
          (n = null),
          t !== null &&
          t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (n = t.memoizedState.cachePool.pool),
          (l = null),
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (l = e.memoizedState.cachePool.pool),
          l !== n && (e.flags |= 2048),
          t !== null && j(ua),
          null
        );
      case 24:
        return (
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          on(Qt),
          Ot(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, e.tag));
  }
  function $4(t, e) {
    switch ((tu(e), e.tag)) {
      case 1:
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          on(Qt),
          Yt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return Dl(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if ((_e(e), e.alternate === null)) throw Error(u(340));
          la();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (_e(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(u(340));
          la();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return j(qt), null;
      case 4:
        return Yt(), null;
      case 10:
        return on(e.type), null;
      case 22:
      case 23:
        return (
          _e(e),
          pu(),
          t !== null && j(ua),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return on(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function U1(t, e) {
    switch ((tu(e), e.tag)) {
      case 3:
        on(Qt), Yt();
        break;
      case 26:
      case 27:
      case 5:
        Dl(e);
        break;
      case 4:
        Yt();
        break;
      case 31:
        e.memoizedState !== null && _e(e);
        break;
      case 13:
        _e(e);
        break;
      case 19:
        j(qt);
        break;
      case 10:
        on(e.type);
        break;
      case 22:
      case 23:
        _e(e), pu(), t !== null && j(ua);
        break;
      case 24:
        on(Qt);
    }
  }
  function Ki(t, e) {
    try {
      var n = e.updateQueue,
        l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        n = s;
        do {
          if ((n.tag & t) === t) {
            l = void 0;
            var r = n.create,
              h = n.inst;
            (l = r()), (h.destroy = l);
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (g) {
      Mt(e, e.return, g);
    }
  }
  function Nn(t, e, n) {
    try {
      var l = e.updateQueue,
        s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var r = s.next;
        l = r;
        do {
          if ((l.tag & t) === t) {
            var h = l.inst,
              g = h.destroy;
            if (g !== void 0) {
              (h.destroy = void 0), (s = e);
              var x = n,
                z = g;
              try {
                z();
              } catch (N) {
                Mt(s, x, N);
              }
            }
          }
          l = l.next;
        } while (l !== r);
      }
    } catch (N) {
      Mt(e, e.return, N);
    }
  }
  function L1(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        z0(e, n);
      } catch (l) {
        Mt(t, t.return, l);
      }
    }
  }
  function H1(t, e, n) {
    (n.props = da(t.type, t.memoizedProps)), (n.state = t.memoizedState);
    try {
      n.componentWillUnmount();
    } catch (l) {
      Mt(t, e, l);
    }
  }
  function Zi(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof n == "function" ? (t.refCleanup = n(l)) : (n.current = l);
      }
    } catch (s) {
      Mt(t, e, s);
    }
  }
  function Pe(t, e) {
    var n = t.ref,
      l = t.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Mt(t, e, s);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Mt(t, e, s);
        }
      else n.current = null;
  }
  function Y1(t) {
    var e = t.type,
      n = t.memoizedProps,
      l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break t;
        case "img":
          n.src ? (l.src = n.src) : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (s) {
      Mt(t, t.return, s);
    }
  }
  function ku(t, e, n) {
    try {
      var l = t.stateNode;
      Sy(l, t.type, n, e), (l[de] = e);
    } catch (s) {
      Mt(t, t.return, s);
    }
  }
  function q1(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Yn(t.type)) ||
      t.tag === 4
    );
  }
  function Ju(t) {
    t: for (; ;) {
      for (; t.sibling === null;) {
        if (t.return === null || q1(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && Yn(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Fu(t, e, n) {
    var l = t.tag;
    if (l === 5 || l === 6)
      (t = t.stateNode),
        e
          ? (n.nodeType === 9
            ? n.body
            : n.nodeName === "HTML"
              ? n.ownerDocument.body
              : n
          ).insertBefore(t, e)
          : ((e =
            n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n),
            e.appendChild(t),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = en));
    else if (
      l !== 4 &&
      (l === 27 && Yn(t.type) && ((n = t.stateNode), (e = null)),
        (t = t.child),
        t !== null)
    )
      for (Fu(t, e, n), t = t.sibling; t !== null;)
        Fu(t, e, n), (t = t.sibling);
  }
  function gs(t, e, n) {
    var l = t.tag;
    if (l === 5 || l === 6)
      (t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t);
    else if (
      l !== 4 &&
      (l === 27 && Yn(t.type) && (n = t.stateNode), (t = t.child), t !== null)
    )
      for (gs(t, e, n), t = t.sibling; t !== null;)
        gs(t, e, n), (t = t.sibling);
  }
  function G1(t) {
    var e = t.stateNode,
      n = t.memoizedProps;
    try {
      for (var l = t.type, s = e.attributes; s.length;)
        e.removeAttributeNode(s[0]);
      ie(e, l, n), (e[te] = t), (e[de] = n);
    } catch (r) {
      Mt(t, t.return, r);
    }
  }
  var hn = !1,
    kt = !1,
    Pu = !1,
    X1 = typeof WeakSet == "function" ? WeakSet : Set,
    It = null;
  function I4(t, e) {
    if (((t = t.containerInfo), (gr = Ls), (t = e0(t)), Xo(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var l = n.getSelection && n.getSelection();
          if (l && l.rangeCount !== 0) {
            n = l.anchorNode;
            var s = l.anchorOffset,
              r = l.focusNode;
            l = l.focusOffset;
            try {
              n.nodeType, r.nodeType;
            } catch {
              n = null;
              break t;
            }
            var h = 0,
              g = -1,
              x = -1,
              z = 0,
              N = 0,
              L = t,
              C = null;
            e: for (; ;) {
              for (
                var O;
                L !== n || (s !== 0 && L.nodeType !== 3) || (g = h + s),
                L !== r || (l !== 0 && L.nodeType !== 3) || (x = h + l),
                L.nodeType === 3 && (h += L.nodeValue.length),
                (O = L.firstChild) !== null;

              )
                (C = L), (L = O);
              for (; ;) {
                if (L === t) break e;
                if (
                  (C === n && ++z === s && (g = h),
                    C === r && ++N === l && (x = h),
                    (O = L.nextSibling) !== null)
                )
                  break;
                (L = C), (C = L.parentNode);
              }
              L = O;
            }
            n = g === -1 || x === -1 ? null : { start: g, end: x };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      vr = { focusedElem: t, selectionRange: n }, Ls = !1, It = e;
      It !== null;

    )
      if (
        ((e = It), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        (t.return = e), (It = t);
      else
        for (; It !== null;) {
          switch (((e = It), (r = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                  (t = t !== null ? t.events : null),
                  t !== null)
              )
                for (n = 0; n < t.length; n++)
                  (s = t[n]), (s.ref.impl = s.nextImpl);
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && r !== null) {
                (t = void 0),
                  (n = e),
                  (s = r.memoizedProps),
                  (r = r.memoizedState),
                  (l = n.stateNode);
                try {
                  var W = da(n.type, s);
                  (t = l.getSnapshotBeforeUpdate(W, r)),
                    (l.__reactInternalSnapshotBeforeUpdate = t);
                } catch (at) {
                  Mt(n, n.return, at);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (n = t.nodeType), n === 9)
                )
                  xr(t);
                else if (n === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      xr(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(u(163));
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), (It = t);
            break;
          }
          It = e.return;
        }
  }
  function Q1(t, e, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        mn(t, n), l & 4 && Ki(5, n);
        break;
      case 1:
        if ((mn(t, n), l & 4))
          if (((t = n.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (h) {
              Mt(n, n.return, h);
            }
          else {
            var s = da(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(s, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (h) {
              Mt(n, n.return, h);
            }
          }
        l & 64 && L1(n), l & 512 && Zi(n, n.return);
        break;
      case 3:
        if ((mn(t, n), l & 64 && ((t = n.updateQueue), t !== null))) {
          if (((e = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            z0(t, e);
          } catch (h) {
            Mt(n, n.return, h);
          }
        }
        break;
      case 27:
        e === null && l & 4 && G1(n);
      case 26:
      case 5:
        mn(t, n), e === null && l & 4 && Y1(n), l & 512 && Zi(n, n.return);
        break;
      case 12:
        mn(t, n);
        break;
      case 31:
        mn(t, n), l & 4 && k1(t, n);
        break;
      case 13:
        mn(t, n),
          l & 4 && J1(t, n),
          l & 64 &&
          ((t = n.memoizedState),
            t !== null &&
            ((t = t.dehydrated),
              t !== null && ((n = uy.bind(null, n)), zy(t, n))));
        break;
      case 22:
        if (((l = n.memoizedState !== null || hn), !l)) {
          (e = (e !== null && e.memoizedState !== null) || kt), (s = hn);
          var r = kt;
          (hn = l),
            (kt = e) && !r ? pn(t, n, (n.subtreeFlags & 8772) !== 0) : mn(t, n),
            (hn = s),
            (kt = r);
        }
        break;
      case 30:
        break;
      default:
        mn(t, n);
    }
  }
  function K1(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), K1(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && _o(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var Nt = null,
    pe = !1;
  function dn(t, e, n) {
    for (n = n.child; n !== null;) Z1(t, e, n), (n = n.sibling);
  }
  function Z1(t, e, n) {
    if (xe && typeof xe.onCommitFiberUnmount == "function")
      try {
        xe.onCommitFiberUnmount(yi, n);
      } catch { }
    switch (n.tag) {
      case 26:
        kt || Pe(n, e),
          dn(t, e, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
        break;
      case 27:
        kt || Pe(n, e);
        var l = Nt,
          s = pe;
        Yn(n.type) && ((Nt = n.stateNode), (pe = !1)),
          dn(t, e, n),
          el(n.stateNode),
          (Nt = l),
          (pe = s);
        break;
      case 5:
        kt || Pe(n, e);
      case 6:
        if (
          ((l = Nt),
            (s = pe),
            (Nt = null),
            dn(t, e, n),
            (Nt = l),
            (pe = s),
            Nt !== null)
        )
          if (pe)
            try {
              (Nt.nodeType === 9
                ? Nt.body
                : Nt.nodeName === "HTML"
                  ? Nt.ownerDocument.body
                  : Nt
              ).removeChild(n.stateNode);
            } catch (r) {
              Mt(n, e, r);
            }
          else
            try {
              Nt.removeChild(n.stateNode);
            } catch (r) {
              Mt(n, e, r);
            }
        break;
      case 18:
        Nt !== null &&
          (pe
            ? ((t = Nt),
              Lh(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                n.stateNode
              ),
              li(t))
            : Lh(Nt, n.stateNode));
        break;
      case 4:
        (l = Nt),
          (s = pe),
          (Nt = n.stateNode.containerInfo),
          (pe = !0),
          dn(t, e, n),
          (Nt = l),
          (pe = s);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Nn(2, n, e), kt || Nn(4, n, e), dn(t, e, n);
        break;
      case 1:
        kt ||
          (Pe(n, e),
            (l = n.stateNode),
            typeof l.componentWillUnmount == "function" && H1(n, e, l)),
          dn(t, e, n);
        break;
      case 21:
        dn(t, e, n);
        break;
      case 22:
        (kt = (l = kt) || n.memoizedState !== null), dn(t, e, n), (kt = l);
        break;
      default:
        dn(t, e, n);
    }
  }
  function k1(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        li(t);
      } catch (n) {
        Mt(e, e.return, n);
      }
    }
  }
  function J1(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
        t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        li(t);
      } catch (n) {
        Mt(e, e.return, n);
      }
  }
  function ty(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new X1()), e;
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new X1()),
          e
        );
      default:
        throw Error(u(435, t.tag));
    }
  }
  function vs(t, e) {
    var n = ty(t);
    e.forEach(function (l) {
      if (!n.has(l)) {
        n.add(l);
        var s = ry.bind(null, t, l);
        l.then(s, s);
      }
    });
  }
  function ye(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var s = n[l],
          r = t,
          h = e,
          g = h;
        t: for (; g !== null;) {
          switch (g.tag) {
            case 27:
              if (Yn(g.type)) {
                (Nt = g.stateNode), (pe = !1);
                break t;
              }
              break;
            case 5:
              (Nt = g.stateNode), (pe = !1);
              break t;
            case 3:
            case 4:
              (Nt = g.stateNode.containerInfo), (pe = !0);
              break t;
          }
          g = g.return;
        }
        if (Nt === null) throw Error(u(160));
        Z1(r, h, s),
          (Nt = null),
          (pe = !1),
          (r = s.alternate),
          r !== null && (r.return = null),
          (s.return = null);
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) F1(e, t), (e = e.sibling);
  }
  var Qe = null;
  function F1(t, e) {
    var n = t.alternate,
      l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ye(e, t),
          ge(t),
          l & 4 && (Nn(3, t, t.return), Ki(3, t), Nn(5, t, t.return));
        break;
      case 1:
        ye(e, t),
          ge(t),
          l & 512 && (kt || n === null || Pe(n, n.return)),
          l & 64 &&
          hn &&
          ((t = t.updateQueue),
            t !== null &&
            ((l = t.callbacks),
              l !== null &&
              ((n = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = n === null ? l : n.concat(l)))));
        break;
      case 26:
        var s = Qe;
        if (
          (ye(e, t),
            ge(t),
            l & 512 && (kt || n === null || Pe(n, n.return)),
            l & 4)
        ) {
          var r = n !== null ? n.memoizedState : null;
          if (((l = t.memoizedState), n === null))
            if (l === null)
              if (t.stateNode === null) {
                t: {
                  (l = t.type),
                    (n = t.memoizedProps),
                    (s = s.ownerDocument || s);
                  e: switch (l) {
                    case "title":
                      (r = s.getElementsByTagName("title")[0]),
                        (!r ||
                          r[bi] ||
                          r[te] ||
                          r.namespaceURI === "http://www.w3.org/2000/svg" ||
                          r.hasAttribute("itemprop")) &&
                        ((r = s.createElement(l)),
                          s.head.insertBefore(
                            r,
                            s.querySelector("head > title")
                          )),
                        ie(r, l, n),
                        (r[te] = t),
                        $t(r),
                        (l = r);
                      break t;
                    case "link":
                      var h = Fh("link", "href", s).get(l + (n.href || ""));
                      if (h) {
                        for (var g = 0; g < h.length; g++)
                          if (
                            ((r = h[g]),
                              r.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              r.getAttribute("rel") ===
                              (n.rel == null ? null : n.rel) &&
                              r.getAttribute("title") ===
                              (n.title == null ? null : n.title) &&
                              r.getAttribute("crossorigin") ===
                              (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            h.splice(g, 1);
                            break e;
                          }
                      }
                      (r = s.createElement(l)),
                        ie(r, l, n),
                        s.head.appendChild(r);
                      break;
                    case "meta":
                      if (
                        (h = Fh("meta", "content", s).get(
                          l + (n.content || "")
                        ))
                      ) {
                        for (g = 0; g < h.length; g++)
                          if (
                            ((r = h[g]),
                              r.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              r.getAttribute("name") ===
                              (n.name == null ? null : n.name) &&
                              r.getAttribute("property") ===
                              (n.property == null ? null : n.property) &&
                              r.getAttribute("http-equiv") ===
                              (n.httpEquiv == null ? null : n.httpEquiv) &&
                              r.getAttribute("charset") ===
                              (n.charSet == null ? null : n.charSet))
                          ) {
                            h.splice(g, 1);
                            break e;
                          }
                      }
                      (r = s.createElement(l)),
                        ie(r, l, n),
                        s.head.appendChild(r);
                      break;
                    default:
                      throw Error(u(468, l));
                  }
                  (r[te] = t), $t(r), (l = r);
                }
                t.stateNode = l;
              } else Ph(s, t.type, t.stateNode);
            else t.stateNode = Jh(s, l, t.memoizedProps);
          else
            r !== l
              ? (r === null
                ? n.stateNode !== null &&
                ((n = n.stateNode), n.parentNode.removeChild(n))
                : r.count--,
                l === null
                  ? Ph(s, t.type, t.stateNode)
                  : Jh(s, l, t.memoizedProps))
              : l === null &&
              t.stateNode !== null &&
              ku(t, t.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        ye(e, t),
          ge(t),
          l & 512 && (kt || n === null || Pe(n, n.return)),
          n !== null && l & 4 && ku(t, t.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (
          (ye(e, t),
            ge(t),
            l & 512 && (kt || n === null || Pe(n, n.return)),
            t.flags & 32)
        ) {
          s = t.stateNode;
          try {
            za(s, "");
          } catch (W) {
            Mt(t, t.return, W);
          }
        }
        l & 4 &&
          t.stateNode != null &&
          ((s = t.memoizedProps), ku(t, s, n !== null ? n.memoizedProps : s)),
          l & 1024 && (Pu = !0);
        break;
      case 6:
        if ((ye(e, t), ge(t), l & 4)) {
          if (t.stateNode === null) throw Error(u(162));
          (l = t.memoizedProps), (n = t.stateNode);
          try {
            n.nodeValue = l;
          } catch (W) {
            Mt(t, t.return, W);
          }
        }
        break;
      case 3:
        if (
          ((js = null),
            (s = Qe),
            (Qe = Rs(e.containerInfo)),
            ye(e, t),
            (Qe = s),
            ge(t),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            li(e.containerInfo);
          } catch (W) {
            Mt(t, t.return, W);
          }
        Pu && ((Pu = !1), P1(t));
        break;
      case 4:
        (l = Qe),
          (Qe = Rs(t.stateNode.containerInfo)),
          ye(e, t),
          ge(t),
          (Qe = l);
        break;
      case 12:
        ye(e, t), ge(t);
        break;
      case 31:
        ye(e, t),
          ge(t),
          l & 4 &&
          ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), vs(t, l)));
        break;
      case 13:
        ye(e, t),
          ge(t),
          t.child.flags & 8192 &&
          (t.memoizedState !== null) !=
          (n !== null && n.memoizedState !== null) &&
          (Ss = Se()),
          l & 4 &&
          ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), vs(t, l)));
        break;
      case 22:
        s = t.memoizedState !== null;
        var x = n !== null && n.memoizedState !== null,
          z = hn,
          N = kt;
        if (
          ((hn = z || s),
            (kt = N || x),
            ye(e, t),
            (kt = N),
            (hn = z),
            ge(t),
            l & 8192)
        )
          t: for (
            e = t.stateNode,
            e._visibility = s ? e._visibility & -2 : e._visibility | 1,
            s && (n === null || x || hn || kt || ma(t)),
            n = null,
            e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (n === null) {
                x = n = e;
                try {
                  if (((r = x.stateNode), s))
                    (h = r.style),
                      typeof h.setProperty == "function"
                        ? h.setProperty("display", "none", "important")
                        : (h.display = "none");
                  else {
                    g = x.stateNode;
                    var L = x.memoizedProps.style,
                      C =
                        L != null && L.hasOwnProperty("display")
                          ? L.display
                          : null;
                    g.style.display =
                      C == null || typeof C == "boolean" ? "" : ("" + C).trim();
                  }
                } catch (W) {
                  Mt(x, x.return, W);
                }
              }
            } else if (e.tag === 6) {
              if (n === null) {
                x = e;
                try {
                  x.stateNode.nodeValue = s ? "" : x.memoizedProps;
                } catch (W) {
                  Mt(x, x.return, W);
                }
              }
            } else if (e.tag === 18) {
              if (n === null) {
                x = e;
                try {
                  var O = x.stateNode;
                  s ? Hh(O, !0) : Hh(x.stateNode, !1);
                } catch (W) {
                  Mt(x, x.return, W);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              (e.child.return = e), (e = e.child);
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break t;
              n === e && (n = null), (e = e.return);
            }
            n === e && (n = null),
              (e.sibling.return = e.return),
              (e = e.sibling);
          }
        l & 4 &&
          ((l = t.updateQueue),
            l !== null &&
            ((n = l.retryQueue),
              n !== null && ((l.retryQueue = null), vs(t, n))));
        break;
      case 19:
        ye(e, t),
          ge(t),
          l & 4 &&
          ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), vs(t, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ye(e, t), ge(t);
    }
  }
  function ge(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, l = t.return; l !== null;) {
          if (q1(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var s = n.stateNode,
              r = Ju(t);
            gs(t, r, s);
            break;
          case 5:
            var h = n.stateNode;
            n.flags & 32 && (za(h, ""), (n.flags &= -33));
            var g = Ju(t);
            gs(t, g, h);
            break;
          case 3:
          case 4:
            var x = n.stateNode.containerInfo,
              z = Ju(t);
            Fu(t, z, x);
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        Mt(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function P1(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        P1(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function mn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) Q1(t, e.alternate, e), (e = e.sibling);
  }
  function ma(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Nn(4, e, e.return), ma(e);
          break;
        case 1:
          Pe(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && H1(e, e.return, n),
            ma(e);
          break;
        case 27:
          el(e.stateNode);
        case 26:
        case 5:
          Pe(e, e.return), ma(e);
          break;
        case 22:
          e.memoizedState === null && ma(e);
          break;
        case 30:
          ma(e);
          break;
        default:
          ma(e);
      }
      t = t.sibling;
    }
  }
  function pn(t, e, n) {
    for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var l = e.alternate,
        s = t,
        r = e,
        h = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          pn(s, r, n), Ki(4, r);
          break;
        case 1:
          if (
            (pn(s, r, n),
              (l = r),
              (s = l.stateNode),
              typeof s.componentDidMount == "function")
          )
            try {
              s.componentDidMount();
            } catch (z) {
              Mt(l, l.return, z);
            }
          if (((l = r), (s = l.updateQueue), s !== null)) {
            var g = l.stateNode;
            try {
              var x = s.shared.hiddenCallbacks;
              if (x !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < x.length; s++)
                  D0(x[s], g);
            } catch (z) {
              Mt(l, l.return, z);
            }
          }
          n && h & 64 && L1(r), Zi(r, r.return);
          break;
        case 27:
          G1(r);
        case 26:
        case 5:
          pn(s, r, n), n && l === null && h & 4 && Y1(r), Zi(r, r.return);
          break;
        case 12:
          pn(s, r, n);
          break;
        case 31:
          pn(s, r, n), n && h & 4 && k1(s, r);
          break;
        case 13:
          pn(s, r, n), n && h & 4 && J1(s, r);
          break;
        case 22:
          r.memoizedState === null && pn(s, r, n), Zi(r, r.return);
          break;
        case 30:
          break;
        default:
          pn(s, r, n);
      }
      e = e.sibling;
    }
  }
  function Wu(t, e) {
    var n = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (n = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (t = e.memoizedState.cachePool.pool),
      t !== n && (t != null && t.refCount++, n != null && Ri(n));
  }
  function $u(t, e) {
    (t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ri(t));
  }
  function Ke(t, e, n, l) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) W1(t, e, n, l), (e = e.sibling);
  }
  function W1(t, e, n, l) {
    var s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ke(t, e, n, l), s & 2048 && Ki(9, e);
        break;
      case 1:
        Ke(t, e, n, l);
        break;
      case 3:
        Ke(t, e, n, l),
          s & 2048 &&
          ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Ri(t)));
        break;
      case 12:
        if (s & 2048) {
          Ke(t, e, n, l), (t = e.stateNode);
          try {
            var r = e.memoizedProps,
              h = r.id,
              g = r.onPostCommit;
            typeof g == "function" &&
              g(
                h,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (x) {
            Mt(e, e.return, x);
          }
        } else Ke(t, e, n, l);
        break;
      case 31:
        Ke(t, e, n, l);
        break;
      case 13:
        Ke(t, e, n, l);
        break;
      case 23:
        break;
      case 22:
        (r = e.stateNode),
          (h = e.alternate),
          e.memoizedState !== null
            ? r._visibility & 2
              ? Ke(t, e, n, l)
              : ki(t, e)
            : r._visibility & 2
              ? Ke(t, e, n, l)
              : ((r._visibility |= 2),
                Ja(t, e, n, l, (e.subtreeFlags & 10256) !== 0 || !1)),
          s & 2048 && Wu(h, e);
        break;
      case 24:
        Ke(t, e, n, l), s & 2048 && $u(e.alternate, e);
        break;
      default:
        Ke(t, e, n, l);
    }
  }
  function Ja(t, e, n, l, s) {
    for (
      s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;

    ) {
      var r = t,
        h = e,
        g = n,
        x = l,
        z = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          Ja(r, h, g, x, s), Ki(8, h);
          break;
        case 23:
          break;
        case 22:
          var N = h.stateNode;
          h.memoizedState !== null
            ? N._visibility & 2
              ? Ja(r, h, g, x, s)
              : ki(r, h)
            : ((N._visibility |= 2), Ja(r, h, g, x, s)),
            s && z & 2048 && Wu(h.alternate, h);
          break;
        case 24:
          Ja(r, h, g, x, s), s && z & 2048 && $u(h.alternate, h);
          break;
        default:
          Ja(r, h, g, x, s);
      }
      e = e.sibling;
    }
  }
  function ki(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var n = t,
          l = e,
          s = l.flags;
        switch (l.tag) {
          case 22:
            ki(n, l), s & 2048 && Wu(l.alternate, l);
            break;
          case 24:
            ki(n, l), s & 2048 && $u(l.alternate, l);
            break;
          default:
            ki(n, l);
        }
        e = e.sibling;
      }
  }
  var Ji = 8192;
  function Fa(t, e, n) {
    if (t.subtreeFlags & Ji)
      for (t = t.child; t !== null;) $1(t, e, n), (t = t.sibling);
  }
  function $1(t, e, n) {
    switch (t.tag) {
      case 26:
        Fa(t, e, n),
          t.flags & Ji &&
          t.memoizedState !== null &&
          Yy(n, Qe, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        Fa(t, e, n);
        break;
      case 3:
      case 4:
        var l = Qe;
        (Qe = Rs(t.stateNode.containerInfo)), Fa(t, e, n), (Qe = l);
        break;
      case 22:
        t.memoizedState === null &&
          ((l = t.alternate),
            l !== null && l.memoizedState !== null
              ? ((l = Ji), (Ji = 16777216), Fa(t, e, n), (Ji = l))
              : Fa(t, e, n));
        break;
      default:
        Fa(t, e, n);
    }
  }
  function I1(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do (e = t.sibling), (t.sibling = null), (t = e);
      while (t !== null);
    }
  }
  function Fi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          (It = l), eh(l, t);
        }
      I1(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) th(t), (t = t.sibling);
  }
  function th(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Fi(t), t.flags & 2048 && Nn(9, t, t.return);
        break;
      case 3:
        Fi(t);
        break;
      case 12:
        Fi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), bs(t))
          : Fi(t);
        break;
      default:
        Fi(t);
    }
  }
  function bs(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          (It = l), eh(l, t);
        }
      I1(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          Nn(8, e, e.return), bs(e);
          break;
        case 22:
          (n = e.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), bs(e));
          break;
        default:
          bs(e);
      }
      t = t.sibling;
    }
  }
  function eh(t, e) {
    for (; It !== null;) {
      var n = It;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Nn(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ri(n.memoizedState.cache);
      }
      if (((l = n.child), l !== null)) (l.return = n), (It = l);
      else
        t: for (n = t; It !== null;) {
          l = It;
          var s = l.sibling,
            r = l.return;
          if ((K1(l), l === n)) {
            It = null;
            break t;
          }
          if (s !== null) {
            (s.return = r), (It = s);
            break t;
          }
          It = r;
        }
    }
  }
  var ey = {
    getCacheForType: function (t) {
      var e = ne(Qt),
        n = e.data.get(t);
      return n === void 0 && ((n = t()), e.data.set(t, n)), n;
    },
    cacheSignal: function () {
      return ne(Qt).controller.signal;
    },
  },
    ny = typeof WeakMap == "function" ? WeakMap : Map,
    St = 0,
    Ct = null,
    dt = null,
    pt = 0,
    Et = 0,
    De = null,
    jn = !1,
    Pa = !1,
    Iu = !1,
    yn = 0,
    Ut = 0,
    Vn = 0,
    pa = 0,
    tr = 0,
    ze = 0,
    Wa = 0,
    Pi = null,
    ve = null,
    er = !1,
    Ss = 0,
    nh = 0,
    xs = 1 / 0,
    Ts = null,
    Bn = null,
    Pt = 0,
    Un = null,
    $a = null,
    gn = 0,
    nr = 0,
    ar = null,
    ah = null,
    Wi = 0,
    ir = null;
  function Ce() {
    return (St & 2) !== 0 && pt !== 0 ? pt & -pt : R.T !== null ? cr() : bf();
  }
  function ih() {
    if (ze === 0)
      if ((pt & 536870912) === 0 || gt) {
        var t = wl;
        (wl <<= 1), (wl & 3932160) === 0 && (wl = 262144), (ze = t);
      } else ze = 536870912;
    return (t = Me.current), t !== null && (t.flags |= 32), ze;
  }
  function be(t, e, n) {
    ((t === Ct && (Et === 2 || Et === 9)) || t.cancelPendingCommit !== null) &&
      (Ia(t, 0), Ln(t, pt, ze, !1)),
      vi(t, n),
      ((St & 2) === 0 || t !== Ct) &&
      (t === Ct &&
        ((St & 2) === 0 && (pa |= n), Ut === 4 && Ln(t, pt, ze, !1)),
        We(t));
  }
  function lh(t, e, n) {
    if ((St & 6) !== 0) throw Error(u(327));
    var l = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || gi(t, e),
      s = l ? ly(t, e) : sr(t, e, !0),
      r = l;
    do {
      if (s === 0) {
        Pa && !l && Ln(t, e, 0, !1);
        break;
      } else {
        if (((n = t.current.alternate), r && !ay(n))) {
          (s = sr(t, e, !1)), (r = !1);
          continue;
        }
        if (s === 2) {
          if (((r = e), t.errorRecoveryDisabledLanes & r)) var h = 0;
          else
            (h = t.pendingLanes & -536870913),
              (h = h !== 0 ? h : h & 536870912 ? 536870912 : 0);
          if (h !== 0) {
            e = h;
            t: {
              var g = t;
              s = Pi;
              var x = g.current.memoizedState.isDehydrated;
              if ((x && (Ia(g, h).flags |= 256), (h = sr(g, h, !1)), h !== 2)) {
                if (Iu && !x) {
                  (g.errorRecoveryDisabledLanes |= r), (pa |= r), (s = 4);
                  break t;
                }
                (r = ve),
                  (ve = s),
                  r !== null && (ve === null ? (ve = r) : ve.push.apply(ve, r));
              }
              s = h;
            }
            if (((r = !1), s !== 2)) continue;
          }
        }
        if (s === 1) {
          Ia(t, 0), Ln(t, e, 0, !0);
          break;
        }
        t: {
          switch (((l = t), (r = s), r)) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Ln(l, e, ze, !jn);
              break t;
            case 2:
              ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((e & 62914560) === e && ((s = Ss + 300 - Se()), 10 < s)) {
            if ((Ln(l, e, ze, !jn), Rl(l, 0, !0) !== 0)) break t;
            (gn = e),
              (l.timeoutHandle = Bh(
                sh.bind(
                  null,
                  l,
                  n,
                  ve,
                  Ts,
                  er,
                  e,
                  ze,
                  pa,
                  Wa,
                  jn,
                  r,
                  "Throttled",
                  -0,
                  0
                ),
                s
              ));
            break t;
          }
          sh(l, n, ve, Ts, er, e, ze, pa, Wa, jn, r, null, -0, 0);
        }
      }
      break;
    } while (!0);
    We(t);
  }
  function sh(t, e, n, l, s, r, h, g, x, z, N, L, C, O) {
    if (
      ((t.timeoutHandle = -1),
        (L = e.subtreeFlags),
        L & 8192 || (L & 16785408) === 16785408)
    ) {
      (L = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: en,
      }),
        $1(e, r, L);
      var W =
        (r & 62914560) === r ? Ss - Se() : (r & 4194048) === r ? nh - Se() : 0;
      if (((W = qy(L, W)), W !== null)) {
        (gn = r),
          (t.cancelPendingCommit = W(
            mh.bind(null, t, e, r, n, l, s, h, g, x, N, L, null, C, O)
          )),
          Ln(t, r, h, !z);
        return;
      }
    }
    mh(t, e, r, n, l, s, h, g, x);
  }
  function ay(t) {
    for (var e = t; ;) {
      var n = e.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        e.flags & 16384 &&
        ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var l = 0; l < n.length; l++) {
          var s = n[l],
            r = s.getSnapshot;
          s = s.value;
          try {
            if (!Ae(r(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        (n.return = e), (e = n);
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function Ln(t, e, n, l) {
    (e &= ~tr),
      (e &= ~pa),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      l && (t.warmLanes |= e),
      (l = t.expirationTimes);
    for (var s = e; 0 < s;) {
      var r = 31 - Te(s),
        h = 1 << r;
      (l[r] = -1), (s &= ~h);
    }
    n !== 0 && yf(t, n, e);
  }
  function As() {
    return (St & 6) === 0 ? ($i(0), !1) : !0;
  }
  function lr() {
    if (dt !== null) {
      if (Et === 0) var t = dt.return;
      else (t = dt), (sn = sa = null), xu(t), (Xa = null), (ji = 0), (t = dt);
      for (; t !== null;) U1(t.alternate, t), (t = t.return);
      dt = null;
    }
  }
  function Ia(t, e) {
    var n = t.timeoutHandle;
    n !== -1 && ((t.timeoutHandle = -1), Ay(n)),
      (n = t.cancelPendingCommit),
      n !== null && ((t.cancelPendingCommit = null), n()),
      (gn = 0),
      lr(),
      (Ct = t),
      (dt = n = an(t.current, null)),
      (pt = e),
      (Et = 0),
      (De = null),
      (jn = !1),
      (Pa = gi(t, e)),
      (Iu = !1),
      (Wa = ze = tr = pa = Vn = Ut = 0),
      (ve = Pi = null),
      (er = !1),
      (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l;) {
        var s = 31 - Te(l),
          r = 1 << s;
        (e |= t[s]), (l &= ~r);
      }
    return (yn = e), Ql(), n;
  }
  function oh(t, e) {
    (ot = null),
      (R.H = Gi),
      e === Ga || e === $l
        ? ((e = A0()), (Et = 3))
        : e === ru
          ? ((e = A0()), (Et = 4))
          : (Et =
            e === Uu
              ? 8
              : e !== null &&
                typeof e == "object" &&
                typeof e.then == "function"
                ? 6
                : 1),
      (De = e),
      dt === null && ((Ut = 1), hs(t, Ne(e, t.current)));
  }
  function uh() {
    var t = Me.current;
    return t === null
      ? !0
      : (pt & 4194048) === pt
        ? Ue === null
        : (pt & 62914560) === pt || (pt & 536870912) !== 0
          ? t === Ue
          : !1;
  }
  function rh() {
    var t = R.H;
    return (R.H = Gi), t === null ? Gi : t;
  }
  function ch() {
    var t = R.A;
    return (R.A = ey), t;
  }
  function Es() {
    (Ut = 4),
      jn || ((pt & 4194048) !== pt && Me.current !== null) || (Pa = !0),
      ((Vn & 134217727) === 0 && (pa & 134217727) === 0) ||
      Ct === null ||
      Ln(Ct, pt, ze, !1);
  }
  function sr(t, e, n) {
    var l = St;
    St |= 2;
    var s = rh(),
      r = ch();
    (Ct !== t || pt !== e) && ((Ts = null), Ia(t, e)), (e = !1);
    var h = Ut;
    t: do
      try {
        if (Et !== 0 && dt !== null) {
          var g = dt,
            x = De;
          switch (Et) {
            case 8:
              lr(), (h = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Me.current === null && (e = !0);
              var z = Et;
              if (((Et = 0), (De = null), ti(t, g, x, z), n && Pa)) {
                h = 0;
                break t;
              }
              break;
            default:
              (z = Et), (Et = 0), (De = null), ti(t, g, x, z);
          }
        }
        iy(), (h = Ut);
        break;
      } catch (N) {
        oh(t, N);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (sn = sa = null),
      (St = l),
      (R.H = s),
      (R.A = r),
      dt === null && ((Ct = null), (pt = 0), Ql()),
      h
    );
  }
  function iy() {
    for (; dt !== null;) fh(dt);
  }
  function ly(t, e) {
    var n = St;
    St |= 2;
    var l = rh(),
      s = ch();
    Ct !== t || pt !== e
      ? ((Ts = null), (xs = Se() + 500), Ia(t, e))
      : (Pa = gi(t, e));
    t: do
      try {
        if (Et !== 0 && dt !== null) {
          e = dt;
          var r = De;
          e: switch (Et) {
            case 1:
              (Et = 0), (De = null), ti(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (x0(r)) {
                (Et = 0), (De = null), hh(e);
                break;
              }
              (e = function () {
                (Et !== 2 && Et !== 9) || Ct !== t || (Et = 7), We(t);
              }),
                r.then(e, e);
              break t;
            case 3:
              Et = 7;
              break t;
            case 4:
              Et = 5;
              break t;
            case 7:
              x0(r)
                ? ((Et = 0), (De = null), hh(e))
                : ((Et = 0), (De = null), ti(t, e, r, 7));
              break;
            case 5:
              var h = null;
              switch (dt.tag) {
                case 26:
                  h = dt.memoizedState;
                case 5:
                case 27:
                  var g = dt;
                  if (h ? Wh(h) : g.stateNode.complete) {
                    (Et = 0), (De = null);
                    var x = g.sibling;
                    if (x !== null) dt = x;
                    else {
                      var z = g.return;
                      z !== null ? ((dt = z), Ms(z)) : (dt = null);
                    }
                    break e;
                  }
              }
              (Et = 0), (De = null), ti(t, e, r, 5);
              break;
            case 6:
              (Et = 0), (De = null), ti(t, e, r, 6);
              break;
            case 8:
              lr(), (Ut = 6);
              break t;
            default:
              throw Error(u(462));
          }
        }
        sy();
        break;
      } catch (N) {
        oh(t, N);
      }
    while (!0);
    return (
      (sn = sa = null),
      (R.H = l),
      (R.A = s),
      (St = n),
      dt !== null ? 0 : ((Ct = null), (pt = 0), Ql(), Ut)
    );
  }
  function sy() {
    for (; dt !== null && !Cp();) fh(dt);
  }
  function fh(t) {
    var e = V1(t.alternate, t, yn);
    (t.memoizedProps = t.pendingProps), e === null ? Ms(t) : (dt = e);
  }
  function hh(t) {
    var e = t,
      n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = C1(n, e, e.pendingProps, e.type, void 0, pt);
        break;
      case 11:
        e = C1(n, e, e.pendingProps, e.type.render, e.ref, pt);
        break;
      case 5:
        xu(e);
      default:
        U1(n, e), (e = dt = c0(e, yn)), (e = V1(n, e, yn));
    }
    (t.memoizedProps = t.pendingProps), e === null ? Ms(t) : (dt = e);
  }
  function ti(t, e, n, l) {
    (sn = sa = null), xu(e), (Xa = null), (ji = 0);
    var s = e.return;
    try {
      if (J4(t, s, e, n, pt)) {
        (Ut = 1), hs(t, Ne(n, t.current)), (dt = null);
        return;
      }
    } catch (r) {
      if (s !== null) throw ((dt = s), r);
      (Ut = 1), hs(t, Ne(n, t.current)), (dt = null);
      return;
    }
    e.flags & 32768
      ? (gt || l === 1
        ? (t = !0)
        : Pa || (pt & 536870912) !== 0
          ? (t = !1)
          : ((jn = t = !0),
            (l === 2 || l === 9 || l === 3 || l === 6) &&
            ((l = Me.current),
              l !== null && l.tag === 13 && (l.flags |= 16384))),
        dh(e, t))
      : Ms(e);
  }
  function Ms(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        dh(e, jn);
        return;
      }
      t = e.return;
      var n = W4(e.alternate, e, yn);
      if (n !== null) {
        dt = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        dt = e;
        return;
      }
      dt = e = t;
    } while (e !== null);
    Ut === 0 && (Ut = 5);
  }
  function dh(t, e) {
    do {
      var n = $4(t.alternate, t);
      if (n !== null) {
        (n.flags &= 32767), (dt = n);
        return;
      }
      if (
        ((n = t.return),
          n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !e && ((t = t.sibling), t !== null))
      ) {
        dt = t;
        return;
      }
      dt = t = n;
    } while (t !== null);
    (Ut = 6), (dt = null);
  }
  function mh(t, e, n, l, s, r, h, g, x) {
    t.cancelPendingCommit = null;
    do _s();
    while (Pt !== 0);
    if ((St & 6) !== 0) throw Error(u(327));
    if (e !== null) {
      if (e === t.current) throw Error(u(177));
      if (
        ((r = e.lanes | e.childLanes),
          (r |= Jo),
          Hp(t, n, r, h, g, x),
          t === Ct && ((dt = Ct = null), (pt = 0)),
          ($a = e),
          (Un = t),
          (gn = n),
          (nr = r),
          (ar = s),
          (ah = l),
          (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
            ? ((t.callbackNode = null),
              (t.callbackPriority = 0),
              cy(zl, function () {
                return bh(), null;
              }))
            : ((t.callbackNode = null), (t.callbackPriority = 0)),
          (l = (e.flags & 13878) !== 0),
          (e.subtreeFlags & 13878) !== 0 || l)
      ) {
        (l = R.T), (R.T = null), (s = q.p), (q.p = 2), (h = St), (St |= 4);
        try {
          I4(t, e, n);
        } finally {
          (St = h), (q.p = s), (R.T = l);
        }
      }
      (Pt = 1), ph(), yh(), gh();
    }
  }
  function ph() {
    if (Pt === 1) {
      Pt = 0;
      var t = Un,
        e = $a,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        (n = R.T), (R.T = null);
        var l = q.p;
        q.p = 2;
        var s = St;
        St |= 4;
        try {
          F1(e, t);
          var r = vr,
            h = e0(t.containerInfo),
            g = r.focusedElem,
            x = r.selectionRange;
          if (
            h !== g &&
            g &&
            g.ownerDocument &&
            t0(g.ownerDocument.documentElement, g)
          ) {
            if (x !== null && Xo(g)) {
              var z = x.start,
                N = x.end;
              if ((N === void 0 && (N = z), "selectionStart" in g))
                (g.selectionStart = z),
                  (g.selectionEnd = Math.min(N, g.value.length));
              else {
                var L = g.ownerDocument || document,
                  C = (L && L.defaultView) || window;
                if (C.getSelection) {
                  var O = C.getSelection(),
                    W = g.textContent.length,
                    at = Math.min(x.start, W),
                    zt = x.end === void 0 ? at : Math.min(x.end, W);
                  !O.extend && at > zt && ((h = zt), (zt = at), (at = h));
                  var M = If(g, at),
                    A = If(g, zt);
                  if (
                    M &&
                    A &&
                    (O.rangeCount !== 1 ||
                      O.anchorNode !== M.node ||
                      O.anchorOffset !== M.offset ||
                      O.focusNode !== A.node ||
                      O.focusOffset !== A.offset)
                  ) {
                    var D = L.createRange();
                    D.setStart(M.node, M.offset),
                      O.removeAllRanges(),
                      at > zt
                        ? (O.addRange(D), O.extend(A.node, A.offset))
                        : (D.setEnd(A.node, A.offset), O.addRange(D));
                  }
                }
              }
            }
            for (L = [], O = g; (O = O.parentNode);)
              O.nodeType === 1 &&
                L.push({ element: O, left: O.scrollLeft, top: O.scrollTop });
            for (
              typeof g.focus == "function" && g.focus(), g = 0;
              g < L.length;
              g++
            ) {
              var U = L[g];
              (U.element.scrollLeft = U.left), (U.element.scrollTop = U.top);
            }
          }
          (Ls = !!gr), (vr = gr = null);
        } finally {
          (St = s), (q.p = l), (R.T = n);
        }
      }
      (t.current = e), (Pt = 2);
    }
  }
  function yh() {
    if (Pt === 2) {
      Pt = 0;
      var t = Un,
        e = $a,
        n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        (n = R.T), (R.T = null);
        var l = q.p;
        q.p = 2;
        var s = St;
        St |= 4;
        try {
          Q1(t, e.alternate, e);
        } finally {
          (St = s), (q.p = l), (R.T = n);
        }
      }
      Pt = 3;
    }
  }
  function gh() {
    if (Pt === 4 || Pt === 3) {
      (Pt = 0), wp();
      var t = Un,
        e = $a,
        n = gn,
        l = ah;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Pt = 5)
        : ((Pt = 0), ($a = Un = null), vh(t, t.pendingLanes));
      var s = t.pendingLanes;
      if (
        (s === 0 && (Bn = null),
          Eo(n),
          (e = e.stateNode),
          xe && typeof xe.onCommitFiberRoot == "function")
      )
        try {
          xe.onCommitFiberRoot(yi, e, void 0, (e.current.flags & 128) === 128);
        } catch { }
      if (l !== null) {
        (e = R.T), (s = q.p), (q.p = 2), (R.T = null);
        try {
          for (var r = t.onRecoverableError, h = 0; h < l.length; h++) {
            var g = l[h];
            r(g.value, { componentStack: g.stack });
          }
        } finally {
          (R.T = e), (q.p = s);
        }
      }
      (gn & 3) !== 0 && _s(),
        We(t),
        (s = t.pendingLanes),
        (n & 261930) !== 0 && (s & 42) !== 0
          ? t === ir
            ? Wi++
            : ((Wi = 0), (ir = t))
          : (Wi = 0),
        $i(0);
    }
  }
  function vh(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ri(e)));
  }
  function _s() {
    return ph(), yh(), gh(), bh();
  }
  function bh() {
    if (Pt !== 5) return !1;
    var t = Un,
      e = nr;
    nr = 0;
    var n = Eo(gn),
      l = R.T,
      s = q.p;
    try {
      (q.p = 32 > n ? 32 : n), (R.T = null), (n = ar), (ar = null);
      var r = Un,
        h = gn;
      if (((Pt = 0), ($a = Un = null), (gn = 0), (St & 6) !== 0))
        throw Error(u(331));
      var g = St;
      if (
        ((St |= 4),
          th(r.current),
          W1(r, r.current, h, n),
          (St = g),
          $i(0, !1),
          xe && typeof xe.onPostCommitFiberRoot == "function")
      )
        try {
          xe.onPostCommitFiberRoot(yi, r);
        } catch { }
      return !0;
    } finally {
      (q.p = s), (R.T = l), vh(t, e);
    }
  }
  function Sh(t, e, n) {
    (e = Ne(n, e)),
      (e = Bu(t.stateNode, e, 2)),
      (t = wn(t, e, 2)),
      t !== null && (vi(t, 2), We(t));
  }
  function Mt(t, e, n) {
    if (t.tag === 3) Sh(t, t, n);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Sh(e, t, n);
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (Bn === null || !Bn.has(l)))
          ) {
            (t = Ne(n, t)),
              (n = x1(2)),
              (l = wn(e, n, 2)),
              l !== null && (T1(n, l, e, t), vi(l, 2), We(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function or(t, e, n) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new ny();
      var s = new Set();
      l.set(e, s);
    } else (s = l.get(e)), s === void 0 && ((s = new Set()), l.set(e, s));
    s.has(n) ||
      ((Iu = !0), s.add(n), (t = oy.bind(null, t, e, n)), e.then(t, t));
  }
  function oy(t, e, n) {
    var l = t.pingCache;
    l !== null && l.delete(e),
      (t.pingedLanes |= t.suspendedLanes & n),
      (t.warmLanes &= ~n),
      Ct === t &&
      (pt & n) === n &&
      (Ut === 4 || (Ut === 3 && (pt & 62914560) === pt && 300 > Se() - Ss)
        ? (St & 2) === 0 && Ia(t, 0)
        : (tr |= n),
        Wa === pt && (Wa = 0)),
      We(t);
  }
  function xh(t, e) {
    e === 0 && (e = pf()), (t = aa(t, e)), t !== null && (vi(t, e), We(t));
  }
  function uy(t) {
    var e = t.memoizedState,
      n = 0;
    e !== null && (n = e.retryLane), xh(t, n);
  }
  function ry(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode,
          s = t.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    l !== null && l.delete(e), xh(t, n);
  }
  function cy(t, e) {
    return So(t, e);
  }
  var Ds = null,
    ei = null,
    ur = !1,
    zs = !1,
    rr = !1,
    Hn = 0;
  function We(t) {
    t !== ei &&
      t.next === null &&
      (ei === null ? (Ds = ei = t) : (ei = ei.next = t)),
      (zs = !0),
      ur || ((ur = !0), hy());
  }
  function $i(t, e) {
    if (!rr && zs) {
      rr = !0;
      do
        for (var n = !1, l = Ds; l !== null;) {
          if (t !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var r = 0;
            else {
              var h = l.suspendedLanes,
                g = l.pingedLanes;
              (r = (1 << (31 - Te(42 | t) + 1)) - 1),
                (r &= s & ~(h & ~g)),
                (r = r & 201326741 ? (r & 201326741) | 1 : r ? r | 2 : 0);
            }
            r !== 0 && ((n = !0), Mh(l, r));
          } else
            (r = pt),
              (r = Rl(
                l,
                l === Ct ? r : 0,
                l.cancelPendingCommit !== null || l.timeoutHandle !== -1
              )),
              (r & 3) === 0 || gi(l, r) || ((n = !0), Mh(l, r));
          l = l.next;
        }
      while (n);
      rr = !1;
    }
  }
  function fy() {
    Th();
  }
  function Th() {
    zs = ur = !1;
    var t = 0;
    Hn !== 0 && Ty() && (t = Hn);
    for (var e = Se(), n = null, l = Ds; l !== null;) {
      var s = l.next,
        r = Ah(l, e);
      r === 0
        ? ((l.next = null),
          n === null ? (Ds = s) : (n.next = s),
          s === null && (ei = n))
        : ((n = l), (t !== 0 || (r & 3) !== 0) && (zs = !0)),
        (l = s);
    }
    (Pt !== 0 && Pt !== 5) || $i(t), Hn !== 0 && (Hn = 0);
  }
  function Ah(t, e) {
    for (
      var n = t.suspendedLanes,
      l = t.pingedLanes,
      s = t.expirationTimes,
      r = t.pendingLanes & -62914561;
      0 < r;

    ) {
      var h = 31 - Te(r),
        g = 1 << h,
        x = s[h];
      x === -1
        ? ((g & n) === 0 || (g & l) !== 0) && (s[h] = Lp(g, e))
        : x <= e && (t.expiredLanes |= g),
        (r &= ~g);
    }
    if (
      ((e = Ct),
        (n = pt),
        (n = Rl(
          t,
          t === e ? n : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1
        )),
        (l = t.callbackNode),
        n === 0 ||
        (t === e && (Et === 2 || Et === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && xo(l),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((n & 3) === 0 || gi(t, n)) {
      if (((e = n & -n), e === t.callbackPriority)) return e;
      switch ((l !== null && xo(l), Eo(n))) {
        case 2:
        case 8:
          n = df;
          break;
        case 32:
          n = zl;
          break;
        case 268435456:
          n = mf;
          break;
        default:
          n = zl;
      }
      return (
        (l = Eh.bind(null, t)),
        (n = So(n, l)),
        (t.callbackPriority = e),
        (t.callbackNode = n),
        e
      );
    }
    return (
      l !== null && l !== null && xo(l),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Eh(t, e) {
    if (Pt !== 0 && Pt !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var n = t.callbackNode;
    if (_s() && t.callbackNode !== n) return null;
    var l = pt;
    return (
      (l = Rl(
        t,
        t === Ct ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      l === 0
        ? null
        : (lh(t, l, e),
          Ah(t, Se()),
          t.callbackNode != null && t.callbackNode === n
            ? Eh.bind(null, t)
            : null)
    );
  }
  function Mh(t, e) {
    if (_s()) return null;
    lh(t, e, !0);
  }
  function hy() {
    Ey(function () {
      (St & 6) !== 0 ? So(hf, fy) : Th();
    });
  }
  function cr() {
    if (Hn === 0) {
      var t = Ya;
      t === 0 && ((t = Cl), (Cl <<= 1), (Cl & 261888) === 0 && (Cl = 256)),
        (Hn = t);
    }
    return Hn;
  }
  function _h(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Bl("" + t);
  }
  function Dh(t, e) {
    var n = e.ownerDocument.createElement("input");
    return (
      (n.name = e.name),
      (n.value = e.value),
      t.id && n.setAttribute("form", t.id),
      e.parentNode.insertBefore(n, e),
      (t = new FormData(t)),
      n.parentNode.removeChild(n),
      t
    );
  }
  function dy(t, e, n, l, s) {
    if (e === "submit" && n && n.stateNode === s) {
      var r = _h((s[de] || null).action),
        h = l.submitter;
      h &&
        ((e = (e = h[de] || null)
          ? _h(e.formAction)
          : h.getAttribute("formAction")),
          e !== null && ((r = e), (h = null)));
      var g = new Yl("action", "action", null, l, s);
      t.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (Hn !== 0) {
                  var x = h ? Dh(s, h) : new FormData(s);
                  wu(
                    n,
                    { pending: !0, data: x, method: s.method, action: r },
                    null,
                    x
                  );
                }
              } else
                typeof r == "function" &&
                  (g.preventDefault(),
                    (x = h ? Dh(s, h) : new FormData(s)),
                    wu(
                      n,
                      { pending: !0, data: x, method: s.method, action: r },
                      r,
                      x
                    ));
            },
            currentTarget: s,
          },
        ],
      });
    }
  }
  for (var fr = 0; fr < ko.length; fr++) {
    var hr = ko[fr],
      my = hr.toLowerCase(),
      py = hr[0].toUpperCase() + hr.slice(1);
    Xe(my, "on" + py);
  }
  Xe(i0, "onAnimationEnd"),
    Xe(l0, "onAnimationIteration"),
    Xe(s0, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(O4, "onTransitionRun"),
    Xe(R4, "onTransitionStart"),
    Xe(N4, "onTransitionCancel"),
    Xe(o0, "onTransitionEnd"),
    _a("onMouseEnter", ["mouseout", "mouseover"]),
    _a("onMouseLeave", ["mouseout", "mouseover"]),
    _a("onPointerEnter", ["pointerout", "pointerover"]),
    _a("onPointerLeave", ["pointerout", "pointerover"]),
    In(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    In(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    In("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    In(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    In(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    In(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ii =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
    yy = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ii)
    );
  function zh(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var l = t[n],
        s = l.event;
      l = l.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var h = l.length - 1; 0 <= h; h--) {
            var g = l[h],
              x = g.instance,
              z = g.currentTarget;
            if (((g = g.listener), x !== r && s.isPropagationStopped()))
              break t;
            (r = g), (s.currentTarget = z);
            try {
              r(s);
            } catch (N) {
              Xl(N);
            }
            (s.currentTarget = null), (r = x);
          }
        else
          for (h = 0; h < l.length; h++) {
            if (
              ((g = l[h]),
                (x = g.instance),
                (z = g.currentTarget),
                (g = g.listener),
                x !== r && s.isPropagationStopped())
            )
              break t;
            (r = g), (s.currentTarget = z);
            try {
              r(s);
            } catch (N) {
              Xl(N);
            }
            (s.currentTarget = null), (r = x);
          }
      }
    }
  }
  function mt(t, e) {
    var n = e[Mo];
    n === void 0 && (n = e[Mo] = new Set());
    var l = t + "__bubble";
    n.has(l) || (Ch(e, t, 2, !1), n.add(l));
  }
  function dr(t, e, n) {
    var l = 0;
    e && (l |= 4), Ch(n, t, l, e);
  }
  var Cs = "_reactListening" + Math.random().toString(36).slice(2);
  function mr(t) {
    if (!t[Cs]) {
      (t[Cs] = !0),
        Tf.forEach(function (n) {
          n !== "selectionchange" && (yy.has(n) || dr(n, !1, t), dr(n, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Cs] || ((e[Cs] = !0), dr("selectionchange", !1, e));
    }
  }
  function Ch(t, e, n, l) {
    switch (id(e)) {
      case 2:
        var s = Qy;
        break;
      case 8:
        s = Ky;
        break;
      default:
        s = Cr;
    }
    (n = s.bind(null, e, n, t)),
      (s = void 0),
      !jo ||
      (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
      (s = !0),
      l
        ? s !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: s })
          : t.addEventListener(e, n, !0)
        : s !== void 0
          ? t.addEventListener(e, n, { passive: s })
          : t.addEventListener(e, n, !1);
  }
  function pr(t, e, n, l, s) {
    var r = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ;) {
        if (l === null) return;
        var h = l.tag;
        if (h === 3 || h === 4) {
          var g = l.stateNode.containerInfo;
          if (g === s) break;
          if (h === 4)
            for (h = l.return; h !== null;) {
              var x = h.tag;
              if ((x === 3 || x === 4) && h.stateNode.containerInfo === s)
                return;
              h = h.return;
            }
          for (; g !== null;) {
            if (((h = Aa(g)), h === null)) return;
            if (((x = h.tag), x === 5 || x === 6 || x === 26 || x === 27)) {
              l = r = h;
              continue t;
            }
            g = g.parentNode;
          }
        }
        l = l.return;
      }
    jf(function () {
      var z = r,
        N = Ro(n),
        L = [];
      t: {
        var C = u0.get(t);
        if (C !== void 0) {
          var O = Yl,
            W = t;
          switch (t) {
            case "keypress":
              if (Ll(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = r4;
              break;
            case "focusin":
              (W = "focus"), (O = Lo);
              break;
            case "focusout":
              (W = "blur"), (O = Lo);
              break;
            case "beforeblur":
            case "afterblur":
              O = Lo;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = Uf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Wp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = h4;
              break;
            case i0:
            case l0:
            case s0:
              O = t4;
              break;
            case o0:
              O = m4;
              break;
            case "scroll":
            case "scrollend":
              O = Fp;
              break;
            case "wheel":
              O = y4;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = n4;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Hf;
              break;
            case "toggle":
            case "beforetoggle":
              O = v4;
          }
          var at = (e & 4) !== 0,
            zt = !at && (t === "scroll" || t === "scrollend"),
            M = at ? (C !== null ? C + "Capture" : null) : C;
          at = [];
          for (var A = z, D; A !== null;) {
            var U = A;
            if (
              ((D = U.stateNode),
                (U = U.tag),
                (U !== 5 && U !== 26 && U !== 27) ||
                D === null ||
                M === null ||
                ((U = xi(A, M)), U != null && at.push(tl(A, U, D))),
                zt)
            )
              break;
            A = A.return;
          }
          0 < at.length &&
            ((C = new O(C, W, null, n, N)),
              L.push({ event: C, listeners: at }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((C = t === "mouseover" || t === "pointerover"),
              (O = t === "mouseout" || t === "pointerout"),
              C &&
              n !== Oo &&
              (W = n.relatedTarget || n.fromElement) &&
              (Aa(W) || W[Ta]))
          )
            break t;
          if (
            (O || C) &&
            ((C =
              N.window === N
                ? N
                : (C = N.ownerDocument)
                  ? C.defaultView || C.parentWindow
                  : window),
              O
                ? ((W = n.relatedTarget || n.toElement),
                  (O = z),
                  (W = W ? Aa(W) : null),
                  W !== null &&
                  ((zt = d(W)),
                    (at = W.tag),
                    W !== zt || (at !== 5 && at !== 27 && at !== 6)) &&
                  (W = null))
                : ((O = null), (W = z)),
              O !== W)
          ) {
            if (
              ((at = Uf),
                (U = "onMouseLeave"),
                (M = "onMouseEnter"),
                (A = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                ((at = Hf),
                  (U = "onPointerLeave"),
                  (M = "onPointerEnter"),
                  (A = "pointer")),
                (zt = O == null ? C : Si(O)),
                (D = W == null ? C : Si(W)),
                (C = new at(U, A + "leave", O, n, N)),
                (C.target = zt),
                (C.relatedTarget = D),
                (U = null),
                Aa(N) === z &&
                ((at = new at(M, A + "enter", W, n, N)),
                  (at.target = D),
                  (at.relatedTarget = zt),
                  (U = at)),
                (zt = U),
                O && W)
            )
              e: {
                for (at = gy, M = O, A = W, D = 0, U = M; U; U = at(U)) D++;
                U = 0;
                for (var nt = A; nt; nt = at(nt)) U++;
                for (; 0 < D - U;) (M = at(M)), D--;
                for (; 0 < U - D;) (A = at(A)), U--;
                for (; D--;) {
                  if (M === A || (A !== null && M === A.alternate)) {
                    at = M;
                    break e;
                  }
                  (M = at(M)), (A = at(A));
                }
                at = null;
              }
            else at = null;
            O !== null && wh(L, C, O, at, !1),
              W !== null && zt !== null && wh(L, zt, W, at, !0);
          }
        }
        t: {
          if (
            ((C = z ? Si(z) : window),
              (O = C.nodeName && C.nodeName.toLowerCase()),
              O === "select" || (O === "input" && C.type === "file"))
          )
            var vt = kf;
          else if (Kf(C))
            if (Jf) vt = z4;
            else {
              vt = _4;
              var tt = M4;
            }
          else
            (O = C.nodeName),
              !O ||
                O.toLowerCase() !== "input" ||
                (C.type !== "checkbox" && C.type !== "radio")
                ? z && wo(z.elementType) && (vt = kf)
                : (vt = D4);
          if (vt && (vt = vt(t, z))) {
            Zf(L, vt, n, N);
            break t;
          }
          tt && tt(t, C, z),
            t === "focusout" &&
            z &&
            C.type === "number" &&
            z.memoizedProps.value != null &&
            Co(C, "number", C.value);
        }
        switch (((tt = z ? Si(z) : window), t)) {
          case "focusin":
            (Kf(tt) || tt.contentEditable === "true") &&
              ((Ra = tt), (Qo = z), (Ci = null));
            break;
          case "focusout":
            Ci = Qo = Ra = null;
            break;
          case "mousedown":
            Ko = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Ko = !1), n0(L, n, N);
            break;
          case "selectionchange":
            if (w4) break;
          case "keydown":
          case "keyup":
            n0(L, n, N);
        }
        var ut;
        if (Yo)
          t: {
            switch (t) {
              case "compositionstart":
                var yt = "onCompositionStart";
                break t;
              case "compositionend":
                yt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                yt = "onCompositionUpdate";
                break t;
            }
            yt = void 0;
          }
        else
          Oa
            ? Xf(t, n) && (yt = "onCompositionEnd")
            : t === "keydown" &&
            n.keyCode === 229 &&
            (yt = "onCompositionStart");
        yt &&
          (Yf &&
            n.locale !== "ko" &&
            (Oa || yt !== "onCompositionStart"
              ? yt === "onCompositionEnd" && Oa && (ut = Vf())
              : ((An = N),
                (Vo = "value" in An ? An.value : An.textContent),
                (Oa = !0))),
            (tt = ws(z, yt)),
            0 < tt.length &&
            ((yt = new Lf(yt, t, null, n, N)),
              L.push({ event: yt, listeners: tt }),
              ut
                ? (yt.data = ut)
                : ((ut = Qf(n)), ut !== null && (yt.data = ut)))),
          (ut = S4 ? x4(t, n) : T4(t, n)) &&
          ((yt = ws(z, "onBeforeInput")),
            0 < yt.length &&
            ((tt = new Lf("onBeforeInput", "beforeinput", null, n, N)),
              L.push({ event: tt, listeners: yt }),
              (tt.data = ut))),
          dy(L, t, z, n, N);
      }
      zh(L, e);
    });
  }
  function tl(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function ws(t, e) {
    for (var n = e + "Capture", l = []; t !== null;) {
      var s = t,
        r = s.stateNode;
      if (
        ((s = s.tag),
          (s !== 5 && s !== 26 && s !== 27) ||
          r === null ||
          ((s = xi(t, n)),
            s != null && l.unshift(tl(t, s, r)),
            (s = xi(t, e)),
            s != null && l.push(tl(t, s, r))),
          t.tag === 3)
      )
        return l;
      t = t.return;
    }
    return [];
  }
  function gy(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function wh(t, e, n, l, s) {
    for (var r = e._reactName, h = []; n !== null && n !== l;) {
      var g = n,
        x = g.alternate,
        z = g.stateNode;
      if (((g = g.tag), x !== null && x === l)) break;
      (g !== 5 && g !== 26 && g !== 27) ||
        z === null ||
        ((x = z),
          s
            ? ((z = xi(n, r)), z != null && h.unshift(tl(n, z, x)))
            : s || ((z = xi(n, r)), z != null && h.push(tl(n, z, x)))),
        (n = n.return);
    }
    h.length !== 0 && t.push({ event: e, listeners: h });
  }
  var vy = /\r\n?/g,
    by = /\u0000|\uFFFD/g;
  function Oh(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        vy,
        `
`
      )
      .replace(by, "");
  }
  function Rh(t, e) {
    return (e = Oh(e)), Oh(t) === e;
  }
  function Dt(t, e, n, l, s, r) {
    switch (n) {
      case "children":
        typeof l == "string"
          ? e === "body" || (e === "textarea" && l === "") || za(t, l)
          : (typeof l == "number" || typeof l == "bigint") &&
          e !== "body" &&
          za(t, "" + l);
        break;
      case "className":
        jl(t, "class", l);
        break;
      case "tabIndex":
        jl(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        jl(t, n, l);
        break;
      case "style":
        Rf(t, l, r);
        break;
      case "data":
        if (e !== "object") {
          jl(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          t.removeAttribute(n);
          break;
        }
        (l = Bl("" + l)), t.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" &&
            (n === "formAction"
              ? (e !== "input" && Dt(t, e, "name", s.name, s, null),
                Dt(t, e, "formEncType", s.formEncType, s, null),
                Dt(t, e, "formMethod", s.formMethod, s, null),
                Dt(t, e, "formTarget", s.formTarget, s, null))
              : (Dt(t, e, "encType", s.encType, s, null),
                Dt(t, e, "method", s.method, s, null),
                Dt(t, e, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(n);
          break;
        }
        (l = Bl("" + l)), t.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (t.onclick = en);
        break;
      case "onScroll":
        l != null && mt("scroll", t);
        break;
      case "onScrollEnd":
        l != null && mt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(u(61));
          if (((n = l.__html), n != null)) {
            if (s.children != null) throw Error(u(60));
            t.innerHTML = n;
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (n = Bl("" + l)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(n, "" + l)
          : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(n, "")
          : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0
          ? t.setAttribute(n, "")
          : l !== !1 &&
            l != null &&
            typeof l != "function" &&
            typeof l != "symbol"
            ? t.setAttribute(n, l)
            : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
          ? t.setAttribute(n, l)
          : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? t.removeAttribute(n)
          : t.setAttribute(n, l);
        break;
      case "popover":
        mt("beforetoggle", t), mt("toggle", t), Nl(t, "popover", l);
        break;
      case "xlinkActuate":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        Nl(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = kp.get(n) || n), Nl(t, n, l));
    }
  }
  function yr(t, e, n, l, s, r) {
    switch (n) {
      case "style":
        Rf(t, l, r);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(u(61));
          if (((n = l.__html), n != null)) {
            if (s.children != null) throw Error(u(60));
            t.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? za(t, l)
          : (typeof l == "number" || typeof l == "bigint") && za(t, "" + l);
        break;
      case "onScroll":
        l != null && mt("scroll", t);
        break;
      case "onScrollEnd":
        l != null && mt("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = en);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Af.hasOwnProperty(n))
          t: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((s = n.endsWith("Capture")),
                (e = n.slice(2, s ? n.length - 7 : void 0)),
                (r = t[de] || null),
                (r = r != null ? r[n] : null),
                typeof r == "function" && t.removeEventListener(e, r, s),
                typeof l == "function")
            ) {
              typeof r != "function" &&
                r !== null &&
                (n in t
                  ? (t[n] = null)
                  : t.hasAttribute(n) && t.removeAttribute(n)),
                t.addEventListener(e, l, s);
              break t;
            }
            n in t
              ? (t[n] = l)
              : l === !0
                ? t.setAttribute(n, "")
                : Nl(t, n, l);
          }
    }
  }
  function ie(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        mt("error", t), mt("load", t);
        var l = !1,
          s = !1,
          r;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var h = n[r];
            if (h != null)
              switch (r) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, e));
                default:
                  Dt(t, e, r, h, n, null);
              }
          }
        s && Dt(t, e, "srcSet", n.srcSet, n, null),
          l && Dt(t, e, "src", n.src, n, null);
        return;
      case "input":
        mt("invalid", t);
        var g = (r = h = s = null),
          x = null,
          z = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var N = n[l];
            if (N != null)
              switch (l) {
                case "name":
                  s = N;
                  break;
                case "type":
                  h = N;
                  break;
                case "checked":
                  x = N;
                  break;
                case "defaultChecked":
                  z = N;
                  break;
                case "value":
                  r = N;
                  break;
                case "defaultValue":
                  g = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null) throw Error(u(137, e));
                  break;
                default:
                  Dt(t, e, l, N, n, null);
              }
          }
        zf(t, r, g, x, z, h, s, !1);
        return;
      case "select":
        mt("invalid", t), (l = h = r = null);
        for (s in n)
          if (n.hasOwnProperty(s) && ((g = n[s]), g != null))
            switch (s) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                h = g;
                break;
              case "multiple":
                l = g;
              default:
                Dt(t, e, s, g, n, null);
            }
        (e = r),
          (n = h),
          (t.multiple = !!l),
          e != null ? Da(t, !!l, e, !1) : n != null && Da(t, !!l, n, !0);
        return;
      case "textarea":
        mt("invalid", t), (r = s = l = null);
        for (h in n)
          if (n.hasOwnProperty(h) && ((g = n[h]), g != null))
            switch (h) {
              case "value":
                l = g;
                break;
              case "defaultValue":
                s = g;
                break;
              case "children":
                r = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(u(91));
                break;
              default:
                Dt(t, e, h, g, n, null);
            }
        wf(t, l, s, r);
        return;
      case "option":
        for (x in n)
          n.hasOwnProperty(x) &&
            ((l = n[x]), l != null) &&
            (x === "selected"
              ? (t.selected =
                l && typeof l != "function" && typeof l != "symbol")
              : Dt(t, e, x, l, n, null));
        return;
      case "dialog":
        mt("beforetoggle", t), mt("toggle", t), mt("cancel", t), mt("close", t);
        break;
      case "iframe":
      case "object":
        mt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ii.length; l++) mt(Ii[l], t);
        break;
      case "image":
        mt("error", t), mt("load", t);
        break;
      case "details":
        mt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        mt("error", t), mt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (z in n)
          if (n.hasOwnProperty(z) && ((l = n[z]), l != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, e));
              default:
                Dt(t, e, z, l, n, null);
            }
        return;
      default:
        if (wo(e)) {
          for (N in n)
            n.hasOwnProperty(N) &&
              ((l = n[N]), l !== void 0 && yr(t, e, N, l, n, void 0));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && ((l = n[g]), l != null && Dt(t, e, g, l, n, null));
  }
  function Sy(t, e, n, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var s = null,
          r = null,
          h = null,
          g = null,
          x = null,
          z = null,
          N = null;
        for (O in n) {
          var L = n[O];
          if (n.hasOwnProperty(O) && L != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = L;
              default:
                l.hasOwnProperty(O) || Dt(t, e, O, null, l, L);
            }
        }
        for (var C in l) {
          var O = l[C];
          if (((L = n[C]), l.hasOwnProperty(C) && (O != null || L != null)))
            switch (C) {
              case "type":
                r = O;
                break;
              case "name":
                s = O;
                break;
              case "checked":
                z = O;
                break;
              case "defaultChecked":
                N = O;
                break;
              case "value":
                h = O;
                break;
              case "defaultValue":
                g = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(u(137, e));
                break;
              default:
                O !== L && Dt(t, e, C, O, l, L);
            }
        }
        zo(t, h, g, x, z, N, r, s);
        return;
      case "select":
        O = h = g = C = null;
        for (r in n)
          if (((x = n[r]), n.hasOwnProperty(r) && x != null))
            switch (r) {
              case "value":
                break;
              case "multiple":
                O = x;
              default:
                l.hasOwnProperty(r) || Dt(t, e, r, null, l, x);
            }
        for (s in l)
          if (
            ((r = l[s]),
              (x = n[s]),
              l.hasOwnProperty(s) && (r != null || x != null))
          )
            switch (s) {
              case "value":
                C = r;
                break;
              case "defaultValue":
                g = r;
                break;
              case "multiple":
                h = r;
              default:
                r !== x && Dt(t, e, s, r, l, x);
            }
        (e = g),
          (n = h),
          (l = O),
          C != null
            ? Da(t, !!n, C, !1)
            : !!l != !!n &&
            (e != null ? Da(t, !!n, e, !0) : Da(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = C = null;
        for (g in n)
          if (
            ((s = n[g]),
              n.hasOwnProperty(g) && s != null && !l.hasOwnProperty(g))
          )
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, g, null, l, s);
            }
        for (h in l)
          if (
            ((s = l[h]),
              (r = n[h]),
              l.hasOwnProperty(h) && (s != null || r != null))
          )
            switch (h) {
              case "value":
                C = s;
                break;
              case "defaultValue":
                O = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(u(91));
                break;
              default:
                s !== r && Dt(t, e, h, s, l, r);
            }
        Cf(t, C, O);
        return;
      case "option":
        for (var W in n)
          (C = n[W]),
            n.hasOwnProperty(W) &&
            C != null &&
            !l.hasOwnProperty(W) &&
            (W === "selected" ? (t.selected = !1) : Dt(t, e, W, null, l, C));
        for (x in l)
          (C = l[x]),
            (O = n[x]),
            l.hasOwnProperty(x) &&
            C !== O &&
            (C != null || O != null) &&
            (x === "selected"
              ? (t.selected =
                C && typeof C != "function" && typeof C != "symbol")
              : Dt(t, e, x, C, l, O));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var at in n)
          (C = n[at]),
            n.hasOwnProperty(at) &&
            C != null &&
            !l.hasOwnProperty(at) &&
            Dt(t, e, at, null, l, C);
        for (z in l)
          if (
            ((C = l[z]),
              (O = n[z]),
              l.hasOwnProperty(z) && C !== O && (C != null || O != null))
          )
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(u(137, e));
                break;
              default:
                Dt(t, e, z, C, l, O);
            }
        return;
      default:
        if (wo(e)) {
          for (var zt in n)
            (C = n[zt]),
              n.hasOwnProperty(zt) &&
              C !== void 0 &&
              !l.hasOwnProperty(zt) &&
              yr(t, e, zt, void 0, l, C);
          for (N in l)
            (C = l[N]),
              (O = n[N]),
              !l.hasOwnProperty(N) ||
              C === O ||
              (C === void 0 && O === void 0) ||
              yr(t, e, N, C, l, O);
          return;
        }
    }
    for (var M in n)
      (C = n[M]),
        n.hasOwnProperty(M) &&
        C != null &&
        !l.hasOwnProperty(M) &&
        Dt(t, e, M, null, l, C);
    for (L in l)
      (C = l[L]),
        (O = n[L]),
        !l.hasOwnProperty(L) ||
        C === O ||
        (C == null && O == null) ||
        Dt(t, e, L, C, l, O);
  }
  function Nh(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function xy() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, n = performance.getEntriesByType("resource"), l = 0;
        l < n.length;
        l++
      ) {
        var s = n[l],
          r = s.transferSize,
          h = s.initiatorType,
          g = s.duration;
        if (r && g && Nh(h)) {
          for (h = 0, g = s.responseEnd, l += 1; l < n.length; l++) {
            var x = n[l],
              z = x.startTime;
            if (z > g) break;
            var N = x.transferSize,
              L = x.initiatorType;
            N &&
              Nh(L) &&
              ((x = x.responseEnd), (h += N * (x < g ? 1 : (g - z) / (x - z))));
          }
          if ((--l, (e += (8 * (r + h)) / (s.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var gr = null,
    vr = null;
  function Os(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function jh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Vh(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function br(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Sr = null;
  function Ty() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Sr
        ? !1
        : ((Sr = t), !0)
      : ((Sr = null), !1);
  }
  var Bh = typeof setTimeout == "function" ? setTimeout : void 0,
    Ay = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Uh = typeof Promise == "function" ? Promise : void 0,
    Ey =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Uh < "u"
          ? function (t) {
            return Uh.resolve(null).then(t).catch(My);
          }
          : Bh;
  function My(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Yn(t) {
    return t === "head";
  }
  function Lh(t, e) {
    var n = e,
      l = 0;
    do {
      var s = n.nextSibling;
      if ((t.removeChild(n), s && s.nodeType === 8))
        if (((n = s.data), n === "/$" || n === "/&")) {
          if (l === 0) {
            t.removeChild(s), li(e);
            return;
          }
          l--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          l++;
        else if (n === "html") el(t.ownerDocument.documentElement);
        else if (n === "head") {
          (n = t.ownerDocument.head), el(n);
          for (var r = n.firstChild; r;) {
            var h = r.nextSibling,
              g = r.nodeName;
            r[bi] ||
              g === "SCRIPT" ||
              g === "STYLE" ||
              (g === "LINK" && r.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(r),
              (r = h);
          }
        } else n === "body" && el(t.ownerDocument.body);
      n = s;
    } while (n);
    li(e);
  }
  function Hh(t, e) {
    var n = t;
    t = 0;
    do {
      var l = n.nextSibling;
      if (
        (n.nodeType === 1
          ? e
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
          (e
            ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
            : (n.nodeValue = n._stashedText || "")),
          l && l.nodeType === 8)
      )
        if (((n = l.data), n === "/$")) {
          if (t === 0) break;
          t--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
      n = l;
    } while (n);
  }
  function xr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var n = e;
      switch (((e = e.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xr(n), _o(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function _y(t, e, n, l) {
    for (; t.nodeType === 1;) {
      var s = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (l) {
        if (!t[bi])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((r = t.getAttribute("rel")),
                  r === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                r !== s.rel ||
                t.getAttribute("href") !==
                (s.href == null || s.href === "" ? null : s.href) ||
                t.getAttribute("crossorigin") !==
                (s.crossOrigin == null ? null : s.crossOrigin) ||
                t.getAttribute("title") !== (s.title == null ? null : s.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((r = t.getAttribute("src")),
                  (r !== (s.src == null ? null : s.src) ||
                    t.getAttribute("type") !== (s.type == null ? null : s.type) ||
                    t.getAttribute("crossorigin") !==
                    (s.crossOrigin == null ? null : s.crossOrigin)) &&
                  r &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var r = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && t.getAttribute("name") === r) return t;
      } else return t;
      if (((t = Le(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Dy(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !n) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Yh(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Le(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Tr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ar(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function zy(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading") e();
    else {
      var l = function () {
        e(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), (t._reactRetry = l);
    }
  }
  function Le(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
            e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Er = null;
  function qh(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0) return Le(t.nextSibling);
          e--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Gh(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else (n !== "/$" && n !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Xh(t, e, n) {
    switch (((e = Os(n)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(u(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(u(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(u(454));
        return t;
      default:
        throw Error(u(451));
    }
  }
  function el(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    _o(t);
  }
  var He = new Map(),
    Qh = new Set();
  function Rs(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var vn = q.d;
  q.d = { f: Cy, r: wy, D: Oy, C: Ry, L: Ny, m: jy, X: By, S: Vy, M: Uy };
  function Cy() {
    var t = vn.f(),
      e = As();
    return t || e;
  }
  function wy(t) {
    var e = Ea(t);
    e !== null && e.tag === 5 && e.type === "form" ? o1(e) : vn.r(t);
  }
  var ni = typeof document > "u" ? null : document;
  function Kh(t, e, n) {
    var l = ni;
    if (l && typeof e == "string" && e) {
      var s = Oe(e);
      (s = 'link[rel="' + t + '"][href="' + s + '"]'),
        typeof n == "string" && (s += '[crossorigin="' + n + '"]'),
        Qh.has(s) ||
        (Qh.add(s),
          (t = { rel: t, crossOrigin: n, href: e }),
          l.querySelector(s) === null &&
          ((e = l.createElement("link")),
            ie(e, "link", t),
            $t(e),
            l.head.appendChild(e)));
    }
  }
  function Oy(t) {
    vn.D(t), Kh("dns-prefetch", t, null);
  }
  function Ry(t, e) {
    vn.C(t, e), Kh("preconnect", t, e);
  }
  function Ny(t, e, n) {
    vn.L(t, e, n);
    var l = ni;
    if (l && t && e) {
      var s = 'link[rel="preload"][as="' + Oe(e) + '"]';
      e === "image" && n && n.imageSrcSet
        ? ((s += '[imagesrcset="' + Oe(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
          (s += '[imagesizes="' + Oe(n.imageSizes) + '"]'))
        : (s += '[href="' + Oe(t) + '"]');
      var r = s;
      switch (e) {
        case "style":
          r = ai(t);
          break;
        case "script":
          r = ii(t);
      }
      He.has(r) ||
        ((t = b(
          {
            rel: "preload",
            href: e === "image" && n && n.imageSrcSet ? void 0 : t,
            as: e,
          },
          n
        )),
          He.set(r, t),
          l.querySelector(s) !== null ||
          (e === "style" && l.querySelector(nl(r))) ||
          (e === "script" && l.querySelector(al(r))) ||
          ((e = l.createElement("link")),
            ie(e, "link", t),
            $t(e),
            l.head.appendChild(e)));
    }
  }
  function jy(t, e) {
    vn.m(t, e);
    var n = ni;
    if (n && t) {
      var l = e && typeof e.as == "string" ? e.as : "script",
        s =
          'link[rel="modulepreload"][as="' + Oe(l) + '"][href="' + Oe(t) + '"]',
        r = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = ii(t);
      }
      if (
        !He.has(r) &&
        ((t = b({ rel: "modulepreload", href: t }, e)),
          He.set(r, t),
          n.querySelector(s) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(al(r))) return;
        }
        (l = n.createElement("link")),
          ie(l, "link", t),
          $t(l),
          n.head.appendChild(l);
      }
    }
  }
  function Vy(t, e, n) {
    vn.S(t, e, n);
    var l = ni;
    if (l && t) {
      var s = Ma(l).hoistableStyles,
        r = ai(t);
      e = e || "default";
      var h = s.get(r);
      if (!h) {
        var g = { loading: 0, preload: null };
        if ((h = l.querySelector(nl(r)))) g.loading = 5;
        else {
          (t = b({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
            (n = He.get(r)) && Mr(t, n);
          var x = (h = l.createElement("link"));
          $t(x),
            ie(x, "link", t),
            (x._p = new Promise(function (z, N) {
              (x.onload = z), (x.onerror = N);
            })),
            x.addEventListener("load", function () {
              g.loading |= 1;
            }),
            x.addEventListener("error", function () {
              g.loading |= 2;
            }),
            (g.loading |= 4),
            Ns(h, e, l);
        }
        (h = { type: "stylesheet", instance: h, count: 1, state: g }),
          s.set(r, h);
      }
    }
  }
  function By(t, e) {
    vn.X(t, e);
    var n = ni;
    if (n && t) {
      var l = Ma(n).hoistableScripts,
        s = ii(t),
        r = l.get(s);
      r ||
        ((r = n.querySelector(al(s))),
          r ||
          ((t = b({ src: t, async: !0 }, e)),
            (e = He.get(s)) && _r(t, e),
            (r = n.createElement("script")),
            $t(r),
            ie(r, "link", t),
            n.head.appendChild(r)),
          (r = { type: "script", instance: r, count: 1, state: null }),
          l.set(s, r));
    }
  }
  function Uy(t, e) {
    vn.M(t, e);
    var n = ni;
    if (n && t) {
      var l = Ma(n).hoistableScripts,
        s = ii(t),
        r = l.get(s);
      r ||
        ((r = n.querySelector(al(s))),
          r ||
          ((t = b({ src: t, async: !0, type: "module" }, e)),
            (e = He.get(s)) && _r(t, e),
            (r = n.createElement("script")),
            $t(r),
            ie(r, "link", t),
            n.head.appendChild(r)),
          (r = { type: "script", instance: r, count: 1, state: null }),
          l.set(s, r));
    }
  }
  function Zh(t, e, n, l) {
    var s = (s = ht.current) ? Rs(s) : null;
    if (!s) throw Error(u(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((e = ai(n.href)),
            (n = Ma(s).hoistableStyles),
            (l = n.get(e)),
            l ||
            ((l = { type: "style", instance: null, count: 0, state: null }),
              n.set(e, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          t = ai(n.href);
          var r = Ma(s).hoistableStyles,
            h = r.get(t);
          if (
            (h ||
              ((s = s.ownerDocument || s),
                (h = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                r.set(t, h),
                (r = s.querySelector(nl(t))) &&
                !r._p &&
                ((h.instance = r), (h.state.loading = 5)),
                He.has(t) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                  He.set(t, n),
                  r || Ly(s, t, n, h.state))),
              e && l === null)
          )
            throw Error(u(528, ""));
          return h;
        }
        if (e && l !== null) throw Error(u(529, ""));
        return null;
      case "script":
        return (
          (e = n.async),
          (n = n.src),
          typeof n == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
            ? ((e = ii(n)),
              (n = Ma(s).hoistableScripts),
              (l = n.get(e)),
              l ||
              ((l = {
                type: "script",
                instance: null,
                count: 0,
                state: null,
              }),
                n.set(e, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(u(444, t));
    }
  }
  function ai(t) {
    return 'href="' + Oe(t) + '"';
  }
  function nl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function kh(t) {
    return b({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Ly(t, e, n, l) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (l.loading = 1)
      : ((e = t.createElement("link")),
        (l.preload = e),
        e.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        ie(e, "link", n),
        $t(e),
        t.head.appendChild(e));
  }
  function ii(t) {
    return '[src="' + Oe(t) + '"]';
  }
  function al(t) {
    return "script[async]" + t;
  }
  function Jh(t, e, n) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var l = t.querySelector('style[data-href~="' + Oe(n.href) + '"]');
          if (l) return (e.instance = l), $t(l), l;
          var s = b({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (t.ownerDocument || t).createElement("style")),
            $t(l),
            ie(l, "style", s),
            Ns(l, n.precedence, t),
            (e.instance = l)
          );
        case "stylesheet":
          s = ai(n.href);
          var r = t.querySelector(nl(s));
          if (r) return (e.state.loading |= 4), (e.instance = r), $t(r), r;
          (l = kh(n)),
            (s = He.get(s)) && Mr(l, s),
            (r = (t.ownerDocument || t).createElement("link")),
            $t(r);
          var h = r;
          return (
            (h._p = new Promise(function (g, x) {
              (h.onload = g), (h.onerror = x);
            })),
            ie(r, "link", l),
            (e.state.loading |= 4),
            Ns(r, n.precedence, t),
            (e.instance = r)
          );
        case "script":
          return (
            (r = ii(n.src)),
            (s = t.querySelector(al(r)))
              ? ((e.instance = s), $t(s), s)
              : ((l = n),
                (s = He.get(r)) && ((l = b({}, n)), _r(l, s)),
                (t = t.ownerDocument || t),
                (s = t.createElement("script")),
                $t(s),
                ie(s, "link", l),
                t.head.appendChild(s),
                (e.instance = s))
          );
        case "void":
          return null;
        default:
          throw Error(u(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((l = e.instance), (e.state.loading |= 4), Ns(l, n.precedence, t));
    return e.instance;
  }
  function Ns(t, e, n) {
    for (
      var l = n.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ),
      s = l.length ? l[l.length - 1] : null,
      r = s,
      h = 0;
      h < l.length;
      h++
    ) {
      var g = l[h];
      if (g.dataset.precedence === e) r = g;
      else if (r !== s) break;
    }
    r
      ? r.parentNode.insertBefore(t, r.nextSibling)
      : ((e = n.nodeType === 9 ? n.head : n), e.insertBefore(t, e.firstChild));
  }
  function Mr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title);
  }
  function _r(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity);
  }
  var js = null;
  function Fh(t, e, n) {
    if (js === null) {
      var l = new Map(),
        s = (js = new Map());
      s.set(n, l);
    } else (s = js), (l = s.get(n)), l || ((l = new Map()), s.set(n, l));
    if (l.has(t)) return l;
    for (
      l.set(t, null), n = n.getElementsByTagName(t), s = 0;
      s < n.length;
      s++
    ) {
      var r = n[s];
      if (
        !(
          r[bi] ||
          r[te] ||
          (t === "link" && r.getAttribute("rel") === "stylesheet")
        ) &&
        r.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var h = r.getAttribute(e) || "";
        h = t + h;
        var g = l.get(h);
        g ? g.push(r) : l.set(h, [r]);
      }
    }
    return l;
  }
  function Ph(t, e, n) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        n,
        e === "title" ? t.querySelector("head > title") : null
      );
  }
  function Hy(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Wh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Yy(t, e, n, l) {
    if (
      n.type === "stylesheet" &&
      (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var s = ai(l.href),
          r = e.querySelector(nl(s));
        if (r) {
          (e = r._p),
            e !== null &&
            typeof e == "object" &&
            typeof e.then == "function" &&
            (t.count++, (t = Vs.bind(t)), e.then(t, t)),
            (n.state.loading |= 4),
            (n.instance = r),
            $t(r);
          return;
        }
        (r = e.ownerDocument || e),
          (l = kh(l)),
          (s = He.get(s)) && Mr(l, s),
          (r = r.createElement("link")),
          $t(r);
        var h = r;
        (h._p = new Promise(function (g, x) {
          (h.onload = g), (h.onerror = x);
        })),
          ie(r, "link", l),
          (n.instance = r);
      }
      t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(n, e),
        (e = n.state.preload) &&
        (n.state.loading & 3) === 0 &&
        (t.count++,
          (n = Vs.bind(t)),
          e.addEventListener("load", n),
          e.addEventListener("error", n));
    }
  }
  var Dr = 0;
  function qy(t, e) {
    return (
      t.stylesheets && t.count === 0 && Us(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (n) {
          var l = setTimeout(function () {
            if ((t.stylesheets && Us(t, t.stylesheets), t.unsuspend)) {
              var r = t.unsuspend;
              (t.unsuspend = null), r();
            }
          }, 6e4 + e);
          0 < t.imgBytes && Dr === 0 && (Dr = 62500 * xy());
          var s = setTimeout(function () {
            if (
              ((t.waitingForImages = !1),
                t.count === 0 &&
                (t.stylesheets && Us(t, t.stylesheets), t.unsuspend))
            ) {
              var r = t.unsuspend;
              (t.unsuspend = null), r();
            }
          }, (t.imgBytes > Dr ? 50 : 800) + e);
          return (
            (t.unsuspend = n),
            function () {
              (t.unsuspend = null), clearTimeout(l), clearTimeout(s);
            }
          );
        }
        : null
    );
  }
  function Vs() {
    if (
      (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Us(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var Bs = null;
  function Us(t, e) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
      (t.count++,
        (Bs = new Map()),
        e.forEach(Gy, t),
        (Bs = null),
        Vs.call(t));
  }
  function Gy(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Bs.get(t);
      if (n) var l = n.get(null);
      else {
        (n = new Map()), Bs.set(t, n);
        for (
          var s = t.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ),
          r = 0;
          r < s.length;
          r++
        ) {
          var h = s[r];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") &&
            (n.set(h.dataset.precedence, h), (l = h));
        }
        l && n.set(null, l);
      }
      (s = e.instance),
        (h = s.getAttribute("data-precedence")),
        (r = n.get(h) || l),
        r === l && n.set(null, s),
        n.set(h, s),
        this.count++,
        (l = Vs.bind(this)),
        s.addEventListener("load", l),
        s.addEventListener("error", l),
        r
          ? r.parentNode.insertBefore(s, r.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(s, t.firstChild)),
        (e.state.loading |= 4);
    }
  }
  var il = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: F,
    _currentValue2: F,
    _threadCount: 0,
  };
  function Xy(t, e, n, l, s, r, h, g, x) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
        null),
      (this.callbackPriority = 0),
      (this.expirationTimes = To(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
        0),
      (this.entanglements = To(0)),
      (this.hiddenUpdates = To(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = s),
      (this.onCaughtError = r),
      (this.onRecoverableError = h),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = x),
      (this.incompleteTransitions = new Map());
  }
  function $h(t, e, n, l, s, r, h, g, x, z, N, L) {
    return (
      (t = new Xy(t, e, n, h, x, z, N, L, g)),
      (e = 1),
      r === !0 && (e |= 24),
      (r = Ee(3, null, null, e)),
      (t.current = r),
      (r.stateNode = t),
      (e = su()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (r.memoizedState = { element: l, isDehydrated: n, cache: e }),
      cu(r),
      t
    );
  }
  function Ih(t) {
    return t ? ((t = Va), t) : Va;
  }
  function td(t, e, n, l, s, r) {
    (s = Ih(s)),
      l.context === null ? (l.context = s) : (l.pendingContext = s),
      (l = Cn(e)),
      (l.payload = { element: n }),
      (r = r === void 0 ? null : r),
      r !== null && (l.callback = r),
      (n = wn(t, l, e)),
      n !== null && (be(n, t, e), Bi(n, t, e));
  }
  function ed(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function zr(t, e) {
    ed(t, e), (t = t.alternate) && ed(t, e);
  }
  function nd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = aa(t, 67108864);
      e !== null && be(e, t, 67108864), zr(t, 67108864);
    }
  }
  function ad(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ce();
      e = Ao(e);
      var n = aa(t, e);
      n !== null && be(n, t, e), zr(t, e);
    }
  }
  var Ls = !0;
  function Qy(t, e, n, l) {
    var s = R.T;
    R.T = null;
    var r = q.p;
    try {
      (q.p = 2), Cr(t, e, n, l);
    } finally {
      (q.p = r), (R.T = s);
    }
  }
  function Ky(t, e, n, l) {
    var s = R.T;
    R.T = null;
    var r = q.p;
    try {
      (q.p = 8), Cr(t, e, n, l);
    } finally {
      (q.p = r), (R.T = s);
    }
  }
  function Cr(t, e, n, l) {
    if (Ls) {
      var s = wr(l);
      if (s === null) pr(t, e, l, Hs, n), ld(t, l);
      else if (ky(s, t, e, n, l)) l.stopPropagation();
      else if ((ld(t, l), e & 4 && -1 < Zy.indexOf(t))) {
        for (; s !== null;) {
          var r = Ea(s);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (((r = r.stateNode), r.current.memoizedState.isDehydrated)) {
                  var h = $n(r.pendingLanes);
                  if (h !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; h;) {
                      var x = 1 << (31 - Te(h));
                      (g.entanglements[1] |= x), (h &= ~x);
                    }
                    We(r), (St & 6) === 0 && ((xs = Se() + 500), $i(0));
                  }
                }
                break;
              case 31:
              case 13:
                (g = aa(r, 2)), g !== null && be(g, r, 2), As(), zr(r, 2);
            }
          if (((r = wr(l)), r === null && pr(t, e, l, Hs, n), r === s)) break;
          s = r;
        }
        s !== null && l.stopPropagation();
      } else pr(t, e, l, null, n);
    }
  }
  function wr(t) {
    return (t = Ro(t)), Or(t);
  }
  var Hs = null;
  function Or(t) {
    if (((Hs = null), (t = Aa(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (((t = f(e)), t !== null)) return t;
          t = null;
        } else if (n === 31) {
          if (((t = m(e)), t !== null)) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return (Hs = t), null;
  }
  function id(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Op()) {
          case hf:
            return 2;
          case df:
            return 8;
          case zl:
          case Rp:
            return 32;
          case mf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Rr = !1,
    qn = null,
    Gn = null,
    Xn = null,
    ll = new Map(),
    sl = new Map(),
    Qn = [],
    Zy =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function ld(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        qn = null;
        break;
      case "dragenter":
      case "dragleave":
        Gn = null;
        break;
      case "mouseover":
      case "mouseout":
        Xn = null;
        break;
      case "pointerover":
      case "pointerout":
        ll.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        sl.delete(e.pointerId);
    }
  }
  function ol(t, e, n, l, s, r) {
    return t === null || t.nativeEvent !== r
      ? ((t = {
        blockedOn: e,
        domEventName: n,
        eventSystemFlags: l,
        nativeEvent: r,
        targetContainers: [s],
      }),
        e !== null && ((e = Ea(e)), e !== null && nd(e)),
        t)
      : ((t.eventSystemFlags |= l),
        (e = t.targetContainers),
        s !== null && e.indexOf(s) === -1 && e.push(s),
        t);
  }
  function ky(t, e, n, l, s) {
    switch (e) {
      case "focusin":
        return (qn = ol(qn, t, e, n, l, s)), !0;
      case "dragenter":
        return (Gn = ol(Gn, t, e, n, l, s)), !0;
      case "mouseover":
        return (Xn = ol(Xn, t, e, n, l, s)), !0;
      case "pointerover":
        var r = s.pointerId;
        return ll.set(r, ol(ll.get(r) || null, t, e, n, l, s)), !0;
      case "gotpointercapture":
        return (
          (r = s.pointerId), sl.set(r, ol(sl.get(r) || null, t, e, n, l, s)), !0
        );
    }
    return !1;
  }
  function sd(t) {
    var e = Aa(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = f(n)), e !== null)) {
            (t.blockedOn = e),
              Sf(t.priority, function () {
                ad(n);
              });
            return;
          }
        } else if (e === 31) {
          if (((e = m(n)), e !== null)) {
            (t.blockedOn = e),
              Sf(t.priority, function () {
                ad(n);
              });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Ys(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var n = wr(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var l = new n.constructor(n.type, n);
        (Oo = l), n.target.dispatchEvent(l), (Oo = null);
      } else return (e = Ea(n)), e !== null && nd(e), (t.blockedOn = n), !1;
      e.shift();
    }
    return !0;
  }
  function od(t, e, n) {
    Ys(t) && n.delete(e);
  }
  function Jy() {
    (Rr = !1),
      qn !== null && Ys(qn) && (qn = null),
      Gn !== null && Ys(Gn) && (Gn = null),
      Xn !== null && Ys(Xn) && (Xn = null),
      ll.forEach(od),
      sl.forEach(od);
  }
  function qs(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
        Rr ||
        ((Rr = !0),
          a.unstable_scheduleCallback(a.unstable_NormalPriority, Jy)));
  }
  var Gs = null;
  function ud(t) {
    Gs !== t &&
      ((Gs = t),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, function () {
          Gs === t && (Gs = null);
          for (var e = 0; e < t.length; e += 3) {
            var n = t[e],
              l = t[e + 1],
              s = t[e + 2];
            if (typeof l != "function") {
              if (Or(l || n) === null) continue;
              break;
            }
            var r = Ea(n);
            r !== null &&
              (t.splice(e, 3),
                (e -= 3),
                wu(r, { pending: !0, data: s, method: n.method, action: l }, l, s));
          }
        }));
  }
  function li(t) {
    function e(x) {
      return qs(x, t);
    }
    qn !== null && qs(qn, t),
      Gn !== null && qs(Gn, t),
      Xn !== null && qs(Xn, t),
      ll.forEach(e),
      sl.forEach(e);
    for (var n = 0; n < Qn.length; n++) {
      var l = Qn[n];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Qn.length && ((n = Qn[0]), n.blockedOn === null);)
      sd(n), n.blockedOn === null && Qn.shift();
    if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
      for (l = 0; l < n.length; l += 3) {
        var s = n[l],
          r = n[l + 1],
          h = s[de] || null;
        if (typeof r == "function") h || ud(n);
        else if (h) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (((s = r), (h = r[de] || null))) g = h.formAction;
            else if (Or(s) !== null) continue;
          } else g = h.action;
          typeof g == "function" ? (n[l + 1] = g) : (n.splice(l, 3), (l -= 3)),
            ud(n);
        }
      }
  }
  function rd() {
    function t(r) {
      r.canIntercept &&
        r.info === "react-transition" &&
        r.intercept({
          handler: function () {
            return new Promise(function (h) {
              return (s = h);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      s !== null && (s(), (s = null)), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var r = navigation.currentEntry;
        r &&
          r.url != null &&
          navigation.navigate(r.url, {
            state: r.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var l = !1,
        s = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(n, 100),
        function () {
          (l = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            s !== null && (s(), (s = null));
        }
      );
    }
  }
  function Nr(t) {
    this._internalRoot = t;
  }
  (Xs.prototype.render = Nr.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(u(409));
      var n = e.current,
        l = Ce();
      td(n, l, t, e, null, null);
    }),
    (Xs.prototype.unmount = Nr.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          td(t.current, 2, null, t, null, null), As(), (e[Ta] = null);
        }
      });
  function Xs(t) {
    this._internalRoot = t;
  }
  Xs.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = bf();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Qn.length && e !== 0 && e < Qn[n].priority; n++);
      Qn.splice(n, 0, t), n === 0 && sd(t);
    }
  };
  var cd = i.version;
  if (cd !== "19.2.4") throw Error(u(527, cd, "19.2.4"));
  q.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(u(188))
        : ((t = Object.keys(t).join(",")), Error(u(268, t)));
    return (
      (t = y(e)),
      (t = t !== null ? v(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Fy = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Qs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Qs.isDisabled && Qs.supportsFiber)
      try {
        (yi = Qs.inject(Fy)), (xe = Qs);
      } catch { }
  }
  return (
    (rl.createRoot = function (t, e) {
      if (!c(t)) throw Error(u(299));
      var n = !1,
        l = "",
        s = g1,
        r = v1,
        h = b1;
      return (
        e != null &&
        (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (s = e.onUncaughtError),
          e.onCaughtError !== void 0 && (r = e.onCaughtError),
          e.onRecoverableError !== void 0 && (h = e.onRecoverableError)),
        (e = $h(t, 1, !1, null, null, n, l, null, s, r, h, rd)),
        (t[Ta] = e.current),
        mr(t),
        new Nr(e)
      );
    }),
    (rl.hydrateRoot = function (t, e, n) {
      if (!c(t)) throw Error(u(299));
      var l = !1,
        s = "",
        r = g1,
        h = v1,
        g = b1,
        x = null;
      return (
        n != null &&
        (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (r = n.onUncaughtError),
          n.onCaughtError !== void 0 && (h = n.onCaughtError),
          n.onRecoverableError !== void 0 && (g = n.onRecoverableError),
          n.formState !== void 0 && (x = n.formState)),
        (e = $h(t, 1, !0, e, n ?? null, l, s, x, r, h, g, rd)),
        (e.context = Ih(null)),
        (n = e.current),
        (l = Ce()),
        (l = Ao(l)),
        (s = Cn(l)),
        (s.callback = null),
        wn(n, s, l),
        (n = l),
        (e.current.lanes = n),
        vi(e, n),
        We(e),
        (t[Ta] = e.current),
        mr(t),
        new Xs(e)
      );
    }),
    (rl.version = "19.2.4"),
    rl
  );
}
var Sd;
function s3() {
  if (Sd) return Br.exports;
  Sd = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), (Br.exports = l3()), Br.exports;
}
var o3 = s3(),
  Yr = { exports: {} },
  qr = {};
var xd;
function u3() {
  if (xd) return qr;
  xd = 1;
  var a = uo().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  return (
    (qr.c = function (i) {
      return a.H.useMemoCache(i);
    }),
    qr
  );
}
var Td;
function r3() {
  return Td || ((Td = 1), (Yr.exports = u3())), Yr.exports;
}
var he = r3();
const wc = J.createContext({});
function ro(a) {
  const i = J.useRef(null);
  return i.current === null && (i.current = a()), i.current;
}
const Gm = typeof window < "u",
  Oc = Gm ? J.useLayoutEffect : J.useEffect,
  co = J.createContext(null);
function Rc(a, i) {
  a.indexOf(i) === -1 && a.push(i);
}
function Nc(a, i) {
  const o = a.indexOf(i);
  o > -1 && a.splice(o, 1);
}
const Ie = (a, i, o) => (o > i ? i : o < a ? a : o);
let jc = () => { };
const Sn = {},
  Xm = (a) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a);
function Qm(a) {
  return typeof a == "object" && a !== null;
}
const Km = (a) => /^0[^.\s]+$/u.test(a);
function Vc(a) {
  let i;
  return () => (i === void 0 && (i = a()), i);
}
const Ge = (a) => a,
  c3 = (a, i) => (o) => i(a(o)),
  Al = (...a) => a.reduce(c3),
  vl = (a, i, o) => {
    const u = i - a;
    return u === 0 ? 1 : (o - a) / u;
  };
class Bc {
  constructor() {
    this.subscriptions = [];
  }
  add(i) {
    return Rc(this.subscriptions, i), () => Nc(this.subscriptions, i);
  }
  notify(i, o, u) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1) this.subscriptions[0](i, o, u);
      else
        for (let d = 0; d < c; d++) {
          const f = this.subscriptions[d];
          f && f(i, o, u);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const bn = (a) => a * 1e3,
  qe = (a) => a / 1e3;
function Zm(a, i) {
  return i ? a * (1e3 / i) : 0;
}
const km = (a, i, o) =>
  (((1 - 3 * o + 3 * i) * a + (3 * o - 6 * i)) * a + 3 * i) * a,
  f3 = 1e-7,
  h3 = 12;
function d3(a, i, o, u, c) {
  let d,
    f,
    m = 0;
  do (f = i + (o - i) / 2), (d = km(f, u, c) - a), d > 0 ? (o = f) : (i = f);
  while (Math.abs(d) > f3 && ++m < h3);
  return f;
}
function El(a, i, o, u) {
  if (a === i && o === u) return Ge;
  const c = (d) => d3(d, 0, 1, a, o);
  return (d) => (d === 0 || d === 1 ? d : km(c(d), i, u));
}
const Jm = (a) => (i) => i <= 0.5 ? a(2 * i) / 2 : (2 - a(2 * (1 - i))) / 2,
  Fm = (a) => (i) => 1 - a(1 - i),
  Pm = El(0.33, 1.53, 0.69, 0.99),
  Uc = Fm(Pm),
  Wm = Jm(Uc),
  $m = (a) =>
    (a *= 2) < 1 ? 0.5 * Uc(a) : 0.5 * (2 - Math.pow(2, -10 * (a - 1))),
  Lc = (a) => 1 - Math.sin(Math.acos(a)),
  Im = Fm(Lc),
  t2 = Jm(Lc),
  m3 = El(0.42, 0, 1, 1),
  p3 = El(0, 0, 0.58, 1),
  e2 = El(0.42, 0, 0.58, 1),
  y3 = (a) => Array.isArray(a) && typeof a[0] != "number",
  n2 = (a) => Array.isArray(a) && typeof a[0] == "number",
  g3 = {
    linear: Ge,
    easeIn: m3,
    easeInOut: e2,
    easeOut: p3,
    circIn: Lc,
    circInOut: t2,
    circOut: Im,
    backIn: Uc,
    backInOut: Wm,
    backOut: Pm,
    anticipate: $m,
  },
  v3 = (a) => typeof a == "string",
  Ad = (a) => {
    if (n2(a)) {
      jc(a.length === 4);
      const [i, o, u, c] = a;
      return El(i, o, u, c);
    } else if (v3(a)) return g3[a];
    return a;
  },
  Ks = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function b3(a, i) {
  let o = new Set(),
    u = new Set(),
    c = !1,
    d = !1;
  const f = new WeakSet();
  let m = { delta: 0, timestamp: 0, isProcessing: !1 };
  function p(v) {
    f.has(v) && (y.schedule(v), a()), v(m);
  }
  const y = {
    schedule: (v, b = !1, S = !1) => {
      const w = S && c ? o : u;
      return b && f.add(v), w.has(v) || w.add(v), v;
    },
    cancel: (v) => {
      u.delete(v), f.delete(v);
    },
    process: (v) => {
      if (((m = v), c)) {
        d = !0;
        return;
      }
      (c = !0),
        ([o, u] = [u, o]),
        o.forEach(p),
        o.clear(),
        (c = !1),
        d && ((d = !1), y.process(v));
    },
  };
  return y;
}
const S3 = 40;
function a2(a, i) {
  let o = !1,
    u = !0;
  const c = { delta: 0, timestamp: 0, isProcessing: !1 },
    d = () => (o = !0),
    f = Ks.reduce((V, X) => ((V[X] = b3(d)), V), {}),
    {
      setup: m,
      read: p,
      resolveKeyframes: y,
      preUpdate: v,
      update: b,
      preRender: S,
      render: _,
      postRender: w,
    } = f,
    B = () => {
      const V = Sn.useManualTiming ? c.timestamp : performance.now();
      (o = !1),
        Sn.useManualTiming ||
        (c.delta = u ? 1e3 / 60 : Math.max(Math.min(V - c.timestamp, S3), 1)),
        (c.timestamp = V),
        (c.isProcessing = !0),
        m.process(c),
        p.process(c),
        y.process(c),
        v.process(c),
        b.process(c),
        S.process(c),
        _.process(c),
        w.process(c),
        (c.isProcessing = !1),
        o && i && ((u = !1), a(B));
    },
    H = () => {
      (o = !0), (u = !0), c.isProcessing || a(B);
    };
  return {
    schedule: Ks.reduce((V, X) => {
      const k = f[X];
      return (V[X] = (P, K = !1, Q = !1) => (o || H(), k.schedule(P, K, Q))), V;
    }, {}),
    cancel: (V) => {
      for (let X = 0; X < Ks.length; X++) f[Ks[X]].cancel(V);
    },
    state: c,
    steps: f,
  };
}
const {
  schedule: Rt,
  cancel: Jn,
  state: le,
  steps: Gr,
} = a2(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ge, !0);
let Fs;
function x3() {
  Fs = void 0;
}
const ce = {
  now: () => (
    Fs === void 0 &&
    ce.set(
      le.isProcessing || Sn.useManualTiming
        ? le.timestamp
        : performance.now()
    ),
    Fs
  ),
  set: (a) => {
    (Fs = a), queueMicrotask(x3);
  },
},
  i2 = (a) => (i) => typeof i == "string" && i.startsWith(a),
  l2 = i2("--"),
  T3 = i2("var(--"),
  Hc = (a) => (T3(a) ? A3.test(a.split("/*")[0].trim()) : !1),
  A3 =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Ed(a) {
  return typeof a != "string" ? !1 : a.split("/*")[0].includes("var(--");
}
const hi = {
  test: (a) => typeof a == "number",
  parse: parseFloat,
  transform: (a) => a,
},
  bl = { ...hi, transform: (a) => Ie(0, 1, a) },
  Zs = { ...hi, default: 1 },
  dl = (a) => Math.round(a * 1e5) / 1e5,
  Yc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function E3(a) {
  return a == null;
}
const M3 =
  /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  qc = (a, i) => (o) =>
    !!(
      (typeof o == "string" && M3.test(o) && o.startsWith(a)) ||
      (i && !E3(o) && Object.prototype.hasOwnProperty.call(o, i))
    ),
  s2 = (a, i, o) => (u) => {
    if (typeof u != "string") return u;
    const [c, d, f, m] = u.match(Yc);
    return {
      [a]: parseFloat(c),
      [i]: parseFloat(d),
      [o]: parseFloat(f),
      alpha: m !== void 0 ? parseFloat(m) : 1,
    };
  },
  _3 = (a) => Ie(0, 255, a),
  Xr = { ...hi, transform: (a) => Math.round(_3(a)) },
  va = {
    test: qc("rgb", "red"),
    parse: s2("red", "green", "blue"),
    transform: ({ red: a, green: i, blue: o, alpha: u = 1 }) =>
      "rgba(" +
      Xr.transform(a) +
      ", " +
      Xr.transform(i) +
      ", " +
      Xr.transform(o) +
      ", " +
      dl(bl.transform(u)) +
      ")",
  };
function D3(a) {
  let i = "",
    o = "",
    u = "",
    c = "";
  return (
    a.length > 5
      ? ((i = a.substring(1, 3)),
        (o = a.substring(3, 5)),
        (u = a.substring(5, 7)),
        (c = a.substring(7, 9)))
      : ((i = a.substring(1, 2)),
        (o = a.substring(2, 3)),
        (u = a.substring(3, 4)),
        (c = a.substring(4, 5)),
        (i += i),
        (o += o),
        (u += u),
        (c += c)),
    {
      red: parseInt(i, 16),
      green: parseInt(o, 16),
      blue: parseInt(u, 16),
      alpha: c ? parseInt(c, 16) / 255 : 1,
    }
  );
}
const sc = { test: qc("#"), parse: D3, transform: va.transform },
  Ml = (a) => ({
    test: (i) =>
      typeof i == "string" && i.endsWith(a) && i.split(" ").length === 1,
    parse: parseFloat,
    transform: (i) => `${i}${a}`,
  }),
  Zn = Ml("deg"),
  $e = Ml("%"),
  I = Ml("px"),
  z3 = Ml("vh"),
  C3 = Ml("vw"),
  Md = {
    ...$e,
    parse: (a) => $e.parse(a) / 100,
    transform: (a) => $e.transform(a * 100),
  },
  si = {
    test: qc("hsl", "hue"),
    parse: s2("hue", "saturation", "lightness"),
    transform: ({ hue: a, saturation: i, lightness: o, alpha: u = 1 }) =>
      "hsla(" +
      Math.round(a) +
      ", " +
      $e.transform(dl(i)) +
      ", " +
      $e.transform(dl(o)) +
      ", " +
      dl(bl.transform(u)) +
      ")",
  },
  Jt = {
    test: (a) => va.test(a) || sc.test(a) || si.test(a),
    parse: (a) =>
      va.test(a) ? va.parse(a) : si.test(a) ? si.parse(a) : sc.parse(a),
    transform: (a) =>
      typeof a == "string"
        ? a
        : a.hasOwnProperty("red")
          ? va.transform(a)
          : si.transform(a),
    getAnimatableNone: (a) => {
      const i = Jt.parse(a);
      return (i.alpha = 0), Jt.transform(i);
    },
  },
  w3 =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function O3(a) {
  return (
    isNaN(a) &&
    typeof a == "string" &&
    (a.match(Yc)?.length || 0) + (a.match(w3)?.length || 0) > 0
  );
}
const o2 = "number",
  u2 = "color",
  R3 = "var",
  N3 = "var(",
  _d = "${}",
  j3 =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Sl(a) {
  const i = a.toString(),
    o = [],
    u = { color: [], number: [], var: [] },
    c = [];
  let d = 0;
  const m = i
    .replace(
      j3,
      (p) => (
        Jt.test(p)
          ? (u.color.push(d), c.push(u2), o.push(Jt.parse(p)))
          : p.startsWith(N3)
            ? (u.var.push(d), c.push(R3), o.push(p))
            : (u.number.push(d), c.push(o2), o.push(parseFloat(p))),
        ++d,
        _d
      )
    )
    .split(_d);
  return { values: o, split: m, indexes: u, types: c };
}
function r2(a) {
  return Sl(a).values;
}
function c2(a) {
  const { split: i, types: o } = Sl(a),
    u = i.length;
  return (c) => {
    let d = "";
    for (let f = 0; f < u; f++)
      if (((d += i[f]), c[f] !== void 0)) {
        const m = o[f];
        m === o2
          ? (d += dl(c[f]))
          : m === u2
            ? (d += Jt.transform(c[f]))
            : (d += c[f]);
      }
    return d;
  };
}
const V3 = (a) =>
  typeof a == "number" ? 0 : Jt.test(a) ? Jt.getAnimatableNone(a) : a;
function B3(a) {
  const i = r2(a);
  return c2(a)(i.map(V3));
}
const Fn = {
  test: O3,
  parse: r2,
  createTransformer: c2,
  getAnimatableNone: B3,
};
function Qr(a, i, o) {
  return (
    o < 0 && (o += 1),
    o > 1 && (o -= 1),
    o < 1 / 6
      ? a + (i - a) * 6 * o
      : o < 1 / 2
        ? i
        : o < 2 / 3
          ? a + (i - a) * (2 / 3 - o) * 6
          : a
  );
}
function U3({ hue: a, saturation: i, lightness: o, alpha: u }) {
  (a /= 360), (i /= 100), (o /= 100);
  let c = 0,
    d = 0,
    f = 0;
  if (!i) c = d = f = o;
  else {
    const m = o < 0.5 ? o * (1 + i) : o + i - o * i,
      p = 2 * o - m;
    (c = Qr(p, m, a + 1 / 3)), (d = Qr(p, m, a)), (f = Qr(p, m, a - 1 / 3));
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(d * 255),
    blue: Math.round(f * 255),
    alpha: u,
  };
}
function Is(a, i) {
  return (o) => (o > 0 ? i : a);
}
const jt = (a, i, o) => a + (i - a) * o,
  Kr = (a, i, o) => {
    const u = a * a,
      c = o * (i * i - u) + u;
    return c < 0 ? 0 : Math.sqrt(c);
  },
  L3 = [sc, va, si],
  H3 = (a) => L3.find((i) => i.test(a));
function Dd(a) {
  const i = H3(a);
  if (!i) return !1;
  let o = i.parse(a);
  return i === si && (o = U3(o)), o;
}
const zd = (a, i) => {
  const o = Dd(a),
    u = Dd(i);
  if (!o || !u) return Is(a, i);
  const c = { ...o };
  return (d) => (
    (c.red = Kr(o.red, u.red, d)),
    (c.green = Kr(o.green, u.green, d)),
    (c.blue = Kr(o.blue, u.blue, d)),
    (c.alpha = jt(o.alpha, u.alpha, d)),
    va.transform(c)
  );
},
  oc = new Set(["none", "hidden"]);
function Y3(a, i) {
  return oc.has(a) ? (o) => (o <= 0 ? a : i) : (o) => (o >= 1 ? i : a);
}
function q3(a, i) {
  return (o) => jt(a, i, o);
}
function Gc(a) {
  return typeof a == "number"
    ? q3
    : typeof a == "string"
      ? Hc(a)
        ? Is
        : Jt.test(a)
          ? zd
          : Q3
      : Array.isArray(a)
        ? f2
        : typeof a == "object"
          ? Jt.test(a)
            ? zd
            : G3
          : Is;
}
function f2(a, i) {
  const o = [...a],
    u = o.length,
    c = a.map((d, f) => Gc(d)(d, i[f]));
  return (d) => {
    for (let f = 0; f < u; f++) o[f] = c[f](d);
    return o;
  };
}
function G3(a, i) {
  const o = { ...a, ...i },
    u = {};
  for (const c in o)
    a[c] !== void 0 && i[c] !== void 0 && (u[c] = Gc(a[c])(a[c], i[c]));
  return (c) => {
    for (const d in u) o[d] = u[d](c);
    return o;
  };
}
function X3(a, i) {
  const o = [],
    u = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < i.values.length; c++) {
    const d = i.types[c],
      f = a.indexes[d][u[d]],
      m = a.values[f] ?? 0;
    (o[c] = m), u[d]++;
  }
  return o;
}
const Q3 = (a, i) => {
  const o = Fn.createTransformer(i),
    u = Sl(a),
    c = Sl(i);
  return u.indexes.var.length === c.indexes.var.length &&
    u.indexes.color.length === c.indexes.color.length &&
    u.indexes.number.length >= c.indexes.number.length
    ? (oc.has(a) && !c.values.length) || (oc.has(i) && !u.values.length)
      ? Y3(a, i)
      : Al(f2(X3(u, c), c.values), o)
    : Is(a, i);
};
function h2(a, i, o) {
  return typeof a == "number" && typeof i == "number" && typeof o == "number"
    ? jt(a, i, o)
    : Gc(a)(a, i);
}
const K3 = (a) => {
  const i = ({ timestamp: o }) => a(o);
  return {
    start: (o = !0) => Rt.update(i, o),
    stop: () => Jn(i),
    now: () => (le.isProcessing ? le.timestamp : ce.now()),
  };
},
  d2 = (a, i, o = 10) => {
    let u = "";
    const c = Math.max(Math.round(i / o), 2);
    for (let d = 0; d < c; d++)
      u += Math.round(a(d / (c - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${u.substring(0, u.length - 2)})`;
  },
  to = 2e4;
function Xc(a) {
  let i = 0;
  const o = 50;
  let u = a.next(i);
  for (; !u.done && i < to;) (i += o), (u = a.next(i));
  return i >= to ? 1 / 0 : i;
}
function Z3(a, i = 100, o) {
  const u = o({ ...a, keyframes: [0, i] }),
    c = Math.min(Xc(u), to);
  return {
    type: "keyframes",
    ease: (d) => u.next(c * d).value / i,
    duration: qe(c),
  };
}
const k3 = 5;
function m2(a, i, o) {
  const u = Math.max(i - k3, 0);
  return Zm(o - a(u), i - u);
}
const Lt = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
},
  Zr = 0.001;
function J3({
  duration: a = Lt.duration,
  bounce: i = Lt.bounce,
  velocity: o = Lt.velocity,
  mass: u = Lt.mass,
}) {
  let c,
    d,
    f = 1 - i;
  (f = Ie(Lt.minDamping, Lt.maxDamping, f)),
    (a = Ie(Lt.minDuration, Lt.maxDuration, qe(a))),
    f < 1
      ? ((c = (y) => {
        const v = y * f,
          b = v * a,
          S = v - o,
          _ = uc(y, f),
          w = Math.exp(-b);
        return Zr - (S / _) * w;
      }),
        (d = (y) => {
          const b = y * f * a,
            S = b * o + o,
            _ = Math.pow(f, 2) * Math.pow(y, 2) * a,
            w = Math.exp(-b),
            B = uc(Math.pow(y, 2), f);
          return ((-c(y) + Zr > 0 ? -1 : 1) * ((S - _) * w)) / B;
        }))
      : ((c = (y) => {
        const v = Math.exp(-y * a),
          b = (y - o) * a + 1;
        return -Zr + v * b;
      }),
        (d = (y) => {
          const v = Math.exp(-y * a),
            b = (o - y) * (a * a);
          return v * b;
        }));
  const m = 5 / a,
    p = P3(c, d, m);
  if (((a = bn(a)), isNaN(p)))
    return { stiffness: Lt.stiffness, damping: Lt.damping, duration: a };
  {
    const y = Math.pow(p, 2) * u;
    return { stiffness: y, damping: f * 2 * Math.sqrt(u * y), duration: a };
  }
}
const F3 = 12;
function P3(a, i, o) {
  let u = o;
  for (let c = 1; c < F3; c++) u = u - a(u) / i(u);
  return u;
}
function uc(a, i) {
  return a * Math.sqrt(1 - i * i);
}
const W3 = ["duration", "bounce"],
  $3 = ["stiffness", "damping", "mass"];
function Cd(a, i) {
  return i.some((o) => a[o] !== void 0);
}
function I3(a) {
  let i = {
    velocity: Lt.velocity,
    stiffness: Lt.stiffness,
    damping: Lt.damping,
    mass: Lt.mass,
    isResolvedFromDuration: !1,
    ...a,
  };
  if (!Cd(a, $3) && Cd(a, W3))
    if (a.visualDuration) {
      const o = a.visualDuration,
        u = (2 * Math.PI) / (o * 1.2),
        c = u * u,
        d = 2 * Ie(0.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(c);
      i = { ...i, mass: Lt.mass, stiffness: c, damping: d };
    } else {
      const o = J3(a);
      (i = { ...i, ...o, mass: Lt.mass }), (i.isResolvedFromDuration = !0);
    }
  return i;
}
function eo(a = Lt.visualDuration, i = Lt.bounce) {
  const o =
    typeof a != "object"
      ? { visualDuration: a, keyframes: [0, 1], bounce: i }
      : a;
  let { restSpeed: u, restDelta: c } = o;
  const d = o.keyframes[0],
    f = o.keyframes[o.keyframes.length - 1],
    m = { done: !1, value: d },
    {
      stiffness: p,
      damping: y,
      mass: v,
      duration: b,
      velocity: S,
      isResolvedFromDuration: _,
    } = I3({ ...o, velocity: -qe(o.velocity || 0) }),
    w = S || 0,
    B = y / (2 * Math.sqrt(p * v)),
    H = f - d,
    Y = qe(Math.sqrt(p / v)),
    G = Math.abs(H) < 5;
  u || (u = G ? Lt.restSpeed.granular : Lt.restSpeed.default),
    c || (c = G ? Lt.restDelta.granular : Lt.restDelta.default);
  let V;
  if (B < 1) {
    const k = uc(Y, B);
    V = (P) => {
      const K = Math.exp(-B * Y * P);
      return (
        f - K * (((w + B * Y * H) / k) * Math.sin(k * P) + H * Math.cos(k * P))
      );
    };
  } else if (B === 1) V = (k) => f - Math.exp(-Y * k) * (H + (w + Y * H) * k);
  else {
    const k = Y * Math.sqrt(B * B - 1);
    V = (P) => {
      const K = Math.exp(-B * Y * P),
        Q = Math.min(k * P, 300);
      return (
        f - (K * ((w + B * Y * H) * Math.sinh(Q) + k * H * Math.cosh(Q))) / k
      );
    };
  }
  const X = {
    calculatedDuration: (_ && b) || null,
    next: (k) => {
      const P = V(k);
      if (_) m.done = k >= b;
      else {
        let K = k === 0 ? w : 0;
        B < 1 && (K = k === 0 ? bn(w) : m2(V, k, P));
        const Q = Math.abs(K) <= u,
          et = Math.abs(f - P) <= c;
        m.done = Q && et;
      }
      return (m.value = m.done ? f : P), m;
    },
    toString: () => {
      const k = Math.min(Xc(X), to),
        P = d2((K) => X.next(k * K).value, k, 30);
      return k + "ms " + P;
    },
    toTransition: () => { },
  };
  return X;
}
eo.applyToOptions = (a) => {
  const i = Z3(a, 100, eo);
  return (
    (a.ease = i.ease), (a.duration = bn(i.duration)), (a.type = "keyframes"), a
  );
};
function rc({
  keyframes: a,
  velocity: i = 0,
  power: o = 0.8,
  timeConstant: u = 325,
  bounceDamping: c = 10,
  bounceStiffness: d = 500,
  modifyTarget: f,
  min: m,
  max: p,
  restDelta: y = 0.5,
  restSpeed: v,
}) {
  const b = a[0],
    S = { done: !1, value: b },
    _ = (Q) => (m !== void 0 && Q < m) || (p !== void 0 && Q > p),
    w = (Q) =>
      m === void 0
        ? p
        : p === void 0 || Math.abs(m - Q) < Math.abs(p - Q)
          ? m
          : p;
  let B = o * i;
  const H = b + B,
    Y = f === void 0 ? H : f(H);
  Y !== H && (B = Y - b);
  const G = (Q) => -B * Math.exp(-Q / u),
    V = (Q) => Y + G(Q),
    X = (Q) => {
      const et = G(Q),
        ft = V(Q);
      (S.done = Math.abs(et) <= y), (S.value = S.done ? Y : ft);
    };
  let k, P;
  const K = (Q) => {
    _(S.value) &&
      ((k = Q),
        (P = eo({
          keyframes: [S.value, w(S.value)],
          velocity: m2(V, Q, S.value),
          damping: c,
          stiffness: d,
          restDelta: y,
          restSpeed: v,
        })));
  };
  return (
    K(0),
    {
      calculatedDuration: null,
      next: (Q) => {
        let et = !1;
        return (
          !P && k === void 0 && ((et = !0), X(Q), K(Q)),
          k !== void 0 && Q >= k ? P.next(Q - k) : (!et && X(Q), S)
        );
      },
    }
  );
}
function tg(a, i, o) {
  const u = [],
    c = o || Sn.mix || h2,
    d = a.length - 1;
  for (let f = 0; f < d; f++) {
    let m = c(a[f], a[f + 1]);
    if (i) {
      const p = Array.isArray(i) ? i[f] || Ge : i;
      m = Al(p, m);
    }
    u.push(m);
  }
  return u;
}
function eg(a, i, { clamp: o = !0, ease: u, mixer: c } = {}) {
  const d = a.length;
  if ((jc(d === i.length), d === 1)) return () => i[0];
  if (d === 2 && i[0] === i[1]) return () => i[1];
  const f = a[0] === a[1];
  a[0] > a[d - 1] && ((a = [...a].reverse()), (i = [...i].reverse()));
  const m = tg(i, u, c),
    p = m.length,
    y = (v) => {
      if (f && v < a[0]) return i[0];
      let b = 0;
      if (p > 1) for (; b < a.length - 2 && !(v < a[b + 1]); b++);
      const S = vl(a[b], a[b + 1], v);
      return m[b](S);
    };
  return o ? (v) => y(Ie(a[0], a[d - 1], v)) : y;
}
function ng(a, i) {
  const o = a[a.length - 1];
  for (let u = 1; u <= i; u++) {
    const c = vl(0, i, u);
    a.push(jt(o, 1, c));
  }
}
function ag(a) {
  const i = [0];
  return ng(i, a.length - 1), i;
}
function ig(a, i) {
  return a.map((o) => o * i);
}
function lg(a, i) {
  return a.map(() => i || e2).splice(0, a.length - 1);
}
function ml({
  duration: a = 300,
  keyframes: i,
  times: o,
  ease: u = "easeInOut",
}) {
  const c = y3(u) ? u.map(Ad) : Ad(u),
    d = { done: !1, value: i[0] },
    f = ig(o && o.length === i.length ? o : ag(i), a),
    m = eg(f, i, { ease: Array.isArray(c) ? c : lg(i, c) });
  return {
    calculatedDuration: a,
    next: (p) => ((d.value = m(p)), (d.done = p >= a), d),
  };
}
const sg = (a) => a !== null;
function Qc(a, { repeat: i, repeatType: o = "loop" }, u, c = 1) {
  const d = a.filter(sg),
    m = c < 0 || (i && o !== "loop" && i % 2 === 1) ? 0 : d.length - 1;
  return !m || u === void 0 ? d[m] : u;
}
const og = { decay: rc, inertia: rc, tween: ml, keyframes: ml, spring: eo };
function p2(a) {
  typeof a.type == "string" && (a.type = og[a.type]);
}
class Kc {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((i) => {
      this.resolve = i;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(i, o) {
    return this.finished.then(i, o);
  }
}
const ug = (a) => a / 100;
class Zc extends Kc {
  constructor(i) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: o } = this.options;
        o && o.updatedAt !== ce.now() && this.tick(ce.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }),
      (this.options = i),
      this.initAnimation(),
      this.play(),
      i.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: i } = this;
    p2(i);
    const {
      type: o = ml,
      repeat: u = 0,
      repeatDelay: c = 0,
      repeatType: d,
      velocity: f = 0,
    } = i;
    let { keyframes: m } = i;
    const p = o || ml;
    p !== ml &&
      typeof m[0] != "number" &&
      ((this.mixKeyframes = Al(ug, h2(m[0], m[1]))), (m = [0, 100]));
    const y = p({ ...i, keyframes: m });
    d === "mirror" &&
      (this.mirroredGenerator = p({
        ...i,
        keyframes: [...m].reverse(),
        velocity: -f,
      })),
      y.calculatedDuration === null && (y.calculatedDuration = Xc(y));
    const { calculatedDuration: v } = y;
    (this.calculatedDuration = v),
      (this.resolvedDuration = v + c),
      (this.totalDuration = this.resolvedDuration * (u + 1) - c),
      (this.generator = y);
  }
  updateTime(i) {
    const o = Math.round(i - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = o);
  }
  tick(i, o = !1) {
    const {
      generator: u,
      totalDuration: c,
      mixKeyframes: d,
      mirroredGenerator: f,
      resolvedDuration: m,
      calculatedDuration: p,
    } = this;
    if (this.startTime === null) return u.next(0);
    const {
      delay: y = 0,
      keyframes: v,
      repeat: b,
      repeatType: S,
      repeatDelay: _,
      type: w,
      onUpdate: B,
      finalKeyframe: H,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, i))
      : this.speed < 0 &&
      (this.startTime = Math.min(i - c / this.speed, this.startTime)),
      o ? (this.currentTime = i) : this.updateTime(i);
    const Y = this.currentTime - y * (this.playbackSpeed >= 0 ? 1 : -1),
      G = this.playbackSpeed >= 0 ? Y < 0 : Y > c;
    (this.currentTime = Math.max(Y, 0)),
      this.state === "finished" &&
      this.holdTime === null &&
      (this.currentTime = c);
    let V = this.currentTime,
      X = u;
    if (b) {
      const Q = Math.min(this.currentTime, c) / m;
      let et = Math.floor(Q),
        ft = Q % 1;
      !ft && Q >= 1 && (ft = 1),
        ft === 1 && et--,
        (et = Math.min(et, b + 1)),
        et % 2 &&
        (S === "reverse"
          ? ((ft = 1 - ft), _ && (ft -= _ / m))
          : S === "mirror" && (X = f)),
        (V = Ie(0, 1, ft) * m);
    }
    const k = G ? { done: !1, value: v[0] } : X.next(V);
    d && (k.value = d(k.value));
    let { done: P } = k;
    !G &&
      p !== null &&
      (P =
        this.playbackSpeed >= 0
          ? this.currentTime >= c
          : this.currentTime <= 0);
    const K =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && P));
    return (
      K && w !== rc && (k.value = Qc(v, this.options, H, this.speed)),
      B && B(k.value),
      K && this.finish(),
      k
    );
  }
  then(i, o) {
    return this.finished.then(i, o);
  }
  get duration() {
    return qe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + qe(i);
  }
  get time() {
    return qe(this.currentTime);
  }
  set time(i) {
    (i = bn(i)),
      (this.currentTime = i),
      this.startTime === null ||
        this.holdTime !== null ||
        this.playbackSpeed === 0
        ? (this.holdTime = i)
        : this.driver &&
        (this.startTime = this.driver.now() - i / this.playbackSpeed),
      this.driver?.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(i) {
    this.updateTime(ce.now());
    const o = this.playbackSpeed !== i;
    (this.playbackSpeed = i), o && (this.time = qe(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: i = K3, startTime: o } = this.options;
    this.driver || (this.driver = i((c) => this.tick(c))),
      this.options.onPlay?.();
    const u = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = u))
      : this.holdTime !== null
        ? (this.startTime = u - this.holdTime)
        : this.startTime || (this.startTime = o ?? u),
      this.state === "finished" &&
      this.speed < 0 &&
      (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(ce.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.();
  }
  cancel() {
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(i) {
    return (this.startTime = 0), this.tick(i, !0);
  }
  attachTimeline(i) {
    return (
      this.options.allowFlatten &&
      ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      i.observe(this)
    );
  }
}
function rg(a) {
  for (let i = 1; i < a.length; i++) a[i] ?? (a[i] = a[i - 1]);
}
const ba = (a) => (a * 180) / Math.PI,
  cc = (a) => {
    const i = ba(Math.atan2(a[1], a[0]));
    return fc(i);
  },
  cg = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (a) => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
    rotate: cc,
    rotateZ: cc,
    skewX: (a) => ba(Math.atan(a[1])),
    skewY: (a) => ba(Math.atan(a[2])),
    skew: (a) => (Math.abs(a[1]) + Math.abs(a[2])) / 2,
  },
  fc = (a) => ((a = a % 360), a < 0 && (a += 360), a),
  wd = cc,
  Od = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1]),
  Rd = (a) => Math.sqrt(a[4] * a[4] + a[5] * a[5]),
  fg = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Od,
    scaleY: Rd,
    scale: (a) => (Od(a) + Rd(a)) / 2,
    rotateX: (a) => fc(ba(Math.atan2(a[6], a[5]))),
    rotateY: (a) => fc(ba(Math.atan2(-a[2], a[0]))),
    rotateZ: wd,
    rotate: wd,
    skewX: (a) => ba(Math.atan(a[4])),
    skewY: (a) => ba(Math.atan(a[1])),
    skew: (a) => (Math.abs(a[1]) + Math.abs(a[4])) / 2,
  };
function hc(a) {
  return a.includes("scale") ? 1 : 0;
}
function dc(a, i) {
  if (!a || a === "none") return hc(i);
  const o = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let u, c;
  if (o) (u = fg), (c = o);
  else {
    const m = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (u = cg), (c = m);
  }
  if (!c) return hc(i);
  const d = u[i],
    f = c[1].split(",").map(dg);
  return typeof d == "function" ? d(f) : f[d];
}
const hg = (a, i) => {
  const { transform: o = "none" } = getComputedStyle(a);
  return dc(o, i);
};
function dg(a) {
  return parseFloat(a.trim());
}
const di = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY",
],
  mi = new Set(di),
  Nd = (a) => a === hi || a === I,
  mg = new Set(["x", "y", "z"]),
  pg = di.filter((a) => !mg.has(a));
function yg(a) {
  const i = [];
  return (
    pg.forEach((o) => {
      const u = a.getValue(o);
      u !== void 0 &&
        (i.push([o, u.get()]), u.set(o.startsWith("scale") ? 1 : 0));
    }),
    i
  );
}
const kn = {
  width: ({ x: a }, { paddingLeft: i = "0", paddingRight: o = "0" }) =>
    a.max - a.min - parseFloat(i) - parseFloat(o),
  height: ({ y: a }, { paddingTop: i = "0", paddingBottom: o = "0" }) =>
    a.max - a.min - parseFloat(i) - parseFloat(o),
  top: (a, { top: i }) => parseFloat(i),
  left: (a, { left: i }) => parseFloat(i),
  bottom: ({ y: a }, { top: i }) => parseFloat(i) + (a.max - a.min),
  right: ({ x: a }, { left: i }) => parseFloat(i) + (a.max - a.min),
  x: (a, { transform: i }) => dc(i, "x"),
  y: (a, { transform: i }) => dc(i, "y"),
};
kn.translateX = kn.x;
kn.translateY = kn.y;
const xa = new Set();
let mc = !1,
  pc = !1,
  yc = !1;
function y2() {
  if (pc) {
    const a = Array.from(xa).filter((u) => u.needsMeasurement),
      i = new Set(a.map((u) => u.element)),
      o = new Map();
    i.forEach((u) => {
      const c = yg(u);
      c.length && (o.set(u, c), u.render());
    }),
      a.forEach((u) => u.measureInitialState()),
      i.forEach((u) => {
        u.render();
        const c = o.get(u);
        c &&
          c.forEach(([d, f]) => {
            u.getValue(d)?.set(f);
          });
      }),
      a.forEach((u) => u.measureEndState()),
      a.forEach((u) => {
        u.suspendedScrollY !== void 0 && window.scrollTo(0, u.suspendedScrollY);
      });
  }
  (pc = !1), (mc = !1), xa.forEach((a) => a.complete(yc)), xa.clear();
}
function g2() {
  xa.forEach((a) => {
    a.readKeyframes(), a.needsMeasurement && (pc = !0);
  });
}
function gg() {
  (yc = !0), g2(), y2(), (yc = !1);
}
class kc {
  constructor(i, o, u, c, d, f = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...i]),
      (this.onComplete = o),
      (this.name = u),
      (this.motionValue = c),
      (this.element = d),
      (this.isAsync = f);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? (xa.add(this),
          mc || ((mc = !0), Rt.read(g2), Rt.resolveKeyframes(y2)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: i,
      name: o,
      element: u,
      motionValue: c,
    } = this;
    if (i[0] === null) {
      const d = c?.get(),
        f = i[i.length - 1];
      if (d !== void 0) i[0] = d;
      else if (u && o) {
        const m = u.readValue(o, f);
        m != null && (i[0] = m);
      }
      i[0] === void 0 && (i[0] = f), c && d === void 0 && c.set(i[0]);
    }
    rg(i);
  }
  setFinalKeyframe() { }
  measureInitialState() { }
  renderEndStyles() { }
  measureEndState() { }
  complete(i = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i),
      xa.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (xa.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const vg = (a) => a.startsWith("--");
function bg(a, i, o) {
  vg(i) ? a.style.setProperty(i, o) : (a.style[i] = o);
}
const Sg = Vc(() => window.ScrollTimeline !== void 0),
  xg = {};
function Tg(a, i) {
  const o = Vc(a);
  return () => xg[i] ?? o();
}
const v2 = Tg(() => {
  try {
    document
      .createElement("div")
      .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"),
  fl = ([a, i, o, u]) => `cubic-bezier(${a}, ${i}, ${o}, ${u})`,
  jd = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: fl([0, 0.65, 0.55, 1]),
    circOut: fl([0.55, 0, 1, 0.45]),
    backIn: fl([0.31, 0.01, 0.66, -0.59]),
    backOut: fl([0.33, 1.53, 0.69, 0.99]),
  };
function b2(a, i) {
  if (a)
    return typeof a == "function"
      ? v2()
        ? d2(a, i)
        : "ease-out"
      : n2(a)
        ? fl(a)
        : Array.isArray(a)
          ? a.map((o) => b2(o, i) || jd.easeOut)
          : jd[a];
}
function Ag(
  a,
  i,
  o,
  {
    delay: u = 0,
    duration: c = 300,
    repeat: d = 0,
    repeatType: f = "loop",
    ease: m = "easeOut",
    times: p,
  } = {},
  y = void 0
) {
  const v = { [i]: o };
  p && (v.offset = p);
  const b = b2(m, c);
  Array.isArray(b) && (v.easing = b);
  const S = {
    delay: u,
    duration: c,
    easing: Array.isArray(b) ? "linear" : b,
    fill: "both",
    iterations: d + 1,
    direction: f === "reverse" ? "alternate" : "normal",
  };
  return y && (S.pseudoElement = y), a.animate(v, S);
}
function S2(a) {
  return typeof a == "function" && "applyToOptions" in a;
}
function Eg({ type: a, ...i }) {
  return S2(a) && v2()
    ? a.applyToOptions(i)
    : (i.duration ?? (i.duration = 300), i.ease ?? (i.ease = "easeOut"), i);
}
class Mg extends Kc {
  constructor(i) {
    if (
      (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !i)
    )
      return;
    const {
      element: o,
      name: u,
      keyframes: c,
      pseudoElement: d,
      allowFlatten: f = !1,
      finalKeyframe: m,
      onComplete: p,
    } = i;
    (this.isPseudoElement = !!d),
      (this.allowFlatten = f),
      (this.options = i),
      jc(typeof i.type != "string");
    const y = Eg(i);
    (this.animation = Ag(o, u, c, y, d)),
      y.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !d)) {
          const v = Qc(c, this.options, m, this.speed);
          this.updateMotionValue ? this.updateMotionValue(v) : bg(o, u, v),
            this.animation.cancel();
        }
        p?.(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
        this.animation.play(),
        this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch { }
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: i } = this;
    i === "idle" ||
      i === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    this.isPseudoElement || this.animation.commitStyles?.();
  }
  get duration() {
    const i = this.animation.effect?.getComputedTiming?.().duration || 0;
    return qe(Number(i));
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + qe(i);
  }
  get time() {
    return qe(Number(this.animation.currentTime) || 0);
  }
  set time(i) {
    (this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = bn(i));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(i) {
    i < 0 && (this.finishedTime = null), (this.animation.playbackRate = i);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(i) {
    this.manualStartTime = this.animation.startTime = i;
  }
  attachTimeline({ timeline: i, observe: o }) {
    return (
      this.allowFlatten &&
      this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      i && Sg() ? ((this.animation.timeline = i), Ge) : o(this)
    );
  }
}
const x2 = { anticipate: $m, backInOut: Wm, circInOut: t2 };
function _g(a) {
  return a in x2;
}
function Dg(a) {
  typeof a.ease == "string" && _g(a.ease) && (a.ease = x2[a.ease]);
}
const kr = 10;
class zg extends Mg {
  constructor(i) {
    Dg(i),
      p2(i),
      super(i),
      i.startTime !== void 0 && (this.startTime = i.startTime),
      (this.options = i);
  }
  updateMotionValue(i) {
    const {
      motionValue: o,
      onUpdate: u,
      onComplete: c,
      element: d,
      ...f
    } = this.options;
    if (!o) return;
    if (i !== void 0) {
      o.set(i);
      return;
    }
    const m = new Zc({ ...f, autoplay: !1 }),
      p = Math.max(kr, ce.now() - this.startTime),
      y = Ie(0, kr, p - kr);
    o.setWithVelocity(m.sample(Math.max(0, p - y)).value, m.sample(p).value, y),
      m.stop();
  }
}
const Vd = (a, i) =>
  i === "zIndex"
    ? !1
    : !!(
      typeof a == "number" ||
      Array.isArray(a) ||
      (typeof a == "string" &&
        (Fn.test(a) || a === "0") &&
        !a.startsWith("url("))
    );
function Cg(a) {
  const i = a[0];
  if (a.length === 1) return !0;
  for (let o = 0; o < a.length; o++) if (a[o] !== i) return !0;
}
function wg(a, i, o, u) {
  const c = a[0];
  if (c === null) return !1;
  if (i === "display" || i === "visibility") return !0;
  const d = a[a.length - 1],
    f = Vd(c, i),
    m = Vd(d, i);
  return !f || !m ? !1 : Cg(a) || ((o === "spring" || S2(o)) && u);
}
function gc(a) {
  (a.duration = 0), (a.type = "keyframes");
}
const Og = new Set(["opacity", "clipPath", "filter", "transform"]),
  Rg = Vc(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Ng(a) {
  const {
    motionValue: i,
    name: o,
    repeatDelay: u,
    repeatType: c,
    damping: d,
    type: f,
  } = a;
  if (!(i?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: p, transformTemplate: y } = i.owner.getProps();
  return (
    Rg() &&
    o &&
    Og.has(o) &&
    (o !== "transform" || !y) &&
    !p &&
    !u &&
    c !== "mirror" &&
    d !== 0 &&
    f !== "inertia"
  );
}
const jg = 40;
class Vg extends Kc {
  constructor({
    autoplay: i = !0,
    delay: o = 0,
    type: u = "keyframes",
    repeat: c = 0,
    repeatDelay: d = 0,
    repeatType: f = "loop",
    keyframes: m,
    name: p,
    motionValue: y,
    element: v,
    ...b
  }) {
    super(),
      (this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel();
      }),
      (this.createdAt = ce.now());
    const S = {
      autoplay: i,
      delay: o,
      type: u,
      repeat: c,
      repeatDelay: d,
      repeatType: f,
      name: p,
      motionValue: y,
      element: v,
      ...b,
    },
      _ = v?.KeyframeResolver || kc;
    (this.keyframeResolver = new _(
      m,
      (w, B, H) => this.onKeyframesResolved(w, B, S, !H),
      p,
      y,
      v
    )),
      this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(i, o, u, c) {
    this.keyframeResolver = void 0;
    const {
      name: d,
      type: f,
      velocity: m,
      delay: p,
      isHandoff: y,
      onUpdate: v,
    } = u;
    (this.resolvedAt = ce.now()),
      wg(i, d, f, m) ||
      ((Sn.instantAnimations || !p) && v?.(Qc(i, u, o)),
        (i[0] = i[i.length - 1]),
        gc(u),
        (u.repeat = 0));
    const S = {
      startTime: c
        ? this.resolvedAt
          ? this.resolvedAt - this.createdAt > jg
            ? this.resolvedAt
            : this.createdAt
          : this.createdAt
        : void 0,
      finalKeyframe: o,
      ...u,
      keyframes: i,
    },
      _ = !y && Ng(S),
      w = S.motionValue?.owner?.current,
      B = _ ? new zg({ ...S, element: w }) : new Zc(S);
    B.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(Ge),
      this.pendingTimeline &&
      ((this.stopTimeline = B.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = B);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(i, o) {
    return this.finished.finally(i).then(() => { });
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), gg()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(i) {
    this.animation.time = i;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(i) {
    this.animation.speed = i;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(i) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(i))
        : (this.pendingTimeline = i),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function T2(a, i, o, u = 0, c = 1) {
  const d = Array.from(a)
    .sort((y, v) => y.sortNodePosition(v))
    .indexOf(i),
    f = a.size,
    m = (f - 1) * u;
  return typeof o == "function" ? o(d, f) : c === 1 ? d * u : m - d * u;
}
const Bg = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Ug(a) {
  const i = Bg.exec(a);
  if (!i) return [,];
  const [, o, u, c] = i;
  return [`--${o ?? u}`, c];
}
function A2(a, i, o = 1) {
  const [u, c] = Ug(a);
  if (!u) return;
  const d = window.getComputedStyle(i).getPropertyValue(u);
  if (d) {
    const f = d.trim();
    return Xm(f) ? parseFloat(f) : f;
  }
  return Hc(c) ? A2(c, i, o + 1) : c;
}
const Lg = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  Hg = (a) => ({
    type: "spring",
    stiffness: 550,
    damping: a === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  Yg = { type: "keyframes", duration: 0.8 },
  qg = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  Gg = (a, { keyframes: i }) =>
    i.length > 2
      ? Yg
      : mi.has(a)
        ? a.startsWith("scale")
          ? Hg(i[1])
          : Lg
        : qg,
  Xg = (a) => a !== null;
function Qg(a, { repeat: i, repeatType: o = "loop" }, u) {
  const c = a.filter(Xg),
    d = i && o !== "loop" && i % 2 === 1 ? 0 : c.length - 1;
  return c[d];
}
function Jc(a, i) {
  return a?.[i] ?? a?.default ?? a;
}
function Kg({
  when: a,
  delay: i,
  delayChildren: o,
  staggerChildren: u,
  staggerDirection: c,
  repeat: d,
  repeatType: f,
  repeatDelay: m,
  from: p,
  elapsed: y,
  ...v
}) {
  return !!Object.keys(v).length;
}
const Fc =
  (a, i, o, u = {}, c, d) =>
    (f) => {
      const m = Jc(u, a) || {},
        p = m.delay || u.delay || 0;
      let { elapsed: y = 0 } = u;
      y = y - bn(p);
      const v = {
        keyframes: Array.isArray(o) ? o : [null, o],
        ease: "easeOut",
        velocity: i.getVelocity(),
        ...m,
        delay: -y,
        onUpdate: (S) => {
          i.set(S), m.onUpdate && m.onUpdate(S);
        },
        onComplete: () => {
          f(), m.onComplete && m.onComplete();
        },
        name: a,
        motionValue: i,
        element: d ? void 0 : c,
      };
      Kg(m) || Object.assign(v, Gg(a, v)),
        v.duration && (v.duration = bn(v.duration)),
        v.repeatDelay && (v.repeatDelay = bn(v.repeatDelay)),
        v.from !== void 0 && (v.keyframes[0] = v.from);
      let b = !1;
      if (
        ((v.type === !1 || (v.duration === 0 && !v.repeatDelay)) &&
          (gc(v), v.delay === 0 && (b = !0)),
          (Sn.instantAnimations || Sn.skipAnimations) &&
          ((b = !0), gc(v), (v.delay = 0)),
          (v.allowFlatten = !m.type && !m.ease),
          b && !d && i.get() !== void 0)
      ) {
        const S = Qg(v.keyframes, m);
        if (S !== void 0) {
          Rt.update(() => {
            v.onUpdate(S), v.onComplete();
          });
          return;
        }
      }
      return m.isSync ? new Zc(v) : new Vg(v);
    };
function Bd(a) {
  const i = [{}, {}];
  return (
    a?.values.forEach((o, u) => {
      (i[0][u] = o.get()), (i[1][u] = o.getVelocity());
    }),
    i
  );
}
function Pc(a, i, o, u) {
  if (typeof i == "function") {
    const [c, d] = Bd(u);
    i = i(o !== void 0 ? o : a.custom, c, d);
  }
  if (
    (typeof i == "string" && (i = a.variants && a.variants[i]),
      typeof i == "function")
  ) {
    const [c, d] = Bd(u);
    i = i(o !== void 0 ? o : a.custom, c, d);
  }
  return i;
}
function ci(a, i, o) {
  const u = a.getProps();
  return Pc(u, i, o !== void 0 ? o : u.custom, a);
}
const E2 = new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...di,
]),
  Ud = 30,
  Zg = (a) => !isNaN(parseFloat(a));
class kg {
  constructor(i, o = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (u) => {
        const c = ce.now();
        if (
          (this.updatedAt !== c && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(u),
            this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const d of this.dependents) d.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(i),
      (this.owner = o.owner);
  }
  setCurrent(i) {
    (this.current = i),
      (this.updatedAt = ce.now()),
      this.canTrackVelocity === null &&
      i !== void 0 &&
      (this.canTrackVelocity = Zg(this.current));
  }
  setPrevFrameValue(i = this.current) {
    (this.prevFrameValue = i), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(i) {
    return this.on("change", i);
  }
  on(i, o) {
    this.events[i] || (this.events[i] = new Bc());
    const u = this.events[i].add(o);
    return i === "change"
      ? () => {
        u(),
          Rt.read(() => {
            this.events.change.getSize() || this.stop();
          });
      }
      : u;
  }
  clearListeners() {
    for (const i in this.events) this.events[i].clear();
  }
  attach(i, o) {
    (this.passiveEffect = i), (this.stopPassiveEffect = o);
  }
  set(i) {
    this.passiveEffect
      ? this.passiveEffect(i, this.updateAndNotify)
      : this.updateAndNotify(i);
  }
  setWithVelocity(i, o, u) {
    this.set(o),
      (this.prev = void 0),
      (this.prevFrameValue = i),
      (this.prevUpdatedAt = this.updatedAt - u);
  }
  jump(i, o = !0) {
    this.updateAndNotify(i),
      (this.prev = i),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      o && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(i) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(i);
  }
  removeDependent(i) {
    this.dependents && this.dependents.delete(i);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const i = ce.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      i - this.updatedAt > Ud
    )
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, Ud);
    return Zm(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
  }
  start(i) {
    return (
      this.stop(),
      new Promise((o) => {
        (this.hasAnimated = !0),
          (this.animation = i(o)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function fi(a, i) {
  return new kg(a, i);
}
const vc = (a) => Array.isArray(a);
function Jg(a, i, o) {
  a.hasValue(i) ? a.getValue(i).set(o) : a.addValue(i, fi(o));
}
function Fg(a) {
  return vc(a) ? a[a.length - 1] || 0 : a;
}
function Wc(a, i) {
  const o = ci(a, i);
  let { transitionEnd: u = {}, transition: c = {}, ...d } = o || {};
  d = { ...d, ...u };
  for (const f in d) {
    const m = Fg(d[f]);
    Jg(a, f, m);
  }
}
const oe = (a) => !!(a && a.getVelocity);
function Pg(a) {
  return !!(oe(a) && a.add);
}
function bc(a, i) {
  const o = a.getValue("willChange");
  if (Pg(o)) return o.add(i);
  if (!o && Sn.WillChange) {
    const u = new Sn.WillChange("auto");
    a.addValue("willChange", u), u.add(i);
  }
}
function $c(a) {
  return a.replace(/([A-Z])/g, (i) => `-${i.toLowerCase()}`);
}
const Wg = "framerAppearId",
  M2 = "data-" + $c(Wg);
function _2(a) {
  return a.props[M2];
}
function $g({ protectedKeys: a, needsAnimating: i }, o) {
  const u = a.hasOwnProperty(o) && i[o] !== !0;
  return (i[o] = !1), u;
}
function D2(a, i, { delay: o = 0, transitionOverride: u, type: c } = {}) {
  let { transition: d = a.getDefaultTransition(), transitionEnd: f, ...m } = i;
  const p = d?.reduceMotion;
  u && (d = u);
  const y = [],
    v = c && a.animationState && a.animationState.getState()[c];
  for (const b in m) {
    const S = a.getValue(b, a.latestValues[b] ?? null),
      _ = m[b];
    if (_ === void 0 || (v && $g(v, b))) continue;
    const w = { delay: o, ...Jc(d || {}, b) },
      B = S.get();
    if (
      B !== void 0 &&
      !S.isAnimating &&
      !Array.isArray(_) &&
      _ === B &&
      !w.velocity
    )
      continue;
    let H = !1;
    if (window.MotionHandoffAnimation) {
      const V = _2(a);
      if (V) {
        const X = window.MotionHandoffAnimation(V, b, Rt);
        X !== null && ((w.startTime = X), (H = !0));
      }
    }
    bc(a, b);
    const Y = p ?? a.shouldReduceMotion;
    S.start(Fc(b, S, _, Y && E2.has(b) ? { type: !1 } : w, a, H));
    const G = S.animation;
    G && y.push(G);
  }
  return (
    f &&
    Promise.all(y).then(() => {
      Rt.update(() => {
        f && Wc(a, f);
      });
    }),
    y
  );
}
function Sc(a, i, o = {}) {
  const u = ci(a, i, o.type === "exit" ? a.presenceContext?.custom : void 0);
  let { transition: c = a.getDefaultTransition() || {} } = u || {};
  o.transitionOverride && (c = o.transitionOverride);
  const d = u ? () => Promise.all(D2(a, u, o)) : () => Promise.resolve(),
    f =
      a.variantChildren && a.variantChildren.size
        ? (p = 0) => {
          const {
            delayChildren: y = 0,
            staggerChildren: v,
            staggerDirection: b,
          } = c;
          return Ig(a, i, p, y, v, b, o);
        }
        : () => Promise.resolve(),
    { when: m } = c;
  if (m) {
    const [p, y] = m === "beforeChildren" ? [d, f] : [f, d];
    return p().then(() => y());
  } else return Promise.all([d(), f(o.delay)]);
}
function Ig(a, i, o = 0, u = 0, c = 0, d = 1, f) {
  const m = [];
  for (const p of a.variantChildren)
    p.notify("AnimationStart", i),
      m.push(
        Sc(p, i, {
          ...f,
          delay:
            o +
            (typeof u == "function" ? 0 : u) +
            T2(a.variantChildren, p, u, c, d),
        }).then(() => p.notify("AnimationComplete", i))
      );
  return Promise.all(m);
}
function z2(a, i, o = {}) {
  a.notify("AnimationStart", i);
  let u;
  if (Array.isArray(i)) {
    const c = i.map((d) => Sc(a, d, o));
    u = Promise.all(c);
  } else if (typeof i == "string") u = Sc(a, i, o);
  else {
    const c = typeof i == "function" ? ci(a, i, o.custom) : i;
    u = Promise.all(D2(a, c, o));
  }
  return u.then(() => {
    a.notify("AnimationComplete", i);
  });
}
const t5 = { test: (a) => a === "auto", parse: (a) => a },
  C2 = (a) => (i) => i.test(a),
  w2 = [hi, I, $e, Zn, C3, z3, t5],
  Ld = (a) => w2.find(C2(a));
function e5(a) {
  return typeof a == "number"
    ? a === 0
    : a !== null
      ? a === "none" || a === "0" || Km(a)
      : !0;
}
const n5 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function a5(a) {
  const [i, o] = a.slice(0, -1).split("(");
  if (i === "drop-shadow") return a;
  const [u] = o.match(Yc) || [];
  if (!u) return a;
  const c = o.replace(u, "");
  let d = n5.has(i) ? 1 : 0;
  return u !== o && (d *= 100), i + "(" + d + c + ")";
}
const i5 = /\b([a-z-]*)\(.*?\)/gu,
  xc = {
    ...Fn,
    getAnimatableNone: (a) => {
      const i = a.match(i5);
      return i ? i.map(a5).join(" ") : a;
    },
  },
  Hd = { ...hi, transform: Math.round },
  l5 = {
    rotate: Zn,
    rotateX: Zn,
    rotateY: Zn,
    rotateZ: Zn,
    scale: Zs,
    scaleX: Zs,
    scaleY: Zs,
    scaleZ: Zs,
    skew: Zn,
    skewX: Zn,
    skewY: Zn,
    distance: I,
    translateX: I,
    translateY: I,
    translateZ: I,
    x: I,
    y: I,
    z: I,
    perspective: I,
    transformPerspective: I,
    opacity: bl,
    originX: Md,
    originY: Md,
    originZ: I,
  },
  Ic = {
    borderWidth: I,
    borderTopWidth: I,
    borderRightWidth: I,
    borderBottomWidth: I,
    borderLeftWidth: I,
    borderRadius: I,
    borderTopLeftRadius: I,
    borderTopRightRadius: I,
    borderBottomRightRadius: I,
    borderBottomLeftRadius: I,
    width: I,
    maxWidth: I,
    height: I,
    maxHeight: I,
    top: I,
    right: I,
    bottom: I,
    left: I,
    inset: I,
    insetBlock: I,
    insetBlockStart: I,
    insetBlockEnd: I,
    insetInline: I,
    insetInlineStart: I,
    insetInlineEnd: I,
    padding: I,
    paddingTop: I,
    paddingRight: I,
    paddingBottom: I,
    paddingLeft: I,
    paddingBlock: I,
    paddingBlockStart: I,
    paddingBlockEnd: I,
    paddingInline: I,
    paddingInlineStart: I,
    paddingInlineEnd: I,
    margin: I,
    marginTop: I,
    marginRight: I,
    marginBottom: I,
    marginLeft: I,
    marginBlock: I,
    marginBlockStart: I,
    marginBlockEnd: I,
    marginInline: I,
    marginInlineStart: I,
    marginInlineEnd: I,
    fontSize: I,
    backgroundPositionX: I,
    backgroundPositionY: I,
    ...l5,
    zIndex: Hd,
    fillOpacity: bl,
    strokeOpacity: bl,
    numOctaves: Hd,
  },
  s5 = {
    ...Ic,
    color: Jt,
    backgroundColor: Jt,
    outlineColor: Jt,
    fill: Jt,
    stroke: Jt,
    borderColor: Jt,
    borderTopColor: Jt,
    borderRightColor: Jt,
    borderBottomColor: Jt,
    borderLeftColor: Jt,
    filter: xc,
    WebkitFilter: xc,
  },
  O2 = (a) => s5[a];
function R2(a, i) {
  let o = O2(a);
  return (
    o !== xc && (o = Fn), o.getAnimatableNone ? o.getAnimatableNone(i) : void 0
  );
}
const o5 = new Set(["auto", "none", "0"]);
function u5(a, i, o) {
  let u = 0,
    c;
  for (; u < a.length && !c;) {
    const d = a[u];
    typeof d == "string" && !o5.has(d) && Sl(d).values.length && (c = a[u]),
      u++;
  }
  if (c && o) for (const d of i) a[d] = R2(o, c);
}
class r5 extends kc {
  constructor(i, o, u, c, d) {
    super(i, o, u, c, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, element: o, name: u } = this;
    if (!o || !o.current) return;
    super.readKeyframes();
    for (let v = 0; v < i.length; v++) {
      let b = i[v];
      if (typeof b == "string" && ((b = b.trim()), Hc(b))) {
        const S = A2(b, o.current);
        S !== void 0 && (i[v] = S),
          v === i.length - 1 && (this.finalKeyframe = b);
      }
    }
    if ((this.resolveNoneKeyframes(), !E2.has(u) || i.length !== 2)) return;
    const [c, d] = i,
      f = Ld(c),
      m = Ld(d),
      p = Ed(c),
      y = Ed(d);
    if (p !== y && kn[u]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== m)
      if (Nd(f) && Nd(m))
        for (let v = 0; v < i.length; v++) {
          const b = i[v];
          typeof b == "string" && (i[v] = parseFloat(b));
        }
      else kn[u] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: i, name: o } = this,
      u = [];
    for (let c = 0; c < i.length; c++) (i[c] === null || e5(i[c])) && u.push(c);
    u.length && u5(i, u, o);
  }
  measureInitialState() {
    const { element: i, unresolvedKeyframes: o, name: u } = this;
    if (!i || !i.current) return;
    u === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = kn[u](
        i.measureViewportBox(),
        window.getComputedStyle(i.current)
      )),
      (o[0] = this.measuredOrigin);
    const c = o[o.length - 1];
    c !== void 0 && i.getValue(u, c).jump(c, !1);
  }
  measureEndState() {
    const { element: i, name: o, unresolvedKeyframes: u } = this;
    if (!i || !i.current) return;
    const c = i.getValue(o);
    c && c.jump(this.measuredOrigin, !1);
    const d = u.length - 1,
      f = u[d];
    (u[d] = kn[o](i.measureViewportBox(), window.getComputedStyle(i.current))),
      f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f),
      this.removedTransforms?.length &&
      this.removedTransforms.forEach(([m, p]) => {
        i.getValue(m).set(p);
      }),
      this.resolveNoneKeyframes();
  }
}
function c5(a, i, o) {
  if (a == null) return [];
  if (a instanceof EventTarget) return [a];
  if (typeof a == "string") {
    let u = document;
    const c = o?.[a] ?? u.querySelectorAll(a);
    return c ? Array.from(c) : [];
  }
  return Array.from(a).filter((u) => u != null);
}
const N2 = (a, i) => (i && typeof a == "number" ? i.transform(a) : a);
function Tc(a) {
  return Qm(a) && "offsetHeight" in a;
}
const { schedule: tf } = a2(queueMicrotask, !1),
  ke = { x: !1, y: !1 };
function j2() {
  return ke.x || ke.y;
}
function f5(a) {
  return a === "x" || a === "y"
    ? ke[a]
      ? null
      : ((ke[a] = !0),
        () => {
          ke[a] = !1;
        })
    : ke.x || ke.y
      ? null
      : ((ke.x = ke.y = !0),
        () => {
          ke.x = ke.y = !1;
        });
}
function V2(a, i) {
  const o = c5(a),
    u = new AbortController(),
    c = { passive: !0, ...i, signal: u.signal };
  return [o, c, () => u.abort()];
}
function Yd(a) {
  return !(a.pointerType === "touch" || j2());
}
function h5(a, i, o = {}) {
  const [u, c, d] = V2(a, o),
    f = (m) => {
      if (!Yd(m)) return;
      const { target: p } = m,
        y = i(p, m);
      if (typeof y != "function" || !p) return;
      const v = (b) => {
        Yd(b) && (y(b), p.removeEventListener("pointerleave", v));
      };
      p.addEventListener("pointerleave", v, c);
    };
  return (
    u.forEach((m) => {
      m.addEventListener("pointerenter", f, c);
    }),
    d
  );
}
const B2 = (a, i) => (i ? (a === i ? !0 : B2(a, i.parentElement)) : !1),
  ef = (a) =>
    a.pointerType === "mouse"
      ? typeof a.button != "number" || a.button <= 0
      : a.isPrimary !== !1,
  d5 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function U2(a) {
  return d5.has(a.tagName) || a.isContentEditable === !0;
}
const Ps = new WeakSet();
function qd(a) {
  return (i) => {
    i.key === "Enter" && a(i);
  };
}
function Jr(a, i) {
  a.dispatchEvent(
    new PointerEvent("pointer" + i, { isPrimary: !0, bubbles: !0 })
  );
}
const m5 = (a, i) => {
  const o = a.currentTarget;
  if (!o) return;
  const u = qd(() => {
    if (Ps.has(o)) return;
    Jr(o, "down");
    const c = qd(() => {
      Jr(o, "up");
    }),
      d = () => Jr(o, "cancel");
    o.addEventListener("keyup", c, i), o.addEventListener("blur", d, i);
  });
  o.addEventListener("keydown", u, i),
    o.addEventListener("blur", () => o.removeEventListener("keydown", u), i);
};
function Gd(a) {
  return ef(a) && !j2();
}
function p5(a, i, o = {}) {
  const [u, c, d] = V2(a, o),
    f = (m) => {
      const p = m.currentTarget;
      if (!Gd(m)) return;
      Ps.add(p);
      const y = i(p, m),
        v = (_, w) => {
          window.removeEventListener("pointerup", b),
            window.removeEventListener("pointercancel", S),
            Ps.has(p) && Ps.delete(p),
            Gd(_) && typeof y == "function" && y(_, { success: w });
        },
        b = (_) => {
          v(
            _,
            p === window ||
            p === document ||
            o.useGlobalTarget ||
            B2(p, _.target)
          );
        },
        S = (_) => {
          v(_, !1);
        };
      window.addEventListener("pointerup", b, c),
        window.addEventListener("pointercancel", S, c);
    };
  return (
    u.forEach((m) => {
      (o.useGlobalTarget ? window : m).addEventListener("pointerdown", f, c),
        Tc(m) &&
        (m.addEventListener("focus", (y) => m5(y, c)),
          !U2(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
    }),
    d
  );
}
function L2(a) {
  return Qm(a) && "ownerSVGElement" in a;
}
function y5(a) {
  return L2(a) && a.tagName === "svg";
}
const g5 = [...w2, Jt, Fn],
  v5 = (a) => g5.find(C2(a)),
  Xd = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  oi = () => ({ x: Xd(), y: Xd() }),
  Qd = () => ({ min: 0, max: 0 }),
  Wt = () => ({ x: Qd(), y: Qd() }),
  Ac = { current: null },
  H2 = { current: !1 },
  b5 = typeof window < "u";
function S5() {
  if (((H2.current = !0), !!b5))
    if (window.matchMedia) {
      const a = window.matchMedia("(prefers-reduced-motion)"),
        i = () => (Ac.current = a.matches);
      a.addEventListener("change", i), i();
    } else Ac.current = !1;
}
const x5 = new WeakMap();
function fo(a) {
  return a !== null && typeof a == "object" && typeof a.start == "function";
}
function xl(a) {
  return typeof a == "string" || Array.isArray(a);
}
const nf = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit",
],
  af = ["initial", ...nf];
function ho(a) {
  return fo(a.animate) || af.some((i) => xl(a[i]));
}
function Y2(a) {
  return !!(ho(a) || a.variants);
}
function T5(a, i, o) {
  for (const u in i) {
    const c = i[u],
      d = o[u];
    if (oe(c)) a.addValue(u, c);
    else if (oe(d)) a.addValue(u, fi(c, { owner: a }));
    else if (d !== c)
      if (a.hasValue(u)) {
        const f = a.getValue(u);
        f.liveStyle === !0 ? f.jump(c) : f.hasAnimated || f.set(c);
      } else {
        const f = a.getStaticValue(u);
        a.addValue(u, fi(f !== void 0 ? f : c, { owner: a }));
      }
  }
  for (const u in o) i[u] === void 0 && a.removeValue(u);
  return i;
}
const Kd = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let no = {};
function q2(a) {
  no = a;
}
function A5() {
  return no;
}
class E5 {
  scrapeMotionValuesFromProps(i, o, u) {
    return {};
  }
  constructor(
    {
      parent: i,
      props: o,
      presenceContext: u,
      reducedMotionConfig: c,
      blockInitialAnimation: d,
      visualState: f,
    },
    m = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = kc),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection
            ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const S = ce.now();
        this.renderScheduledAt < S &&
          ((this.renderScheduledAt = S), Rt.render(this.render, !1, !0));
      });
    const { latestValues: p, renderState: y } = f;
    (this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = o.initial ? { ...p } : {}),
      (this.renderState = y),
      (this.parent = i),
      (this.props = o),
      (this.presenceContext = u),
      (this.depth = i ? i.depth + 1 : 0),
      (this.reducedMotionConfig = c),
      (this.options = m),
      (this.blockInitialAnimation = !!d),
      (this.isControllingVariants = ho(o)),
      (this.isVariantNode = Y2(o)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(i && i.current));
    const { willChange: v, ...b } = this.scrapeMotionValuesFromProps(
      o,
      {},
      this
    );
    for (const S in b) {
      const _ = b[S];
      p[S] !== void 0 && oe(_) && _.set(p[S]);
    }
  }
  mount(i) {
    (this.current = i),
      x5.set(i, this),
      this.projection && !this.projection.instance && this.projection.mount(i),
      this.parent &&
      this.isVariantNode &&
      !this.isControllingVariants &&
      (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((o, u) => this.bindToMotionValue(u, o)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (H2.current || S5(), (this.shouldReduceMotion = Ac.current)),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext);
  }
  unmount() {
    this.projection && this.projection.unmount(),
      Jn(this.notifyUpdate),
      Jn(this.render),
      this.valueSubscriptions.forEach((i) => i()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this);
    for (const i in this.events) this.events[i].clear();
    for (const i in this.features) {
      const o = this.features[i];
      o && (o.unmount(), (o.isMounted = !1));
    }
    this.current = null;
  }
  addChild(i) {
    this.children.add(i),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(i);
  }
  removeChild(i) {
    this.children.delete(i),
      this.enteringChildren && this.enteringChildren.delete(i);
  }
  bindToMotionValue(i, o) {
    this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)();
    const u = mi.has(i);
    u && this.onBindTransform && this.onBindTransform();
    const c = o.on("change", (f) => {
      (this.latestValues[i] = f),
        this.props.onUpdate && Rt.preRender(this.notifyUpdate),
        u && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let d;
    typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (d = window.MotionCheckAppearSync(this, i, o)),
      this.valueSubscriptions.set(i, () => {
        c(), d && d(), o.owner && o.stop();
      });
  }
  sortNodePosition(i) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== i.type
      ? 0
      : this.sortInstanceNodePosition(this.current, i.current);
  }
  updateFeatures() {
    let i = "animation";
    for (i in no) {
      const o = no[i];
      if (!o) continue;
      const { isEnabled: u, Feature: c } = o;
      if (
        (!this.features[i] &&
          c &&
          u(this.props) &&
          (this.features[i] = new c(this)),
          this.features[i])
      ) {
        const d = this.features[i];
        d.isMounted ? d.update() : (d.mount(), (d.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Wt();
  }
  getStaticValue(i) {
    return this.latestValues[i];
  }
  setStaticValue(i, o) {
    this.latestValues[i] = o;
  }
  update(i, o) {
    (i.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = i),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = o);
    for (let u = 0; u < Kd.length; u++) {
      const c = Kd[u];
      this.propEventSubscriptions[c] &&
        (this.propEventSubscriptions[c](),
          delete this.propEventSubscriptions[c]);
      const d = "on" + c,
        f = i[d];
      f && (this.propEventSubscriptions[c] = this.on(c, f));
    }
    (this.prevMotionValues = T5(
      this,
      this.scrapeMotionValuesFromProps(i, this.prevProps || {}, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(i) {
    return this.props.variants ? this.props.variants[i] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(i) {
    const o = this.getClosestVariantNode();
    if (o)
      return (
        o.variantChildren && o.variantChildren.add(i),
        () => o.variantChildren.delete(i)
      );
  }
  addValue(i, o) {
    const u = this.values.get(i);
    o !== u &&
      (u && this.removeValue(i),
        this.bindToMotionValue(i, o),
        this.values.set(i, o),
        (this.latestValues[i] = o.get()));
  }
  removeValue(i) {
    this.values.delete(i);
    const o = this.valueSubscriptions.get(i);
    o && (o(), this.valueSubscriptions.delete(i)),
      delete this.latestValues[i],
      this.removeValueFromRenderState(i, this.renderState);
  }
  hasValue(i) {
    return this.values.has(i);
  }
  getValue(i, o) {
    if (this.props.values && this.props.values[i]) return this.props.values[i];
    let u = this.values.get(i);
    return (
      u === void 0 &&
      o !== void 0 &&
      ((u = fi(o === null ? void 0 : o, { owner: this })),
        this.addValue(i, u)),
      u
    );
  }
  readValue(i, o) {
    let u =
      this.latestValues[i] !== void 0 || !this.current
        ? this.latestValues[i]
        : this.getBaseTargetFromProps(this.props, i) ??
        this.readValueFromInstance(this.current, i, this.options);
    return (
      u != null &&
      (typeof u == "string" && (Xm(u) || Km(u))
        ? (u = parseFloat(u))
        : !v5(u) && Fn.test(o) && (u = R2(i, o)),
        this.setBaseTarget(i, oe(u) ? u.get() : u)),
      oe(u) ? u.get() : u
    );
  }
  setBaseTarget(i, o) {
    this.baseTarget[i] = o;
  }
  getBaseTarget(i) {
    const { initial: o } = this.props;
    let u;
    if (typeof o == "string" || typeof o == "object") {
      const d = Pc(this.props, o, this.presenceContext?.custom);
      d && (u = d[i]);
    }
    if (o && u !== void 0) return u;
    const c = this.getBaseTargetFromProps(this.props, i);
    return c !== void 0 && !oe(c)
      ? c
      : this.initialValues[i] !== void 0 && u === void 0
        ? void 0
        : this.baseTarget[i];
  }
  on(i, o) {
    return this.events[i] || (this.events[i] = new Bc()), this.events[i].add(o);
  }
  notify(i, ...o) {
    this.events[i] && this.events[i].notify(...o);
  }
  scheduleRenderMicrotask() {
    tf.render(this.render);
  }
}
class G2 extends E5 {
  constructor() {
    super(...arguments), (this.KeyframeResolver = r5);
  }
  sortInstanceNodePosition(i, o) {
    return i.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(i, o) {
    const u = i.style;
    return u ? u[o] : void 0;
  }
  removeValueFromRenderState(i, { vars: o, style: u }) {
    delete o[i], delete u[i];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: i } = this.props;
    oe(i) &&
      (this.childSubscription = i.on("change", (o) => {
        this.current && (this.current.textContent = `${o}`);
      }));
  }
}
class Pn {
  constructor(i) {
    (this.isMounted = !1), (this.node = i);
  }
  update() { }
}
function X2({ top: a, left: i, right: o, bottom: u }) {
  return { x: { min: i, max: o }, y: { min: a, max: u } };
}
function M5({ x: a, y: i }) {
  return { top: i.min, right: a.max, bottom: i.max, left: a.min };
}
function _5(a, i) {
  if (!i) return a;
  const o = i({ x: a.left, y: a.top }),
    u = i({ x: a.right, y: a.bottom });
  return { top: o.y, left: o.x, bottom: u.y, right: u.x };
}
function Fr(a) {
  return a === void 0 || a === 1;
}
function Ec({ scale: a, scaleX: i, scaleY: o }) {
  return !Fr(a) || !Fr(i) || !Fr(o);
}
function ga(a) {
  return (
    Ec(a) ||
    Q2(a) ||
    a.z ||
    a.rotate ||
    a.rotateX ||
    a.rotateY ||
    a.skewX ||
    a.skewY
  );
}
function Q2(a) {
  return Zd(a.x) || Zd(a.y);
}
function Zd(a) {
  return a && a !== "0%";
}
function ao(a, i, o) {
  const u = a - o,
    c = i * u;
  return o + c;
}
function kd(a, i, o, u, c) {
  return c !== void 0 && (a = ao(a, c, u)), ao(a, o, u) + i;
}
function Mc(a, i = 0, o = 1, u, c) {
  (a.min = kd(a.min, i, o, u, c)), (a.max = kd(a.max, i, o, u, c));
}
function K2(a, { x: i, y: o }) {
  Mc(a.x, i.translate, i.scale, i.originPoint),
    Mc(a.y, o.translate, o.scale, o.originPoint);
}
const Jd = 0.999999999999,
  Fd = 1.0000000000001;
function D5(a, i, o, u = !1) {
  const c = o.length;
  if (!c) return;
  i.x = i.y = 1;
  let d, f;
  for (let m = 0; m < c; m++) {
    (d = o[m]), (f = d.projectionDelta);
    const { visualElement: p } = d.options;
    (p && p.props.style && p.props.style.display === "contents") ||
      (u &&
        d.options.layoutScroll &&
        d.scroll &&
        d !== d.root &&
        ri(a, { x: -d.scroll.offset.x, y: -d.scroll.offset.y }),
        f && ((i.x *= f.x.scale), (i.y *= f.y.scale), K2(a, f)),
        u && ga(d.latestValues) && ri(a, d.latestValues));
  }
  i.x < Fd && i.x > Jd && (i.x = 1), i.y < Fd && i.y > Jd && (i.y = 1);
}
function ui(a, i) {
  (a.min = a.min + i), (a.max = a.max + i);
}
function Pd(a, i, o, u, c = 0.5) {
  const d = jt(a.min, a.max, c);
  Mc(a, i, o, d, u);
}
function ri(a, i) {
  Pd(a.x, i.x, i.scaleX, i.scale, i.originX),
    Pd(a.y, i.y, i.scaleY, i.scale, i.originY);
}
function Z2(a, i) {
  return X2(_5(a.getBoundingClientRect(), i));
}
function z5(a, i, o) {
  const u = Z2(a, o),
    { scroll: c } = i;
  return c && (ui(u.x, c.offset.x), ui(u.y, c.offset.y)), u;
}
const C5 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective",
},
  w5 = di.length;
function O5(a, i, o) {
  let u = "",
    c = !0;
  for (let d = 0; d < w5; d++) {
    const f = di[d],
      m = a[f];
    if (m === void 0) continue;
    let p = !0;
    if (typeof m == "number") p = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(m);
      p = f.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!p || o) {
      const y = N2(m, Ic[f]);
      if (!p) {
        c = !1;
        const v = C5[f] || f;
        u += `${v}(${y}) `;
      }
      o && (i[f] = y);
    }
  }
  return (u = u.trim()), o ? (u = o(i, c ? "" : u)) : c && (u = "none"), u;
}
function lf(a, i, o) {
  const { style: u, vars: c, transformOrigin: d } = a;
  let f = !1,
    m = !1;
  for (const p in i) {
    const y = i[p];
    if (mi.has(p)) {
      f = !0;
      continue;
    } else if (l2(p)) {
      c[p] = y;
      continue;
    } else {
      const v = N2(y, Ic[p]);
      p.startsWith("origin") ? ((m = !0), (d[p] = v)) : (u[p] = v);
    }
  }
  if (
    (i.transform ||
      (f || o
        ? (u.transform = O5(i, a.transform, o))
        : u.transform && (u.transform = "none")),
      m)
  ) {
    const { originX: p = "50%", originY: y = "50%", originZ: v = 0 } = d;
    u.transformOrigin = `${p} ${y} ${v}`;
  }
}
function k2(a, { style: i, vars: o }, u, c) {
  const d = a.style;
  let f;
  for (f in i) d[f] = i[f];
  c?.applyProjectionStyles(d, u);
  for (f in o) d.setProperty(f, o[f]);
}
function Wd(a, i) {
  return i.max === i.min ? 0 : (a / (i.max - i.min)) * 100;
}
const cl = {
  correct: (a, i) => {
    if (!i.target) return a;
    if (typeof a == "string")
      if (I.test(a)) a = parseFloat(a);
      else return a;
    const o = Wd(a, i.target.x),
      u = Wd(a, i.target.y);
    return `${o}% ${u}%`;
  },
},
  R5 = {
    correct: (a, { treeScale: i, projectionDelta: o }) => {
      const u = a,
        c = Fn.parse(a);
      if (c.length > 5) return u;
      const d = Fn.createTransformer(a),
        f = typeof c[0] != "number" ? 1 : 0,
        m = o.x.scale * i.x,
        p = o.y.scale * i.y;
      (c[0 + f] /= m), (c[1 + f] /= p);
      const y = jt(m, p, 0.5);
      return (
        typeof c[2 + f] == "number" && (c[2 + f] /= y),
        typeof c[3 + f] == "number" && (c[3 + f] /= y),
        d(c)
      );
    },
  },
  _c = {
    borderRadius: {
      ...cl,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: cl,
    borderTopRightRadius: cl,
    borderBottomLeftRadius: cl,
    borderBottomRightRadius: cl,
    boxShadow: R5,
  };
function J2(a, { layout: i, layoutId: o }) {
  return (
    mi.has(a) ||
    a.startsWith("origin") ||
    ((i || o !== void 0) && (!!_c[a] || a === "opacity"))
  );
}
function sf(a, i, o) {
  const u = a.style,
    c = i?.style,
    d = {};
  if (!u) return d;
  for (const f in u)
    (oe(u[f]) ||
      (c && oe(c[f])) ||
      J2(f, a) ||
      o?.getValue(f)?.liveStyle !== void 0) &&
      (d[f] = u[f]);
  return d;
}
function N5(a) {
  return window.getComputedStyle(a);
}
class j5 extends G2 {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = k2);
  }
  readValueFromInstance(i, o) {
    if (mi.has(o)) return this.projection?.isProjecting ? hc(o) : hg(i, o);
    {
      const u = N5(i),
        c = (l2(o) ? u.getPropertyValue(o) : u[o]) || 0;
      return typeof c == "string" ? c.trim() : c;
    }
  }
  measureInstanceViewportBox(i, { transformPagePoint: o }) {
    return Z2(i, o);
  }
  build(i, o, u) {
    lf(i, o, u.transformTemplate);
  }
  scrapeMotionValuesFromProps(i, o, u) {
    return sf(i, o, u);
  }
}
const V5 = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  B5 = { offset: "strokeDashoffset", array: "strokeDasharray" };
function U5(a, i, o = 1, u = 0, c = !0) {
  a.pathLength = 1;
  const d = c ? V5 : B5;
  (a[d.offset] = `${-u}`), (a[d.array] = `${i} ${o}`);
}
const L5 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function F2(
  a,
  {
    attrX: i,
    attrY: o,
    attrScale: u,
    pathLength: c,
    pathSpacing: d = 1,
    pathOffset: f = 0,
    ...m
  },
  p,
  y,
  v
) {
  if ((lf(a, m, y), p)) {
    a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
    return;
  }
  (a.attrs = a.style), (a.style = {});
  const { attrs: b, style: S } = a;
  b.transform && ((S.transform = b.transform), delete b.transform),
    (S.transform || b.transformOrigin) &&
    ((S.transformOrigin = b.transformOrigin ?? "50% 50%"),
      delete b.transformOrigin),
    S.transform &&
    ((S.transformBox = v?.transformBox ?? "fill-box"), delete b.transformBox);
  for (const _ of L5) b[_] !== void 0 && ((S[_] = b[_]), delete b[_]);
  i !== void 0 && (b.x = i),
    o !== void 0 && (b.y = o),
    u !== void 0 && (b.scale = u),
    c !== void 0 && U5(b, c, d, f, !1);
}
const P2 = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]),
  W2 = (a) => typeof a == "string" && a.toLowerCase() === "svg";
function H5(a, i, o, u) {
  k2(a, i, void 0, u);
  for (const c in i.attrs) a.setAttribute(P2.has(c) ? c : $c(c), i.attrs[c]);
}
function $2(a, i, o) {
  const u = sf(a, i, o);
  for (const c in a)
    if (oe(a[c]) || oe(i[c])) {
      const d =
        di.indexOf(c) !== -1
          ? "attr" + c.charAt(0).toUpperCase() + c.substring(1)
          : c;
      u[d] = a[c];
    }
  return u;
}
class Y5 extends G2 {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Wt);
  }
  getBaseTargetFromProps(i, o) {
    return i[o];
  }
  readValueFromInstance(i, o) {
    if (mi.has(o)) {
      const u = O2(o);
      return (u && u.default) || 0;
    }
    return (o = P2.has(o) ? o : $c(o)), i.getAttribute(o);
  }
  scrapeMotionValuesFromProps(i, o, u) {
    return $2(i, o, u);
  }
  build(i, o, u) {
    F2(i, o, this.isSVGTag, u.transformTemplate, u.style);
  }
  renderInstance(i, o, u, c) {
    H5(i, o, u, c);
  }
  mount(i) {
    (this.isSVGTag = W2(i.tagName)), super.mount(i);
  }
}
const q5 = af.length;
function I2(a) {
  if (!a) return;
  if (!a.isControllingVariants) {
    const o = a.parent ? I2(a.parent) || {} : {};
    return a.props.initial !== void 0 && (o.initial = a.props.initial), o;
  }
  const i = {};
  for (let o = 0; o < q5; o++) {
    const u = af[o],
      c = a.props[u];
    (xl(c) || c === !1) && (i[u] = c);
  }
  return i;
}
function tp(a, i) {
  if (!Array.isArray(i)) return !1;
  const o = i.length;
  if (o !== a.length) return !1;
  for (let u = 0; u < o; u++) if (i[u] !== a[u]) return !1;
  return !0;
}
const G5 = [...nf].reverse(),
  X5 = nf.length;
function Q5(a) {
  return (i) =>
    Promise.all(i.map(({ animation: o, options: u }) => z2(a, o, u)));
}
function K5(a) {
  let i = Q5(a),
    o = $d(),
    u = !0;
  const c = (p) => (y, v) => {
    const b = ci(a, v, p === "exit" ? a.presenceContext?.custom : void 0);
    if (b) {
      const { transition: S, transitionEnd: _, ...w } = b;
      y = { ...y, ...w, ..._ };
    }
    return y;
  };
  function d(p) {
    i = p(a);
  }
  function f(p) {
    const { props: y } = a,
      v = I2(a.parent) || {},
      b = [],
      S = new Set();
    let _ = {},
      w = 1 / 0;
    for (let H = 0; H < X5; H++) {
      const Y = G5[H],
        G = o[Y],
        V = y[Y] !== void 0 ? y[Y] : v[Y],
        X = xl(V),
        k = Y === p ? G.isActive : null;
      k === !1 && (w = H);
      let P = V === v[Y] && V !== y[Y] && X;
      if (
        (P && u && a.manuallyAnimateOnMount && (P = !1),
          (G.protectedKeys = { ..._ }),
          (!G.isActive && k === null) ||
          (!V && !G.prevProp) ||
          fo(V) ||
          typeof V == "boolean")
      )
        continue;
      const K = Z5(G.prevProp, V);
      let Q = K || (Y === p && G.isActive && !P && X) || (H > w && X),
        et = !1;
      const ft = Array.isArray(V) ? V : [V];
      let At = ft.reduce(c(Y), {});
      k === !1 && (At = {});
      const { prevResolvedValues: xt = {} } = G,
        Xt = { ...xt, ...At },
        Ft = (q) => {
          (Q = !0),
            S.has(q) && ((et = !0), S.delete(q)),
            (G.needsAnimating[q] = !0);
          const F = a.getValue(q);
          F && (F.liveStyle = !1);
        };
      for (const q in Xt) {
        const F = At[q],
          lt = xt[q];
        if (_.hasOwnProperty(q)) continue;
        let rt = !1;
        vc(F) && vc(lt) ? (rt = !tp(F, lt)) : (rt = F !== lt),
          rt
            ? F != null
              ? Ft(q)
              : S.add(q)
            : F !== void 0 && S.has(q)
              ? Ft(q)
              : (G.protectedKeys[q] = !0);
      }
      (G.prevProp = V),
        (G.prevResolvedValues = At),
        G.isActive && (_ = { ..._, ...At }),
        u && a.blockInitialAnimation && (Q = !1);
      const Ht = P && K;
      Q &&
        (!Ht || et) &&
        b.push(
          ...ft.map((q) => {
            const F = { type: Y };
            if (
              typeof q == "string" &&
              u &&
              !Ht &&
              a.manuallyAnimateOnMount &&
              a.parent
            ) {
              const { parent: lt } = a,
                rt = ci(lt, q);
              if (lt.enteringChildren && rt) {
                const { delayChildren: T } = rt.transition || {};
                F.delay = T2(lt.enteringChildren, a, T);
              }
            }
            return { animation: q, options: F };
          })
        );
    }
    if (S.size) {
      const H = {};
      if (typeof y.initial != "boolean") {
        const Y = ci(a, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        Y && Y.transition && (H.transition = Y.transition);
      }
      S.forEach((Y) => {
        const G = a.getBaseTarget(Y),
          V = a.getValue(Y);
        V && (V.liveStyle = !0), (H[Y] = G ?? null);
      }),
        b.push({ animation: H });
    }
    let B = !!b.length;
    return (
      u &&
      (y.initial === !1 || y.initial === y.animate) &&
      !a.manuallyAnimateOnMount &&
      (B = !1),
      (u = !1),
      B ? i(b) : Promise.resolve()
    );
  }
  function m(p, y) {
    if (o[p].isActive === y) return Promise.resolve();
    a.variantChildren?.forEach((b) => b.animationState?.setActive(p, y)),
      (o[p].isActive = y);
    const v = f(p);
    for (const b in o) o[b].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: f,
    setActive: m,
    setAnimateFunction: d,
    getState: () => o,
    reset: () => {
      o = $d();
    },
  };
}
function Z5(a, i) {
  return typeof i == "string" ? i !== a : Array.isArray(i) ? !tp(i, a) : !1;
}
function ya(a = !1) {
  return {
    isActive: a,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function $d() {
  return {
    animate: ya(!0),
    whileInView: ya(),
    whileHover: ya(),
    whileTap: ya(),
    whileDrag: ya(),
    whileFocus: ya(),
    exit: ya(),
  };
}
function Id(a, i) {
  (a.min = i.min), (a.max = i.max);
}
function Ze(a, i) {
  Id(a.x, i.x), Id(a.y, i.y);
}
function tm(a, i) {
  (a.translate = i.translate),
    (a.scale = i.scale),
    (a.originPoint = i.originPoint),
    (a.origin = i.origin);
}
const ep = 1e-4,
  k5 = 1 - ep,
  J5 = 1 + ep,
  np = 0.01,
  F5 = 0 - np,
  P5 = 0 + np;
function fe(a) {
  return a.max - a.min;
}
function W5(a, i, o) {
  return Math.abs(a - i) <= o;
}
function em(a, i, o, u = 0.5) {
  (a.origin = u),
    (a.originPoint = jt(i.min, i.max, a.origin)),
    (a.scale = fe(o) / fe(i)),
    (a.translate = jt(o.min, o.max, a.origin) - a.originPoint),
    ((a.scale >= k5 && a.scale <= J5) || isNaN(a.scale)) && (a.scale = 1),
    ((a.translate >= F5 && a.translate <= P5) || isNaN(a.translate)) &&
    (a.translate = 0);
}
function pl(a, i, o, u) {
  em(a.x, i.x, o.x, u ? u.originX : void 0),
    em(a.y, i.y, o.y, u ? u.originY : void 0);
}
function nm(a, i, o) {
  (a.min = o.min + i.min), (a.max = a.min + fe(i));
}
function $5(a, i, o) {
  nm(a.x, i.x, o.x), nm(a.y, i.y, o.y);
}
function am(a, i, o) {
  (a.min = i.min - o.min), (a.max = a.min + fe(i));
}
function io(a, i, o) {
  am(a.x, i.x, o.x), am(a.y, i.y, o.y);
}
function im(a, i, o, u, c) {
  return (
    (a -= i), (a = ao(a, 1 / o, u)), c !== void 0 && (a = ao(a, 1 / c, u)), a
  );
}
function I5(a, i = 0, o = 1, u = 0.5, c, d = a, f = a) {
  if (
    ($e.test(i) &&
      ((i = parseFloat(i)), (i = jt(f.min, f.max, i / 100) - f.min)),
      typeof i != "number")
  )
    return;
  let m = jt(d.min, d.max, u);
  a === d && (m -= i),
    (a.min = im(a.min, i, o, m, c)),
    (a.max = im(a.max, i, o, m, c));
}
function lm(a, i, [o, u, c], d, f) {
  I5(a, i[o], i[u], i[c], i.scale, d, f);
}
const tv = ["x", "scaleX", "originX"],
  ev = ["y", "scaleY", "originY"];
function sm(a, i, o, u) {
  lm(a.x, i, tv, o ? o.x : void 0, u ? u.x : void 0),
    lm(a.y, i, ev, o ? o.y : void 0, u ? u.y : void 0);
}
function om(a) {
  return a.translate === 0 && a.scale === 1;
}
function ap(a) {
  return om(a.x) && om(a.y);
}
function um(a, i) {
  return a.min === i.min && a.max === i.max;
}
function nv(a, i) {
  return um(a.x, i.x) && um(a.y, i.y);
}
function rm(a, i) {
  return (
    Math.round(a.min) === Math.round(i.min) &&
    Math.round(a.max) === Math.round(i.max)
  );
}
function ip(a, i) {
  return rm(a.x, i.x) && rm(a.y, i.y);
}
function cm(a) {
  return fe(a.x) / fe(a.y);
}
function fm(a, i) {
  return (
    a.translate === i.translate &&
    a.scale === i.scale &&
    a.originPoint === i.originPoint
  );
}
function Ye(a) {
  return [a("x"), a("y")];
}
function av(a, i, o) {
  let u = "";
  const c = a.x.translate / i.x,
    d = a.y.translate / i.y,
    f = o?.z || 0;
  if (
    ((c || d || f) && (u = `translate3d(${c}px, ${d}px, ${f}px) `),
      (i.x !== 1 || i.y !== 1) && (u += `scale(${1 / i.x}, ${1 / i.y}) `),
      o)
  ) {
    const {
      transformPerspective: y,
      rotate: v,
      rotateX: b,
      rotateY: S,
      skewX: _,
      skewY: w,
    } = o;
    y && (u = `perspective(${y}px) ${u}`),
      v && (u += `rotate(${v}deg) `),
      b && (u += `rotateX(${b}deg) `),
      S && (u += `rotateY(${S}deg) `),
      _ && (u += `skewX(${_}deg) `),
      w && (u += `skewY(${w}deg) `);
  }
  const m = a.x.scale * i.x,
    p = a.y.scale * i.y;
  return (m !== 1 || p !== 1) && (u += `scale(${m}, ${p})`), u || "none";
}
const lp = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  iv = lp.length,
  hm = (a) => (typeof a == "string" ? parseFloat(a) : a),
  dm = (a) => typeof a == "number" || I.test(a);
function lv(a, i, o, u, c, d) {
  c
    ? ((a.opacity = jt(0, o.opacity ?? 1, sv(u))),
      (a.opacityExit = jt(i.opacity ?? 1, 0, ov(u))))
    : d && (a.opacity = jt(i.opacity ?? 1, o.opacity ?? 1, u));
  for (let f = 0; f < iv; f++) {
    const m = `border${lp[f]}Radius`;
    let p = mm(i, m),
      y = mm(o, m);
    if (p === void 0 && y === void 0) continue;
    p || (p = 0),
      y || (y = 0),
      p === 0 || y === 0 || dm(p) === dm(y)
        ? ((a[m] = Math.max(jt(hm(p), hm(y), u), 0)),
          ($e.test(y) || $e.test(p)) && (a[m] += "%"))
        : (a[m] = y);
  }
  (i.rotate || o.rotate) && (a.rotate = jt(i.rotate || 0, o.rotate || 0, u));
}
function mm(a, i) {
  return a[i] !== void 0 ? a[i] : a.borderRadius;
}
const sv = sp(0, 0.5, Im),
  ov = sp(0.5, 0.95, Ge);
function sp(a, i, o) {
  return (u) => (u < a ? 0 : u > i ? 1 : o(vl(a, i, u)));
}
function uv(a, i, o) {
  const u = oe(a) ? a : fi(a);
  return u.start(Fc("", u, i, o)), u.animation;
}
function Tl(a, i, o, u = { passive: !0 }) {
  return a.addEventListener(i, o, u), () => a.removeEventListener(i, o);
}
const rv = (a, i) => a.depth - i.depth;
class cv {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(i) {
    Rc(this.children, i), (this.isDirty = !0);
  }
  remove(i) {
    Nc(this.children, i), (this.isDirty = !0);
  }
  forEach(i) {
    this.isDirty && this.children.sort(rv),
      (this.isDirty = !1),
      this.children.forEach(i);
  }
}
function fv(a, i) {
  const o = ce.now(),
    u = ({ timestamp: c }) => {
      const d = c - o;
      d >= i && (Jn(u), a(d - i));
    };
  return Rt.setup(u, !0), () => Jn(u);
}
function Ws(a) {
  return oe(a) ? a.get() : a;
}
class hv {
  constructor() {
    this.members = [];
  }
  add(i) {
    Rc(this.members, i), i.scheduleRender();
  }
  remove(i) {
    if (
      (Nc(this.members, i),
        i === this.prevLead && (this.prevLead = void 0),
        i === this.lead)
    ) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(i) {
    const o = this.members.findIndex((c) => i === c);
    if (o === 0) return !1;
    let u;
    for (let c = o; c >= 0; c--) {
      const d = this.members[c];
      if (d.isPresent !== !1) {
        u = d;
        break;
      }
    }
    return u ? (this.promote(u), !0) : !1;
  }
  promote(i, o) {
    const u = this.lead;
    if (i !== u && ((this.prevLead = u), (this.lead = i), i.show(), u)) {
      u.instance && u.scheduleRender(), i.scheduleRender();
      const c = u.options.layoutDependency,
        d = i.options.layoutDependency;
      (c !== void 0 && d !== void 0 && c === d) ||
        ((i.resumeFrom = u),
          o && (i.resumeFrom.preserveOpacity = !0),
          u.snapshot &&
          ((i.snapshot = u.snapshot),
            (i.snapshot.latestValues = u.animationValues || u.latestValues)),
          i.root && i.root.isUpdating && (i.isLayoutDirty = !0));
      const { crossfade: m } = i.options;
      m === !1 && u.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((i) => {
      const { options: o, resumingFrom: u } = i;
      o.onExitComplete && o.onExitComplete(),
        u && u.options.onExitComplete && u.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((i) => {
      i.instance && i.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
const $s = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  Pr = ["", "X", "Y", "Z"],
  dv = 1e3;
let mv = 0;
function Wr(a, i, o, u) {
  const { latestValues: c } = i;
  c[a] && ((o[a] = c[a]), i.setStaticValue(a, 0), u && (u[a] = 0));
}
function op(a) {
  if (((a.hasCheckedOptimisedAppear = !0), a.root === a)) return;
  const { visualElement: i } = a.options;
  if (!i) return;
  const o = _2(i);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: c, layoutId: d } = a.options;
    window.MotionCancelOptimisedAnimation(o, "transform", Rt, !(c || d));
  }
  const { parent: u } = a;
  u && !u.hasCheckedOptimisedAppear && op(u);
}
function up({
  attachResizeListener: a,
  defaultParent: i,
  measureScroll: o,
  checkIsScrollRoot: u,
  resetTransform: c,
}) {
  return class {
    constructor(f = {}, m = i?.()) {
      (this.id = mv++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(gv),
            this.nodes.forEach(xv),
            this.nodes.forEach(Tv),
            this.nodes.forEach(vv);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = f),
        (this.root = m ? m.root || m : this),
        (this.path = m ? [...m.path, m] : []),
        (this.parent = m),
        (this.depth = m ? m.depth + 1 : 0);
      for (let p = 0; p < this.path.length; p++)
        this.path[p].shouldResetTransform = !0;
      this.root === this && (this.nodes = new cv());
    }
    addEventListener(f, m) {
      return (
        this.eventHandlers.has(f) || this.eventHandlers.set(f, new Bc()),
        this.eventHandlers.get(f).add(m)
      );
    }
    notifyListeners(f, ...m) {
      const p = this.eventHandlers.get(f);
      p && p.notify(...m);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    mount(f) {
      if (this.instance) return;
      (this.isSVG = L2(f) && !y5(f)), (this.instance = f);
      const { layoutId: m, layout: p, visualElement: y } = this.options;
      if (
        (y && !y.current && y.mount(f),
          this.root.nodes.add(this),
          this.parent && this.parent.children.add(this),
          this.root.hasTreeAnimated && (p || m) && (this.isLayoutDirty = !0),
          a)
      ) {
        let v,
          b = 0;
        const S = () => (this.root.updateBlockedByResize = !1);
        Rt.read(() => {
          b = window.innerWidth;
        }),
          a(f, () => {
            const _ = window.innerWidth;
            _ !== b &&
              ((b = _),
                (this.root.updateBlockedByResize = !0),
                v && v(),
                (v = fv(S, 250)),
                $s.hasAnimatedSinceResize &&
                (($s.hasAnimatedSinceResize = !1), this.nodes.forEach(gm)));
          });
      }
      m && this.root.registerSharedNode(m, this),
        this.options.animate !== !1 &&
        y &&
        (m || p) &&
        this.addEventListener(
          "didUpdate",
          ({
            delta: v,
            hasLayoutChanged: b,
            hasRelativeLayoutChanged: S,
            layout: _,
          }) => {
            if (this.isTreeAnimationBlocked()) {
              (this.target = void 0), (this.relativeTarget = void 0);
              return;
            }
            const w =
              this.options.transition || y.getDefaultTransition() || Dv,
              { onLayoutAnimationStart: B, onLayoutAnimationComplete: H } =
                y.getProps(),
              Y = !this.targetLayout || !ip(this.targetLayout, _),
              G = !b && S;
            if (
              this.options.layoutRoot ||
              this.resumeFrom ||
              G ||
              (b && (Y || !this.currentAnimation))
            ) {
              this.resumeFrom &&
                ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
              const V = { ...Jc(w, "layout"), onPlay: B, onComplete: H };
              (y.shouldReduceMotion || this.options.layoutRoot) &&
                ((V.delay = 0), (V.type = !1)),
                this.startAnimation(V),
                this.setAnimationOrigin(v, G);
            } else
              b || gm(this),
                this.isLead() &&
                this.options.onExitComplete &&
                this.options.onExitComplete();
            this.targetLayout = _;
          }
        );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Jn(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
          this.nodes && this.nodes.forEach(Av),
          this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          op(this),
          !this.root.isUpdating && this.root.startUpdate(),
          this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let v = 0; v < this.path.length; v++) {
        const b = this.path[v];
        (b.shouldResetTransform = !0),
          b.updateScroll("snapshot"),
          b.options.layoutRoot && b.willUpdate(!1);
      }
      const { layoutId: m, layout: p } = this.options;
      if (m === void 0 && !p) return;
      const y = this.getTransformTemplate();
      (this.prevTransformTemplateValue = y ? y(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        f && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(pm);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ym);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(Sv),
            this.nodes.forEach(pv),
            this.nodes.forEach(yv))
          : this.nodes.forEach(ym),
        this.clearAllSnapshots();
      const m = ce.now();
      (le.delta = Ie(0, 1e3 / 60, m - le.timestamp)),
        (le.timestamp = m),
        (le.isProcessing = !0),
        Gr.update.process(le),
        Gr.preRender.process(le),
        Gr.render.process(le),
        (le.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), tf.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(bv), this.sharedNodes.forEach(Ev);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
          Rt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Rt.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
          this.snapshot &&
          !fe(this.snapshot.measuredBox.x) &&
          !fe(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
          !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
      const f = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = Wt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: m } = this.options;
      m &&
        m.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          f ? f.layoutBox : void 0
        );
    }
    updateScroll(f = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === f &&
          (m = !1),
          m && this.instance)
      ) {
        const p = u(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: f,
          isRoot: p,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : p,
        };
      }
    }
    resetTransform() {
      if (!c) return;
      const f =
        this.isLayoutDirty ||
        this.shouldResetTransform ||
        this.options.alwaysMeasureLayout,
        m = this.projectionDelta && !ap(this.projectionDelta),
        p = this.getTransformTemplate(),
        y = p ? p(this.latestValues, "") : void 0,
        v = y !== this.prevTransformTemplateValue;
      f &&
        this.instance &&
        (m || ga(this.latestValues) || v) &&
        (c(this.instance, y),
          (this.shouldResetTransform = !1),
          this.scheduleRender());
    }
    measure(f = !0) {
      const m = this.measurePageBox();
      let p = this.removeElementScroll(m);
      return (
        f && (p = this.removeTransform(p)),
        zv(p),
        {
          animationId: this.root.animationId,
          measuredBox: m,
          layoutBox: p,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: f } = this.options;
      if (!f) return Wt();
      const m = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Cv))) {
        const { scroll: y } = this.root;
        y && (ui(m.x, y.offset.x), ui(m.y, y.offset.y));
      }
      return m;
    }
    removeElementScroll(f) {
      const m = Wt();
      if ((Ze(m, f), this.scroll?.wasRoot)) return m;
      for (let p = 0; p < this.path.length; p++) {
        const y = this.path[p],
          { scroll: v, options: b } = y;
        y !== this.root &&
          v &&
          b.layoutScroll &&
          (v.wasRoot && Ze(m, f), ui(m.x, v.offset.x), ui(m.y, v.offset.y));
      }
      return m;
    }
    applyTransform(f, m = !1) {
      const p = Wt();
      Ze(p, f);
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        !m &&
          v.options.layoutScroll &&
          v.scroll &&
          v !== v.root &&
          ri(p, { x: -v.scroll.offset.x, y: -v.scroll.offset.y }),
          ga(v.latestValues) && ri(p, v.latestValues);
      }
      return ga(this.latestValues) && ri(p, this.latestValues), p;
    }
    removeTransform(f) {
      const m = Wt();
      Ze(m, f);
      for (let p = 0; p < this.path.length; p++) {
        const y = this.path[p];
        if (!y.instance || !ga(y.latestValues)) continue;
        Ec(y.latestValues) && y.updateSnapshot();
        const v = Wt(),
          b = y.measurePageBox();
        Ze(v, b),
          sm(m, y.latestValues, y.snapshot ? y.snapshot.layoutBox : void 0, v);
      }
      return ga(this.latestValues) && sm(m, this.latestValues), m;
    }
    setTargetDelta(f) {
      (this.targetDelta = f),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(f) {
      this.options = {
        ...this.options,
        ...f,
        crossfade: f.crossfade !== void 0 ? f.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== le.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      const m = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty),
        this.isSharedProjectionDirty ||
        (this.isSharedProjectionDirty = m.isSharedProjectionDirty);
      const p = !!this.resumingFrom || this !== m;
      if (
        !(
          f ||
          (p && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: v, layoutId: b } = this.options;
      if (!this.layout || !(v || b)) return;
      this.resolvedRelativeTargetAt = le.timestamp;
      const S = this.getClosestProjectingParent();
      S &&
        this.linkedParentVersion !== S.layoutVersion &&
        !S.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
        !this.relativeTarget &&
        (S && S.layout
          ? this.createRelativeTarget(
            S,
            this.layout.layoutBox,
            S.layout.layoutBox
          )
          : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
        (this.target ||
          ((this.target = Wt()), (this.targetWithTransforms = Wt())),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              $5(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
              ? (this.resumingFrom
                ? (this.target = this.applyTransform(this.layout.layoutBox))
                : Ze(this.target, this.layout.layoutBox),
                K2(this.target, this.targetDelta))
              : Ze(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
          ((this.attemptToResolveRelativeTarget = !1),
            S &&
              !!S.resumingFrom == !!this.resumingFrom &&
              !S.options.layoutScroll &&
              S.target &&
              this.animationProgress !== 1
              ? this.createRelativeTarget(S, this.target, S.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Ec(this.parent.latestValues) ||
          Q2(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(f, m, p) {
      (this.relativeParent = f),
        (this.linkedParentVersion = f.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Wt()),
        (this.relativeTargetOrigin = Wt()),
        io(this.relativeTargetOrigin, m, p),
        Ze(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const f = this.getLead(),
        m = !!this.resumingFrom || this !== f;
      let p = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1),
          m &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (p = !1),
          this.resolvedRelativeTargetAt === le.timestamp && (p = !1),
          p)
      )
        return;
      const { layout: y, layoutId: v } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
          this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
          !this.layout || !(y || v))
      )
        return;
      Ze(this.layoutCorrected, this.layout.layoutBox);
      const b = this.treeScale.x,
        S = this.treeScale.y;
      D5(this.layoutCorrected, this.treeScale, this.path, m),
        f.layout &&
        !f.target &&
        (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
        ((f.target = f.layout.layoutBox), (f.targetWithTransforms = Wt()));
      const { target: _ } = f;
      if (!_) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (tm(this.prevProjectionDelta.x, this.projectionDelta.x),
          tm(this.prevProjectionDelta.y, this.projectionDelta.y)),
        pl(this.projectionDelta, this.layoutCorrected, _, this.latestValues),
        (this.treeScale.x !== b ||
          this.treeScale.y !== S ||
          !fm(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !fm(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
        ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", _));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      if ((this.options.visualElement?.scheduleRender(), f)) {
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = oi()),
        (this.projectionDelta = oi()),
        (this.projectionDeltaWithTransform = oi());
    }
    setAnimationOrigin(f, m = !1) {
      const p = this.snapshot,
        y = p ? p.latestValues : {},
        v = { ...this.latestValues },
        b = oi();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !m);
      const S = Wt(),
        _ = p ? p.source : void 0,
        w = this.layout ? this.layout.source : void 0,
        B = _ !== w,
        H = this.getStack(),
        Y = !H || H.members.length <= 1,
        G = !!(B && !Y && this.options.crossfade === !0 && !this.path.some(_v));
      this.animationProgress = 0;
      let V;
      (this.mixTargetDelta = (X) => {
        const k = X / 1e3;
        vm(b.x, f.x, k),
          vm(b.y, f.y, k),
          this.setTargetDelta(b),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.layout &&
          this.relativeParent &&
          this.relativeParent.layout &&
          (io(S, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            Mv(this.relativeTarget, this.relativeTargetOrigin, S, k),
            V && nv(this.relativeTarget, V) && (this.isProjectionDirty = !1),
            V || (V = Wt()),
            Ze(V, this.relativeTarget)),
          B &&
          ((this.animationValues = v), lv(v, y, this.latestValues, k, G, Y)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = k);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
        (Jn(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = Rt.update(() => {
          ($s.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = fi(0)),
            (this.currentAnimation = uv(this.motionValue, [0, 1e3], {
              ...f,
              velocity: 0,
              isSync: !0,
              onUpdate: (m) => {
                this.mixTargetDelta(m), f.onUpdate && f.onUpdate(m);
              },
              onStop: () => { },
              onComplete: () => {
                f.onComplete && f.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
            (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
          (this.resumingFrom.preserveOpacity = void 0));
      const f = this.getStack();
      f && f.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
          void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(dv),
          this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let {
        targetWithTransforms: m,
        target: p,
        layout: y,
        latestValues: v,
      } = f;
      if (!(!m || !p || !y)) {
        if (
          this !== f &&
          this.layout &&
          y &&
          rp(this.options.animationType, this.layout.layoutBox, y.layoutBox)
        ) {
          p = this.target || Wt();
          const b = fe(this.layout.layoutBox.x);
          (p.x.min = f.target.x.min), (p.x.max = p.x.min + b);
          const S = fe(this.layout.layoutBox.y);
          (p.y.min = f.target.y.min), (p.y.max = p.y.min + S);
        }
        Ze(m, p),
          ri(m, v),
          pl(this.projectionDeltaWithTransform, this.layoutCorrected, m, v);
      }
    }
    registerSharedNode(f, m) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new hv()),
        this.sharedNodes.get(f).add(m);
      const y = m.options.initialPromotionConfig;
      m.promote({
        transition: y ? y.transition : void 0,
        preserveFollowOpacity:
          y && y.shouldPreserveFollowOpacity
            ? y.shouldPreserveFollowOpacity(m)
            : void 0,
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f) return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: m, preserveFollowOpacity: p } = {}) {
      const y = this.getStack();
      y && y.promote(this, p),
        f && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        m && this.setOptions({ transition: m });
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f) return;
      let m = !1;
      const { latestValues: p } = f;
      if (
        ((p.z ||
          p.rotate ||
          p.rotateX ||
          p.rotateY ||
          p.rotateZ ||
          p.skewX ||
          p.skewY) &&
          (m = !0),
          !m)
      )
        return;
      const y = {};
      p.z && Wr("z", f, y, this.animationValues);
      for (let v = 0; v < Pr.length; v++)
        Wr(`rotate${Pr[v]}`, f, y, this.animationValues),
          Wr(`skew${Pr[v]}`, f, y, this.animationValues);
      f.render();
      for (const v in y)
        f.setStaticValue(v, y[v]),
          this.animationValues && (this.animationValues[v] = y[v]);
      f.scheduleRender();
    }
    applyProjectionStyles(f, m) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        f.visibility = "hidden";
        return;
      }
      const p = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (f.visibility = ""),
          (f.opacity = ""),
          (f.pointerEvents = Ws(m?.pointerEvents) || ""),
          (f.transform = p ? p(this.latestValues, "") : "none");
        return;
      }
      const y = this.getLead();
      if (!this.projectionDelta || !this.layout || !y.target) {
        this.options.layoutId &&
          ((f.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
            (f.pointerEvents = Ws(m?.pointerEvents) || "")),
          this.hasProjected &&
          !ga(this.latestValues) &&
          ((f.transform = p ? p({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      f.visibility = "";
      const v = y.animationValues || y.latestValues;
      this.applyTransformsToTarget();
      let b = av(this.projectionDeltaWithTransform, this.treeScale, v);
      p && (b = p(v, b)), (f.transform = b);
      const { x: S, y: _ } = this.projectionDelta;
      (f.transformOrigin = `${S.origin * 100}% ${_.origin * 100}% 0`),
        y.animationValues
          ? (f.opacity =
            y === this
              ? v.opacity ?? this.latestValues.opacity ?? 1
              : this.preserveOpacity
                ? this.latestValues.opacity
                : v.opacityExit)
          : (f.opacity =
            y === this
              ? v.opacity !== void 0
                ? v.opacity
                : ""
              : v.opacityExit !== void 0
                ? v.opacityExit
                : 0);
      for (const w in _c) {
        if (v[w] === void 0) continue;
        const { correct: B, applyTo: H, isCSSVariable: Y } = _c[w],
          G = b === "none" ? v[w] : B(v[w], y);
        if (H) {
          const V = H.length;
          for (let X = 0; X < V; X++) f[H[X]] = G;
        } else
          Y ? (this.options.visualElement.renderState.vars[w] = G) : (f[w] = G);
      }
      this.options.layoutId &&
        (f.pointerEvents = y === this ? Ws(m?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()),
        this.root.nodes.forEach(pm),
        this.root.sharedNodes.clear();
    }
  };
}
function pv(a) {
  a.updateLayout();
}
function yv(a) {
  const i = a.resumeFrom?.snapshot || a.snapshot;
  if (a.isLead() && a.layout && i && a.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: u } = a.layout,
      { animationType: c } = a.options,
      d = i.source !== a.layout.source;
    c === "size"
      ? Ye((v) => {
        const b = d ? i.measuredBox[v] : i.layoutBox[v],
          S = fe(b);
        (b.min = o[v].min), (b.max = b.min + S);
      })
      : rp(c, i.layoutBox, o) &&
      Ye((v) => {
        const b = d ? i.measuredBox[v] : i.layoutBox[v],
          S = fe(o[v]);
        (b.max = b.min + S),
          a.relativeTarget &&
          !a.currentAnimation &&
          ((a.isProjectionDirty = !0),
            (a.relativeTarget[v].max = a.relativeTarget[v].min + S));
      });
    const f = oi();
    pl(f, o, i.layoutBox);
    const m = oi();
    d ? pl(m, a.applyTransform(u, !0), i.measuredBox) : pl(m, o, i.layoutBox);
    const p = !ap(f);
    let y = !1;
    if (!a.resumeFrom) {
      const v = a.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: b, layout: S } = v;
        if (b && S) {
          const _ = Wt();
          io(_, i.layoutBox, b.layoutBox);
          const w = Wt();
          io(w, o, S.layoutBox),
            ip(_, w) || (y = !0),
            v.options.layoutRoot &&
            ((a.relativeTarget = w),
              (a.relativeTargetOrigin = _),
              (a.relativeParent = v));
        }
      }
    }
    a.notifyListeners("didUpdate", {
      layout: o,
      snapshot: i,
      delta: m,
      layoutDelta: f,
      hasLayoutChanged: p,
      hasRelativeLayoutChanged: y,
    });
  } else if (a.isLead()) {
    const { onExitComplete: o } = a.options;
    o && o();
  }
  a.options.transition = void 0;
}
function gv(a) {
  a.parent &&
    (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty),
      a.isSharedProjectionDirty ||
      (a.isSharedProjectionDirty = !!(
        a.isProjectionDirty ||
        a.parent.isProjectionDirty ||
        a.parent.isSharedProjectionDirty
      )),
      a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty));
}
function vv(a) {
  a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1;
}
function bv(a) {
  a.clearSnapshot();
}
function pm(a) {
  a.clearMeasurements();
}
function ym(a) {
  a.isLayoutDirty = !1;
}
function Sv(a) {
  const { visualElement: i } = a.options;
  i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"),
    a.resetTransform();
}
function gm(a) {
  a.finishAnimation(),
    (a.targetDelta = a.relativeTarget = a.target = void 0),
    (a.isProjectionDirty = !0);
}
function xv(a) {
  a.resolveTargetDelta();
}
function Tv(a) {
  a.calcProjection();
}
function Av(a) {
  a.resetSkewAndRotation();
}
function Ev(a) {
  a.removeLeadSnapshot();
}
function vm(a, i, o) {
  (a.translate = jt(i.translate, 0, o)),
    (a.scale = jt(i.scale, 1, o)),
    (a.origin = i.origin),
    (a.originPoint = i.originPoint);
}
function bm(a, i, o, u) {
  (a.min = jt(i.min, o.min, u)), (a.max = jt(i.max, o.max, u));
}
function Mv(a, i, o, u) {
  bm(a.x, i.x, o.x, u), bm(a.y, i.y, o.y, u);
}
function _v(a) {
  return a.animationValues && a.animationValues.opacityExit !== void 0;
}
const Dv = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Sm = (a) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(a),
  xm = Sm("applewebkit/") && !Sm("chrome/") ? Math.round : Ge;
function Tm(a) {
  (a.min = xm(a.min)), (a.max = xm(a.max));
}
function zv(a) {
  Tm(a.x), Tm(a.y);
}
function rp(a, i, o) {
  return (
    a === "position" || (a === "preserve-aspect" && !W5(cm(i), cm(o), 0.2))
  );
}
function Cv(a) {
  return a !== a.root && a.scroll?.wasRoot;
}
const wv = up({
  attachResizeListener: (a, i) => Tl(a, "resize", i),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
  }),
  checkIsScrollRoot: () => !0,
}),
  $r = { current: void 0 },
  cp = up({
    measureScroll: (a) => ({ x: a.scrollLeft, y: a.scrollTop }),
    defaultParent: () => {
      if (!$r.current) {
        const a = new wv({});
        a.mount(window), a.setOptions({ layoutScroll: !0 }), ($r.current = a);
      }
      return $r.current;
    },
    resetTransform: (a, i) => {
      a.style.transform = i !== void 0 ? i : "none";
    },
    checkIsScrollRoot: (a) => window.getComputedStyle(a).position === "fixed",
  }),
  of = J.createContext({
    transformPagePoint: (a) => a,
    isStatic: !1,
    reducedMotion: "never",
  });
function Am(a, i) {
  if (typeof a == "function") return a(i);
  a != null && (a.current = i);
}
function Ov(...a) {
  return (i) => {
    let o = !1;
    const u = a.map((c) => {
      const d = Am(c, i);
      return !o && typeof d == "function" && (o = !0), d;
    });
    if (o)
      return () => {
        for (let c = 0; c < u.length; c++) {
          const d = u[c];
          typeof d == "function" ? d() : Am(a[c], null);
        }
      };
  };
}
function Rv(...a) {
  return J.useCallback(Ov(...a), a);
}
class Nv extends J.Component {
  getSnapshotBeforeUpdate(i) {
    const o = this.props.childRef.current;
    if (o && i.isPresent && !this.props.isPresent) {
      const u = o.offsetParent,
        c = (Tc(u) && u.offsetWidth) || 0,
        d = (Tc(u) && u.offsetHeight) || 0,
        f = this.props.sizeRef.current;
      (f.height = o.offsetHeight || 0),
        (f.width = o.offsetWidth || 0),
        (f.top = o.offsetTop),
        (f.left = o.offsetLeft),
        (f.right = c - f.width - f.left),
        (f.bottom = d - f.height - f.top);
    }
    return null;
  }
  componentDidUpdate() { }
  render() {
    return this.props.children;
  }
}
function jv({ children: a, isPresent: i, anchorX: o, anchorY: u, root: c }) {
  const d = J.useId(),
    f = J.useRef(null),
    m = J.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: p } = J.useContext(of),
    y = a.props?.ref ?? a?.ref,
    v = Rv(f, y);
  return (
    J.useInsertionEffect(() => {
      const {
        width: b,
        height: S,
        top: _,
        left: w,
        right: B,
        bottom: H,
      } = m.current;
      if (i || !f.current || !b || !S) return;
      const Y = o === "left" ? `left: ${w}` : `right: ${B}`,
        G = u === "bottom" ? `bottom: ${H}` : `top: ${_}`;
      f.current.dataset.motionPopId = d;
      const V = document.createElement("style");
      p && (V.nonce = p);
      const X = c ?? document.head;
      return (
        X.appendChild(V),
        V.sheet &&
        V.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${b}px !important;
            height: ${S}px !important;
            ${Y}px !important;
            ${G}px !important;
          }
        `),
        () => {
          X.contains(V) && X.removeChild(V);
        }
      );
    }, [i]),
    E.jsx(Nv, {
      isPresent: i,
      childRef: f,
      sizeRef: m,
      children: J.cloneElement(a, { ref: v }),
    })
  );
}
const Vv = ({
  children: a,
  initial: i,
  isPresent: o,
  onExitComplete: u,
  custom: c,
  presenceAffectsLayout: d,
  mode: f,
  anchorX: m,
  anchorY: p,
  root: y,
}) => {
  const v = ro(Bv),
    b = J.useId();
  let S = !0,
    _ = J.useMemo(
      () => (
        (S = !1),
        {
          id: b,
          initial: i,
          isPresent: o,
          custom: c,
          onExitComplete: (w) => {
            v.set(w, !0);
            for (const B of v.values()) if (!B) return;
            u && u();
          },
          register: (w) => (v.set(w, !1), () => v.delete(w)),
        }
      ),
      [o, v, u]
    );
  return (
    d && S && (_ = { ..._ }),
    J.useMemo(() => {
      v.forEach((w, B) => v.set(B, !1));
    }, [o]),
    J.useEffect(() => {
      !o && !v.size && u && u();
    }, [o]),
    f === "popLayout" &&
    (a = E.jsx(jv, {
      isPresent: o,
      anchorX: m,
      anchorY: p,
      root: y,
      children: a,
    })),
    E.jsx(co.Provider, { value: _, children: a })
  );
};
function Bv() {
  return new Map();
}
function fp(a = !0) {
  const i = J.useContext(co);
  if (i === null) return [!0, null];
  const { isPresent: o, onExitComplete: u, register: c } = i,
    d = J.useId();
  J.useEffect(() => {
    if (a) return c(d);
  }, [a]);
  const f = J.useCallback(() => a && u && u(d), [d, u, a]);
  return !o && u ? [!1, f] : [!0];
}
const ks = (a) => a.key || "";
function Em(a) {
  const i = [];
  return (
    J.Children.forEach(a, (o) => {
      J.isValidElement(o) && i.push(o);
    }),
    i
  );
}
const hp = ({
  children: a,
  custom: i,
  initial: o = !0,
  onExitComplete: u,
  presenceAffectsLayout: c = !0,
  mode: d = "sync",
  propagate: f = !1,
  anchorX: m = "left",
  anchorY: p = "top",
  root: y,
}) => {
  const [v, b] = fp(f),
    S = J.useMemo(() => Em(a), [a]),
    _ = f && !v ? [] : S.map(ks),
    w = J.useRef(!0),
    B = J.useRef(S),
    H = ro(() => new Map()),
    Y = J.useRef(new Set()),
    [G, V] = J.useState(S),
    [X, k] = J.useState(S);
  Oc(() => {
    (w.current = !1), (B.current = S);
    for (let Q = 0; Q < X.length; Q++) {
      const et = ks(X[Q]);
      _.includes(et)
        ? (H.delete(et), Y.current.delete(et))
        : H.get(et) !== !0 && H.set(et, !1);
    }
  }, [X, _.length, _.join("-")]);
  const P = [];
  if (S !== G) {
    let Q = [...S];
    for (let et = 0; et < X.length; et++) {
      const ft = X[et],
        At = ks(ft);
      _.includes(At) || (Q.splice(et, 0, ft), P.push(ft));
    }
    return d === "wait" && P.length && (Q = P), k(Em(Q)), V(S), null;
  }
  const { forceRender: K } = J.useContext(wc);
  return E.jsx(E.Fragment, {
    children: X.map((Q) => {
      const et = ks(Q),
        ft = f && !v ? !1 : S === X || _.includes(et),
        At = () => {
          if (Y.current.has(et)) return;
          if ((Y.current.add(et), H.has(et))) H.set(et, !0);
          else return;
          let xt = !0;
          H.forEach((Xt) => {
            Xt || (xt = !1);
          }),
            xt && (K?.(), k(B.current), f && b?.(), u && u());
        };
      return E.jsx(
        Vv,
        {
          isPresent: ft,
          initial: !w.current || o ? void 0 : !1,
          custom: i,
          presenceAffectsLayout: c,
          mode: d,
          root: y,
          onExitComplete: ft ? void 0 : At,
          anchorX: m,
          anchorY: p,
          children: Q,
        },
        et
      );
    }),
  });
},
  dp = J.createContext({ strict: !1 }),
  Mm = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let _m = !1;
function Uv() {
  if (_m) return;
  const a = {};
  for (const i in Mm) a[i] = { isEnabled: (o) => Mm[i].some((u) => !!o[u]) };
  q2(a), (_m = !0);
}
function mp() {
  return Uv(), A5();
}
function Lv(a) {
  const i = mp();
  for (const o in a) i[o] = { ...i[o], ...a[o] };
  q2(i);
}
const Hv = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function lo(a) {
  return (
    a.startsWith("while") ||
    (a.startsWith("drag") && a !== "draggable") ||
    a.startsWith("layout") ||
    a.startsWith("onTap") ||
    a.startsWith("onPan") ||
    a.startsWith("onLayout") ||
    Hv.has(a)
  );
}
let pp = (a) => !lo(a);
function Yv(a) {
  typeof a == "function" && (pp = (i) => (i.startsWith("on") ? !lo(i) : a(i)));
}
try {
  Yv(require("@emotion/is-prop-valid").default);
} catch { }
function qv(a, i, o) {
  const u = {};
  for (const c in a)
    (c === "values" && typeof a.values == "object") ||
      ((pp(c) ||
        (o === !0 && lo(c)) ||
        (!i && !lo(c)) ||
        (a.draggable && c.startsWith("onDrag"))) &&
        (u[c] = a[c]));
  return u;
}
const mo = J.createContext({});
function Gv(a, i) {
  if (ho(a)) {
    const { initial: o, animate: u } = a;
    return {
      initial: o === !1 || xl(o) ? o : void 0,
      animate: xl(u) ? u : void 0,
    };
  }
  return a.inherit !== !1 ? i : {};
}
function Xv(a) {
  const { initial: i, animate: o } = Gv(a, J.useContext(mo));
  return J.useMemo(() => ({ initial: i, animate: o }), [Dm(i), Dm(o)]);
}
function Dm(a) {
  return Array.isArray(a) ? a.join(" ") : a;
}
const uf = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function yp(a, i, o) {
  for (const u in i) !oe(i[u]) && !J2(u, o) && (a[u] = i[u]);
}
function Qv({ transformTemplate: a }, i) {
  return J.useMemo(() => {
    const o = uf();
    return lf(o, i, a), Object.assign({}, o.vars, o.style);
  }, [i]);
}
function Kv(a, i) {
  const o = a.style || {},
    u = {};
  return yp(u, o, a), Object.assign(u, Qv(a, i)), u;
}
function Zv(a, i) {
  const o = {},
    u = Kv(a, i);
  return (
    a.drag &&
    a.dragListener !== !1 &&
    ((o.draggable = !1),
      (u.userSelect = u.WebkitUserSelect = u.WebkitTouchCallout = "none"),
      (u.touchAction =
        a.drag === !0 ? "none" : `pan-${a.drag === "x" ? "y" : "x"}`)),
    a.tabIndex === void 0 &&
    (a.onTap || a.onTapStart || a.whileTap) &&
    (o.tabIndex = 0),
    (o.style = u),
    o
  );
}
const gp = () => ({ ...uf(), attrs: {} });
function kv(a, i, o, u) {
  const c = J.useMemo(() => {
    const d = gp();
    return (
      F2(d, i, W2(u), a.transformTemplate, a.style),
      { ...d.attrs, style: { ...d.style } }
    );
  }, [i]);
  if (a.style) {
    const d = {};
    yp(d, a.style, a), (c.style = { ...d, ...c.style });
  }
  return c;
}
const Jv = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function rf(a) {
  return typeof a != "string" || a.includes("-")
    ? !1
    : !!(Jv.indexOf(a) > -1 || /[A-Z]/u.test(a));
}
function Fv(a, i, o, { latestValues: u }, c, d = !1, f) {
  const p = (f ?? rf(a) ? kv : Zv)(i, u, c, a),
    y = qv(i, typeof a == "string", d),
    v = a !== J.Fragment ? { ...y, ...p, ref: o } : {},
    { children: b } = i,
    S = J.useMemo(() => (oe(b) ? b.get() : b), [b]);
  return J.createElement(a, { ...v, children: S });
}
function Pv({ scrapeMotionValuesFromProps: a, createRenderState: i }, o, u, c) {
  return { latestValues: Wv(o, u, c, a), renderState: i() };
}
function Wv(a, i, o, u) {
  const c = {},
    d = u(a, {});
  for (const S in d) c[S] = Ws(d[S]);
  let { initial: f, animate: m } = a;
  const p = ho(a),
    y = Y2(a);
  i &&
    y &&
    !p &&
    a.inherit !== !1 &&
    (f === void 0 && (f = i.initial), m === void 0 && (m = i.animate));
  let v = o ? o.initial === !1 : !1;
  v = v || f === !1;
  const b = v ? m : f;
  if (b && typeof b != "boolean" && !fo(b)) {
    const S = Array.isArray(b) ? b : [b];
    for (let _ = 0; _ < S.length; _++) {
      const w = Pc(a, S[_]);
      if (w) {
        const { transitionEnd: B, transition: H, ...Y } = w;
        for (const G in Y) {
          let V = Y[G];
          if (Array.isArray(V)) {
            const X = v ? V.length - 1 : 0;
            V = V[X];
          }
          V !== null && (c[G] = V);
        }
        for (const G in B) c[G] = B[G];
      }
    }
  }
  return c;
}
const vp = (a) => (i, o) => {
  const u = J.useContext(mo),
    c = J.useContext(co),
    d = () => Pv(a, i, u, c);
  return o ? d() : ro(d);
},
  $v = vp({ scrapeMotionValuesFromProps: sf, createRenderState: uf }),
  Iv = vp({ scrapeMotionValuesFromProps: $2, createRenderState: gp }),
  t6 = Symbol.for("motionComponentSymbol");
function e6(a, i, o) {
  const u = J.useRef(o);
  J.useInsertionEffect(() => {
    u.current = o;
  });
  const c = J.useRef(null);
  return J.useCallback(
    (d) => {
      d && a.onMount?.(d), i && (d ? i.mount(d) : i.unmount());
      const f = u.current;
      if (typeof f == "function")
        if (d) {
          const m = f(d);
          typeof m == "function" && (c.current = m);
        } else c.current ? (c.current(), (c.current = null)) : f(d);
      else f && (f.current = d);
    },
    [i]
  );
}
const bp = J.createContext({});
function hl(a) {
  return (
    a &&
    typeof a == "object" &&
    Object.prototype.hasOwnProperty.call(a, "current")
  );
}
function n6(a, i, o, u, c, d) {
  const { visualElement: f } = J.useContext(mo),
    m = J.useContext(dp),
    p = J.useContext(co),
    y = J.useContext(of).reducedMotion,
    v = J.useRef(null),
    b = J.useRef(!1);
  (u = u || m.renderer),
    !v.current &&
    u &&
    ((v.current = u(a, {
      visualState: i,
      parent: f,
      props: o,
      presenceContext: p,
      blockInitialAnimation: p ? p.initial === !1 : !1,
      reducedMotionConfig: y,
      isSVG: d,
    })),
      b.current && v.current && (v.current.manuallyAnimateOnMount = !0));
  const S = v.current,
    _ = J.useContext(bp);
  S &&
    !S.projection &&
    c &&
    (S.type === "html" || S.type === "svg") &&
    a6(v.current, o, c, _);
  const w = J.useRef(!1);
  J.useInsertionEffect(() => {
    S && w.current && S.update(o, p);
  });
  const B = o[M2],
    H = J.useRef(
      !!B &&
      !window.MotionHandoffIsComplete?.(B) &&
      window.MotionHasOptimisedAnimation?.(B)
    );
  return (
    Oc(() => {
      (b.current = !0),
        S &&
        ((w.current = !0),
          (window.MotionIsMounted = !0),
          S.updateFeatures(),
          S.scheduleRenderMicrotask(),
          H.current && S.animationState && S.animationState.animateChanges());
    }),
    J.useEffect(() => {
      S &&
        (!H.current && S.animationState && S.animationState.animateChanges(),
          H.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(B);
          }),
            (H.current = !1)),
          (S.enteringChildren = void 0));
    }),
    S
  );
}
function a6(a, i, o, u) {
  const {
    layoutId: c,
    layout: d,
    drag: f,
    dragConstraints: m,
    layoutScroll: p,
    layoutRoot: y,
    layoutCrossfade: v,
  } = i;
  (a.projection = new o(
    a.latestValues,
    i["data-framer-portal-id"] ? void 0 : Sp(a.parent)
  )),
    a.projection.setOptions({
      layoutId: c,
      layout: d,
      alwaysMeasureLayout: !!f || (m && hl(m)),
      visualElement: a,
      animationType: typeof d == "string" ? d : "both",
      initialPromotionConfig: u,
      crossfade: v,
      layoutScroll: p,
      layoutRoot: y,
    });
}
function Sp(a) {
  if (a) return a.options.allowProjection !== !1 ? a.projection : Sp(a.parent);
}
function Ir(a, { forwardMotionProps: i = !1, type: o } = {}, u, c) {
  u && Lv(u);
  const d = o ? o === "svg" : rf(a),
    f = d ? Iv : $v;
  function m(y, v) {
    let b;
    const S = { ...J.useContext(of), ...y, layoutId: i6(y) },
      { isStatic: _ } = S,
      w = Xv(y),
      B = f(y, _);
    if (!_ && Gm) {
      l6();
      const H = s6(S);
      (b = H.MeasureLayout),
        (w.visualElement = n6(a, B, S, c, H.ProjectionNode, d));
    }
    return E.jsxs(mo.Provider, {
      value: w,
      children: [
        b && w.visualElement
          ? E.jsx(b, { visualElement: w.visualElement, ...S })
          : null,
        Fv(a, y, e6(B, w.visualElement, v), B, _, i, d),
      ],
    });
  }
  m.displayName = `motion.${typeof a == "string" ? a : `create(${a.displayName ?? a.name ?? ""})`
    }`;
  const p = J.forwardRef(m);
  return (p[t6] = a), p;
}
function i6({ layoutId: a }) {
  const i = J.useContext(wc).id;
  return i && a !== void 0 ? i + "-" + a : a;
}
function l6(a, i) {
  J.useContext(dp).strict;
}
function s6(a) {
  const i = mp(),
    { drag: o, layout: u } = i;
  if (!o && !u) return {};
  const c = { ...o, ...u };
  return {
    MeasureLayout:
      o?.isEnabled(a) || u?.isEnabled(a) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode,
  };
}
function o6(a, i) {
  if (typeof Proxy > "u") return Ir;
  const o = new Map(),
    u = (d, f) => Ir(d, f, a, i),
    c = (d, f) => u(d, f);
  return new Proxy(c, {
    get: (d, f) =>
      f === "create"
        ? u
        : (o.has(f) || o.set(f, Ir(f, void 0, a, i)), o.get(f)),
  });
}
const u6 = (a, i) =>
  i.isSVG ?? rf(a)
    ? new Y5(i)
    : new j5(i, { allowProjection: a !== J.Fragment });
class r6 extends Pn {
  constructor(i) {
    super(i), i.animationState || (i.animationState = K5(i));
  }
  updateAnimationControlsSubscription() {
    const { animate: i } = this.node.getProps();
    fo(i) && (this.unmountControls = i.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: i } = this.node.getProps(),
      { animate: o } = this.node.prevProps || {};
    i !== o && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let c6 = 0;
class f6 extends Pn {
  constructor() {
    super(...arguments), (this.id = c6++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: i, onExitComplete: o } = this.node.presenceContext,
      { isPresent: u } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || i === u) return;
    const c = this.node.animationState.setActive("exit", !i);
    o &&
      !i &&
      c.then(() => {
        o(this.id);
      });
  }
  mount() {
    const { register: i, onExitComplete: o } = this.node.presenceContext || {};
    o && o(this.id), i && (this.unmount = i(this.id));
  }
  unmount() { }
}
const h6 = { animation: { Feature: r6 }, exit: { Feature: f6 } };
function _l(a) {
  return { point: { x: a.pageX, y: a.pageY } };
}
const d6 = (a) => (i) => ef(i) && a(i, _l(i));
function yl(a, i, o, u) {
  return Tl(a, i, d6(o), u);
}
const xp = ({ current: a }) => (a ? a.ownerDocument.defaultView : null),
  zm = (a, i) => Math.abs(a - i);
function m6(a, i) {
  const o = zm(a.x, i.x),
    u = zm(a.y, i.y);
  return Math.sqrt(o ** 2 + u ** 2);
}
const Cm = new Set(["auto", "scroll"]);
class Tp {
  constructor(
    i,
    o,
    {
      transformPagePoint: u,
      contextWindow: c = window,
      dragSnapToOrigin: d = !1,
      distanceThreshold: f = 3,
      element: m,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
        (this.lastMoveEvent = null),
        (this.lastMoveEventInfo = null),
        (this.handlers = {}),
        (this.contextWindow = window),
        (this.scrollPositions = new Map()),
        (this.removeScrollListeners = null),
        (this.onElementScroll = (_) => {
          this.handleScroll(_.target);
        }),
        (this.onWindowScroll = () => {
          this.handleScroll(window);
        }),
        (this.updatePoint = () => {
          if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
          const _ = ec(this.lastMoveEventInfo, this.history),
            w = this.startEvent !== null,
            B = m6(_.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
          if (!w && !B) return;
          const { point: H } = _,
            { timestamp: Y } = le;
          this.history.push({ ...H, timestamp: Y });
          const { onStart: G, onMove: V } = this.handlers;
          w ||
            (G && G(this.lastMoveEvent, _),
              (this.startEvent = this.lastMoveEvent)),
            V && V(this.lastMoveEvent, _);
        }),
        (this.handlePointerMove = (_, w) => {
          (this.lastMoveEvent = _),
            (this.lastMoveEventInfo = tc(w, this.transformPagePoint)),
            Rt.update(this.updatePoint, !0);
        }),
        (this.handlePointerUp = (_, w) => {
          this.end();
          const { onEnd: B, onSessionEnd: H, resumeAnimation: Y } = this.handlers;
          if (
            ((this.dragSnapToOrigin || !this.startEvent) && Y && Y(),
              !(this.lastMoveEvent && this.lastMoveEventInfo))
          )
            return;
          const G = ec(
            _.type === "pointercancel"
              ? this.lastMoveEventInfo
              : tc(w, this.transformPagePoint),
            this.history
          );
          this.startEvent && B && B(_, G), H && H(_, G);
        }),
        !ef(i))
    )
      return;
    (this.dragSnapToOrigin = d),
      (this.handlers = o),
      (this.transformPagePoint = u),
      (this.distanceThreshold = f),
      (this.contextWindow = c || window);
    const p = _l(i),
      y = tc(p, this.transformPagePoint),
      { point: v } = y,
      { timestamp: b } = le;
    this.history = [{ ...v, timestamp: b }];
    const { onSessionStart: S } = o;
    S && S(i, ec(y, this.history)),
      (this.removeListeners = Al(
        yl(this.contextWindow, "pointermove", this.handlePointerMove),
        yl(this.contextWindow, "pointerup", this.handlePointerUp),
        yl(this.contextWindow, "pointercancel", this.handlePointerUp)
      )),
      m && this.startScrollTracking(m);
  }
  startScrollTracking(i) {
    let o = i.parentElement;
    for (; o;) {
      const u = getComputedStyle(o);
      (Cm.has(u.overflowX) || Cm.has(u.overflowY)) &&
        this.scrollPositions.set(o, { x: o.scrollLeft, y: o.scrollTop }),
        (o = o.parentElement);
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, {
        capture: !0,
        passive: !0,
      }),
      window.addEventListener("scroll", this.onWindowScroll, { passive: !0 }),
      (this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll);
      });
  }
  handleScroll(i) {
    const o = this.scrollPositions.get(i);
    if (!o) return;
    const u = i === window,
      c = u
        ? { x: window.scrollX, y: window.scrollY }
        : { x: i.scrollLeft, y: i.scrollTop },
      d = { x: c.x - o.x, y: c.y - o.y };
    (d.x === 0 && d.y === 0) ||
      (u
        ? this.lastMoveEventInfo &&
        ((this.lastMoveEventInfo.point.x += d.x),
          (this.lastMoveEventInfo.point.y += d.y))
        : this.history.length > 0 &&
        ((this.history[0].x -= d.x), (this.history[0].y -= d.y)),
        this.scrollPositions.set(i, c),
        Rt.update(this.updatePoint, !0));
  }
  updateHandlers(i) {
    this.handlers = i;
  }
  end() {
    this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      Jn(this.updatePoint);
  }
}
function tc(a, i) {
  return i ? { point: i(a.point) } : a;
}
function wm(a, i) {
  return { x: a.x - i.x, y: a.y - i.y };
}
function ec({ point: a }, i) {
  return {
    point: a,
    delta: wm(a, Ap(i)),
    offset: wm(a, p6(i)),
    velocity: y6(i, 0.1),
  };
}
function p6(a) {
  return a[0];
}
function Ap(a) {
  return a[a.length - 1];
}
function y6(a, i) {
  if (a.length < 2) return { x: 0, y: 0 };
  let o = a.length - 1,
    u = null;
  const c = Ap(a);
  for (; o >= 0 && ((u = a[o]), !(c.timestamp - u.timestamp > bn(i)));) o--;
  if (!u) return { x: 0, y: 0 };
  const d = qe(c.timestamp - u.timestamp);
  if (d === 0) return { x: 0, y: 0 };
  const f = { x: (c.x - u.x) / d, y: (c.y - u.y) / d };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
function g6(a, { min: i, max: o }, u) {
  return (
    i !== void 0 && a < i
      ? (a = u ? jt(i, a, u.min) : Math.max(a, i))
      : o !== void 0 && a > o && (a = u ? jt(o, a, u.max) : Math.min(a, o)),
    a
  );
}
function Om(a, i, o) {
  return {
    min: i !== void 0 ? a.min + i : void 0,
    max: o !== void 0 ? a.max + o - (a.max - a.min) : void 0,
  };
}
function v6(a, { top: i, left: o, bottom: u, right: c }) {
  return { x: Om(a.x, o, c), y: Om(a.y, i, u) };
}
function Rm(a, i) {
  let o = i.min - a.min,
    u = i.max - a.max;
  return i.max - i.min < a.max - a.min && ([o, u] = [u, o]), { min: o, max: u };
}
function b6(a, i) {
  return { x: Rm(a.x, i.x), y: Rm(a.y, i.y) };
}
function S6(a, i) {
  let o = 0.5;
  const u = fe(a),
    c = fe(i);
  return (
    c > u
      ? (o = vl(i.min, i.max - u, a.min))
      : u > c && (o = vl(a.min, a.max - c, i.min)),
    Ie(0, 1, o)
  );
}
function x6(a, i) {
  const o = {};
  return (
    i.min !== void 0 && (o.min = i.min - a.min),
    i.max !== void 0 && (o.max = i.max - a.min),
    o
  );
}
const Dc = 0.35;
function T6(a = Dc) {
  return (
    a === !1 ? (a = 0) : a === !0 && (a = Dc),
    { x: Nm(a, "left", "right"), y: Nm(a, "top", "bottom") }
  );
}
function Nm(a, i, o) {
  return { min: jm(a, i), max: jm(a, o) };
}
function jm(a, i) {
  return typeof a == "number" ? a : a[i] || 0;
}
const A6 = new WeakMap();
class E6 {
  constructor(i) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Wt()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = i);
  }
  start(i, { snapToCursor: o = !1, distanceThreshold: u } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1) return;
    const d = (b) => {
      o
        ? (this.stopAnimation(), this.snapToCursor(_l(b).point))
        : this.pauseAnimation();
    },
      f = (b, S) => {
        this.stopAnimation();
        const { drag: _, dragPropagation: w, onDragStart: B } = this.getProps();
        if (
          _ &&
          !w &&
          (this.openDragLock && this.openDragLock(),
            (this.openDragLock = f5(_)),
            !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = b),
          (this.latestPanInfo = S),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
          ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Ye((Y) => {
            let G = this.getAxisMotionValue(Y).get() || 0;
            if ($e.test(G)) {
              const { projection: V } = this.visualElement;
              if (V && V.layout) {
                const X = V.layout.layoutBox[Y];
                X && (G = fe(X) * (parseFloat(G) / 100));
              }
            }
            this.originPoint[Y] = G;
          }),
          B && Rt.postRender(() => B(b, S)),
          bc(this.visualElement, "transform");
        const { animationState: H } = this.visualElement;
        H && H.setActive("whileDrag", !0);
      },
      m = (b, S) => {
        (this.latestPointerEvent = b), (this.latestPanInfo = S);
        const {
          dragPropagation: _,
          dragDirectionLock: w,
          onDirectionLock: B,
          onDrag: H,
        } = this.getProps();
        if (!_ && !this.openDragLock) return;
        const { offset: Y } = S;
        if (w && this.currentDirection === null) {
          (this.currentDirection = M6(Y)),
            this.currentDirection !== null && B && B(this.currentDirection);
          return;
        }
        this.updateAxis("x", S.point, Y),
          this.updateAxis("y", S.point, Y),
          this.visualElement.render(),
          H && H(b, S);
      },
      p = (b, S) => {
        (this.latestPointerEvent = b),
          (this.latestPanInfo = S),
          this.stop(b, S),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      y = () =>
        Ye(
          (b) =>
            this.getAnimationState(b) === "paused" &&
            this.getAxisMotionValue(b).animation?.play()
        ),
      { dragSnapToOrigin: v } = this.getProps();
    this.panSession = new Tp(
      i,
      {
        onSessionStart: d,
        onStart: f,
        onMove: m,
        onSessionEnd: p,
        resumeAnimation: y,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: v,
        distanceThreshold: u,
        contextWindow: xp(this.visualElement),
        element: this.visualElement.current,
      }
    );
  }
  stop(i, o) {
    const u = i || this.latestPointerEvent,
      c = o || this.latestPanInfo,
      d = this.isDragging;
    if ((this.cancel(), !d || !c || !u)) return;
    const { velocity: f } = c;
    this.startAnimation(f);
    const { onDragEnd: m } = this.getProps();
    m && Rt.postRender(() => m(u, c));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: i, animationState: o } = this.visualElement;
    i && (i.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: u } = this.getProps();
    !u &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      o && o.setActive("whileDrag", !1);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), (this.panSession = void 0);
  }
  updateAxis(i, o, u) {
    const { drag: c } = this.getProps();
    if (!u || !Js(i, c, this.currentDirection)) return;
    const d = this.getAxisMotionValue(i);
    let f = this.originPoint[i] + u[i];
    this.constraints &&
      this.constraints[i] &&
      (f = g6(f, this.constraints[i], this.elastic[i])),
      d.set(f);
  }
  resolveConstraints() {
    const { dragConstraints: i, dragElastic: o } = this.getProps(),
      u =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      c = this.constraints;
    i && hl(i)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : i && u
        ? (this.constraints = v6(u.layoutBox, i))
        : (this.constraints = !1),
      (this.elastic = T6(o)),
      c !== this.constraints &&
      u &&
      this.constraints &&
      !this.hasMutatedConstraints &&
      Ye((d) => {
        this.constraints !== !1 &&
          this.getAxisMotionValue(d) &&
          (this.constraints[d] = x6(u.layoutBox[d], this.constraints[d]));
      });
  }
  resolveRefConstraints() {
    const { dragConstraints: i, onMeasureDragConstraints: o } = this.getProps();
    if (!i || !hl(i)) return !1;
    const u = i.current,
      { projection: c } = this.visualElement;
    if (!c || !c.layout) return !1;
    const d = z5(u, c.root, this.visualElement.getTransformPagePoint());
    let f = b6(c.layout.layoutBox, d);
    if (o) {
      const m = o(M5(f));
      (this.hasMutatedConstraints = !!m), m && (f = X2(m));
    }
    return f;
  }
  startAnimation(i) {
    const {
      drag: o,
      dragMomentum: u,
      dragElastic: c,
      dragTransition: d,
      dragSnapToOrigin: f,
      onDragTransitionEnd: m,
    } = this.getProps(),
      p = this.constraints || {},
      y = Ye((v) => {
        if (!Js(v, o, this.currentDirection)) return;
        let b = (p && p[v]) || {};
        f && (b = { min: 0, max: 0 });
        const S = c ? 200 : 1e6,
          _ = c ? 40 : 1e7,
          w = {
            type: "inertia",
            velocity: u ? i[v] : 0,
            bounceStiffness: S,
            bounceDamping: _,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...d,
            ...b,
          };
        return this.startAxisValueAnimation(v, w);
      });
    return Promise.all(y).then(m);
  }
  startAxisValueAnimation(i, o) {
    const u = this.getAxisMotionValue(i);
    return (
      bc(this.visualElement, i), u.start(Fc(i, u, 0, o, this.visualElement, !1))
    );
  }
  stopAnimation() {
    Ye((i) => this.getAxisMotionValue(i).stop());
  }
  pauseAnimation() {
    Ye((i) => this.getAxisMotionValue(i).animation?.pause());
  }
  getAnimationState(i) {
    return this.getAxisMotionValue(i).animation?.state;
  }
  getAxisMotionValue(i) {
    const o = `_drag${i.toUpperCase()}`,
      u = this.visualElement.getProps(),
      c = u[o];
    return (
      c ||
      this.visualElement.getValue(i, (u.initial ? u.initial[i] : void 0) || 0)
    );
  }
  snapToCursor(i) {
    Ye((o) => {
      const { drag: u } = this.getProps();
      if (!Js(o, u, this.currentDirection)) return;
      const { projection: c } = this.visualElement,
        d = this.getAxisMotionValue(o);
      if (c && c.layout) {
        const { min: f, max: m } = c.layout.layoutBox[o],
          p = d.get() || 0;
        d.set(i[o] - jt(f, m, 0.5) + p);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: i, dragConstraints: o } = this.getProps(),
      { projection: u } = this.visualElement;
    if (!hl(o) || !u || !this.constraints) return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Ye((f) => {
      const m = this.getAxisMotionValue(f);
      if (m && this.constraints !== !1) {
        const p = m.get();
        c[f] = S6({ min: p, max: p }, this.constraints[f]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = d ? d({}, "") : "none"),
      u.root && u.root.updateScroll(),
      u.updateLayout(),
      this.resolveConstraints(),
      Ye((f) => {
        if (!Js(f, i, null)) return;
        const m = this.getAxisMotionValue(f),
          { min: p, max: y } = this.constraints[f];
        m.set(jt(p, y, c[f]));
      });
  }
  addListeners() {
    if (!this.visualElement.current) return;
    A6.set(this.visualElement, this);
    const i = this.visualElement.current,
      o = yl(i, "pointerdown", (p) => {
        const { drag: y, dragListener: v = !0 } = this.getProps(),
          b = p.target,
          S = b !== i && U2(b);
        y && v && !S && this.start(p);
      }),
      u = () => {
        const { dragConstraints: p } = this.getProps();
        hl(p) && p.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: c } = this.visualElement,
      d = c.addEventListener("measure", u);
    c && !c.layout && (c.root && c.root.updateScroll(), c.updateLayout()),
      Rt.read(u);
    const f = Tl(window, "resize", () => this.scalePositionWithinConstraints()),
      m = c.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: y }) => {
          this.isDragging &&
            y &&
            (Ye((v) => {
              const b = this.getAxisMotionValue(v);
              b &&
                ((this.originPoint[v] += p[v].translate),
                  b.set(b.get() + p[v].translate));
            }),
              this.visualElement.render());
        }
      );
    return () => {
      f(), o(), d(), m && m();
    };
  }
  getProps() {
    const i = this.visualElement.getProps(),
      {
        drag: o = !1,
        dragDirectionLock: u = !1,
        dragPropagation: c = !1,
        dragConstraints: d = !1,
        dragElastic: f = Dc,
        dragMomentum: m = !0,
      } = i;
    return {
      ...i,
      drag: o,
      dragDirectionLock: u,
      dragPropagation: c,
      dragConstraints: d,
      dragElastic: f,
      dragMomentum: m,
    };
  }
}
function Js(a, i, o) {
  return (i === !0 || i === a) && (o === null || o === a);
}
function M6(a, i = 10) {
  let o = null;
  return Math.abs(a.y) > i ? (o = "y") : Math.abs(a.x) > i && (o = "x"), o;
}
class _6 extends Pn {
  constructor(i) {
    super(i),
      (this.removeGroupControls = Ge),
      (this.removeListeners = Ge),
      (this.controls = new E6(i));
  }
  mount() {
    const { dragControls: i } = this.node.getProps();
    i && (this.removeGroupControls = i.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ge);
  }
  update() {
    const { dragControls: i } = this.node.getProps(),
      { dragControls: o } = this.node.prevProps || {};
    i !== o &&
      (this.removeGroupControls(),
        i && (this.removeGroupControls = i.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession();
  }
}
const Vm = (a) => (i, o) => {
  a && Rt.postRender(() => a(i, o));
};
class D6 extends Pn {
  constructor() {
    super(...arguments), (this.removePointerDownListener = Ge);
  }
  onPointerDown(i) {
    this.session = new Tp(i, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: xp(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: i,
      onPanStart: o,
      onPan: u,
      onPanEnd: c,
    } = this.node.getProps();
    return {
      onSessionStart: Vm(i),
      onStart: Vm(o),
      onMove: u,
      onEnd: (d, f) => {
        delete this.session, c && Rt.postRender(() => c(d, f));
      },
    };
  }
  mount() {
    this.removePointerDownListener = yl(this.node.current, "pointerdown", (i) =>
      this.onPointerDown(i)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let nc = !1;
class z6 extends J.Component {
  componentDidMount() {
    const {
      visualElement: i,
      layoutGroup: o,
      switchLayoutGroup: u,
      layoutId: c,
    } = this.props,
      { projection: d } = i;
    d &&
      (o.group && o.group.add(d),
        u && u.register && c && u.register(d),
        nc && d.root.didUpdate(),
        d.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        d.setOptions({
          ...d.options,
          layoutDependency: this.props.layoutDependency,
          onExitComplete: () => this.safeToRemove(),
        })),
      ($s.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(i) {
    const {
      layoutDependency: o,
      visualElement: u,
      drag: c,
      isPresent: d,
    } = this.props,
      { projection: f } = u;
    return (
      f &&
      ((f.isPresent = d),
        i.layoutDependency !== o &&
        f.setOptions({ ...f.options, layoutDependency: o }),
        (nc = !0),
        c || i.layoutDependency !== o || o === void 0 || i.isPresent !== d
          ? f.willUpdate()
          : this.safeToRemove(),
        i.isPresent !== d &&
        (d
          ? f.promote()
          : f.relegate() ||
          Rt.postRender(() => {
            const m = f.getStack();
            (!m || !m.members.length) && this.safeToRemove();
          }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: i } = this.props.visualElement;
    i &&
      (i.root.didUpdate(),
        tf.postRender(() => {
          !i.currentAnimation && i.isLead() && this.safeToRemove();
        }));
  }
  componentWillUnmount() {
    const {
      visualElement: i,
      layoutGroup: o,
      switchLayoutGroup: u,
    } = this.props,
      { projection: c } = i;
    (nc = !0),
      c &&
      (c.scheduleCheckAfterUnmount(),
        o && o.group && o.group.remove(c),
        u && u.deregister && u.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: i } = this.props;
    i && i();
  }
  render() {
    return null;
  }
}
function Ep(a) {
  const [i, o] = fp(),
    u = J.useContext(wc);
  return E.jsx(z6, {
    ...a,
    layoutGroup: u,
    switchLayoutGroup: J.useContext(bp),
    isPresent: i,
    safeToRemove: o,
  });
}
const C6 = {
  pan: { Feature: D6 },
  drag: { Feature: _6, ProjectionNode: cp, MeasureLayout: Ep },
};
function Bm(a, i, o) {
  const { props: u } = a;
  a.animationState &&
    u.whileHover &&
    a.animationState.setActive("whileHover", o === "Start");
  const c = "onHover" + o,
    d = u[c];
  d && Rt.postRender(() => d(i, _l(i)));
}
class w6 extends Pn {
  mount() {
    const { current: i } = this.node;
    i &&
      (this.unmount = h5(
        i,
        (o, u) => (Bm(this.node, u, "Start"), (c) => Bm(this.node, c, "End"))
      ));
  }
  unmount() { }
}
class O6 extends Pn {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let i = !1;
    try {
      i = this.node.current.matches(":focus-visible");
    } catch {
      i = !0;
    }
    !i ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
        (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
        (this.isActive = !1));
  }
  mount() {
    this.unmount = Al(
      Tl(this.node.current, "focus", () => this.onFocus()),
      Tl(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() { }
}
function Um(a, i, o) {
  const { props: u } = a;
  if (a.current instanceof HTMLButtonElement && a.current.disabled) return;
  a.animationState &&
    u.whileTap &&
    a.animationState.setActive("whileTap", o === "Start");
  const c = "onTap" + (o === "End" ? "" : o),
    d = u[c];
  d && Rt.postRender(() => d(i, _l(i)));
}
class R6 extends Pn {
  mount() {
    const { current: i } = this.node;
    i &&
      (this.unmount = p5(
        i,
        (o, u) => (
          Um(this.node, u, "Start"),
          (c, { success: d }) => Um(this.node, c, d ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget }
      ));
  }
  unmount() { }
}
const zc = new WeakMap(),
  ac = new WeakMap(),
  N6 = (a) => {
    const i = zc.get(a.target);
    i && i(a);
  },
  j6 = (a) => {
    a.forEach(N6);
  };
function V6({ root: a, ...i }) {
  const o = a || document;
  ac.has(o) || ac.set(o, {});
  const u = ac.get(o),
    c = JSON.stringify(i);
  return u[c] || (u[c] = new IntersectionObserver(j6, { root: a, ...i })), u[c];
}
function B6(a, i, o) {
  const u = V6(i);
  return (
    zc.set(a, o),
    u.observe(a),
    () => {
      zc.delete(a), u.unobserve(a);
    }
  );
}
const U6 = { some: 0, all: 1 };
class L6 extends Pn {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: i = {} } = this.node.getProps(),
      { root: o, margin: u, amount: c = "some", once: d } = i,
      f = {
        root: o ? o.current : void 0,
        rootMargin: u,
        threshold: typeof c == "number" ? c : U6[c],
      },
      m = (p) => {
        const { isIntersecting: y } = p;
        if (
          this.isInView === y ||
          ((this.isInView = y), d && !y && this.hasEnteredView)
        )
          return;
        y && (this.hasEnteredView = !0),
          this.node.animationState &&
          this.node.animationState.setActive("whileInView", y);
        const { onViewportEnter: v, onViewportLeave: b } = this.node.getProps(),
          S = y ? v : b;
        S && S(p);
      };
    return B6(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: i, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(H6(i, o)) && this.startObserver();
  }
  unmount() { }
}
function H6({ viewport: a = {} }, { viewport: i = {} } = {}) {
  return (o) => a[o] !== i[o];
}
const Y6 = {
  inView: { Feature: L6 },
  tap: { Feature: R6 },
  focus: { Feature: O6 },
  hover: { Feature: w6 },
},
  q6 = { layout: { ProjectionNode: cp, MeasureLayout: Ep } },
  G6 = { ...h6, ...Y6, ...C6, ...q6 },
  ct = o6(G6, u6);
function X6(a) {
  a.values.forEach((i) => i.stop());
}
function Cc(a, i) {
  [...i].reverse().forEach((u) => {
    const c = a.getVariant(u);
    c && Wc(a, c),
      a.variantChildren &&
      a.variantChildren.forEach((d) => {
        Cc(d, i);
      });
  });
}
function Q6(a, i) {
  if (Array.isArray(i)) return Cc(a, i);
  if (typeof i == "string") return Cc(a, [i]);
  Wc(a, i);
}
function K6() {
  const a = new Set(),
    i = {
      subscribe(o) {
        return (
          a.add(o),
          () => {
            a.delete(o);
          }
        );
      },
      start(o, u) {
        const c = [];
        return (
          a.forEach((d) => {
            c.push(z2(d, o, { transitionOverride: u }));
          }),
          Promise.all(c)
        );
      },
      set(o) {
        return a.forEach((u) => {
          Q6(u, o);
        });
      },
      stop() {
        a.forEach((o) => {
          X6(o);
        });
      },
      mount() {
        return () => {
          i.stop();
        };
      },
    };
  return i;
}
function Z6() {
  const a = ro(K6);
  return Oc(a.mount, []), a;
}
const ic = Z6;
var Mp = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0,
},
  Lm = Sa.createContext && Sa.createContext(Mp),
  k6 = ["attr", "size", "title"];
function J6(a, i) {
  if (a == null) return {};
  var o = F6(a, i),
    u,
    c;
  if (Object.getOwnPropertySymbols) {
    var d = Object.getOwnPropertySymbols(a);
    for (c = 0; c < d.length; c++)
      (u = d[c]),
        !(i.indexOf(u) >= 0) &&
        Object.prototype.propertyIsEnumerable.call(a, u) &&
        (o[u] = a[u]);
  }
  return o;
}
function F6(a, i) {
  if (a == null) return {};
  var o = {};
  for (var u in a)
    if (Object.prototype.hasOwnProperty.call(a, u)) {
      if (i.indexOf(u) >= 0) continue;
      o[u] = a[u];
    }
  return o;
}
function so() {
  return (
    (so = Object.assign
      ? Object.assign.bind()
      : function (a) {
        for (var i = 1; i < arguments.length; i++) {
          var o = arguments[i];
          for (var u in o)
            Object.prototype.hasOwnProperty.call(o, u) && (a[u] = o[u]);
        }
        return a;
      }),
    so.apply(this, arguments)
  );
}
function Hm(a, i) {
  var o = Object.keys(a);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(a);
    i &&
      (u = u.filter(function (c) {
        return Object.getOwnPropertyDescriptor(a, c).enumerable;
      })),
      o.push.apply(o, u);
  }
  return o;
}
function oo(a) {
  for (var i = 1; i < arguments.length; i++) {
    var o = arguments[i] != null ? arguments[i] : {};
    i % 2
      ? Hm(Object(o), !0).forEach(function (u) {
        P6(a, u, o[u]);
      })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(o))
        : Hm(Object(o)).forEach(function (u) {
          Object.defineProperty(a, u, Object.getOwnPropertyDescriptor(o, u));
        });
  }
  return a;
}
function P6(a, i, o) {
  return (
    (i = W6(i)),
    i in a
      ? Object.defineProperty(a, i, {
        value: o,
        enumerable: !0,
        configurable: !0,
        writable: !0,
      })
      : (a[i] = o),
    a
  );
}
function W6(a) {
  var i = $6(a, "string");
  return typeof i == "symbol" ? i : i + "";
}
function $6(a, i) {
  if (typeof a != "object" || !a) return a;
  var o = a[Symbol.toPrimitive];
  if (o !== void 0) {
    var u = o.call(a, i);
    if (typeof u != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (i === "string" ? String : Number)(a);
}
function _p(a) {
  return (
    a &&
    a.map((i, o) =>
      Sa.createElement(i.tag, oo({ key: o }, i.attr), _p(i.child))
    )
  );
}
function Vt(a) {
  return (i) =>
    Sa.createElement(I6, so({ attr: oo({}, a.attr) }, i), _p(a.child));
}
function I6(a) {
  var i = (o) => {
    var { attr: u, size: c, title: d } = a,
      f = J6(a, k6),
      m = c || o.size || "1em",
      p;
    return (
      o.className && (p = o.className),
      a.className && (p = (p ? p + " " : "") + a.className),
      Sa.createElement(
        "svg",
        so(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          o.attr,
          u,
          f,
          {
            className: p,
            style: oo(oo({ color: a.color || o.color }, o.style), a.style),
            height: m,
            width: m,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        d && Sa.createElement("title", null, d),
        a.children
      )
    );
  };
  return Lm !== void 0
    ? Sa.createElement(Lm.Consumer, null, (o) => i(o))
    : i(Mp);
}
function t8(a) {
  return Vt({
    attr: { viewBox: "0 0 496 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
        },
        child: [],
      },
    ],
  })(a);
}
function e8(a) {
  return Vt({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
        },
        child: [],
      },
    ],
  })(a);
}
function n8(a) {
  return Vt({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M511.988 288.9c-.478 17.43-15.217 31.1-32.653 31.1H424v16c0 21.864-4.882 42.584-13.6 61.145l60.228 60.228c12.496 12.497 12.496 32.758 0 45.255-12.498 12.497-32.759 12.496-45.256 0l-54.736-54.736C345.886 467.965 314.351 480 280 480V236c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v244c-34.351 0-65.886-12.035-90.636-32.108l-54.736 54.736c-12.498 12.497-32.759 12.496-45.256 0-12.496-12.497-12.496-32.758 0-45.255l60.228-60.228C92.882 378.584 88 357.864 88 336v-16H32.666C15.23 320 .491 306.33.013 288.9-.484 270.816 14.028 256 32 256h56v-58.745l-46.628-46.628c-12.496-12.497-12.496-32.758 0-45.255 12.498-12.497 32.758-12.497 45.256 0L141.255 160h229.489l54.627-54.627c12.498-12.497 32.758-12.497 45.256 0 12.496 12.497 12.496 32.758 0 45.255L424 197.255V256h56c17.972 0 32.484 14.816 31.988 32.9zM257 0c-61.856 0-112 50.144-112 112h224C369 50.144 318.856 0 257 0z",
        },
        child: [],
      },
    ],
  })(a);
}
function Ym(a) {
  return Vt({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z",
        },
        child: [],
      },
    ],
  })(a);
}
function a8(a) {
  return Vt({
    attr: { viewBox: "0 0 384 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M181.9 256.1c-5-16-4.9-46.9-2-46.9 8.4 0 7.6 36.9 2 46.9zm-1.7 47.2c-7.7 20.2-17.3 43.3-28.4 62.7 18.3-7 39-17.2 62.9-21.9-12.7-9.6-24.9-23.4-34.5-40.8zM86.1 428.1c0 .8 13.2-5.4 34.9-40.2-6.7 6.3-29.1 24.5-34.9 40.2zM248 160h136v328c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V24C0 10.7 10.7 0 24 0h200v136c0 13.2 10.8 24 24 24zm-8 171.8c-20-12.2-33.3-29-42.7-53.8 4.5-18.5 11.6-46.6 6.2-64.2-4.7-29.4-42.4-26.5-47.8-6.8-5 18.3-.4 44.1 8.1 77-11.6 27.6-28.7 64.6-40.8 85.8-.1 0-.1.1-.2.1-27.1 13.9-73.6 44.5-54.5 68 5.6 6.9 16 10 21.5 10 17.9 0 35.7-18 61.1-61.8 25.8-8.5 54.1-19.1 79-23.2 21.7 11.8 47.1 19.5 64 19.5 29.2 0 31.2-32 19.7-43.4-13.9-13.6-54.3-9.7-73.6-7.2zM377 105L279 7c-4.5-4.5-10.6-7-17-7h-6v128h128v-6.1c0-6.3-2.5-12.4-7-16.9zm-74.1 255.3c4.1-2.7-2.5-11.9-42.8-9 37.1 15.8 42.8 9 42.8 9z",
        },
        child: [],
      },
    ],
  })(a);
}
function i8(a) {
  return Vt({
    attr: { viewBox: "0 0 640 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M480.07 96H160a160 160 0 1 0 114.24 272h91.52A160 160 0 1 0 480.07 96zM248 268a12 12 0 0 1-12 12h-52v52a12 12 0 0 1-12 12h-24a12 12 0 0 1-12-12v-52H84a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12h52v-52a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v52h52a12 12 0 0 1 12 12zm216 76a40 40 0 1 1 40-40 40 40 0 0 1-40 40zm64-96a40 40 0 1 1 40-40 40 40 0 0 1-40 40z",
        },
        child: [],
      },
    ],
  })(a);
}
function l8(a) {
  return Vt({
    attr: { viewBox: "0 0 352 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z",
        },
        child: [],
      },
    ],
  })(a);
}
function s8(a) {
  return Vt({
    attr: { viewBox: "0 0 576 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M552 64H448V24c0-13.3-10.7-24-24-24H152c-13.3 0-24 10.7-24 24v40H24C10.7 64 0 74.7 0 88v56c0 35.7 22.5 72.4 61.9 100.7 31.5 22.7 69.8 37.1 110 41.7C203.3 338.5 240 360 240 360v72h-48c-35.3 0-64 20.7-64 56v12c0 6.6 5.4 12 12 12h296c6.6 0 12-5.4 12-12v-12c0-35.3-28.7-56-64-56h-48v-72s36.7-21.5 68.1-73.6c40.3-4.6 78.6-19 110-41.7 39.3-28.3 61.9-65 61.9-100.7V88c0-13.3-10.7-24-24-24zM99.3 192.8C74.9 175.2 64 155.6 64 144v-16h64.2c1 32.6 5.8 61.2 12.8 86.2-15.1-5.2-29.2-12.4-41.7-21.4zM512 144c0 16.1-17.7 36.1-35.3 48.8-12.5 9-26.7 16.2-41.8 21.4 7-25 11.8-53.6 12.8-86.2H512v16z",
        },
        child: [],
      },
    ],
  })(a);
}
const Rp = () => {
  const [t, setT] = J.useState("");
  const [d, setD] = J.useState(!1);
  const [l, setL] = J.useState(0);
  const [s, setS] = J.useState(100);
  J.useEffect(() => {
    let to = setTimeout(() => {
      const titles = ["GenAI Engineer", "Machine Learning Expert", "Full Stack Developer"];
      const i = l % titles.length;
      const full = titles[i];
      if (d) {
        setT(full.substring(0, t.length - 1));
        setS(50);
      } else {
        setT(full.substring(0, t.length + 1));
        setS(100);
      }
      if (!d && t === full) {
        setTimeout(() => setD(!0), 1500);
      } else if (d && t === "") {
        setD(!1);
        setL(l + 1);
      }
    }, s);
    return () => clearTimeout(to);
  }, [t, d, l, s]);
  return E.jsxs("p", {
    className: "text-xl md:text-2xl font-black uppercase tracking-tight",
    children: [t, E.jsx("span", { className: "animate-pulse", children: "|" })]
  });
};
const gl = (a) => {
  const i = he.c(23);
  let o, u, c, d, f, m, p;
  i[0] !== a
    ? (({
      children: u,
      variant: m,
      onClick: d,
      href: c,
      icon: o,
      className: p,
      ...f
    } = a),
      (i[0] = a),
      (i[1] = o),
      (i[2] = u),
      (i[3] = c),
      (i[4] = d),
      (i[5] = f),
      (i[6] = m),
      (i[7] = p))
    : ((o = i[1]),
      (u = i[2]),
      (c = i[3]),
      (d = i[4]),
      (f = i[5]),
      (m = i[6]),
      (p = i[7]));
  const y = m === void 0 ? "primary" : m,
    v = p === void 0 ? "" : p;
  let b;
  i[8] === Symbol.for("react.memo_cache_sentinel")
    ? ((b = {
      primary:
        "bg-primary text-black neo-shadow hover:neo-shadow-active active:neo-shadow-active hover:bg-yellow-400",
      secondary:
        "bg-secondary text-black neo-shadow hover:neo-shadow-active active:neo-shadow-active hover:bg-pink-400",
      outline:
        "bg-white text-black neo-shadow hover:neo-shadow-active active:neo-shadow-active hover:bg-gray-50",
    }),
      (i[8] = b))
    : (b = i[8]);
  const S = b,
    _ = c ? ct.a : ct.button;
  let w;
  i[9] !== c || i[10] !== d
    ? ((w = c
      ? { href: c, target: "_blank", rel: "noopener noreferrer" }
      : { onClick: d }),
      (i[9] = c),
      (i[10] = d),
      (i[11] = w))
    : (w = i[11]);
  const B = w,
    H = `px-6 py-3 font-bold text-lg rounded-none neo-border transition-all duration-150 inline-flex items-center gap-2 focus:outline-none ${S[y]} ${v}`;
  let Y, G;
  i[12] === Symbol.for("react.memo_cache_sentinel")
    ? ((Y = { scale: 1.02 }), (G = { scale: 0.95 }), (i[12] = Y), (i[13] = G))
    : ((Y = i[12]), (G = i[13]));
  let V;
  i[14] !== o
    ? ((V = o && E.jsx(o, { className: "w-6 h-6" })),
      (i[14] = o),
      (i[15] = V))
    : (V = i[15]);
  let X;
  return (
    i[16] !== _ ||
      i[17] !== u ||
      i[18] !== B ||
      i[19] !== f ||
      i[20] !== H ||
      i[21] !== V
      ? ((X = E.jsxs(_, {
        className: H,
        whileHover: Y,
        whileTap: G,
        ...B,
        ...f,
        children: [u, V],
      })),
        (i[16] = _),
        (i[17] = u),
        (i[18] = B),
        (i[19] = f),
        (i[20] = H),
        (i[21] = V),
        (i[22] = X))
      : (X = i[22]),
    X
  );
},
  o8 = (a) => {
    const i = he.c(20),
      { onOpenGame: o } = a,
      [u, c] = J.useState(!1);
    let d;
    i[0] === Symbol.for("react.memo_cache_sentinel")
      ? ((d = [
        {
          name: "Github",
          href: "https://github.com/AyushNirmal13",
          icon: t8,
        },
        {
          name: "LinkedIn",
          href: "https://www.linkedin.com/in/ayush-nirmal-6a69212a2/",
          icon: e8,
        },
        { name: "Resume", href: "https://drive.google.com/file/d/1VmKrcSYV2vKzZVId5Bdt9Xf3n5BYBU5r/view?usp=drive_link", icon: a8 },
      ]),
        (i[0] = d))
      : (d = i[0]);
    const f = d;
    let m, p;
    i[1] === Symbol.for("react.memo_cache_sentinel")
      ? ((m = () => {
        const Q = () => {
          c(window.scrollY > 50);
        };
        return (
          window.addEventListener("scroll", Q),
          () => window.removeEventListener("scroll", Q)
        );
      }),
        (p = []),
        (i[1] = m),
        (i[2] = p))
      : ((m = i[1]), (p = i[2])),
      J.useEffect(m, p);
    const y = u8,
      v = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b-4 border-black ${u ? "bg-white py-2" : "bg-primary py-4"
        }`;
    let b, S, _;
    i[3] === Symbol.for("react.memo_cache_sentinel")
      ? ((b = { y: -100 }),
        (S = { y: 0 }),
        (_ = { duration: 0.5, type: "spring" }),
        (i[3] = b),
        (i[4] = S),
        (i[5] = _))
      : ((b = i[3]), (S = i[4]), (_ = i[5]));
    let w;
    i[6] === Symbol.for("react.memo_cache_sentinel")
      ? ((w = (Q) => y(Q, "#hero")), (i[6] = w))
      : (w = i[6]);
    let B;
    i[7] === Symbol.for("react.memo_cache_sentinel")
      ? ((B = E.jsxs("a", {
        href: "#hero",
        onClick: w,
        className: "relative group",
        children: [
          E.jsx("div", {
            className:
              "absolute inset-0 bg-black translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform",
          }),
          E.jsx("div", {
            className:
              "relative bg-white border-4 border-black px-4 py-1 text-xl font-black uppercase tracking-tighter hover:-translate-y-1 hover:-translate-x-1 transition-transform",
            children: "SIDE QUEST",
          }),
        ],
      })),
        (i[7] = B))
      : (B = i[7]);
    let H;
    i[8] === Symbol.for("react.memo_cache_sentinel")
      ? ((H = E.jsx("div", {
        className:
          "hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8",
        children: f.map(r8),
      })),
        (i[8] = H))
      : (H = i[8]);
    let Y;
    i[9] === Symbol.for("react.memo_cache_sentinel")
      ? ((Y = E.jsx("div", {
        className: "flex md:hidden gap-4",
        children: f.map(c8),
      })),
        (i[9] = Y))
      : (Y = i[9]);
    let G;
    i[10] === Symbol.for("react.memo_cache_sentinel")
      ? ((G = E.jsx("div", {
        className: "hidden md:block",
        children: E.jsx(gl, {
          variant: "outline",
          href: "mailto:ayushnirmal787@gmail.com",
          className: "bg-white text-sm",
          children: "HIRE ME?",
        }),
      })),
        (i[10] = G))
      : (G = i[10]);
    let V;
    i[11] === Symbol.for("react.memo_cache_sentinel")
      ? ((V = E.jsx("span", { className: "text-lg", children: "🎮" })),
        (i[11] = V))
      : (V = i[11]);
    let X;
    i[12] !== o
      ? ((X = E.jsx("div", {
        className: "md:hidden",
        children: E.jsx("button", {
          onClick: o,
          className:
            "p-1 border-2 border-black bg-pink-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all",
          children: V,
        }),
      })),
        (i[12] = o),
        (i[13] = X))
      : (X = i[13]);
    let k;
    i[14] === Symbol.for("react.memo_cache_sentinel")
      ? ((k = E.jsx("span", {
        className:
          "hidden lg:block text-xs font-bold uppercase tracking-widest animate-pulse ml-4 border-2 border-black px-2 py-1 bg-yellow-300 transform -rotate-2",
        children: "Right Click to Play! 🎮",
      })),
        (i[14] = k))
      : (k = i[14]);
    let P;
    i[15] !== X
      ? ((P = E.jsxs("div", {
        className: "max-w-7xl mx-auto px-6 flex items-center justify-between",
        children: [
          B,
          H,
          E.jsxs("div", {
            className: "flex items-center gap-4",
            children: [Y, G, X, k],
          }),
        ],
      })),
        (i[15] = X),
        (i[16] = P))
      : (P = i[16]);
    let K;
    return (
      i[17] !== P || i[18] !== v
        ? ((K = E.jsx(ct.nav, {
          className: v,
          initial: b,
          animate: S,
          transition: _,
          children: P,
        })),
          (i[17] = P),
          (i[18] = v),
          (i[19] = K))
        : (K = i[19]),
      K
    );
  };
function u8(a, i) {
  a.preventDefault();
  const o = document.querySelector(i);
  o && o.scrollIntoView({ behavior: "smooth" });
}
function r8(a) {
  return E.jsx(
    "a",
    {
      href: a.href,
      target: "_blank",
      rel: "noopener noreferrer",
      className:
        "text-black font-bold uppercase hover:scale-110 transition-transform text-2xl",
      children: E.jsx(a.icon, {}),
    },
    a.name
  );
}
function c8(a) {
  return E.jsx(
    "a",
    {
      href: a.href,
      target: "_blank",
      rel: "noopener noreferrer",
      className:
        "text-black font-bold uppercase hover:scale-110 transition-transform text-2xl",
      children: E.jsx(a.icon, {}),
    },
    a.name
  );
}
const f8 = () => {
  const a = he.c(4);
  let i;
  a[0] === Symbol.for("react.memo_cache_sentinel")
    ? ((i = E.jsx("h2", {
      className: "text-2xl font-black mb-4 uppercase tracking-tighter",
      children: "Thanks for stopping by!",
    })),
      (a[0] = i))
    : (i = a[0]);
  let o;
  a[1] === Symbol.for("react.memo_cache_sentinel")
    ? ((o = E.jsx("div", {
      className: "mb-4",
      children: E.jsx("a", {
        href: "mailto:ayushnirmal787@gmail.com",
        className: "text-xl font-bold hover:text-primary transition-colors",
        children: "ayushnirmal787@gmail.com",
      }),
    })),
      (a[1] = o))
    : (o = a[1]);
  let u;
  a[2] === Symbol.for("react.memo_cache_sentinel")
    ? ((u = new Date().getFullYear()), (a[2] = u))
    : (u = a[2]);
  let c;
  return (
    a[3] === Symbol.for("react.memo_cache_sentinel")
      ? ((c = E.jsx("footer", {
        className: "bg-black text-white py-6 border-t-4 border-black",
        children: E.jsxs("div", {
          className: "max-w-7xl mx-auto px-6 text-center",
          children: [
            i,
            o,
            E.jsxs("p", {
              className: "font-mono text-sm text-gray-400",
              children: [
                "© ",
                u,
                " // Built with ☕ and ",
                E.jsx("span", {
                  className: "text-primary font-bold",
                  children: "Code",
                }),
              ],
            }),
          ],
        }),
      })),
        (a[3] = c))
      : (c = a[3]),
    c
  );
};
function Dp(a) {
  return Vt({
    attr: { viewBox: "0 0 20 20", fill: "currentColor", "aria-hidden": "true" },
    child: [
      {
        tag: "path",
        attr: {
          fillRule: "evenodd",
          d: "M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z",
          clipRule: "evenodd",
        },
        child: [],
      },
    ],
  })(a);
}
function h8(a) {
  return Vt({
    attr: { viewBox: "0 0 20 20", fill: "currentColor", "aria-hidden": "true" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z",
        },
        child: [],
      },
    ],
  })(a);
}
const qm = {
  animate: {
    y: [0, -15, 0],
    rotate: [0, 5, -5, 0],
    transition: { duration: 5, repeat: 1 / 0, ease: "easeInOut" },
  },
},
  d8 = "/assets/pic-CbvV7c5v.jpeg",
  m8 = () => {
    const a = he.c(24),
      i = p8;
    let o, u;
    a[0] === Symbol.for("react.memo_cache_sentinel")
      ? ((o = E.jsx("div", {
        className: "absolute inset-0 z-0 opacity-20 pointer-events-none",
        style: {
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        },
      })),
        (u = E.jsx(ct.div, {
          variants: qm,
          animate: "animate",
          className:
            "absolute top-10 md:top-20 right-5 md:right-10 w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full border-4 border-black opacity-50",
        })),
        (a[0] = o),
        (a[1] = u))
      : ((o = a[0]), (u = a[1]));
    let c;
    a[2] === Symbol.for("react.memo_cache_sentinel")
      ? ((c = E.jsx(ct.div, {
        variants: qm,
        animate: "animate",
        className:
          "absolute bottom-10 md:bottom-20 left-5 md:left-20 w-16 h-16 md:w-32 md:h-32 bg-secondary border-4 border-black opacity-50",
        style: { borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" },
      })),
        (a[2] = c))
      : (c = a[2]);
    let d, f;
    a[3] === Symbol.for("react.memo_cache_sentinel")
      ? ((d = { once: !1, amount: 0.3 }),
        (f = { opacity: 0 }),
        (a[3] = d),
        (a[4] = f))
      : ((d = a[3]), (f = a[4]));
    let m;
    a[5] === Symbol.for("react.memo_cache_sentinel")
      ? ((m = {
        hidden: f,
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.2, delayChildren: 0.1 },
        },
      }),
        (a[5] = m))
      : (m = a[5]);
    let p;
    a[6] === Symbol.for("react.memo_cache_sentinel")
      ? ((p = { opacity: 0, x: -50 }), (a[6] = p))
      : (p = a[6]);
    let y;
    a[7] === Symbol.for("react.memo_cache_sentinel")
      ? ((y = {
        hidden: p,
        visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
      }),
        (a[7] = y))
      : (y = a[7]);
    let v;
    a[8] === Symbol.for("react.memo_cache_sentinel")
      ? ((v = E.jsx(ct.div, {
        variants: y,
        className:
          "inline-block bg-accent px-6 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 transform -rotate-2 hover:rotate-2 transition-transform cursor-default",
        children: E.jsx("p", {
          className: "font-bold text-lg uppercase tracking-wider",
          children: "Meet The Dev",
        }),
      })),
        (a[8] = v))
      : (v = a[8]);
    let b;
    a[9] === Symbol.for("react.memo_cache_sentinel")
      ? ((b = { opacity: 0, x: -100 }), (a[9] = b))
      : (b = a[9]);
    let S;
    a[10] === Symbol.for("react.memo_cache_sentinel")
      ? ((S = {
        hidden: b,
        visible: { opacity: 1, x: 0, transition: { duration: 1 } },
      }),
        (a[10] = S))
      : (S = a[10]);
    let _;
    a[11] === Symbol.for("react.memo_cache_sentinel")
      ? ((_ = E.jsx("br", {})), (a[11] = _))
      : (_ = a[11]);
    let w;
    a[12] === Symbol.for("react.memo_cache_sentinel")
      ? ((w = E.jsxs(ct.h1, {
        variants: S,
        className:
          "text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-none",
        children: [
          "AYUSH",
          _,
          E.jsx(ct.span, {
            className: "text-secondary inline-block",
            style: { textShadow: "6px 6px 0px #000000" },
            whileHover: { scale: 1.05, rotate: 1 },
            transition: { type: "spring", stiffness: 300 },
            children: "NIRMAL",
          }),
        ],
      })),
        (a[12] = w))
      : (w = a[12]);
    let B;
    a[13] === Symbol.for("react.memo_cache_sentinel")
      ? ((B = { opacity: 0, x: -100 }), (a[13] = B))
      : (B = a[13]);
    let H;
    a[14] === Symbol.for("react.memo_cache_sentinel")
      ? ((H = {
        hidden: B,
        visible: { opacity: 1, x: 0, transition: { duration: 1 } },
      }),
        (a[14] = H))
      : (H = a[14]);
    let Y;
    a[15] === Symbol.for("react.memo_cache_sentinel")
      ? ((Y = E.jsx(ct.div, {
        variants: H,
        className:
          "bg-white border-4 border-black p-4 mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform rotate-1 hover:rotate-0 transition-all cursor-default",
        children: E.jsx(Rp, {}),
      })),
        (a[15] = Y))
      : (Y = a[15]);
    let G;
    a[16] === Symbol.for("react.memo_cache_sentinel")
      ? ((G = { opacity: 0, y: 20 }), (a[16] = G))
      : (G = a[16]);
    let V;
    a[17] === Symbol.for("react.memo_cache_sentinel")
      ? ((V = {
        hidden: G,
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
      }),
        (a[17] = V))
      : (V = a[17]);
    let X;
    a[18] === Symbol.for("react.memo_cache_sentinel")
      ? ((X = E.jsxs(ct.div, {
        className:
          "text-center md:text-left flex flex-col items-center md:items-start",
        initial: "hidden",
        whileInView: "visible",
        viewport: d,
        variants: m,
        children: [
          v,
          w,
          Y,
          E.jsx(ct.div, {
            variants: V,
            className:
              "hidden md:flex flex-col sm:flex-row items-center gap-4",
            children: E.jsx(gl, {
              variant: "primary",
              onClick: i,
              icon: Dp,
              className: "text-xl px-8 py-3 w-full sm:w-auto",
              children: "See My Builds",
            }),
          }),
        ],
      })),
        (a[18] = X))
      : (X = a[18]);
    let k, P, K, Q;
    a[19] === Symbol.for("react.memo_cache_sentinel")
      ? ((k = { opacity: 0, x: 100 }),
        (P = { opacity: 1, x: 0 }),
        (K = { once: !1 }),
        (Q = { duration: 1.2, delay: 0.6, ease: "easeInOut" }),
        (a[19] = k),
        (a[20] = P),
        (a[21] = K),
        (a[22] = Q))
      : ((k = a[19]), (P = a[20]), (K = a[21]), (Q = a[22]));
    let et;
    return (
      a[23] === Symbol.for("react.memo_cache_sentinel")
        ? ((et = E.jsxs("section", {
          id: "hero",
          className:
            "relative min-h-[85vh] flex items-center overflow-hidden border-b-4 border-black bg-white",
          children: [
            o,
            u,
            c,
            E.jsx("div", {
              className:
                "section-container relative z-10 w-full lg:pt-0 pt-20",
              children: E.jsxs("div", {
                className: "grid md:grid-cols-2 gap-12 items-center",
                children: [
                  X,
                  E.jsx(ct.div, {
                    className: "flex items-center justify-center relative",
                    initial: k,
                    whileInView: P,
                    viewport: K,
                    transition: Q,
                    children: E.jsx("div", {
                      className:
                        "relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center overflow-hidden border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all",
                      children: E.jsx("img", {
                        src: d8,
                        alt: "Ayush Nirmal",
                        className:
                          "w-full h-full object-cover transition-all duration-700",
                      }),
                    }),
                  }),
                ],
              }),
            }),
          ],
        })),
          (a[23] = et))
        : (et = a[23]),
      et
    );
  };
function p8() {
  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
}
const po = (a) => {
  const i = he.c(13),
    { title: o, subtitle: u, className: c } = a,
    f = `mb-16 ${c === void 0 ? "" : c} text-center`;
  let m, p, y, v;
  i[0] === Symbol.for("react.memo_cache_sentinel")
    ? ((m = { opacity: 0, scale: 0.9 }),
      (p = { opacity: 1, scale: 1 }),
      (y = { once: !0 }),
      (v = { type: "spring", bounce: 0.5 }),
      (i[0] = m),
      (i[1] = p),
      (i[2] = y),
      (i[3] = v))
    : ((m = i[0]), (p = i[1]), (y = i[2]), (v = i[3]));
  let b;
  i[4] === Symbol.for("react.memo_cache_sentinel")
    ? ((b = { textShadow: "4px 4px 0px #FFB800" }), (i[4] = b))
    : (b = i[4]);
  let S;
  i[5] !== o
    ? ((S = E.jsx(ct.div, {
      initial: m,
      whileInView: p,
      viewport: y,
      transition: v,
      className: "inline-block relative",
      children: E.jsx("h2", {
        className:
          "text-4xl md:text-6xl font-black mb-4 text-balance uppercase tracking-tight relative z-10",
        style: b,
        children: o,
      }),
    })),
      (i[5] = o),
      (i[6] = S))
    : (S = i[6]);
  let _;
  i[7] !== u
    ? ((_ =
      u &&
      E.jsx(ct.p, {
        className:
          "text-xl font-medium text-gray-800 max-w-2xl mx-auto border-2 border-black inline-block p-2 bg-white rotate-1",
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0 },
        transition: { duration: 0.6, delay: 0.1 },
        children: u,
      })),
      (i[7] = u),
      (i[8] = _))
    : (_ = i[8]);
  let w;
  return (
    i[9] !== f || i[10] !== S || i[11] !== _
      ? ((w = E.jsxs("div", { className: f, children: [S, _] })),
        (i[9] = f),
        (i[10] = S),
        (i[11] = _),
        (i[12] = w))
      : (w = i[12]),
    w
  );
},
  y8 = (a) => {
    const i = he.c(16);
    let o, u, c, d;
    i[0] !== a
      ? (({ children: o, className: c, hover: d, ...u } = a),
        (i[0] = a),
        (i[1] = o),
        (i[2] = u),
        (i[3] = c),
        (i[4] = d))
      : ((o = i[1]), (u = i[2]), (c = i[3]), (d = i[4]));
    const f = c === void 0 ? "" : c,
      m = d === void 0 ? !0 : d,
      p = `
        bg-surface neo-border p-6 
        ${m
          ? "neo-shadow hover:neo-shadow text-black"
          : "text-black box-shadow-none"
        }
        ${f}
      `;
    let y, v, b, S;
    i[5] === Symbol.for("react.memo_cache_sentinel")
      ? ((y = { opacity: 0, y: 20 }),
        (v = { opacity: 1, y: 0 }),
        (b = { once: !0 }),
        (S = { type: "spring", stiffness: 260, damping: 20 }),
        (i[5] = y),
        (i[6] = v),
        (i[7] = b),
        (i[8] = S))
      : ((y = i[5]), (v = i[6]), (b = i[7]), (S = i[8]));
    let _;
    i[9] !== m
      ? ((_ = m ? { scale: 1.02, rotate: 1 } : {}), (i[9] = m), (i[10] = _))
      : (_ = i[10]);
    let w;
    return (
      i[11] !== o || i[12] !== u || i[13] !== p || i[14] !== _
        ? ((w = E.jsx(ct.div, {
          className: p,
          initial: y,
          whileInView: v,
          viewport: b,
          transition: S,
          whileHover: _,
          ...u,
          children: o,
        })),
          (i[11] = o),
          (i[12] = u),
          (i[13] = p),
          (i[14] = _),
          (i[15] = w))
        : (w = i[15]),
      w
    );
  },
  g8 = () => {
    const a = he.c(12);
    let i;
    a[0] === Symbol.for("react.memo_cache_sentinel")
      ? ((i = E.jsx(po, {
        title: "About Me",
        subtitle: "Real Me",
      })),
        (a[0] = i))
      : (i = a[0]);
    let o, u, c, d;
    a[1] === Symbol.for("react.memo_cache_sentinel")
      ? ((o = { opacity: 0, x: -100 }),
        (u = { opacity: 1, x: 0 }),
        (c = { once: !1 }),
        (d = { duration: 1.2, ease: "easeInOut" }),
        (a[1] = o),
        (a[2] = u),
        (a[3] = c),
        (a[4] = d))
      : ((o = a[1]), (u = a[2]), (c = a[3]), (d = a[4]));
    let f;
    a[5] === Symbol.for("react.memo_cache_sentinel")
      ? ((f = E.jsx(ct.div, {
        className: "order-2 md:order-1",
        initial: o,
        whileInView: u,
        viewport: c,
        transition: d,
        children: E.jsxs(y8, {
          className: "bg-primary rotate-1",
          children: [
            E.jsx("h3", {
              className:
                "text-3xl font-black mb-4 uppercase border-b-4 border-black pb-2 inline-block",
              children: "Who I Am",
            }),
            E.jsx("p", {
              className: "font-medium text-lg leading-relaxed",
              children:
                "I'm a GenAI Engineer and Machine Learning enthusiast focused on building intelligent systems that turn data into real-world solutions. I work with modern AI stacks, LLMs, and scalable technologies to create impactful applications. I enjoy experimenting with new models, building AI-powered tools, and participating in hackathons where creativity meets engineering.",
            }),
          ],
        }),
      })),
        (a[5] = f))
      : (f = a[5]);
    let m, p, y, v, b;
    a[6] === Symbol.for("react.memo_cache_sentinel")
      ? ((p = { opacity: 0, x: 100 }),
        (y = { opacity: 1, x: 0 }),
        (v = { once: !1 }),
        (b = { duration: 1.2, ease: "easeInOut" }),
        (m = E.jsx("div", {
          className:
            "absolute inset-0 bg-black translate-x-2 translate-y-2 rounded-xl",
        })),
        (a[6] = m),
        (a[7] = p),
        (a[8] = y),
        (a[9] = v),
        (a[10] = b))
      : ((m = a[6]), (p = a[7]), (y = a[8]), (v = a[9]), (b = a[10]));
    let S;
    return (
      a[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = E.jsxs("section", {
          id: "about",
          className: "section-container",
          children: [
            i,
            E.jsxs("div", {
              className:
                "grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-center",
              children: [
                f,
                E.jsxs(ct.div, {
                  className: "relative group order-1 md:order-2",
                  initial: p,
                  whileInView: y,
                  viewport: v,
                  transition: b,
                  children: [
                    m,
                    E.jsx("div", {
                      className:
                        "relative bg-white border-4 border-black rounded-xl overflow-hidden",
                      children: E.jsx("img", {
                        src: "/images/pic.jpg",
                        alt: "Ayush Nirmal",
                        className: "w-full h-auto block",
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        })),
          (a[11] = S))
        : (S = a[11]),
      S
    );
  };
function v8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z",
        },
        child: [],
      },
    ],
  })(a);
}
function b8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z",
        },
        child: [],
      },
    ],
  })(a);
}
function S8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z",
        },
        child: [],
      },
    ],
  })(a);
}
function x8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
        },
        child: [],
      },
    ],
  })(a);
}
function T8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z",
        },
        child: [],
      },
    ],
  })(a);
}
function A8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z",
        },
        child: [],
      },
    ],
  })(a);
}
function E8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z",
        },
        child: [],
      },
    ],
  })(a);
}
function M8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z",
        },
        child: [],
      },
    ],
  })(a);
}
function _8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z",
        },
        child: [],
      },
    ],
  })(a);
}
function D8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
        },
        child: [],
      },
    ],
  })(a);
}
function z8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483-3.203 0-4.397-2.825-4.48-5.12.701 1.484 2.073 2.685 4.214 2.63 4.117-.133 6.94-3.852 6.94-7.239 0-4.05-3.022-6.972-8.268-6.972-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648.232 0 .431-.133.664-.365a100.49 100.49 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898 3.819 0 7.604-2.756 9.33-8.965.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922-.941 0-1.664-.247-2.235-.568 1.051-1.592 2.092-3.225 3.21-4.973 1.972.334 2.71 1.43 2.71 2.619z",
        },
        child: [],
      },
    ],
  })(a);
}
function C8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z",
        },
        child: [],
      },
    ],
  })(a);
}
function w8(a) {
  return Vt({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
        },
        child: [],
      },
    ],
  })(a);
}
const O8 = (a) => {
  const i = he.c(8),
    { name: o, icon: u, color: c } = a,
    d = `text-4xl mb-2 ${c}`;
  let f;
  i[0] !== u || i[1] !== d
    ? ((f = E.jsx(u, { className: d })), (i[0] = u), (i[1] = d), (i[2] = f))
    : (f = i[2]);
  let m;
  i[3] !== o
    ? ((m = E.jsx("span", {
      className: "font-bold uppercase text-xs tracking-wider",
      children: o,
    })),
      (i[3] = o),
      (i[4] = m))
    : (m = i[4]);
  let p;
  return (
    i[5] !== f || i[6] !== m
      ? ((p = E.jsxs("div", {
        className: `
        flex flex-col items-center justify-center
        min-w-[120px] h-[120px] mx-4
        bg-white border-4 border-black
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
        group hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
        transition-all duration-300
    `,
        children: [f, m],
      })),
        (i[5] = f),
        (i[6] = m),
        (i[7] = p))
      : (p = i[7]),
    p
  );
},
  lc = (a) => {
    const i = he.c(21),
      { title: o, skills: u, direction: c, speed: d } = a,
      f = c === void 0 ? "left" : c,
      m = d === void 0 ? 20 : d;
    let p;
    i[0] !== o
      ? ((p = E.jsxs("div", {
        className:
          "absolute -top-6 left-0 bg-black text-white px-4 py-1 font-bold uppercase text-sm tracking-widest z-20 border-2 border-black",
        children: [o, " Line"],
      })),
        (i[0] = o),
        (i[1] = p))
      : (p = i[1]);
    let y;
    i[2] === Symbol.for("react.memo_cache_sentinel")
      ? ((y = E.jsx("div", {
        className: "absolute inset-0 opacity-10 pointer-events-none",
        style: {
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
          backgroundSize: "10px 10px",
        },
      })),
        (i[2] = y))
      : (y = i[2]);
    const v = f === "left" ? 0 : "-50%";
    let b;
    i[3] !== v ? ((b = { x: v }), (i[3] = v), (i[4] = b)) : (b = i[4]);
    const S = f === "left" ? "-50%" : 0;
    let _;
    i[5] !== S ? ((_ = { x: S }), (i[5] = S), (i[6] = _)) : (_ = i[6]);
    let w;
    i[7] !== m
      ? ((w = { duration: m, ease: "linear", repeat: 1 / 0 }),
        (i[7] = m),
        (i[8] = w))
      : (w = i[8]);
    let B;
    i[9] !== u
      ? ((B = [...u, ...u, ...u].map(N8)), (i[9] = u), (i[10] = B))
      : (B = i[10]);
    let H;
    i[11] !== B || i[12] !== b || i[13] !== _ || i[14] !== w
      ? ((H = E.jsxs("div", {
        className:
          "bg-gray-200 border-y-4 border-black py-8 overflow-hidden relative",
        children: [
          y,
          E.jsx("div", {
            className: "flex w-max relative z-10",
            children: E.jsx(ct.div, {
              className: "flex",
              initial: b,
              animate: _,
              transition: w,
              children: B,
            }),
          }),
        ],
      })),
        (i[11] = B),
        (i[12] = b),
        (i[13] = _),
        (i[14] = w),
        (i[15] = H))
      : (H = i[15]);
    let Y;
    i[16] === Symbol.for("react.memo_cache_sentinel")
      ? ((Y = E.jsx(Ym, {
        className: "animate-spin",
        style: { animationDuration: "3s" },
      })),
        (i[16] = Y))
      : (Y = i[16]);
    let G;
    i[17] === Symbol.for("react.memo_cache_sentinel")
      ? ((G = E.jsxs("div", {
        className:
          "absolute -bottom-5 left-8 flex gap-4 text-black text-2xl animate-spin-slow z-0",
        children: [
          Y,
          E.jsx(Ym, {
            className: "animate-spin",
            style: { animationDuration: "5s", animationDirection: "reverse" },
          }),
        ],
      })),
        (i[17] = G))
      : (G = i[17]);
    let V;
    return (
      i[18] !== H || i[19] !== p
        ? ((V = E.jsxs("div", {
          className: "mb-12 relative",
          children: [p, H, G],
        })),
          (i[18] = H),
          (i[19] = p),
          (i[20] = V))
        : (V = i[20]),
      V
    );
  },
  R8 = () => {
    const a = he.c(5);
    let i;
    a[0] === Symbol.for("react.memo_cache_sentinel")
      ? ((i = E.jsx("div", {
        className: "absolute inset-0 opacity-5 pointer-events-none",
        style: {
          backgroundImage:
            "radial-gradient(circle, #000 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        },
      })),
        (a[0] = i))
      : (i = a[0]);
    let o;
    a[1] === Symbol.for("react.memo_cache_sentinel")
      ? ((o = E.jsx("div", {
        className: "py-12 relative z-10 w-full",
        children: E.jsx(po, {
          title: "PRODUCTION LINES",
          subtitle: "Continuous Delivery",
        }),
      })),
        (a[1] = o))
      : (o = a[1]);
    let u;
    a[2] === Symbol.for("react.memo_cache_sentinel")
      ? ((u = E.jsx(lc, {
        title: "Frontend Assembly",
        direction: "left",
        speed: 30,
        skills: [
          { name: "HTML5", icon: D8, color: "text-orange-500" },
          { name: "CSS3", icon: w8, color: "text-blue-500" },
          { name: "JavaScript", icon: x8, color: "text-yellow-400" },
          { name: "React.js", icon: D8, color: "text-blue-400" },
          { name: "Tailwind CSS", icon: C8, color: "text-cyan-400" },
          { name: "Bootstrap", icon: S8, color: "text-purple-600" },
          { name: "TypeScript", icon: w8, color: "text-blue-600" },
          { name: "GSAP", icon: x8, color: "text-green-500" },
          { name: "Three.js", icon: D8, color: "text-gray-800" },
          { name: "Figma", icon: S8, color: "text-pink-500" },
          { name: "Locomotive", icon: x8, color: "text-black" },
        ],
      })),
        (a[2] = u))
      : (u = a[2]);
    let c;
    a[3] === Symbol.for("react.memo_cache_sentinel")
      ? ((c = E.jsx(lc, {
        title: "Backend Processing",
        direction: "right",
        speed: 35,
        skills: [
          { name: "Node.js", icon: E8, color: "text-green-500" },
          { name: "Express.js", icon: b8, color: "text-black" },
          { name: "Python", icon: _8, color: "text-yellow-500" },
          { name: "MongoDB", icon: T8, color: "text-green-600" },
          { name: "MySQL", icon: E8, color: "text-blue-600" },
          { name: "REST APIs", icon: b8, color: "text-gray-700" },
          { name: "FastAPI", icon: _8, color: "text-teal-500" },
          { name: "Django", icon: E8, color: "text-green-800" },
          { name: "Java", icon: b8, color: "text-red-600" },
          { name: "C++", icon: _8, color: "text-blue-700" },
          { name: "AWS", icon: E8, color: "text-yellow-600" },
          { name: "GCP", icon: b8, color: "text-blue-500" },
          { name: "Postman", icon: E8, color: "text-orange-500" },
        ],
      })),
        (a[3] = c))
      : (c = a[3]);
    let d;
    return (
      a[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = E.jsxs("section", {
          id: "skills",
          className: "section-container border-y-4 border-black bg-white p-0",
          children: [
            i,
            o,
            E.jsxs("div", {
              className:
                "max-w-full pt-12 pb-20 relative z-10 overflow-hidden",
              children: [
                u,
                c,
                E.jsx(lc, {
                  title: "AI & Data Science",
                  direction: "left",
                  speed: 40,
                  skills: [
                    { name: "Python", icon: _8, color: "text-yellow-500" },
                    { name: "NumPy", icon: T8, color: "text-blue-600" },
                    { name: "Pandas", icon: M8, color: "text-purple-600" },
                    { name: "Scikit-learn", icon: v8, color: "text-orange-500" },
                    { name: "Matplotlib", icon: z8, color: "text-blue-500" },
                    { name: "Seaborn", icon: A8, color: "text-teal-500" },
                    { name: "LangChain", icon: T8, color: "text-green-600" },
                    { name: "HuggingFace", icon: M8, color: "text-yellow-600" },
                    { name: "SQL", icon: v8, color: "text-blue-700" },
                    { name: "PowerBI", icon: z8, color: "text-yellow-500" },
                    { name: "Kaggle", icon: A8, color: "text-cyan-600" },
                    { name: "Llama", icon: _8, color: "text-blue-500" },
                    { name: "LangGraph", icon: T8, color: "text-green-500" },
                    { name: "Excel", icon: M8, color: "text-green-600" },
                    { name: "SciPy", icon: v8, color: "text-blue-400" },
                  ],
                }),
              ],
            }),
          ],
        })),
          (a[4] = d))
        : (d = a[4]),
      d
    );
  };
function N8(a, i) {
  return E.jsx(O8, { ...a }, `${a.name}-${i}`);
}
const j8 = () => {
  const a = he.c(1);
  let i;
  if (a[0] === Symbol.for("react.memo_cache_sentinel")) {
    const o = [
      {
        title: "Blockchain Food Supply Chain",
        category: "Full Stack",
        description:
          "A blockchain-powered platform that enhances transparency in the food supply chain by enabling stakeholders to track food products from origin to delivery. Ensures secure and tamper-proof records to build trust between producers, distributors, and consumers.",
        techStack: [
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Blockchain",
        ],
        links: { github: "https://github.com/AyushNirmal13", demo: "https://github.com/AyushNirmal13/FILES" },
        image: "/images/hostel.png",
        color: "bg-secondary",
      },
      {
        title: "Portfolio Website",
        category: "Frontend",
        description:
          "A neo-brutalist portfolio SPA with scroll-based animations, an interactive Walking Robot mascot, and a hidden Bug Smasher game designed to captivate visitors.",
        techStack: [
          "React",
          "Vite",
          "Framer Motion",
          "Tailwind CSS",
          "JavaScript",
        ],
        links: {
          github: "https://github.com/AyushNirmal13",
          demo: "https://ayush-nirmal-portfolio.vercel.app/",
        },
        image: "/images/portfolio.png",
        color: "bg-primary",
      },
      {
        title: "Plant Disease Detection",
        category: "Machine Learning",
        description:
          "An AI-powered system that detects plant diseases from leaf images using machine learning. Helps farmers quickly identify crop diseases and take preventive measures. Integrates with WhatsApp API for easy farmer accessibility.",
        techStack: [
          "Python",
          "Machine Learning",
          "Flask API",
          "WhatsApp API",
          "Image Classification",
        ],
        links: {
          github: "https://github.com/AyushNirmal13",
          demo: "https://github.com/AyushNirmal13/Plant_Disease_Prediction",
        },
        image: "/images/shoe.png",
        color: "bg-secondary",
      },
      {
        title: "Fashion Hub \u2014 Online Fashion Platform",
        category: "Frontend",
        description:
          "A project showcasing good frontend design skills.",
        techStack: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "GSAP",
        ],
        links: {
          github: "https://github.com/AyushNirmal13",
          demo: "https://fashionhub-omega.vercel.app/",
        },
        image: "/images/fashion.png",
        color: "bg-primary",
      },
    ];
    (i = E.jsx("section", {
      id: "projects",
      className: "section-container",
      children: E.jsxs("div", {
        className: "max-w-7xl mx-auto px-6",
        children: [
          E.jsx(po, {
            title: "MY POPULAR BUILDS",
            subtitle: "Projects that actually solve problems.",
            className: "mb-24",
          }),
          E.jsx("div", {
            className: "hidden md:flex flex-col gap-32",
            children: o.map(B8),
          }),
          E.jsx("div", {
            className: "md:hidden mt-20 flex flex-col gap-24",
            children: o.map(L8),
          }),
        ],
      }),
    })),
      (a[0] = i);
  } else i = a[0];
  return i;
};
function V8(a) {
  return E.jsx(
    "span",
    {
      className:
        "px-2 py-1 border border-black bg-white text-[10px] font-bold text-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
      children: a,
    },
    a
  );
}
function B8(a, i) {
  return E.jsxs(
    "div",
    {
      className:
        "group flex items-center justify-between gap-12 w-full overflow-hidden py-8",
      children: [
        E.jsx(ct.div, {
          className: "w-1/6 flex flex-col items-start gap-6",
          initial: { opacity: 0, x: 100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: E.jsx("div", {
            className: "flex flex-col gap-4",
            children: E.jsxs("a", {
              href: a.links.demo,
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "text-xl font-black uppercase hover:underline decoration-4 underline-offset-4 decoration-black transition-all flex items-center gap-2 group-hover:text-primary",
              children: [
                "Live Demo ",
                E.jsx(Dp, {
                  className:
                    "-rotate-45 group-hover:rotate-0 transition-transform",
                }),
              ],
            }),
          }),
        }),
        E.jsxs(ct.div, {
          className:
            "flex-1 relative aspect-video bg-gray-100 overflow-hidden transform",
          initial: { opacity: 0, x: -100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: [
            E.jsx("div", {
              className: "absolute inset-0 opacity-20",
              style: {
                backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              },
            }),
            E.jsx("div", {
              className:
                "absolute inset-0 flex items-center justify-center overflow-hidden",
              children: E.jsx("img", {
                src: a.image,
                alt: a.title,
                className:
                  "w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700",
              }),
            }),
          ],
        }),
        E.jsxs(ct.div, {
          className: "w-1/4 flex flex-col gap-6",
          initial: { opacity: 0, x: 100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: [
            E.jsxs("div", {
              children: [
                E.jsx("div", {
                  className:
                    "bg-white border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 inline-block transform -rotate-1 hover:rotate-0 transition-transform",
                  children: E.jsx("h3", {
                    className:
                      "text-xl font-black uppercase leading-none text-black",
                    children: a.title,
                  }),
                }),
                E.jsx("div", {
                  className: "mb-4",
                  children: E.jsx("span", {
                    className:
                      "inline-block px-2 py-1 bg-black text-white text-xs font-bold uppercase tracking-wider",
                    children: a.category,
                  }),
                }),
                E.jsx("div", {
                  className:
                    "bg-white border-4 border-black p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] var-shadow-b hover:shadow-none transition-all",
                  children: E.jsx("p", {
                    className:
                      "text-gray-800 font-bold text-sm leading-relaxed",
                    children: a.description,
                  }),
                }),
              ],
            }),
            E.jsx("div", {
              className: "flex flex-wrap gap-x-2 gap-y-2",
              children: a.techStack.map(V8),
            }),
          ],
        }),
      ],
    },
    i
  );
}
function U8(a) {
  return E.jsx(
    "span",
    {
      className:
        "text-[10px] font-bold uppercase px-2 py-1 bg-gray-100 border border-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
      children: a,
    },
    a
  );
}
function L8(a, i) {
  return E.jsxs(
    "div",
    {
      className: "flex flex-col gap-8 overflow-hidden",
      children: [
        E.jsx(ct.div, {
          className:
            "h-48 border-2 border-black relative overflow-hidden flex items-center justify-center p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
          initial: { opacity: 0, x: -100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: E.jsx("img", {
            src: a.image,
            alt: a.title,
            className: "absolute inset-0 w-full h-full object-cover object-top",
          }),
        }),
        E.jsxs(ct.div, {
          className: "flex flex-col gap-4",
          initial: { opacity: 0, x: 100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: [
            E.jsx("div", {
              className:
                "bg-white border-4 border-black p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
              children: E.jsx("p", {
                className: "text-gray-800 font-bold text-sm leading-relaxed",
                children: a.description,
              }),
            }),
            E.jsx("div", {
              className: "flex flex-wrap gap-2",
              children: a.techStack.map(U8),
            }),
          ],
        }),
        E.jsx(ct.div, {
          className: "flex flex-col gap-4",
          initial: { opacity: 0, x: 100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1 },
          transition: { duration: 1.2, ease: "easeInOut", delay: 0.1 },
          children: E.jsxs("a", {
            href: a.links.demo,
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "w-full py-4 bg-black text-white text-center font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary transition-colors",
            children: ["Live Demo ", E.jsx(h8, {})],
          }),
        }),
      ],
    },
    i
  );
}
const H8 = () => {
  const a = he.c(4);
  let i;
  a[0] === Symbol.for("react.memo_cache_sentinel")
    ? ((i = [
      {
        role: "Full Stack Developer Intern",
        company: "Hardclick",
        year: "Jan 2026 - Present",
        desc: "Developing scalable full-stack web applications using React, Node.js, Express, and MongoDB. Designed RESTful APIs, worked on SaaS backend architecture, and optimized database queries to improve performance and scalability.",
        color: "bg-primary",
      },
      {
        role: "Open Source Contributor",
        company: "Hacktoberfest",
        year: "October 2025",
        desc: "Participated in the global Hacktoberfest open-source event, contributing to repositories through pull requests and collaborating with developers to improve and maintain open-source projects.",
        color: "bg-secondary",
      },
      {
        role: "Hackathon Participant",
        company: "Tech Pragyan National Hackathon",
        year: "27 March 2025",
        desc: "Secured 8th Rank by developing an innovative technology solution in a competitive hackathon environment. Collaborated with a team to design and implement a working prototype within limited time, focusing on problem-solving and rapid development.",
        color: "bg-primary",
      },
      {
        role: "Hackathon Participant",
        company: "CMR National Hackathon",
        year: "Jan 2024",
        desc: "Achieved 21st Rank while competing with teams from multiple engineering institutions. Contributed to the development of a functional solution under strict time constraints, applying software development and problem-solving skills.",
        color: "bg-secondary",
      },
    ]),
      (a[0] = i))
    : (i = a[0]);
  const o = i;
  let u;
  a[1] === Symbol.for("react.memo_cache_sentinel")
    ? ((u = E.jsx(po, {
      title: "XP GAINED",
      subtitle: "Leveling up one commit at a time",
    })),
      (a[1] = u))
    : (u = a[1]);
  let c;
  a[2] === Symbol.for("react.memo_cache_sentinel")
    ? ((c = E.jsx("div", {
      className:
        "absolute left-4 md:left-1/2 top-0 bottom-0 w-2 bg-black transform -translate-x-1/2",
    })),
      (a[2] = c))
    : (c = a[2]);
  let d;
  return (
    a[3] === Symbol.for("react.memo_cache_sentinel")
      ? ((d = E.jsxs("section", {
        id: "experience",
        className: "section-container",
        children: [
          u,
          E.jsxs("div", {
            className: "max-w-4xl mx-auto relative",
            children: [
              c,
              E.jsx("div", { className: "space-y-12", children: o.map(Y8) }),
            ],
          }),
        ],
      })),
        (a[3] = d))
      : (d = a[3]),
    d
  );
};
function Y8(a, i) {
  return E.jsxs(
    "div",
    {
      className: `flex flex-col md:flex-row gap-8 items-center relative py-4 ${i % 2 === 0 ? "md:flex-row-reverse" : ""
        }`,
      children: [
        E.jsx("div", {
          className:
            "absolute left-4 md:left-1/2 w-8 h-8 bg-black border-4 border-white rounded-full transform -translate-x-1/2 z-20",
        }),
        E.jsx(ct.div, {
          className: "w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0",
          initial: { opacity: 0, x: i % 2 === 0 ? 100 : -100 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !1, amount: 0.2 },
          transition: { duration: 1.2, ease: "easeInOut" },
          children: E.jsxs("div", {
            className:
              "bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative",
            children: [
              E.jsx(ct.div, {
                className: `absolute -top-4 -right-4 ${a.color} border-4 border-black px-4 py-1 font-black transform rotate-2 z-10`,
                initial: { opacity: 0, x: 50 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: !1, amount: 0.2 },
                transition: { duration: 0.8, delay: 0.2, ease: "easeOut" },
                children: a.year,
              }),
              E.jsxs(ct.div, {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !1, amount: 0.2 },
                transition: { duration: 1, delay: 0.4 },
                children: [
                  E.jsx("h3", {
                    className: "text-2xl font-black uppercase mb-1",
                    children: a.role,
                  }),
                  E.jsx("p", {
                    className:
                      "font-bold text-gray-600 mb-4 font-mono uppercase",
                    children: a.company,
                  }),
                ],
              }),
              E.jsx("p", {
                className:
                  "font-medium text-lg leading-snug border-t-2 border-black pt-4",
                children: a.desc,
              }),
            ],
          }),
        }),
      ],
    },
    i
  );
}
const q8 = (a) => {
  const i = he.c(48),
    { onClose: o } = a,
    [u, c] = J.useState(0),
    [d, f] = J.useState(30),
    [m, p] = J.useState("start");
  let y;
  i[0] === Symbol.for("react.memo_cache_sentinel")
    ? ((y = []), (i[0] = y))
    : (y = i[0]);
  const [v, b] = J.useState(y);
  let S, _;
  i[1] !== m
    ? ((S = () => {
      if (m !== "playing") return;
      const T = setInterval(() => {
        f((j) => (j <= 1 ? (p("gameover"), 0) : j - 1));
      }, 1e3);
      return () => clearInterval(T);
    }),
      (_ = [m]),
      (i[1] = m),
      (i[2] = S),
      (i[3] = _))
    : ((S = i[2]), (_ = i[3])),
    J.useEffect(S, _);
  let w, B;
  i[4] !== m
    ? ((w = () => {
      if (m !== "playing") return;
      const T = setInterval(() => {
        const j = {
          id: Date.now(),
          x: Math.random() * 80 + 10,
          y: Math.random() * 80 + 10,
          color: ["#FF6B6B", "#4ECDC4", "#FFD93D", "#95A5A6"][
            Math.floor(Math.random() * 4)
          ],
          speed: Math.random() * 0.5 + 0.5,
        };
        b((Z) => [...Z, j]),
          setTimeout(() => {
            b((Z) => Z.filter(($) => $.id !== j.id));
          }, 2e3);
      }, 800);
      return () => clearInterval(T);
    }),
      (B = [m]),
      (i[4] = m),
      (i[5] = w),
      (i[6] = B))
    : ((w = i[5]), (B = i[6])),
    J.useEffect(w, B);
  let H;
  i[7] === Symbol.for("react.memo_cache_sentinel")
    ? ((H = (T) => {
      c(G8), b((j) => j.filter((Z) => Z.id !== T));
    }),
      (i[7] = H))
    : (H = i[7]);
  const Y = H;
  let G;
  i[8] === Symbol.for("react.memo_cache_sentinel")
    ? ((G = () => {
      c(0), f(30), b([]), p("playing");
    }),
      (i[8] = G))
    : (G = i[8]);
  const V = G;
  let X, k, P;
  i[9] === Symbol.for("react.memo_cache_sentinel")
    ? ((k = { opacity: 0 }),
      (P = { opacity: 1 }),
      (X = { opacity: 0 }),
      (i[9] = X),
      (i[10] = k),
      (i[11] = P))
    : ((X = i[9]), (k = i[10]), (P = i[11]));
  let K;
  i[12] !== o
    ? ((K = (T) => {
      T.target === T.currentTarget && o();
    }),
      (i[12] = o),
      (i[13] = K))
    : (K = i[13]);
  let Q;
  i[14] !== u
    ? ((Q = E.jsxs("div", {
      className:
        "bg-primary px-4 py-2 border-4 border-black font-black text-xl",
      children: ["SCORE: ", u],
    })),
      (i[14] = u),
      (i[15] = Q))
    : (Q = i[15]);
  let et;
  i[16] !== d
    ? ((et = E.jsxs("div", {
      className:
        "bg-secondary px-4 py-2 border-4 border-black font-black text-xl",
      children: ["TIME: ", d, "s"],
    })),
      (i[16] = d),
      (i[17] = et))
    : (et = i[17]);
  let ft;
  i[18] !== Q || i[19] !== et
    ? ((ft = E.jsxs("div", {
      className: "flex items-center gap-4",
      children: [Q, et],
    })),
      (i[18] = Q),
      (i[19] = et),
      (i[20] = ft))
    : (ft = i[20]);
  let At;
  i[21] === Symbol.for("react.memo_cache_sentinel")
    ? ((At = E.jsx(l8, { className: "w-8 h-8" })), (i[21] = At))
    : (At = i[21]);
  let xt;
  i[22] !== o
    ? ((xt = E.jsx("button", {
      onClick: o,
      className:
        "p-2 border-4 border-black hover:bg-red-500 hover:text-white transition-colors",
      children: At,
    })),
      (i[22] = o),
      (i[23] = xt))
    : (xt = i[23]);
  let Xt;
  i[24] !== ft || i[25] !== xt
    ? ((Xt = E.jsxs("div", {
      className:
        "flex justify-between items-center border-b-4 border-black pb-4 mb-4 bg-[#fffbf0]",
      children: [ft, xt],
    })),
      (i[24] = ft),
      (i[25] = xt),
      (i[26] = Xt))
    : (Xt = i[26]);
  let Ft;
  if (i[27] !== v) {
    let T;
    i[29] === Symbol.for("react.memo_cache_sentinel")
      ? ((T = (j) =>
        E.jsx(
          ct.div,
          {
            initial: { scale: 0, rotate: 0 },
            animate: { scale: 1, rotate: [0, -10, 10, 0] },
            exit: { scale: 0, rotate: 180 },
            className: "absolute p-4 cursor-pointer",
            style: { left: `${j.x}%`, top: `${j.y}%`, color: j.color },
            onClick: (Z) => {
              Z.stopPropagation(), Y(j.id);
            },
            whileHover: { scale: 1.2 },
            whileTap: { scale: 0.8 },
            children: E.jsx(n8, {
              className: "w-12 h-12 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]",
            }),
          },
          j.id
        )),
        (i[29] = T))
      : (T = i[29]),
      (Ft = v.map(T)),
      (i[27] = v),
      (i[28] = Ft);
  } else Ft = i[28];
  let Ht;
  i[30] !== Ft
    ? ((Ht = E.jsx(hp, { children: Ft })), (i[30] = Ft), (i[31] = Ht))
    : (Ht = i[31]);
  let R;
  i[32] !== m
    ? ((R =
      m === "start" &&
      E.jsx("div", {
        className:
          "absolute inset-0 bg-black/50 flex items-center justify-center z-10",
        children: E.jsxs(ct.div, {
          initial: { scale: 0.8 },
          animate: { scale: 1 },
          className:
            "bg-accent border-4 border-black p-8 text-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-md rotate-2",
          children: [
            E.jsx(i8, { className: "w-20 h-20 mx-auto mb-4" }),
            E.jsx("h2", {
              className: "text-4xl font-black uppercase mb-4",
              children: "BUG SMASHER",
            }),
            E.jsx("p", {
              className: "font-bold text-lg mb-8",
              children:
                "Smash as many bugs as you can before time runs out! Keep the code clean!",
            }),
            E.jsx(gl, {
              onClick: V,
              className: "w-full justify-center text-2xl",
              children: "START GAME",
            }),
          ],
        }),
      })),
      (i[32] = m),
      (i[33] = R))
    : (R = i[33]);
  let q;
  i[34] !== m || i[35] !== o || i[36] !== u
    ? ((q =
      m === "gameover" &&
      E.jsx("div", {
        className:
          "absolute inset-0 bg-black/80 flex items-center justify-center z-10",
        children: E.jsxs(ct.div, {
          initial: { y: -50 },
          animate: { y: 0 },
          className:
            "bg-white border-4 border-black p-8 text-center shadow-[10px_10px_0px_0px_#FFB800] max-w-md -rotate-1",
          children: [
            E.jsx(s8, { className: "w-20 h-20 mx-auto mb-4 text-primary" }),
            E.jsx("h2", {
              className: "text-5xl font-black uppercase mb-2",
              children: "GAME OVER",
            }),
            E.jsxs("p", {
              className: "font-bold text-2xl mb-6",
              children: ["FINAL SCORE: ", u],
            }),
            E.jsxs("div", {
              className: "flex flex-col gap-4",
              children: [
                E.jsx(gl, {
                  onClick: V,
                  className: "justify-center bg-green-400",
                  children: "PLAY AGAIN",
                }),
                E.jsx(gl, {
                  onClick: o,
                  variant: "outline",
                  className: "justify-center",
                  children: "EXIT",
                }),
              ],
            }),
          ],
        }),
      })),
      (i[34] = m),
      (i[35] = o),
      (i[36] = u),
      (i[37] = q))
    : (q = i[37]);
  let F;
  i[38] !== Ht || i[39] !== R || i[40] !== q
    ? ((F = E.jsxs("div", {
      className:
        "flex-1 relative bg-gray-100 border-4 border-black overflow-hidden bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-100",
      children: [Ht, R, q],
    })),
      (i[38] = Ht),
      (i[39] = R),
      (i[40] = q),
      (i[41] = F))
    : (F = i[41]);
  let lt;
  i[42] !== Xt || i[43] !== F
    ? ((lt = E.jsxs("div", {
      className:
        "relative w-full max-w-4xl h-[80vh] bg-white border-4 border-black p-4 neo-shadow shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col overflow-hidden rounded-lg",
      children: [Xt, F],
    })),
      (i[42] = Xt),
      (i[43] = F),
      (i[44] = lt))
    : (lt = i[44]);
  let rt;
  return (
    i[45] !== K || i[46] !== lt
      ? ((rt = E.jsx(ct.div, {
        initial: k,
        animate: P,
        exit: X,
        className:
          "fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center cursor-crosshair",
        onClick: K,
        children: lt,
      })),
        (i[45] = K),
        (i[46] = lt),
        (i[47] = rt))
      : (rt = i[47]),
    rt
  );
};
function G8(a) {
  return a + 10;
}
const X8 = () => {
  const a = he.c(31),
    [i, o] = J.useState(!1),
    u = ic(),
    c = ic(),
    d = ic();
  let f, m;
  a[0] !== u || a[1] !== d
    ? ((f = () => {
      const ft = window.innerWidth * 1.4,
        At = Math.max(ft / 75, 12);
      (async () =>
        await u.start({
          x: ["-20vw", "120vw"],
          transition: {
            duration: At,
            repeat: 1 / 0,
            repeatType: "loop",
            ease: "linear",
          },
        }))(),
        d.start({
          rotate: [-20, 20, -20],
          transition: { duration: 0.5, repeat: 1 / 0, ease: "linear" },
        });
    }),
      (m = [u, d]),
      (a[0] = u),
      (a[1] = d),
      (a[2] = f),
      (a[3] = m))
    : ((f = a[2]), (m = a[3])),
    J.useEffect(f, m);
  const p = Q8;
  let y;
  a[4] !== c || a[5] !== u || a[6] !== d
    ? ((y = async () => {
      p(), u.stop();
      const et = c.start({
        y: [-10, -50, 0],
        scale: [1, 1.1, 1],
        transition: { duration: 0.5, ease: "easeOut" },
      }),
        ft = d.start({
          rotate: [130, 160, 130, 160, 130],
          transition: { duration: 0.6, ease: "easeInOut" },
        });
      o(!0), await Promise.all([et, ft]), await new Promise(K8), o(!1);
      const xt = window.innerWidth * 1.4,
        Xt = Math.max(xt / 75, 10);
      u.start({
        x: ["-20vw", "120vw"],
        transition: {
          duration: Xt,
          repeat: 1 / 0,
          repeatType: "loop",
          ease: "linear",
        },
      }),
        c.start({
          y: [0, -10, 0],
          transition: { duration: 0.5, repeat: 1 / 0, ease: "easeInOut" },
        }),
        d.start({
          rotate: [-20, 20, -20],
          transition: { duration: 0.5, repeat: 1 / 0, ease: "linear" },
        });
    }),
      (a[4] = c),
      (a[5] = u),
      (a[6] = d),
      (a[7] = y))
    : (y = a[7]);
  const v = y;
  let b;
  a[8] === Symbol.for("react.memo_cache_sentinel")
    ? ((b = { x: "-20vw" }), (a[8] = b))
    : (b = a[8]);
  let S;
  a[9] === Symbol.for("react.memo_cache_sentinel")
    ? ((S = { y: 0 }), (a[9] = S))
    : (S = a[9]);
  let _;
  a[10] !== i
    ? ((_ =
      i &&
      E.jsx(ct.div, {
        initial: { opacity: 0, scale: 0, y: 10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0 },
        className:
          "absolute -top-24 -right-16 bg-white border-4 border-black px-4 py-2 rounded-xl rounded-bl-none z-50 whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        children: E.jsx("span", {
          className: "font-black text-sm",
          children: "Ahh you caught me! Hello! 👋",
        }),
      })),
      (a[10] = i),
      (a[11] = _))
    : (_ = a[11]);
  let w;
  a[12] !== _
    ? ((w = E.jsx(hp, { children: _ })), (a[12] = _), (a[13] = w))
    : (w = a[13]);
  let B;
  a[14] === Symbol.for("react.memo_cache_sentinel")
    ? ((B = E.jsx(ct.div, {
      className: "w-2 h-2 bg-black rounded-full",
      animate: { scaleY: [1, 0.1, 1] },
      transition: { duration: 3, repeat: 1 / 0, repeatDelay: 2 },
    })),
      (a[14] = B))
    : (B = a[14]);
  let H, Y;
  a[15] === Symbol.for("react.memo_cache_sentinel")
    ? ((H = E.jsxs("div", {
      className:
        "absolute top-4 left-6 w-12 h-10 bg-white border-4 border-black rounded-t-lg z-20 flex justify-center items-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 transition-colors",
      children: [
        E.jsxs("div", {
          className: "flex gap-1",
          children: [
            B,
            E.jsx(ct.div, {
              className: "w-2 h-2 bg-black rounded-full",
              animate: { scaleY: [1, 0.1, 1] },
              transition: { duration: 3, repeat: 1 / 0, repeatDelay: 2 },
            }),
          ],
        }),
        E.jsx("div", {
          className:
            "absolute -top-6 left-1/2 w-1 h-6 bg-black -translate-x-1/2",
        }),
        E.jsx("div", {
          className:
            "absolute -top-7 left-1/2 w-3 h-3 bg-red-500 border-2 border-black rounded-full -translate-x-1/2 animate-pulse",
        }),
      ],
    })),
      (Y = E.jsx("div", {
        className: "absolute top-14 left-[42%] w-4 h-2 bg-black z-10",
      })),
      (a[15] = H),
      (a[16] = Y))
    : ((H = a[15]), (Y = a[16]));
  let G;
  a[17] === Symbol.for("react.memo_cache_sentinel")
    ? ((G = E.jsx("div", {
      className:
        "absolute top-16 left-4 w-16 h-16 bg-gray-200 border-4 border-black rounded-lg z-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center group-hover:bg-pink-300 transition-colors",
      children: E.jsx("div", {
        className: "w-10 h-8 bg-blue-300 border-2 border-black opacity-50",
      }),
    })),
      (a[17] = G))
    : (G = a[17]);
  let V;
  a[18] === Symbol.for("react.memo_cache_sentinel")
    ? ((V = E.jsx(ct.div, {
      className:
        "absolute top-20 left-0 w-4 h-12 bg-gray-400 border-2 border-black rounded-full origin-top",
      animate: { rotate: [20, -20, 20] },
      transition: { duration: 0.5, repeat: 1 / 0, ease: "linear" },
    })),
      (a[18] = V))
    : (V = a[18]);
  let X;
  a[19] !== d
    ? ((X = E.jsx(ct.div, {
      className:
        "absolute top-20 right-0 w-4 h-12 bg-gray-400 border-2 border-black rounded-full origin-top",
      animate: d,
    })),
      (a[19] = d),
      (a[20] = X))
    : (X = a[20]);
  let k, P;
  a[21] === Symbol.for("react.memo_cache_sentinel")
    ? ((k = E.jsx("div", {
      className:
        "absolute bottom-0 left-4 w-6 h-6 bg-black rounded-full animate-spin",
    })),
      (P = E.jsx("div", {
        className:
          "absolute bottom-0 right-4 w-6 h-6 bg-black rounded-full animate-spin",
      })),
      (a[21] = k),
      (a[22] = P))
    : ((k = a[21]), (P = a[22]));
  let K;
  a[23] !== c || a[24] !== X || a[25] !== w
    ? ((K = E.jsxs(ct.div, {
      className: "w-full h-full relative",
      animate: c,
      initial: S,
      onAnimationComplete: Z8,
      children: [w, H, Y, G, V, X, k, P],
    })),
      (a[23] = c),
      (a[24] = X),
      (a[25] = w),
      (a[26] = K))
    : (K = a[26]);
  let Q;
  return (
    a[27] !== u || a[28] !== v || a[29] !== K
      ? ((Q = E.jsx("div", {
        className:
          "fixed bottom-0 left-0 w-full h-48 z-[9999] pointer-events-none",
        children: E.jsx(ct.div, {
          className:
            "absolute bottom-0 w-24 h-32 origin-bottom scale-75 cursor-pointer pointer-events-auto",
          onClick: v,
          initial: b,
          animate: u,
          children: K,
        }),
      })),
        (a[27] = u),
        (a[28] = v),
        (a[29] = K),
        (a[30] = Q))
      : (Q = a[30]),
    Q
  );
};
function Q8() {
  const a = new (window.AudioContext || window.webkitAudioContext)(),
    i = a.createOscillator(),
    o = a.createGain();
  i.connect(o),
    o.connect(a.destination),
    (i.type = "sine"),
    i.frequency.setValueAtTime(200, a.currentTime),
    i.frequency.exponentialRampToValueAtTime(600, a.currentTime + 0.1),
    o.gain.setValueAtTime(0.3, a.currentTime),
    o.gain.exponentialRampToValueAtTime(0.01, a.currentTime + 0.3),
    i.start(),
    i.stop(a.currentTime + 0.3);
}
function K8(a) {
  return setTimeout(a, 2e3);
}
function Z8() { }
function k8() {
  const a = he.c(10),
    [i, o] = J.useState(!1);
  let u, c;
  a[0] === Symbol.for("react.memo_cache_sentinel")
    ? ((u = () => {
      const b = (S) => {
        S.preventDefault(), o(!0);
      };
      return (
        window.addEventListener("contextmenu", b),
        () => window.removeEventListener("contextmenu", b)
      );
    }),
      (c = []),
      (a[0] = u),
      (a[1] = c))
    : ((u = a[0]), (c = a[1])),
    J.useEffect(u, c);
  let d;
  a[2] === Symbol.for("react.memo_cache_sentinel")
    ? ((d = E.jsx(X8, {})), (a[2] = d))
    : (d = a[2]);
  let f;
  a[3] !== i
    ? ((f = i && E.jsx(q8, { onClose: () => o(!1) })), (a[3] = i), (a[4] = f))
    : (f = a[4]);
  let m;
  a[5] === Symbol.for("react.memo_cache_sentinel")
    ? ((m = E.jsx(o8, { onOpenGame: () => o(!0) })), (a[5] = m))
    : (m = a[5]);
  let p, y;
  a[6] === Symbol.for("react.memo_cache_sentinel")
    ? ((p = E.jsxs("main", {
      className: "pt-20",
      children: [
        E.jsx(m8, {}),
        E.jsx(g8, {}),
        E.jsx(R8, {}),
        E.jsx(j8, {}),
        E.jsx(H8, {}),
      ],
    })),
      (y = E.jsx(f8, {})),
      (a[6] = p),
      (a[7] = y))
    : ((p = a[6]), (y = a[7]));
  let v;
  return (
    a[8] !== f
      ? ((v = E.jsxs("div", {
        className: "min-h-screen bg-[#fffbf0]",
        children: [d, f, m, p, y],
      })),
        (a[8] = f),
        (a[9] = v))
      : (v = a[9]),
    v
  );
}
o3.createRoot(document.getElementById("root")).render(
  E.jsx(J.StrictMode, { children: E.jsx(k8, {}) })
);
