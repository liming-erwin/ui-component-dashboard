// \0rolldown/runtime.js
var o = Object.create, s = Object.defineProperty, h = Object.getOwnPropertyDescriptor, me = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) s(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || s(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, c = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of me(t)) !a.call(e, i) && i !== n && (r = h(t, i), s(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, l = /* @__PURE__ */ (() => {
	var e = /* @__PURE__ */ new WeakMap();
	return (t) => {
		var n = e.get(t);
		return n || (n = a.call(t, "module.exports") ? t["module.exports"] : c(s({}, "__esModule", { value: !0 }), t), e.set(t, n), n);
	};
})(), 
// ../../node_modules/react/cjs/react.production.js
u = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	function y() {}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ee(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var te = /\/+/g;
	function ne(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function re(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, re(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ne(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(te, "$&/") + "/"), re(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ee(o) && (o = function(e, t) {
			return E(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(te, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ne(a, u), c += re(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ne(a, u++), c += re(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return re(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ie(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return re(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ae(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var oe = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function se(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, oe);
		} catch (e) {
			oe(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function ce(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else se(ce.bind(null, e));
	}
	var le = {
		map: ie,
		forEach: function(e, t, n) {
			ie(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ie(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ie(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ee(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = le, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = ce, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ee, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ae
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = se, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.0";
})), 
// ../../node_modules/react/index.js
d = /* @__PURE__ */ e(((e, t) => {
	t.exports = u();
})), 
// ../../node_modules/react-dom/cjs/react-dom.production.js
f = /* @__PURE__ */ e(((e) => {
	var t = d();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.0";
})), 
// ../../node_modules/react-dom/index.js
p = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = f();
})), 
// ../../node_modules/react/cjs/react-jsx-runtime.production.js
m = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// ../../node_modules/react/jsx-runtime.js
n = /* @__PURE__ */ e(((e, t) => {
	t.exports = m();
})), 
// ../../node_modules/framer-motion/dist/es/context/LayoutGroupContext.mjs
g = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : o(i(e)), c(s(n, "default", {
	value: e,
	enumerable: !0
}), e)))(d(), 1), _ = g.createContext({});
// ../../node_modules/framer-motion/dist/es/utils/use-constant.mjs
function v(e) {
	let t = g.useRef(null);
	return t.current === null && (t.current = e()), t.current;
}
// ../../node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var y = typeof window < "u" ? g.useLayoutEffect : g.useEffect, 
// ../../node_modules/framer-motion/dist/es/context/PresenceContext.mjs
b = /* @__PURE__ */ g.createContext(null);
// ../../node_modules/motion-utils/dist/es/array.mjs
function x(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function S(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// ../../node_modules/motion-utils/dist/es/clamp.mjs
var C = (e, t, n) => n > t ? t : n < e ? e : n, 
// ../../node_modules/motion-utils/dist/es/global-config.mjs
w = {}, 
// ../../node_modules/motion-utils/dist/es/is-numerical-string.mjs
T = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), 
// ../../node_modules/motion-utils/dist/es/is-object.mjs
E = (e) => typeof e == "object" && !!e, 
// ../../node_modules/motion-utils/dist/es/is-zero-value-string.mjs
ee = (e) => /^0[^.\s]+$/u.test(e);
// ../../node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function te(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// ../../node_modules/motion-utils/dist/es/noop.mjs
var ne = /*#__NO_SIDE_EFFECTS__*/ (e) => e, 
// ../../node_modules/motion-utils/dist/es/pipe.mjs
re = (...e) => e.reduce((e, t) => (n) => t(e(n))), 
// ../../node_modules/motion-utils/dist/es/progress.mjs
ie = /*#__NO_SIDE_EFFECTS__*/ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, 
// ../../node_modules/motion-utils/dist/es/subscription-manager.mjs
ae = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return x(this.subscriptions, e), () => S(this.subscriptions, e);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, 
// ../../node_modules/motion-utils/dist/es/time-conversion.mjs
oe = /*#__NO_SIDE_EFFECTS__*/ (e) => e * 1e3, se = /*#__NO_SIDE_EFFECTS__*/ (e) => e / 1e3, 
// ../../node_modules/motion-utils/dist/es/velocity-per-second.mjs
ce = /*#__NO_SIDE_EFFECTS__*/ (e, t) => t ? 1e3 / t * e : 0, 
// ../../node_modules/motion-utils/dist/es/wrap.mjs
le = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, 
// ../../node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
ue = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, de = 1e-7, fe = 12;
/*#__NO_SIDE_EFFECTS__*/
function pe(e, t, n, r) {
	return e === t && n === r ? ne : (i) => i === 0 || i === 1 ? i : ue(((t) => function(e, t, n, r, i) {
		let a, o, s = 0;
		do
			o = t + (n - t) / 2, (a = ue(o, r, i) - e) > 0 ? n = o : t = o;
		while (Math.abs(a) > de && ++s < fe);
		return o;
	}(t, 0, 1, e, n))(i), t, r);
}
// ../../node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var r = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, 
// ../../node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
he = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => 1 - e(1 - t), 
// ../../node_modules/motion-utils/dist/es/easing/back.mjs
ge = /*@__PURE__*/ pe(.33, 1.53, .69, .99), _e = /*@__PURE__*/ he(ge), ve = /*@__PURE__*/ r(_e), 
// ../../node_modules/motion-utils/dist/es/easing/anticipate.mjs
ye = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * _e(e) : .5 * (2 - 2 ** (-10 * (e - 1))), 
// ../../node_modules/motion-utils/dist/es/easing/circ.mjs
be = (e) => 1 - Math.sin(Math.acos(e)), D = /* @__PURE__ */ he(be), O = /* @__PURE__ */ r(be), 
// ../../node_modules/motion-utils/dist/es/easing/ease.mjs
xe = /*@__PURE__*/ pe(.42, 0, 1, 1), Se = /*@__PURE__*/ pe(0, 0, .58, 1), Ce = /*@__PURE__*/ pe(.42, 0, .58, 1), 
// ../../node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
we = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] != "number";
// ../../node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function Te(e, t) {
	return /* @__PURE__ */ we(e) ? e[le(0, e.length, t)] : e;
}
// ../../node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var k = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] == "number", 
// ../../node_modules/motion-utils/dist/es/easing/utils/map.mjs
Ee = {
	linear: ne,
	easeIn: xe,
	easeInOut: Ce,
	easeOut: Se,
	circIn: be,
	circInOut: O,
	circOut: D,
	backIn: _e,
	backInOut: ve,
	backOut: ge,
	anticipate: ye
}, et = (e) => {
	if (/* @__PURE__ */ k(e)) {
		e.length;
		let [t, n, r, i] = e;
		return /* @__PURE__ */ pe(t, n, r, i);
	}
	return ((e) => typeof e == "string")(e) ? (Ee[e], `${e}`, Ee[e]) : e;
}, 
// ../../node_modules/motion-dom/dist/es/frameloop/order.mjs
tt = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
function nt(e, t) {
	let n = !1, r = !0, i = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	}, a = () => n = !0, o = tt.reduce((e, t) => (e[t] = (
	// ../../node_modules/motion-dom/dist/es/frameloop/render-step.mjs
	function(e) {
		let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a = /* @__PURE__ */ new WeakSet(), o = {
			delta: 0,
			timestamp: 0,
			isProcessing: !1
		};
		function s(t) {
			a.has(t) && (c.schedule(t), e()), t(o);
		}
		let c = {
			schedule: (e, i = !1, o = !1) => {
				let s = o && r ? t : n;
				return i && a.add(e), s.add(e), e;
			},
			cancel: (e) => {
				n.delete(e), a.delete(e);
			},
			process: (e) => {
				if (o = e, r) {
					i = !0;
					return;
				}
				r = !0;
				let a = t;
				t = n, n = a, t.forEach(s), t.clear(), r = !1, i && (i = !1, c.process(e));
			}
		};
		return c;
	})(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
		let a = w.useManualTiming, o = a ? i.timestamp : performance.now();
		n = !1, a || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(o - i.timestamp, 40), 1)), i.timestamp = o, i.isProcessing = !0, s.process(i), c.process(i), l.process(i), u.process(i), d.process(i), f.process(i), p.process(i), m.process(i), i.isProcessing = !1, n && t && (r = !1, e(h));
	}, g = () => {
		n = !0, r = !0, i.isProcessing || e(h);
	};
	return {
		schedule: tt.reduce((e, t) => {
			let r = o[t];
			return e[t] = (e, t = !1, i = !1) => (n || g(), r.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < tt.length; t++) o[tt[t]].cancel(e);
		},
		state: i,
		steps: o
	};
}
// ../../node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: A, cancel: rt, state: it, steps: at } = /* @__PURE__ */ nt(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ne, !0), 
// ../../node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
ot;
function st() {
	ot = void 0;
}
var ct = {
	now: () => (ot === void 0 && ct.set(it.isProcessing || w.useManualTiming ? it.timestamp : performance.now()), ot),
	set: (e) => {
		ot = e, queueMicrotask(st);
	}
}, 
// ../../node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs
lt = (e) => (t) => typeof t == "string" && t.startsWith(e), ut = /*@__PURE__*/ lt("--"), dt = /*@__PURE__*/ lt("var(--"), ft = (e) => dt(e) ? pt.test(e.split("/*")[0].trim()) : !1, pt = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function mt(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// ../../node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var ht = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, gt = {
	...ht,
	transform: (e) => C(0, 1, e)
}, _t = {
	...ht,
	default: 1
}, 
// ../../node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
vt = (e) => Math.round(e * 1e5) / 1e5, 
// ../../node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
yt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu, 
// ../../node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
bt = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, 
// ../../node_modules/motion-dom/dist/es/value/types/color/utils.mjs
xt = (e, t) => (n) => !!(typeof n == "string" && bt.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), St = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(yt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Ct = {
	...ht,
	transform: (e) => Math.round(((e) => C(0, 255, e))(e))
}, wt = {
	test: /*@__PURE__*/ xt("rgb", "red"),
	parse: /*@__PURE__*/ St("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Ct.transform(e) + ", " + Ct.transform(t) + ", " + Ct.transform(n) + ", " + vt(gt.transform(r)) + ")"
}, Tt = {
	test: /*@__PURE__*/ xt("#"),
	parse: 
	// ../../node_modules/motion-dom/dist/es/value/types/color/hex.mjs
	function(e) {
		let t = "", n = "", r = "", i = "";
		return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
			red: parseInt(t, 16),
			green: parseInt(n, 16),
			blue: parseInt(r, 16),
			alpha: i ? parseInt(i, 16) / 255 : 1
		};
	},
	transform: wt.transform
}, 
// ../../node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
Et = /*#__NO_SIDE_EFFECTS__*/ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), en = /*@__PURE__*/ Et("deg"), tn = /*@__PURE__*/ Et("%"), j = /*@__PURE__*/ Et("px"), nn = /*@__PURE__*/ Et("vh"), rn = /*@__PURE__*/ Et("vw"), an = {
	...tn,
	parse: (e) => tn.parse(e) / 100,
	transform: (e) => tn.transform(e * 100)
}, 
// ../../node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
on = {
	test: /*@__PURE__*/ xt("hsl", "hue"),
	parse: /*@__PURE__*/ St("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + tn.transform(vt(t)) + ", " + tn.transform(vt(n)) + ", " + vt(gt.transform(r)) + ")"
}, 
// ../../node_modules/motion-dom/dist/es/value/types/color/index.mjs
sn = {
	test: (e) => wt.test(e) || Tt.test(e) || on.test(e),
	parse: (e) => wt.test(e) ? wt.parse(e) : on.test(e) ? on.parse(e) : Tt.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? wt.transform(e) : on.transform(e),
	getAnimatableNone: (e) => {
		let t = sn.parse(e);
		return t.alpha = 0, sn.transform(t);
	}
}, 
// ../../node_modules/motion-dom/dist/es/value/types/utils/color-regex.mjs
cn = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, ln = "number", un = "color", dn = "var", fn = "var(", pn = "${}", mn = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function hn(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(mn, (e) => (sn.test(e) ? (r.color.push(a), i.push(un), n.push(sn.parse(e))) : e.startsWith(fn) ? (r.var.push(a), i.push(dn), n.push(e)) : (r.number.push(a), i.push(ln), n.push(parseFloat(e))), ++a, pn)).split(pn),
		indexes: r,
		types: i
	};
}
function gn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === ln ? vt(r[a]) : e === un ? sn.transform(r[a]) : r[a];
		}
		return i;
	};
}
var _n = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : ((e) => typeof e == "number" ? 0 : sn.test(e) ? sn.getAnimatableNone(e) : e)(e), vn = {
	test: 
	// ../../node_modules/motion-dom/dist/es/value/types/complex/index.mjs
	function(e) {
		return isNaN(e) && typeof e == "string" && (e.match(yt)?.length || 0) + (e.match(cn)?.length || 0) > 0;
	},
	parse: function(e) {
		return hn(e).values;
	},
	createTransformer: function(e) {
		return gn(hn(e));
	},
	getAnimatableNone: function(e) {
		let t = hn(e);
		return gn(t)(t.values.map((e, n) => _n(e, t.split[n])));
	}
};
// ../../node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function yn(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function bn({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = yn(s, r, e + 1 / 3), a = yn(s, r, e), o = yn(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// ../../node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function xn(e, t) {
	return (n) => n > 0 ? t : e;
}
// ../../node_modules/motion-dom/dist/es/utils/mix/number.mjs
var M = (e, t, n) => e + (t - e) * n, 
// ../../node_modules/motion-dom/dist/es/utils/mix/color.mjs
Sn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, Cn = [
	Tt,
	wt,
	on
], wn = (e) => Cn.find((t) => t.test(e));
function Tn(e) {
	let t = wn(e);
	if (`${e}`, !t) return !1;
	let n = t.parse(e);
	return t === on && (n = bn(n)), n;
}
var En = (e, t) => {
	let n = Tn(e), r = Tn(t);
	if (!n || !r) return xn(e, t);
	let i = { ...n };
	return (e) => (i.red = Sn(n.red, r.red, e), i.green = Sn(n.green, r.green, e), i.blue = Sn(n.blue, r.blue, e), i.alpha = M(n.alpha, r.alpha, e), wt.transform(i));
}, 
// ../../node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
er = /* @__PURE__ */ new Set(["none", "hidden"]);
// ../../node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function tr(e, t) {
	return (n) => M(e, t, n);
}
function nr(e) {
	return typeof e == "number" ? tr : typeof e == "string" ? ft(e) ? xn : sn.test(e) ? En : ar : Array.isArray(e) ? rr : typeof e == "object" ? sn.test(e) ? En : ir : xn;
}
function rr(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => nr(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function ir(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = nr(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
var ar = (e, t) => {
	let n = vn.createTransformer(t), r = hn(e), i = hn(t);
	return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? er.has(e) && !i.values.length || er.has(t) && !r.values.length ? function(e, t) {
		return er.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
	}(e, t) : re(rr(function(e, t) {
		let n = [], r = {
			color: 0,
			var: 0,
			number: 0
		};
		for (let i = 0; i < t.values.length; i++) {
			let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
			n[i] = s, r[a]++;
		}
		return n;
	}(r, i), i.values), n) : (`${e}${t}`, xn(e, t));
};
// ../../node_modules/motion-dom/dist/es/utils/mix/index.mjs
function or(e, t, n) {
	return typeof e == "number" && typeof t == "number" && typeof n == "number" ? M(e, t, n) : nr(e)(e, t);
}
// ../../node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
var sr = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => A.update(t, e),
		stop: () => rt(t),
		now: () => it.isProcessing ? it.timestamp : ct.now()
	};
}, 
// ../../node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
cr = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, 
// ../../node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
lr = 2e4;
function ur(e) {
	let t = 0, n = e.next(t);
	for (; !n.done && t < 2e4;) t += 50, n = e.next(t);
	return t >= 2e4 ? 1e400 : t;
}
// ../../node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function dr(e, t = 100, n) {
	let r = n({
		...e,
		keyframes: [0, t]
	}), i = Math.min(ur(r), lr);
	return {
		type: "keyframes",
		ease: (e) => r.next(i * e).value / t,
		duration: /* @__PURE__ */ se(i)
	};
}
// ../../node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var N = {
	stiffness: 100,
	damping: 10,
	mass: 1,
	velocity: 0,
	duration: 800,
	bounce: .3,
	visualDuration: .3,
	restSpeed: {
		granular: .01,
		default: 2
	},
	restDelta: {
		granular: .005,
		default: .5
	},
	minDuration: .01,
	maxDuration: 10,
	minDamping: .05,
	maxDamping: 1
};
function fr(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var pr = 12, mr = .001;
function hr({ duration: e = N.duration, bounce: t = N.bounce, velocity: n = N.velocity, mass: r = N.mass }) {
	let i, a;
	N.maxDuration;
	let o = 1 - t;
	o = C(N.minDamping, N.maxDamping, o), e = C(N.minDuration, N.maxDuration, /* @__PURE__ */ se(e)), o < 1 ? (i = (t) => {
		let r = t * o, i = r * e, a = r - n, s = fr(t, o), c = Math.exp(-i);
		return mr - a / s * c;
	}, a = (t) => {
		let r = t * o * e, a = r * n + n, s = o ** 2 * t ** 2 * e, c = Math.exp(-r), l = fr(t ** 2, o);
		return (-i(t) + mr > 0 ? -1 : 1) * ((a - s) * c) / l;
	}) : (i = (t) => -.001 + Math.exp(-t * e) * ((t - n) * e + 1), a = (t) => Math.exp(-t * e) * ((n - t) * (e * e)));
	let s = 5 / e, c = function(e, t, n) {
		let r = n;
		for (let n = 1; n < pr; n++) r -= e(r) / t(r);
		return r;
	}(i, a, s);
	if (e = /* @__PURE__ */ oe(e), isNaN(c)) return {
		stiffness: N.stiffness,
		damping: N.damping,
		duration: e
	};
	{
		let t = c ** 2 * r;
		return {
			stiffness: t,
			damping: o * 2 * Math.sqrt(r * t),
			duration: e
		};
	}
}
var gr = ["duration", "bounce"], _r = [
	"stiffness",
	"damping",
	"mass"
];
function vr(e, t) {
	return t.some((t) => e[t] !== void 0);
}
function P(e = N.visualDuration, t = N.bounce) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, { restSpeed: r, restDelta: i } = n, a = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], s = {
		done: !1,
		value: a
	}, { stiffness: c, damping: l, mass: u, duration: d, velocity: f, isResolvedFromDuration: p } = function(e) {
		let t = {
			velocity: N.velocity,
			stiffness: N.stiffness,
			damping: N.damping,
			mass: N.mass,
			isResolvedFromDuration: !1,
			...e
		};
		if (!vr(e, _r) && vr(e, gr)) {
			if (t.velocity = 0, e.visualDuration) {
				let n = e.visualDuration, r = 2 * Math.PI / (n * 1.2), i = r * r, a = 2 * C(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
				t = {
					...t,
					mass: N.mass,
					stiffness: i,
					damping: a
				};
			} else {
				let n = hr({
					...e,
					velocity: 0
				});
				t = {
					...t,
					...n,
					mass: N.mass
				}, t.isResolvedFromDuration = !0;
			}
		}
		return t;
	}({
		...n,
		velocity: -/* @__PURE__ */ se(n.velocity || 0)
	}), m = f || 0, h = l / (2 * Math.sqrt(c * u)), g = o - a, _ = /* @__PURE__ */ se(Math.sqrt(c / u)), v = Math.abs(g) < 5;
	r ||= v ? N.restSpeed.granular : N.restSpeed.default, i ||= v ? N.restDelta.granular : N.restDelta.default;
	let y, b, x, S, w, T;
	if (h < 1) x = fr(_, h), S = (m + h * _ * g) / x, y = (e) => {
		let t = Math.exp(-h * _ * e);
		return o - t * (S * Math.sin(x * e) + g * Math.cos(x * e));
	}, w = h * _ * S + g * x, T = h * _ * g - S * x, b = (e) => Math.exp(-h * _ * e) * (w * Math.sin(x * e) + T * Math.cos(x * e));
	else if (h === 1) {
		y = (e) => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
		let e = m + _ * g;
		b = (t) => Math.exp(-_ * t) * (_ * e * t - m);
	} else {
		let e = _ * Math.sqrt(h * h - 1);
		y = (t) => {
			let n = Math.exp(-h * _ * t), r = Math.min(e * t, 300);
			return o - n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r)) / e;
		};
		let t = (m + h * _ * g) / e, n = h * _ * t - g * e, r = h * _ * g - t * e;
		b = (t) => {
			let i = Math.exp(-h * _ * t), a = Math.min(e * t, 300);
			return i * (n * Math.sinh(a) + r * Math.cosh(a));
		};
	}
	let E = {
		calculatedDuration: p && d || null,
		velocity: (e) => /* @__PURE__ */ oe(b(e)),
		next: (e) => {
			if (!p && h < 1) {
				let t = Math.exp(-h * _ * e), n = Math.sin(x * e), a = Math.cos(x * e), c = o - t * (S * n + g * a), l = /* @__PURE__ */ oe(t * (w * n + T * a));
				return s.done = Math.abs(l) <= r && Math.abs(o - c) <= i, s.value = s.done ? o : c, s;
			}
			let t = y(e);
			if (p) s.done = e >= d;
			else {
				let n = /* @__PURE__ */ oe(b(e));
				s.done = Math.abs(n) <= r && Math.abs(o - t) <= i;
			}
			return s.value = s.done ? o : t, s;
		},
		toString: () => {
			let e = Math.min(ur(E), lr), t = cr((t) => E.next(e * t).value, e, 30);
			return e + "ms " + t;
		},
		toTransition: () => {}
	};
	return E;
}
P.applyToOptions = (e) => {
	let t = dr(e, 100, P);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ oe(t.duration), e.type = "keyframes", e;
};
// ../../node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var yr = 5;
function br(e, t, n) {
	let r = Math.max(t - yr, 0);
	return /* @__PURE__ */ ce(n - e(r), t - r);
}
// ../../node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function xr({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = n * t, m = d + p, h = o === void 0 ? m : o(m);
	h !== m && (p = h - d);
	let g = (e) => -p * Math.exp(-e / r), _ = (e) => h + g(e), v = (e) => {
		let t = g(e), n = _(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? h : n;
	}, y, b, x = (e) => {
		((e) => s !== void 0 && e < s || c !== void 0 && e > c)(f.value) && (y = e, b = P({
			keyframes: [f.value, ((e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c)(f.value)],
			velocity: br(_, e, f.value),
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return x(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !b && y === void 0 && (t = !0, v(e), x(e)), y !== void 0 && e >= y ? b.next(e - y) : (!t && v(e), f);
		}
	};
}
function Sr(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (t.length, a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = (
	// ../../node_modules/motion-dom/dist/es/utils/interpolate.mjs
	function(e, t, n) {
		let r = [], i = n || w.mix || or, a = e.length - 1;
		for (let n = 0; n < a; n++) {
			let a = i(e[n], e[n + 1]);
			t && (a = re(Array.isArray(t) ? t[n] || ne : t, a)), r.push(a);
		}
		return r;
	})(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ ie(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(C(e[0], e[a - 1], t)) : l;
}
// ../../node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function Cr(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ ie(0, t, r);
		e.push(M(n, 1, i));
	}
}
// ../../node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function wr(e) {
	let t = [0];
	return Cr(t, e.length - 1), t;
}
function Tr({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
	let i = /* @__PURE__ */ we(r) ? r.map(et) : et(r), a = {
		done: !1,
		value: t[0]
	}, o = Sr((
	// ../../node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
	function(e, t) {
		return e.map((e) => e * t);
	})(n && n.length === t.length ? n : wr(t), e), t, { ease: Array.isArray(i) ? i : (
	// ../../node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
	function(e, t) {
		return e.map(() => t || Ce).splice(0, e.length - 1);
	})(t, i) });
	return {
		calculatedDuration: e,
		next: (t) => (a.value = o(t), a.done = t >= e, a)
	};
}
// ../../node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
var Er = (e) => e !== null;
function ei(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a = e.filter(Er), o = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : a.length - 1;
	return !o || r === void 0 ? a[o] : r;
}
// ../../node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var ti = {
	decay: xr,
	inertia: xr,
	tween: Tr,
	keyframes: Tr,
	spring: P
};
function ni(e) {
	typeof e.type == "string" && (e.type = ti[e.type]);
}
// ../../node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var ri = class {
	constructor() {
		this.updateFinished();
	}
	get finished() {
		return this._finished;
	}
	updateFinished() {
		this._finished = new Promise((e) => {
			this.resolve = e;
		});
	}
	notifyFinished() {
		this.resolve();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, 
// ../../node_modules/motion-dom/dist/es/animation/JSAnimation.mjs
ii = (e) => e / 100, ai = class extends ri {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options;
			e && e.updatedAt !== ct.now() && this.tick(ct.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
	}
	initAnimation() {
		let { options: e } = this;
		ni(e);
		let { type: t = Tr, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || Tr;
		s !== Tr && typeof o[0] != "number" && (this.mixKeyframes = re(ii, or(o[0], o[1])), o = [0, 100]);
		let c = s({
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = ur(c));
		let { calculatedDuration: l } = c;
		this.calculatedDuration = l, this.resolvedDuration = l + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		let t = Math.round(e - this.startTime) * this.playbackSpeed;
		this.currentTime = this.holdTime === null ? t : this.holdTime;
	}
	tick(e, t = !1) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o, calculatedDuration: s } = this;
		if (this.startTime === null) return n.next(0);
		let { delay: c = 0, keyframes: l, repeat: u, repeatType: d, repeatDelay: f, type: p, onUpdate: m, finalKeyframe: h } = this.options;
		this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1), _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
		this.currentTime = Math.max(g, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let v = this.currentTime, y = n, b;
		if (u) {
			let e = Math.min(this.currentTime, r) / o, t = Math.floor(e), n = e % 1;
			!n && e >= 1 && (n = 1), n === 1 && t--, (t = Math.min(t, u + 1)) % 2 && (d === "reverse" ? (n = 1 - n, f && (n -= f / o)) : d === "mirror" && (y = a)), v = C(0, 1, n) * o;
		}
		_ ? (this.delayState.value = l[0], b = this.delayState) : b = y.next(v), i && !_ && (b.value = i(b.value));
		let { done: x } = b;
		!_ && s !== null && (x = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
		let S = this.holdTime === null && (this.state === "finished" || this.state === "running" && x);
		return S && p !== xr && (b.value = ei(l, this.options, h, this.speed)), m && m(b.value), S && this.finish(), b;
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	get duration() {
		return /* @__PURE__ */ se(this.calculatedDuration);
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ se(e);
	}
	get time() {
		return /* @__PURE__ */ se(this.currentTime);
	}
	set time(e) {
		e = /* @__PURE__ */ oe(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		let e = this.currentTime;
		return e <= 0 ? this.options.velocity || 0 : this.generator.velocity ? this.generator.velocity(e) : br((e) => this.generator.next(e).value, e, this.generator.next(e).value);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(ct.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ se(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = sr, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? n : this.startTime = n - this.holdTime, this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(ct.now()), this.holdTime = this.currentTime;
	}
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
	}
	finish() {
		this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
	}
	stopDriver() {
		this.driver &&= (this.driver.stop(), void 0);
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
oi = (e) => e * 180 / Math.PI, si = (e) => li(oi(Math.atan2(e[1], e[0]))), ci = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: si,
	rotateZ: si,
	skewX: (e) => oi(Math.atan(e[1])),
	skewY: (e) => oi(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, li = (e) => ((e %= 360) < 0 && (e += 360), e), ui = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), di = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), fi = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: ui,
	scaleY: di,
	scale: (e) => (ui(e) + di(e)) / 2,
	rotateX: (e) => li(oi(Math.atan2(e[6], e[5]))),
	rotateY: (e) => li(oi(Math.atan2(-e[2], e[0]))),
	rotateZ: si,
	rotate: si,
	skewX: (e) => oi(Math.atan(e[4])),
	skewY: (e) => oi(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function pi(e) {
	return +!!e.includes("scale");
}
function mi(e, t) {
	if (!e || e === "none") return pi(t);
	let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u), r, i;
	if (n) r = fi, i = n;
	else {
		let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
		r = ci, i = t;
	}
	if (!i) return pi(t);
	let a = r[t], o = i[1].split(",").map(gi);
	return typeof a == "function" ? a(o) : o[a];
}
var hi = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return mi(n, t);
};
function gi(e) {
	return parseFloat(e.trim());
}
// ../../node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var _i = [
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
	"skewY"
], vi = /* @__PURE__ */ new Set([..._i, "pathRotation"]), 
// ../../node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
yi = (e) => e === ht || e === j, bi = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), xi = _i.filter((e) => !bi.has(e)), Si = {
	width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }) => {
		let i = e.max - e.min;
		return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
	},
	height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }) => {
		let i = e.max - e.min;
		return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
	},
	top: (e, { top: t }) => parseFloat(t),
	left: (e, { left: t }) => parseFloat(t),
	bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
	right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
	x: (e, { transform: t }) => mi(t, "x"),
	y: (e, { transform: t }) => mi(t, "y")
};
Si.translateX = Si.x, Si.translateY = Si.y;
// ../../node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
var Ci = /* @__PURE__ */ new Set(), wi = !1, Ti = !1, Ei = !1;
function ea() {
	if (Ti) {
		let e = Array.from(Ci).filter((e) => e.needsMeasurement), t = new Set(e.map((e) => e.element)), n = /* @__PURE__ */ new Map();
		t.forEach((e) => {
			let t = function(e) {
				let t = [];
				return xi.forEach((n) => {
					let r = e.getValue(n);
					r !== void 0 && (t.push([n, r.get()]), r.set(+!!n.startsWith("scale")));
				}), t;
			}(e);
			t.length && (n.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = n.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	wi = Ti = !1, Ci.forEach((e) => e.complete(Ei)), Ci.clear();
}
function ta() {
	Ci.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Ti = !0);
	});
}
var na = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Ci.add(this), wi || (wi = !0, A.read(ta), A.resolveKeyframes(ea))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = n.readValue(t, a);
				r != null && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		{
			let t = e;
			for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1]);
		}
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Ci.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (Ci.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
ra = (e) => e.startsWith("--");
// ../../node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function ia(e, t, n) {
	ra(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// ../../node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var aa = {};
// ../../node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function oa(e, t) {
	let n = /* @__PURE__ */ te(e);
	return () => aa[t] ?? n();
}
// ../../node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var sa = /* @__PURE__ */ oa(() => window.ScrollTimeline !== void 0, "scrollTimeline"), 
// ../../node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
ca = /*@__PURE__*/ oa(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), 
// ../../node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
la = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, 
// ../../node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
ua = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ la([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ la([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ la([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ la([
		.33,
		1.53,
		.69,
		.99
	])
};
// ../../node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function da(e, t) {
	if (e) return typeof e == "function" ? ca() ? cr(e, t) : "ease-out" : /* @__PURE__ */ k(e) ? la(e) : Array.isArray(e) ? e.map((e) => da(e, t) || ua.easeOut) : ua[e];
}
// ../../node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function fa(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = da(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
// ../../node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function pa(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// ../../node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function ma({ type: e, ...t }) {
	return pa(e) && ca() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// ../../node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var ha = class extends ri {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, e.type;
		let c = ma(e);
		this.animation = fa(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
			if (this.finishedTime = this.time, !i) {
				let e = ei(r, this.options, o, this.speed);
				this.updateMotionValue && this.updateMotionValue(e), ia(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		};
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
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
		} catch {}
	}
	stop() {
		if (this.isStopped) return;
		this.isStopped = !0;
		let { state: e } = this;
		e !== "idle" && e !== "finished" && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ se(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ se(e);
	}
	get time() {
		return /* @__PURE__ */ se(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ oe(e), t && this.animation.pause();
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && sa() ? (this.animation.timeline = e, t && (this.animation.rangeStart = t), n && (this.animation.rangeEnd = n), ne) : r(this);
	}
}, 
// ../../node_modules/motion-dom/dist/es/animation/waapi/utils/unsupported-easing.mjs
ga = {
	anticipate: ye,
	backInOut: ve,
	circInOut: O
}, 
// ../../node_modules/motion-dom/dist/es/animation/NativeAnimationExtended.mjs
_a = 10, va = class extends ha {
	constructor(e) {
		typeof e.ease == "string" && e.ease in ga && (e.ease = ga[e.ease]), ni(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	updateMotionValue(e) {
		let { motionValue: t, onUpdate: n, onComplete: r, element: i, ...a } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let o = new ai({
			...a,
			autoplay: !1
		}), s = Math.max(_a, ct.now() - this.startTime), c = C(0, _a, s - _a), l = o.sample(s).value, { name: u } = this.options;
		i && u && ia(i, u, l), t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c), o.stop();
	}
}, 
// ../../node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
ya = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (vn.test(e) || e === "0") && !e.startsWith("url("));
// ../../node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function ba(e) {
	e.duration = 0, e.type = "keyframes";
}
// ../../node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var xa = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform",
	"backgroundColor"
]), 
// ../../node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
Sa = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, 
// ../../node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
Ca = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]), wa = /*@__PURE__*/ te(() => Object.hasOwnProperty.call(Element.prototype, "animate")), 
// ../../node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
Ta = 40, Ea = class extends ri {
	constructor({ autoplay: e = !0, delay: t = 0, type: n = "keyframes", repeat: r = 0, repeatDelay: i = 0, repeatType: a = "loop", keyframes: o, name: s, motionValue: c, element: l, ...u }) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = ct.now();
		let d = {
			autoplay: e,
			delay: t,
			type: n,
			repeat: r,
			repeatDelay: i,
			repeatType: a,
			name: s,
			motionValue: c,
			element: l,
			...u
		}, f = l?.KeyframeResolver || na;
		this.keyframeResolver = new f(o, (e, t, n) => this.onKeyframesResolved(e, t, d, !n), s, c, l), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = ct.now();
		let u = !0;
		(function(e, t, n, r) {
			let i = e[0];
			if (i === null) return !1;
			if (t === "display" || t === "visibility") return !0;
			let a = e[e.length - 1], o = ya(i, t), s = ya(a, t);
			return `${t}${i}${a}${o ? a : i}`, !o || !s ? !1 : (
			// ../../node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
			function(e) {
				let t = e[0];
				if (e.length === 1) return !0;
				for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
			})(e) || (n === "spring" || pa(n)) && r;
		})(e, i, a, o) || (u = !1, (w.instantAnimations || !s) && l?.(ei(e, n, t)), e[0] = e[e.length - 1], ba(n), n.repeat = 0);
		let d = {
			startTime: r ? this.resolvedAt && this.resolvedAt - this.createdAt > Ta ? this.resolvedAt : this.createdAt : void 0,
			finalKeyframe: t,
			...n,
			keyframes: e
		}, f = u && !c && function(e) {
			let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e, c = t?.owner?.current;
			if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
			let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
			return wa() && n && (xa.has(n) || Ca.has(n) && function(e) {
				for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && Sa.test(e[t])) return !0;
				return !1;
			}(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia";
		}(d), p = d.motionValue?.owner?.current, m;
		if (f) try {
			m = new va({
				...d,
				element: p
			});
		} catch {
			m = new ai(d);
		}
		else m = new ai(d);
		m.finished.then(() => {
			this.notifyFinished();
		}).catch(ne), this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), void 0), this._animation = m;
	}
	get finished() {
		return this._animation ? this.animation.finished : this._finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), Ei = !0, ta(), ea(), Ei = !1), this._animation;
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
	set time(e) {
		this.animation.time = e;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(e) {
		this.animation.speed = e;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(e) {
		return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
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
}, 
// ../../node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
eo = class {
	constructor(e) {
		this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	setAll(e, t) {
		for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		this.setAll("time", e);
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		this.setAll("speed", e);
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return to(this.animations, "duration");
	}
	get iterationDuration() {
		return to(this.animations, "iterationDuration");
	}
	runAll(e) {
		this.animations.forEach((t) => t[e]());
	}
	play() {
		this.runAll("play");
	}
	pause() {
		this.runAll("pause");
	}
	cancel() {
		this.runAll("cancel");
	}
	complete() {
		this.runAll("complete");
	}
};
function to(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// ../../node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var no = class extends eo {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// ../../node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
function ro(e, t, n, r = 0, i = 1) {
	let a = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t), o = e.size, s = (o - 1) * r;
	return typeof n == "function" ? n(a, o) : i === 1 ? a * r : s - a * r;
}
// ../../node_modules/motion-dom/dist/es/value/index.mjs
var io = 30, ao = { current: void 0 }, oo = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = ct.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = ct.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = ((e) => !isNaN(parseFloat(e)))(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return this.on("change", e);
	}
	on(e, t) {
		this.events[e] || (this.events[e] = new ae());
		let n = this.events[e].add(t);
		return e === "change" ? () => {
			n(), A.read(() => {
				this.events.change.getSize() || this.stop();
			});
		} : n;
	}
	clearListeners() {
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
	dirty() {
		this.events.change?.notify(this.current);
	}
	addDependent(e) {
		this.dependents ||= /* @__PURE__ */ new Set(), this.dependents.add(e);
	}
	removeDependent(e) {
		this.dependents && this.dependents.delete(e);
	}
	get() {
		return ao.current && ao.current.push(this), this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = ct.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > io) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, io);
		return /* @__PURE__ */ ce(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return this.stop(), new Promise((t) => {
			this.hasAnimated = !0, this.animation = e(t), this.events.animationStart && this.events.animationStart.notify();
		}).then(() => {
			this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
		});
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
	}
	isAnimating() {
		return !!this.animation;
	}
	clearAnimation() {
		delete this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
};
function so(e, t) {
	return new oo(e, t);
}
// ../../node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function co(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// ../../node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function lo(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : co(n, e);
}
// ../../node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var uo = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, fo = {
	type: "keyframes",
	duration: .8
}, po = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, mo = (e, { keyframes: t }) => t.length > 2 ? fo : vi.has(e) ? e.startsWith("scale") ? ((e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}))(t[1]) : uo : po, 
// ../../node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
ho = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed"
]), 
// ../../node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
go = (e, t, n, r = {}, i, a) => (o) => {
	let s = lo(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ oe(c);
	let u = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...s,
		delay: -l,
		onUpdate: (e) => {
			t.set(e), s.onUpdate && s.onUpdate(e);
		},
		onComplete: () => {
			o(), s.onComplete && s.onComplete();
		},
		name: e,
		motionValue: t,
		element: a ? void 0 : i
	};
	(function(e) {
		for (let t in e) if (!ho.has(t)) return !0;
		return !1;
	})(s) || Object.assign(u, mo(e, u)), u.duration &&= /* @__PURE__ */ oe(u.duration), u.repeatDelay &&= /* @__PURE__ */ oe(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (ba(u), u.delay === 0 && (d = !0)), (w.instantAnimations || w.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, ba(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = ei(u.keyframes, s);
		if (e !== void 0) {
			A.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new ai(u) : new Ea(u);
}, 
// ../../node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
_o = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function vo(e, t, n = 1) {
	`${e}`;
	let [r, i] = function(e) {
		let t = _o.exec(e);
		if (!t) return [,];
		let [, n, r, i] = t;
		return [`--${n ?? r}`, i];
	}(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return T(e) ? parseFloat(e) : e;
	}
	return ft(i) ? vo(i, t, n + 1) : i;
}
// ../../node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function yo(e) {
	let t = [{}, {}];
	return e?.values.forEach((e, n) => {
		t[0][n] = e.get(), t[1][n] = e.getVelocity();
	}), t;
}
function bo(e, t, n, r) {
	if (typeof t == "function") {
		let [i, a] = yo(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
		let [i, a] = yo(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	return t;
}
// ../../node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function xo(e, t, n) {
	let r = e.getProps();
	return bo(r, t, n === void 0 ? r.custom : n, e);
}
// ../../node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var So = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	..._i
]), 
// ../../node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs
Co = (e) => Array.isArray(e);
// ../../node_modules/motion-dom/dist/es/render/utils/setters.mjs
function wo(e, t, n) {
	e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, so(n));
}
function To(e) {
	return Co(e) ? e[e.length - 1] || 0 : e;
}
// ../../node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var Eo = (e) => !!(e && e.getVelocity);
// ../../node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function es(e, t) {
	let n = e.getValue("willChange");
	if (Eo(n) && n.add) return n.add(t);
	if (!n && w.WillChange) {
		let n = new w.WillChange("auto");
		e.addValue("willChange", n), n.add(t);
	}
}
// ../../node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function ts(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var ns = "data-" + ts("framerAppearId");
// ../../node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function rs(e) {
	return e.props[ns];
}
// ../../node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
function is({ protectedKeys: e, needsAnimating: t }, n) {
	let r = e.hasOwnProperty(n) && t[n] !== !0;
	return t[n] = !1, r;
}
function as(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
	let { transition: a, transitionEnd: o, ...s } = t, c = e.getDefaultTransition();
	a = a ? co(a, c) : c;
	let l = a?.reduceMotion, u = a?.skipAnimations;
	r && (a = r);
	let d = [], f = i && e.animationState && e.animationState.getState()[i], p = a?.path;
	p && p.animateVisualElement(e, s, a, n, d);
	for (let t in s) {
		let r = e.getValue(t, e.latestValues[t] ?? null), i = s[t];
		if (i === void 0 || f && is(f, t)) continue;
		let o = {
			delay: n,
			...lo(a || {}, t)
		};
		u && (o.skipAnimations = !0);
		let c = r.get();
		if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
			A.update(() => r.set(i));
			continue;
		}
		let p = !1;
		if (window.MotionHandoffAnimation) {
			let n = rs(e);
			if (n) {
				let e = window.MotionHandoffAnimation(n, t, A);
				e !== null && (o.startTime = e, p = !0);
			}
		}
		es(e, t);
		let m = l ?? e.shouldReduceMotion;
		r.start(go(t, r, i, m && So.has(t) ? { type: !1 } : o, e, p));
		let h = r.animation;
		h && d.push(h);
	}
	if (o) {
		let t = () => A.update(() => {
			o && function(e, t) {
				let { transitionEnd: n = {}, transition: r = {}, ...i } = xo(e, t) || {};
				i = {
					...i,
					...n
				};
				for (let t in i) wo(e, t, To(i[t]));
			}(e, o);
		});
		d.length ? Promise.all(d).then(t) : t();
	}
	return d;
}
// ../../node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function os(e, t, n = {}) {
	let r = xo(e, t, n.type === "exit" ? e.presenceContext?.custom : void 0), { transition: i = e.getDefaultTransition() || {} } = r || {};
	n.transitionOverride && (i = n.transitionOverride);
	let a = r ? () => Promise.all(as(e, r, n)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (r = 0) => {
		let { delayChildren: a = 0, staggerChildren: o, staggerDirection: s } = i;
		return ss(e, t, r, a, o, s, n);
	} : () => Promise.resolve(), { when: s } = i;
	if (s) {
		let [e, t] = s === "beforeChildren" ? [a, o] : [o, a];
		return e().then(() => t());
	}
	return Promise.all([a(), o(n.delay)]);
}
function ss(e, t, n = 0, r = 0, i = 0, a = 1, o) {
	let s = [];
	for (let c of e.variantChildren) c.notify("AnimationStart", t), s.push(os(c, t, {
		...o,
		delay: n + (typeof r == "function" ? 0 : r) + ro(e.variantChildren, c, r, i, a)
	}).then(() => c.notify("AnimationComplete", t)));
	return Promise.all(s);
}
// ../../node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function cs(e, t, n = {}) {
	e.notify("AnimationStart", t);
	let r;
	if (Array.isArray(t)) {
		let i = t.map((t) => os(e, t, n));
		r = Promise.all(i);
	} else if (typeof t == "string") r = os(e, t, n);
	else {
		let i = typeof t == "function" ? xo(e, t, n.custom) : t;
		r = Promise.all(as(e, i, n));
	}
	return r.then(() => {
		e.notify("AnimationComplete", t);
	});
}
// ../../node_modules/motion-dom/dist/es/value/types/auto.mjs
var ls = {
	test: (e) => e === "auto",
	parse: (e) => e
}, 
// ../../node_modules/motion-dom/dist/es/value/types/test.mjs
us = (e) => (t) => t.test(e), 
// ../../node_modules/motion-dom/dist/es/value/types/dimensions.mjs
ds = [
	ht,
	j,
	tn,
	en,
	rn,
	nn,
	ls
], fs = (e) => ds.find(us(e));
// ../../node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function ps(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || ee(e);
}
// ../../node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
var ms = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function hs(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(yt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!ms.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var gs = /\b([a-z-]*)\(.*?\)/gu, _s = {
	...vn,
	getAnimatableNone: (e) => {
		let t = e.match(gs);
		return t ? t.map(hs).join(" ") : e;
	}
}, 
// ../../node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
vs = {
	...vn,
	getAnimatableNone: (e) => {
		let t = vn.parse(e);
		return vn.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, 
// ../../node_modules/motion-dom/dist/es/value/types/int.mjs
ys = {
	...ht,
	transform: Math.round
}, 
// ../../node_modules/motion-dom/dist/es/value/types/maps/number.mjs
bs = {
	borderWidth: j,
	borderTopWidth: j,
	borderRightWidth: j,
	borderBottomWidth: j,
	borderLeftWidth: j,
	borderRadius: j,
	borderTopLeftRadius: j,
	borderTopRightRadius: j,
	borderBottomRightRadius: j,
	borderBottomLeftRadius: j,
	width: j,
	maxWidth: j,
	height: j,
	maxHeight: j,
	top: j,
	right: j,
	bottom: j,
	left: j,
	inset: j,
	insetBlock: j,
	insetBlockStart: j,
	insetBlockEnd: j,
	insetInline: j,
	insetInlineStart: j,
	insetInlineEnd: j,
	padding: j,
	paddingTop: j,
	paddingRight: j,
	paddingBottom: j,
	paddingLeft: j,
	paddingBlock: j,
	paddingBlockStart: j,
	paddingBlockEnd: j,
	paddingInline: j,
	paddingInlineStart: j,
	paddingInlineEnd: j,
	margin: j,
	marginTop: j,
	marginRight: j,
	marginBottom: j,
	marginLeft: j,
	marginBlock: j,
	marginBlockStart: j,
	marginBlockEnd: j,
	marginInline: j,
	marginInlineStart: j,
	marginInlineEnd: j,
	fontSize: j,
	backgroundPositionX: j,
	backgroundPositionY: j,
	rotate: en,
	pathRotation: en,
	rotateX: en,
	rotateY: en,
	rotateZ: en,
	scale: _t,
	scaleX: _t,
	scaleY: _t,
	scaleZ: _t,
	skew: en,
	skewX: en,
	skewY: en,
	distance: j,
	translateX: j,
	translateY: j,
	translateZ: j,
	x: j,
	y: j,
	z: j,
	perspective: j,
	transformPerspective: j,
	opacity: gt,
	originX: an,
	originY: an,
	originZ: j,
	zIndex: ys,
	fillOpacity: gt,
	strokeOpacity: gt,
	numOctaves: ys
}, 
// ../../node_modules/motion-dom/dist/es/value/types/maps/defaults.mjs
xs = {
	...bs,
	color: sn,
	backgroundColor: sn,
	outlineColor: sn,
	fill: sn,
	stroke: sn,
	borderColor: sn,
	borderTopColor: sn,
	borderRightColor: sn,
	borderBottomColor: sn,
	borderLeftColor: sn,
	filter: _s,
	WebkitFilter: _s,
	mask: vs,
	WebkitMask: vs
}, Ss = (e) => xs[e], 
// ../../node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
Cs = /*@__PURE__*/ new Set([_s, vs]);
function ws(e, t) {
	let n = Ss(e);
	return Cs.has(n) || (n = vn), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
// ../../node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Ts = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]), 
// ../../node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
Es = class extends na {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t || !t.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), ft(r))) {
				let i = vo(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !So.has(n) || e.length !== 2) return;
		let [r, i] = e, a = fs(r), o = fs(i);
		if (mt(r) !== mt(i) && Si[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (yi(a) && yi(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else Si[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || ps(e[t])) && n.push(t);
		n.length && function(e, t, n) {
			let r = 0, i;
			for (; r < e.length && !i;) {
				let t = e[r];
				typeof t == "string" && !Ts.has(t) && hn(t).values.length && (i = e[r]), r++;
			}
			if (i && n) for (let r of t) e[r] = ws(n, i);
		}(e, n, t);
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e || !e.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Si[n](e.measureViewportBox(), window.getComputedStyle(e.current)), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && e.getValue(n, r).jump(r, !1);
	}
	measureEndState() {
		let { element: e, name: t, unresolvedKeyframes: n } = this;
		if (!e || !e.current) return;
		let r = e.getValue(t);
		r && r.jump(this.measuredOrigin, !1);
		let i = n.length - 1, a = n[i];
		n[i] = Si[t](e.measureViewportBox(), window.getComputedStyle(e.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), this.removedTransforms?.length && this.removedTransforms.forEach(([t, n]) => {
			e.getValue(t).set(n);
		}), this.resolveNoneKeyframes();
	}
}, 
// ../../node_modules/motion-dom/dist/es/utils/border-radius.mjs
ec = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
];
// ../../node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function tc(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = document;
		t && (r = t.current);
		let i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// ../../node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var nc = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
// ../../node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function rc(e) {
	return E(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// ../../node_modules/motion-dom/dist/es/frameloop/microtask.mjs
var { schedule: ic, cancel: ac } = /* @__PURE__ */ nt(queueMicrotask, !1), 
// ../../node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
oc = {
	x: !1,
	y: !1
};
function sc() {
	return oc.x || oc.y;
}
// ../../node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function cc(e, t) {
	let n = tc(e), r = new AbortController();
	return [
		n,
		{
			passive: !0,
			...t,
			signal: r.signal
		},
		() => r.abort()
	];
}
function lc(e, t, n = {}) {
	let [r, i, a] = cc(e, n);
	return r.forEach((e) => {
		let n = !1, r = !1, a, o = () => {
			e.removeEventListener("pointerleave", u);
		}, s = (e) => {
			a &&= (a(e), void 0), o();
		}, c = (e) => {
			n = !1, window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), r && (r = !1, s(e));
		}, l = () => {
			n = !0, window.addEventListener("pointerup", c, i), window.addEventListener("pointercancel", c, i);
		}, u = (e) => {
			e.pointerType !== "touch" && (n ? r = !0 : s(e));
		};
		e.addEventListener("pointerenter", (n) => {
			if (n.pointerType === "touch" || sc()) return;
			r = !1;
			let o = t(e, n);
			typeof o == "function" && (a = o, e.addEventListener("pointerleave", u, i));
		}, i), e.addEventListener("pointerdown", l, i);
	}), a;
}
// ../../node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
var uc = (e, t) => t ? e === t || uc(e, t.parentElement) : !1, 
// ../../node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs
dc = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, 
// ../../node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs
fc = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]), pc = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]), 
// ../../node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs
mc = /* @__PURE__ */ new WeakSet();
// ../../node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
function hc(e) {
	return (t) => {
		t.key === "Enter" && e(t);
	};
}
function gc(e, t) {
	e.dispatchEvent(new PointerEvent("pointer" + t, {
		isPrimary: !0,
		bubbles: !0
	}));
}
var _c = (e, t) => {
	let n = e.currentTarget;
	if (!n) return;
	let r = hc(() => {
		if (mc.has(n)) return;
		gc(n, "down");
		let e = hc(() => {
			gc(n, "up");
		});
		n.addEventListener("keyup", e, t), n.addEventListener("blur", () => gc(n, "cancel"), t);
	});
	n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
};
// ../../node_modules/motion-dom/dist/es/gestures/press/index.mjs
function vc(e) {
	return dc(e) && !sc();
}
var yc = /* @__PURE__ */ new WeakSet();
function bc(e, t, n = {}) {
	let [r, i, a] = cc(e, n), o = (e) => {
		let r = e.currentTarget;
		if (!vc(e) || yc.has(e)) return;
		mc.add(r), n.stopPropagation && yc.add(e);
		let a = t(r, e), o = {
			...i,
			capture: !0
		}, s = (e, t) => {
			window.removeEventListener("pointerup", c, o), window.removeEventListener("pointercancel", l, o), mc.has(r) && mc.delete(r), vc(e) && typeof a == "function" && a(e, { success: t });
		}, c = (e) => {
			s(e, r === window || r === document || n.useGlobalTarget || uc(r, e.target));
		}, l = (e) => {
			s(e, !1);
		};
		window.addEventListener("pointerup", c, o), window.addEventListener("pointercancel", l, o);
	};
	return r.forEach((e) => {
		(n.useGlobalTarget ? window : e).addEventListener("pointerdown", o, i), rc(e) && (e.addEventListener("focus", (e) => _c(e, i)), !(fc.has(e.tagName) || e.isContentEditable === !0) && !e.hasAttribute("tabindex") && (e.tabIndex = 0));
	}), a;
}
// ../../node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function xc(e) {
	return E(e) && "ownerSVGElement" in e;
}
// ../../node_modules/motion-dom/dist/es/resize/handle-element.mjs
var Sc = /* @__PURE__ */ new WeakMap(), Cc, wc = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : xc(r) && "getBBox" in r ? r.getBBox()[t] : r[n], Tc = /*@__PURE__*/ wc("inline", "width", "offsetWidth"), Ec = /*@__PURE__*/ wc("block", "height", "offsetHeight");
function el({ target: e, borderBoxSize: t }) {
	Sc.get(e)?.forEach((n) => {
		n(e, {
			get width() {
				return Tc(e, t);
			},
			get height() {
				return Ec(e, t);
			}
		});
	});
}
function tl(e) {
	e.forEach(el);
}
// ../../node_modules/motion-dom/dist/es/resize/handle-window.mjs
var nl = /* @__PURE__ */ new Set(), rl;
// ../../node_modules/motion-dom/dist/es/resize/index.mjs
function il(e, t) {
	return typeof e == "function" ? function(e) {
		return nl.add(e), rl || (rl = () => {
			let e = {
				get width() {
					return window.innerWidth;
				},
				get height() {
					return window.innerHeight;
				}
			};
			nl.forEach((t) => t(e));
		}, window.addEventListener("resize", rl)), () => {
			nl.delete(e), !nl.size && typeof rl == "function" && (window.removeEventListener("resize", rl), rl = void 0);
		};
	}(e) : function(e, t) {
		Cc || typeof ResizeObserver < "u" && (Cc = new ResizeObserver(tl));
		let n = tc(e);
		return n.forEach((e) => {
			let n = Sc.get(e);
			n || (n = /* @__PURE__ */ new Set(), Sc.set(e, n)), n.add(t), Cc?.observe(e);
		}), () => {
			n.forEach((e) => {
				let n = Sc.get(e);
				n?.delete(t), n?.size || Cc?.unobserve(e);
			});
		};
	}(e, t);
}
// ../../node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
function al(e) {
	return xc(e) && e.tagName === "svg";
}
// ../../node_modules/motion-dom/dist/es/utils/transform.mjs
function ol(...e) {
	let t = !Array.isArray(e[0]), n = t ? 0 : -1, r = e[0 + n], i = Sr(e[1 + n], e[2 + n], e[3 + n]);
	return t ? i(r) : i;
}
// ../../node_modules/motion-dom/dist/es/value/follow-value.mjs
function sl(e, t, n = {}) {
	let r = e.get(), i = null, a = r, o, s = typeof r == "string" ? r.replace(/[\d.-]/g, "") : void 0, c = () => {
		i &&= (i.stop(), null), e.animation = void 0;
	}, l = () => {
		let t = ll(e.get()), r = ll(a);
		if (t === r) {
			c();
			return;
		}
		let s = i ? i.getGeneratorVelocity() : e.getVelocity();
		c(), i = new ai({
			keyframes: [t, r],
			velocity: s,
			type: "spring",
			restDelta: .001,
			restSpeed: .01,
			...n,
			onUpdate: o
		});
	}, u = () => {
		l(), e.animation = i ?? void 0, e.events.animationStart?.notify(), i?.then(() => {
			e.animation = void 0, e.events.animationComplete?.notify();
		});
	};
	if (e.attach((e, t) => {
		a = e, o = (e) => t(cl(e, s)), A.postRender(u);
	}, c), Eo(t)) {
		let r = n.skipInitialAnimation === !0, i = t.on("change", (t) => {
			r ? (r = !1, e.jump(cl(t, s), !1)) : e.set(cl(t, s));
		}), a = e.on("destroy", i);
		return () => {
			i(), a();
		};
	}
	return c;
}
function cl(e, t) {
	return t ? e + t : e;
}
function ll(e) {
	return typeof e == "number" ? e : parseFloat(e);
}
// ../../node_modules/motion-dom/dist/es/value/types/utils/find.mjs
var ul = [
	...ds,
	sn,
	vn
], 
// ../../node_modules/motion-dom/dist/es/projection/geometry/models.mjs
dl = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
}), fl = () => ({
	x: dl(),
	y: dl()
}), pl = () => ({
	min: 0,
	max: 0
}), ml = () => ({
	x: pl(),
	y: pl()
}), 
// ../../node_modules/motion-dom/dist/es/render/store.mjs
hl = /* @__PURE__ */ new WeakMap();
// ../../node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function gl(e) {
	return typeof e == "object" && !!e && typeof e.start == "function";
}
// ../../node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
function _l(e) {
	return typeof e == "string" || Array.isArray(e);
}
// ../../node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var vl = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"exit"
], yl = ["initial", ...vl];
// ../../node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function bl(e) {
	return gl(e.animate) || yl.some((t) => _l(e[t]));
}
function xl(e) {
	return !!(bl(e) || e.variants);
}
// ../../node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var Sl = { current: null }, Cl = { current: !1 }, 
// ../../node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs
wl = typeof window < "u";
function Tl() {
	if (Cl.current = !0, wl) {
		if (window.matchMedia) {
			let e = window.matchMedia("(prefers-reduced-motion)"), t = () => Sl.current = e.matches;
			e.addEventListener("change", t), t();
		} else Sl.current = !1;
	}
}
// ../../node_modules/motion-dom/dist/es/render/VisualElement.mjs
var El = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
], F = {};
function I(e) {
	F = e;
}
var eu = class {
	scrapeMotionValuesFromProps(e, t, n) {
		return {};
	}
	constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, skipAnimations: i, blockInitialAnimation: a, visualState: o }, s = {}) {
		this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = na, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
			this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
		}, this.renderScheduledAt = 0, this.scheduleRender = () => {
			let e = ct.now();
			this.renderScheduledAt < e && (this.renderScheduledAt = e, A.render(this.render, !1, !0));
		};
		let { latestValues: c, renderState: l } = o;
		this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a, this.isControllingVariants = bl(t), this.isVariantNode = xl(t), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
		let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
		for (let e in d) {
			let t = d[e];
			c[e] !== void 0 && Eo(t) && t.set(c[e]);
		}
	}
	mount(e) {
		if (this.hasBeenMounted) for (let e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
		this.current = e, hl.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e, t) => this.bindToMotionValue(t, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Cl.current || Tl(), this.shouldReduceMotion = Sl.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
	}
	unmount() {
		this.projection && this.projection.unmount(), rt(this.notifyUpdate), rt(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
		for (let e in this.events) this.events[e].clear();
		for (let e in this.features) {
			let t = this.features[e];
			t && (t.unmount(), t.isMounted = !1);
		}
		this.current = null;
	}
	addChild(e) {
		this.children.add(e), this.enteringChildren ??= /* @__PURE__ */ new Set(), this.enteringChildren.add(e);
	}
	removeChild(e) {
		this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
	}
	bindToMotionValue(e, t) {
		if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), t.accelerate && xa.has(e) && this.current instanceof HTMLElement) {
			let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate, s = new ha({
				element: this.current,
				name: e,
				keyframes: r,
				times: i,
				ease: a,
				duration: /* @__PURE__ */ oe(o)
			}), c = n(s);
			this.valueSubscriptions.set(e, () => {
				c(), s.cancel();
			});
			return;
		}
		let n = vi.has(e);
		n && this.onBindTransform && this.onBindTransform();
		let r = t.on("change", (t) => {
			this.latestValues[e] = t, this.props.onUpdate && A.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
		}), i;
		typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
			r(), i && i();
		});
	}
	sortNodePosition(e) {
		return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
	}
	updateFeatures() {
		let e = "animation";
		for (e in F) {
			let t = F[e];
			if (!t) continue;
			let { isEnabled: n, Feature: r } = t;
			if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)), this.features[e]) {
				let t = this.features[e];
				t.isMounted ? t.update() : (t.mount(), t.isMounted = !0);
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : ml();
	}
	getStaticValue(e) {
		return this.latestValues[e];
	}
	setStaticValue(e, t) {
		this.latestValues[e] = t;
	}
	update(e, t) {
		(e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
		for (let t = 0; t < El.length; t++) {
			let n = El[t];
			this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
			let r = e["on" + n];
			r && (this.propEventSubscriptions[n] = this.on(n, r));
		}
		this.prevMotionValues = (
		// ../../node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
		function(e, t, n) {
			for (let r in t) {
				let i = t[r], a = n[r];
				if (Eo(i)) e.addValue(r, i);
				else if (Eo(a)) e.addValue(r, so(i, { owner: e }));
				else if (a !== i) {
					if (e.hasValue(r)) {
						let t = e.getValue(r);
						t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
					} else {
						let t = e.getStaticValue(r);
						e.addValue(r, so(t === void 0 ? i : t, { owner: e }));
					}
				}
			}
			for (let r in n) t[r] === void 0 && e.removeValue(r);
			return t;
		})(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
	}
	getProps() {
		return this.props;
	}
	getVariant(e) {
		return this.props.variants ? this.props.variants[e] : void 0;
	}
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getClosestVariantNode() {
		return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
	}
	addVariantChild(e) {
		let t = this.getClosestVariantNode();
		if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e);
	}
	addValue(e, t) {
		let n = this.values.get(e);
		t !== n && (n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get());
	}
	removeValue(e) {
		this.values.delete(e);
		let t = this.valueSubscriptions.get(e);
		t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
	}
	hasValue(e) {
		return this.values.has(e);
	}
	getValue(e, t) {
		if (this.props.values && this.props.values[e]) return this.props.values[e];
		let n = this.values.get(e);
		return n === void 0 && t !== void 0 && (n = so(t === null ? void 0 : t, { owner: this }), this.addValue(e, n)), n;
	}
	readValue(e, t) {
		let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
		return n != null && (typeof n == "string" && (T(n) || ee(n)) ? n = parseFloat(n) : !((e) => ul.find(us(e)))(n) && vn.test(t) && (n = ws(e, t)), this.setBaseTarget(e, Eo(n) ? n.get() : n)), Eo(n) ? n.get() : n;
	}
	setBaseTarget(e, t) {
		this.baseTarget[e] = t;
	}
	getBaseTarget(e) {
		let { initial: t } = this.props, n;
		if (typeof t == "string" || typeof t == "object") {
			let r = bo(this.props, t, this.presenceContext?.custom);
			r && (n = r[e]);
		}
		if (t && n !== void 0) return n;
		let r = this.getBaseTargetFromProps(this.props, e);
		return r !== void 0 && !Eo(r) ? r : this.initialValues[e] !== void 0 && n === void 0 ? void 0 : this.baseTarget[e];
	}
	on(e, t) {
		return this.events[e] || (this.events[e] = new ae()), this.events[e].add(t);
	}
	notify(e, ...t) {
		this.events[e] && this.events[e].notify(...t);
	}
	scheduleRenderMicrotask() {
		ic.render(this.render);
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs
tu = class extends eu {
	constructor() {
		super(...arguments), this.KeyframeResolver = Es;
	}
	sortInstanceNodePosition(e, t) {
		return e.compareDocumentPosition(t) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(e, t) {
		let n = e.style;
		return n ? n[t] : void 0;
	}
	removeValueFromRenderState(e, { vars: t, style: n }) {
		delete t[e], delete n[e];
	}
	handleChildMotionValue() {
		this.childSubscription && (this.childSubscription(), delete this.childSubscription);
		let { children: e } = this.props;
		Eo(e) && (this.childSubscription = e.on("change", (e) => {
			this.current && (this.current.textContent = `${e}`);
		}));
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/Feature.mjs
nu = class {
	constructor(e) {
		this.isMounted = !1, this.node = e;
	}
	update() {}
};
// ../../node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function ru({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function iu({ x: e, y: t }) {
	return {
		top: t.min,
		right: e.max,
		bottom: t.max,
		left: e.min
	};
}
// ../../node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function au(e) {
	return e === void 0 || e === 1;
}
function ou({ scale: e, scaleX: t, scaleY: n }) {
	return !au(e) || !au(t) || !au(n);
}
function su(e) {
	return ou(e) || cu(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function cu(e) {
	return lu(e.x) || lu(e.y);
}
function lu(e) {
	return e && e !== "0%";
}
// ../../node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
function uu(e, t, n) {
	return n + t * (e - n);
}
function du(e, t, n, r, i) {
	return i !== void 0 && (e = uu(e, i, r)), uu(e, n, r) + t;
}
function fu(e, t = 0, n = 1, r, i) {
	e.min = du(e.min, t, n, r, i), e.max = du(e.max, t, n, r, i);
}
function pu(e, { x: t, y: n }) {
	fu(e.x, t.translate, t.scale, t.originPoint), fu(e.y, n.translate, n.scale, n.originPoint);
}
var mu = .999999999999, hu = 1.0000000000001;
function gu(e, t, n, r = !1) {
	let i = n.length, a, o;
	if (i) {
		t.x = t.y = 1;
		for (let s = 0; s < i; s++) {
			a = n[s], o = a.projectionDelta;
			let { visualElement: i } = a.options;
			i && i.props.style && i.props.style.display === "contents" || (r && a.options.layoutScroll && a.scroll && a !== a.root && (_u(e.x, -a.scroll.offset.x), _u(e.y, -a.scroll.offset.y)), o && (t.x *= o.x.scale, t.y *= o.y.scale, pu(e, o)), r && su(a.latestValues) && bu(e, a.latestValues, a.layout?.layoutBox));
		}
		t.x < hu && t.x > mu && (t.x = 1), t.y < hu && t.y > mu && (t.y = 1);
	}
}
function _u(e, t) {
	e.min += t, e.max += t;
}
function vu(e, t, n, r, i = .5) {
	fu(e, t, n, M(e.min, e.max, i), r);
}
function yu(e, t) {
	return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function bu(e, t, n) {
	let r = n ?? e;
	vu(e.x, yu(t.x, r.x), t.scaleX, t.scale, t.originX), vu(e.y, yu(t.y, r.y), t.scaleY, t.scale, t.originY);
}
// ../../node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function xu(e, t) {
	return ru(function(e, t) {
		if (!t) return e;
		let n = t({
			x: e.left,
			y: e.top
		}), r = t({
			x: e.right,
			y: e.bottom
		});
		return {
			top: n.y,
			left: n.x,
			bottom: r.y,
			right: r.x
		};
	}(e.getBoundingClientRect(), t));
}
// ../../node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
var Su = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, Cu = _i.length;
// ../../node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function wu(e, t, n) {
	let { style: r, vars: i, transformOrigin: a } = e, o = !1, s = !1;
	for (let e in t) {
		let n = t[e];
		if (vi.has(e)) o = !0;
		else if (ut(e)) i[e] = n;
		else {
			let t = nc(n, bs[e]);
			e.startsWith("origin") ? (s = !0, a[e] = t) : r[e] = t;
		}
	}
	if (t.transform || (o || n ? r.transform = function(e, t, n) {
		let r = "", i = !0;
		for (let a = 0; a < Cu; a++) {
			let o = _i[a], s = e[o];
			if (s === void 0) continue;
			let c = !0;
			if (typeof s == "number") c = s === +!!o.startsWith("scale");
			else {
				let e = parseFloat(s);
				c = o.startsWith("scale") ? e === 1 : e === 0;
			}
			if (!c || n) {
				let e = nc(s, bs[o]);
				if (!c) {
					i = !1;
					let t = Su[o] || o;
					r += `${t}(${e}) `;
				}
				n && (t[o] = e);
			}
		}
		let a = e.pathRotation;
		return a && (i = !1, r += `rotate(${nc(a, bs.pathRotation)}) `), r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
	}(t, e.transform, n) : r.transform &&= "none"), s) {
		let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = a;
		r.transformOrigin = `${e} ${t} ${n}`;
	}
}
// ../../node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function Tu(e, { style: t, vars: n }, r, i) {
	let a = e.style, o;
	for (o in t) a[o] = t[o];
	for (o in i?.applyProjectionStyles(a, r), n) a.setProperty(o, n[o]);
}
// ../../node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function Eu(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var ed = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (j.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${Eu(e, t.target.x)}% ${Eu(e, t.target.y)}%`;
} }, 
// ../../node_modules/motion-dom/dist/es/projection/styles/scale-box-shadow.mjs
td = { correct: (e, { treeScale: t, projectionDelta: n }) => {
	let r = vn.parse(e);
	if (r.length > 5) return e;
	let i = vn.createTransformer(e), a = typeof r[0] == "number" ? 0 : 1, o = n.x.scale * t.x, s = n.y.scale * t.y;
	r[0 + a] /= o, r[1 + a] /= s;
	let c = M(o, s, .5);
	return typeof r[2 + a] == "number" && (r[2 + a] /= c), typeof r[3 + a] == "number" && (r[3 + a] /= c), i(r);
} }, 
// ../../node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
nd = {
	borderRadius: {
		...ed,
		applyTo: [...ec]
	},
	borderTopLeftRadius: ed,
	borderTopRightRadius: ed,
	borderBottomLeftRadius: ed,
	borderBottomRightRadius: ed,
	boxShadow: td
};
// ../../node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function rd(e, { layout: t, layoutId: n }) {
	return vi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!nd[e] || e === "opacity");
}
// ../../node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function id(e, t, n) {
	let r = e.style, i = t?.style, a = {};
	if (!r) return a;
	for (let t in r) (Eo(r[t]) || i && Eo(i[t]) || rd(t, e) || n?.getValue(t)?.liveStyle !== void 0) && (a[t] = r[t]);
	return a;
}
var ad = class extends tu {
	constructor() {
		super(...arguments), this.type = "html", this.renderInstance = Tu;
	}
	mount(e) {
		e.style, super.mount(e);
	}
	readValueFromInstance(e, t) {
		if (vi.has(t)) return this.projection?.isProjecting ? pi(t) : hi(e, t);
		{
			let n = (
			// ../../node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
			function(e) {
				return window.getComputedStyle(e);
			})(e), r = (ut(t) ? n.getPropertyValue(t) : n[t]) || 0;
			return typeof r == "string" ? r.trim() : r;
		}
	}
	measureInstanceViewportBox(e, { transformPagePoint: t }) {
		return xu(e, t);
	}
	build(e, t, n) {
		wu(e, t, n.transformTemplate);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return id(e, t, n);
	}
}, od = class extends eu {
	constructor() {
		super(...arguments), this.type = "object";
	}
	readValueFromInstance(e, t) {
		if (t in e) {
			let n = e[t];
			if (typeof n == "string" || typeof n == "number") return n;
		}
	}
	getBaseTargetFromProps() {}
	removeValueFromRenderState(e, t) {
		delete t.output[e];
	}
	measureInstanceViewportBox() {
		return ml();
	}
	build(e, t) {
		Object.assign(e.output, t);
	}
	renderInstance(e, { output: t }) {
		Object.assign(e, t);
	}
	sortInstanceNodePosition() {
		return 0;
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
sd = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
}, cd = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
function ld(e, t, n = 1, r = 0, i = !0) {
	e.pathLength = 1;
	let a = i ? sd : cd;
	e[a.offset] = `${-r}`, e[a.array] = `${t} ${n}`;
}
// ../../node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ud = [
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
function dd(e, { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s }, c, l, u) {
	if (wu(e, s, l), c) {
		e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
		return;
	}
	e.attrs = e.style, e.style = {};
	let { attrs: d, style: f } = e;
	d.transform && (f.transform = d.transform, delete d.transform), (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox);
	for (let e of ud) d[e] !== void 0 && (f[e] = d[e], delete d[e]);
	t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && ld(d, i, a, o, !1);
}
// ../../node_modules/motion-dom/dist/es/render/svg/utils/camel-case-attrs.mjs
var fd = /* @__PURE__ */ new Set([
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
	"lengthAdjust"
]), 
// ../../node_modules/motion-dom/dist/es/render/svg/utils/is-svg-tag.mjs
pd = (e) => typeof e == "string" && e.toLowerCase() === "svg";
// ../../node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function md(e, t, n) {
	let r = id(e, t, n);
	for (let n in e) if (Eo(e[n]) || Eo(t[n])) {
		let t = _i.indexOf(n) === -1 ? n : "attr" + n.charAt(0).toUpperCase() + n.substring(1);
		r[t] = e[n];
	}
	return r;
}
// ../../node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var hd = class extends tu {
	constructor() {
		super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = ml;
	}
	getBaseTargetFromProps(e, t) {
		return e[t];
	}
	readValueFromInstance(e, t) {
		if (vi.has(t)) {
			let e = Ss(t);
			return e && e.default || 0;
		}
		return t = fd.has(t) ? t : ts(t), e.getAttribute(t);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return md(e, t, n);
	}
	build(e, t, n) {
		dd(e, t, this.isSVGTag, n.transformTemplate, n.style);
	}
	renderInstance(e, t, n, r) {
		Tu(e, t, void 0, r);
		for (let n in t.attrs) e.setAttribute(fd.has(n) ? n : ts(n), t.attrs[n]);
	}
	mount(e) {
		this.isSVGTag = pd(e.tagName), super.mount(e);
	}
}, 
// ../../node_modules/motion-dom/dist/es/render/utils/get-variant-context.mjs
gd = yl.length;
function _d(e) {
	if (!e) return;
	if (!e.isControllingVariants) {
		let t = e.parent && _d(e.parent) || {};
		return e.props.initial !== void 0 && (t.initial = e.props.initial), t;
	}
	let t = {};
	for (let n = 0; n < gd; n++) {
		let r = yl[n], i = e.props[r];
		(_l(i) || i === !1) && (t[r] = i);
	}
	return t;
}
// ../../node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function vd(e, t) {
	if (!Array.isArray(t)) return !1;
	let n = t.length;
	if (n !== e.length) return !1;
	for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
	return !0;
}
// ../../node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var yd = [...vl].reverse(), bd = vl.length;
function xd(e, t) {
	return typeof t == "string" ? t !== e : Array.isArray(t) ? !vd(t, e) : !1;
}
function Sd(e = !1) {
	return {
		isActive: e,
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {}
	};
}
function Cd() {
	return {
		animate: Sd(!0),
		whileInView: Sd(),
		whileHover: Sd(),
		whileTap: Sd(),
		whileDrag: Sd(),
		whileFocus: Sd(),
		exit: Sd()
	};
}
// ../../node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
function wd(e, t) {
	e.min = t.min, e.max = t.max;
}
function Td(e, t) {
	wd(e.x, t.x), wd(e.y, t.y);
}
function Ed(e, t) {
	e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
function ef(e) {
	return e.max - e.min;
}
function tf(e, t, n, r = .5) {
	e.origin = r, e.originPoint = M(t.min, t.max, e.origin), e.scale = ef(n) / ef(t), e.translate = M(n.min, n.max, e.origin) - e.originPoint, (e.scale >= .9999 && e.scale <= 1.0001 || isNaN(e.scale)) && (e.scale = 1), (e.translate >= -.01 && e.translate <= .01 || isNaN(e.translate)) && (e.translate = 0);
}
function nf(e, t, n, r) {
	tf(e.x, t.x, n.x, r ? r.originX : void 0), tf(e.y, t.y, n.y, r ? r.originY : void 0);
}
function rf(e, t, n, r = 0) {
	e.min = (r ? M(n.min, n.max, r) : n.min) + t.min, e.max = e.min + ef(t);
}
function af(e, t, n, r = 0) {
	let i = r ? M(n.min, n.max, r) : n.min;
	e.min = t.min - i, e.max = e.min + ef(t);
}
function of(e, t, n, r) {
	af(e.x, t.x, n.x, r?.x), af(e.y, t.y, n.y, r?.y);
}
// ../../node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
function sf(e, t, n, r, i) {
	return e -= t, e = uu(e, 1 / n, r), i !== void 0 && (e = uu(e, 1 / i, r)), e;
}
function cf(e, t = 0, n = 1, r = .5, i, a = e, o = e) {
	if (tn.test(t) && (t = parseFloat(t), t = M(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
	let s = M(a.min, a.max, r);
	e === a && (s -= t), e.min = sf(e.min, t, n, s, i), e.max = sf(e.max, t, n, s, i);
}
function lf(e, t, [n, r, i], a, o) {
	cf(e, t[n], t[r], t[i], t.scale, a, o);
}
var uf = [
	"x",
	"scaleX",
	"originX"
], df = [
	"y",
	"scaleY",
	"originY"
];
function ff(e, t, n, r) {
	lf(e.x, t, uf, n ? n.x : void 0, r ? r.x : void 0), lf(e.y, t, df, n ? n.y : void 0, r ? r.y : void 0);
}
// ../../node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function pf(e) {
	return e.translate === 0 && e.scale === 1;
}
function mf(e) {
	return pf(e.x) && pf(e.y);
}
function hf(e, t) {
	return e.min === t.min && e.max === t.max;
}
function gf(e, t) {
	return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function _f(e, t) {
	return gf(e.x, t.x) && gf(e.y, t.y);
}
function vf(e) {
	return ef(e.x) / ef(e.y);
}
function yf(e, t) {
	return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
// ../../node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function bf(e) {
	return [e("x"), e("y")];
}
// ../../node_modules/motion-dom/dist/es/projection/animation/mix-values.mjs
var xf = ec.length, Sf = (e) => typeof e == "string" ? parseFloat(e) : e, Cf = (e) => typeof e == "number" || j.test(e);
function wf(e, t) {
	return e[t] === void 0 ? e.borderRadius : e[t];
}
var Tf = /*@__PURE__*/ ep(0, .5, D), Ef = /*@__PURE__*/ ep(.5, .95, ne);
function ep(e, t, n) {
	return (r) => r < e ? 0 : r > t ? 1 : n(/* @__PURE__ */ ie(e, t, r));
}
// ../../node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function tp(e, t, n) {
	let r = Eo(e) ? e : so(e);
	return r.start(go("", r, t, n)), r.animation;
}
// ../../node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function np(e, t, n, r = { passive: !0 }) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
// ../../node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var rp = (e, t) => e.depth - t.depth, 
// ../../node_modules/motion-dom/dist/es/projection/utils/flat-tree.mjs
ip = class {
	constructor() {
		this.children = [], this.isDirty = !1;
	}
	add(e) {
		x(this.children, e), this.isDirty = !0;
	}
	remove(e) {
		S(this.children, e), this.isDirty = !0;
	}
	forEach(e) {
		this.isDirty && this.children.sort(rp), this.isDirty = !1, this.children.forEach(e);
	}
};
// ../../node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
function ap(e) {
	return Eo(e) ? e.get() : e;
}
// ../../node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var op = class {
	constructor() {
		this.members = [];
	}
	add(e) {
		x(this.members, e);
		for (let t = this.members.length - 1; t >= 0; t--) {
			let n = this.members[t];
			if (n === e || n === this.lead || n === this.prevLead) continue;
			let r = n.instance;
			r && r.isConnected !== !1 || n.snapshot || (S(this.members, n), n.unmount());
		}
		e.scheduleRender();
	}
	remove(e) {
		if (S(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
			let e = this.members[this.members.length - 1];
			e && this.promote(e);
		}
	}
	relegate(e) {
		for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
			let e = this.members[t];
			if (e.isPresent !== !1 && e.instance?.isConnected !== !1) return this.promote(e), !0;
		}
		return !1;
	}
	promote(e, t) {
		let n = this.lead;
		if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
			n.updateSnapshot(), e.scheduleRender();
			let { layoutDependency: r } = n.options, { layoutDependency: i } = e.options;
			(r === void 0 || r !== i) && (e.resumeFrom = n, t && (n.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((e) => {
			e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
		});
	}
	scheduleRender() {
		this.members.forEach((e) => e.instance && e.scheduleRender(!1));
	}
	removeLeadSnapshot() {
		this.lead?.snapshot && (this.lead.snapshot = void 0);
	}
}, 
// ../../node_modules/motion-dom/dist/es/projection/node/state.mjs
sp = {
	hasAnimatedSinceResize: !0,
	hasEverUpdated: !1
}, cp = [
	"",
	"X",
	"Y",
	"Z"
], L = 0;
function R(e, t, n, r) {
	let { latestValues: i } = t;
	i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
function lp(e) {
	if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
	let { visualElement: t } = e.options;
	if (!t) return;
	let n = rs(t);
	if (window.MotionHasOptimisedAnimation(n, "transform")) {
		let { layout: t, layoutId: r } = e.options;
		window.MotionCancelOptimisedAnimation(n, "transform", A, !(t || r));
	}
	let { parent: r } = e;
	r && !r.hasCheckedOptimisedAppear && lp(r);
}
function up({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
	return class {
		constructor(e = {}, n = t?.()) {
			this.id = L++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
				x: 1,
				y: 1
			}, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
				this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
			}, this.updateProjection = () => {
				this.projectionUpdateScheduled = !1, this.nodes.forEach(pp), this.nodes.forEach(Sp), this.nodes.forEach(Cp), this.nodes.forEach(mp);
			}, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
			for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
			this.root === this && (this.nodes = new ip());
		}
		addEventListener(e, t) {
			return this.eventHandlers.has(e) || this.eventHandlers.set(e, new ae()), this.eventHandlers.get(e).add(t);
		}
		notifyListeners(e, ...t) {
			let n = this.eventHandlers.get(e);
			n && n.notify(...t);
		}
		hasListeners(e) {
			return this.eventHandlers.has(e);
		}
		mount(t) {
			if (this.instance) return;
			this.isSVG = xc(t) && !al(t), this.instance = t;
			let { layoutId: n, layout: r, visualElement: i } = this.options;
			if (i && !i.current && i.mount(t), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0), e) {
				let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
				A.read(() => {
					r = window.innerWidth;
				}), e(t, () => {
					let e = window.innerWidth;
					e !== r && (r = e, this.root.updateBlockedByResize = !0, n && n(), n = (
					// ../../node_modules/motion-dom/dist/es/utils/delay.mjs
					function(e, t) {
						let n = ct.now(), r = ({ timestamp: i }) => {
							let a = i - n;
							a >= t && (rt(r), e(a - t));
						};
						return A.setup(r, !0), () => rt(r);
					})(i, 250), sp.hasAnimatedSinceResize && (sp.hasAnimatedSinceResize = !1, this.nodes.forEach(xp)));
				});
			}
			n && this.root.registerSharedNode(n, this), this.options.animate !== !1 && i && (n || r) && this.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: n, layout: r }) => {
				if (this.isTreeAnimationBlocked()) {
					this.target = void 0, this.relativeTarget = void 0;
					return;
				}
				let a = this.options.transition || i.getDefaultTransition() || nm, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = i.getProps(), c = !this.targetLayout || !_f(this.targetLayout, r), l = !t && n;
				if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
					this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
					let t = {
						...lo(a, "layout"),
						onPlay: o,
						onComplete: s
					};
					(i.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, l, t.path);
				} else t || xp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
				this.targetLayout = r;
			});
		}
		unmount() {
			this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
			let e = this.getStack();
			e && e.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), rt(this.updateProjection);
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
			return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
		}
		startUpdate() {
			this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(wp), this.animationId++);
		}
		getTransformTemplate() {
			let { visualElement: e } = this.options;
			return e && e.getProps().transformTemplate;
		}
		willUpdate(e = !0) {
			if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
				this.options.onExitComplete && this.options.onExitComplete();
				return;
			}
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && lp(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
			this.isLayoutDirty = !0;
			for (let e = 0; e < this.path.length; e++) {
				let t = this.path[e];
				t.shouldResetTransform = !0, (typeof t.latestValues.x == "string" || typeof t.latestValues.y == "string") && (t.isLayoutDirty = !0), t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1);
			}
			let { layoutId: t, layout: n } = this.options;
			if (t === void 0 && !n) return;
			let r = this.getTransformTemplate();
			this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
		}
		update() {
			if (this.updateScheduled = !1, this.isUpdateBlocked()) {
				let e = this.updateBlockedByResize;
				this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e && this.nodes.forEach(_p), this.nodes.forEach(gp);
				return;
			}
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(vp);
				return;
			}
			this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(yp), this.nodes.forEach(bp), this.nodes.forEach(dp), this.nodes.forEach(fp)) : this.nodes.forEach(vp), this.clearAllSnapshots();
			let e = ct.now();
			it.delta = C(0, 1e3 / 60, e - it.timestamp), it.timestamp = e, it.isProcessing = !0, at.update.process(it), at.preRender.process(it), at.render.process(it), it.isProcessing = !1;
		}
		didUpdate() {
			this.updateScheduled || (this.updateScheduled = !0, ic.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.nodes.forEach(hp), this.sharedNodes.forEach(Tp);
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, A.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			A.postRender(() => {
				this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			!this.snapshot && this.instance && (this.snapshot = this.measure(), this.snapshot && !ef(this.snapshot.measuredBox.x) && !ef(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
		}
		updateLayout() {
			if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
			if (this.resumeFrom && !this.resumeFrom.instance) for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
			let e = this.layout;
			this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected ||= ml(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
			let { visualElement: t } = this.options;
			t && t.notify("LayoutMeasure", this.layout.layoutBox, e ? e.layoutBox : void 0);
		}
		updateScroll(e = "measure") {
			let t = !!(this.options.layoutScroll && this.instance);
			if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1), t && this.instance) {
				let t = r(this.instance);
				this.scroll = {
					animationId: this.root.animationId,
					phase: e,
					isRoot: t,
					offset: n(this.instance),
					wasRoot: this.scroll ? this.scroll.isRoot : t
				};
			}
		}
		resetTransform() {
			if (!i) return;
			let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, t = this.projectionDelta && !mf(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, a = r !== this.prevTransformTemplateValue;
			e && this.instance && (t || su(this.latestValues) || a) && (i(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
		}
		measure(e = !0) {
			let t = this.measurePageBox(), n = this.removeElementScroll(t);
			return e && (n = this.removeTransform(n)), function(e) {
				am(e.x), am(e.y);
			}(n), {
				animationId: this.root.animationId,
				measuredBox: t,
				layoutBox: n,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			let { visualElement: e } = this.options;
			if (!e) return ml();
			let t = e.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(sm))) {
				let { scroll: e } = this.root;
				e && (_u(t.x, e.offset.x), _u(t.y, e.offset.y));
			}
			return t;
		}
		removeElementScroll(e) {
			let t = ml();
			if (Td(t, e), this.scroll?.wasRoot) return t;
			for (let n = 0; n < this.path.length; n++) {
				let r = this.path[n], { scroll: i, options: a } = r;
				r !== this.root && i && a.layoutScroll && (i.wasRoot && Td(t, e), _u(t.x, i.offset.x), _u(t.y, i.offset.y));
			}
			return t;
		}
		applyTransform(e, t = !1, n) {
			let r = n || ml();
			Td(r, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				!t && n.options.layoutScroll && n.scroll && n !== n.root && (_u(r.x, -n.scroll.offset.x), _u(r.y, -n.scroll.offset.y)), su(n.latestValues) && bu(r, n.latestValues, n.layout?.layoutBox);
			}
			return su(this.latestValues) && bu(r, this.latestValues, this.layout?.layoutBox), r;
		}
		removeTransform(e) {
			let t = ml();
			Td(t, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e], r;
				su(n.latestValues) && (n.instance && (ou(n.latestValues) && n.updateSnapshot(), r = ml(), Td(r, n.measurePageBox())), ff(t, n.latestValues, n.snapshot?.layoutBox, r));
			}
			return su(this.latestValues) && ff(t, this.latestValues), t;
		}
		setTargetDelta(e) {
			this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
		}
		setOptions(e) {
			this.options = {
				...this.options,
				...e,
				crossfade: e.crossfade === void 0 || e.crossfade
			};
		}
		clearMeasurements() {
			this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
		}
		forceRelativeParentToResolveTarget() {
			this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== it.timestamp && this.relativeParent.resolveTargetDelta(!0);
		}
		resolveTargetDelta(e = !1) {
			let t = this.getLead();
			this.isProjectionDirty ||= t.isProjectionDirty, this.isTransformDirty ||= t.isTransformDirty, this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
			let n = !!this.resumingFrom || this !== t;
			if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			let { layout: r, layoutId: i } = this.options;
			if (!this.layout || !(r || i)) return;
			this.resolvedRelativeTargetAt = it.timestamp;
			let a = this.getClosestProjectingParent();
			a && this.linkedParentVersion !== a.layoutVersion && !a.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a && a.layout ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = ml(), this.targetWithTransforms = ml()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), function(e, t, n, r) {
				rf(e.x, t.x, n.x, r?.x), rf(e.y, t.y, n.y, r?.y);
			}(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Td(this.target, this.layout.layoutBox), pu(this.target, this.targetDelta)) : Td(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a && !!a.resumingFrom == !!this.resumingFrom && !a.options.layoutScroll && a.target && this.animationProgress !== 1 ? this.createRelativeTarget(a, this.target, a.target) : this.relativeParent = this.relativeTarget = void 0));
		}
		getClosestProjectingParent() {
			if (!(!this.parent || ou(this.parent.latestValues) || cu(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(e, t, n) {
			this.relativeParent = e, this.linkedParentVersion = e.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = ml(), this.relativeTargetOrigin = ml(), of(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0), Td(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		calcProjection() {
			let e = this.getLead(), t = !!this.resumingFrom || this !== e, n = !0;
			if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1), t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1), this.resolvedRelativeTargetAt === it.timestamp && (n = !1), n) return;
			let { layout: r, layoutId: i } = this.options;
			if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || i)) return;
			Td(this.layoutCorrected, this.layout.layoutBox);
			let a = this.treeScale.x, o = this.treeScale.y;
			gu(this.layoutCorrected, this.treeScale, this.path, t), e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox, e.targetWithTransforms = ml());
			let { target: s } = e;
			s ? (!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Ed(this.prevProjectionDelta.x, this.projectionDelta.x), Ed(this.prevProjectionDelta.y, this.projectionDelta.y)), nf(this.projectionDelta, this.layoutCorrected, s, this.latestValues), this.treeScale.x === a && this.treeScale.y === o && yf(this.projectionDelta.x, this.prevProjectionDelta.x) && yf(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", s))) : this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
		}
		hide() {
			this.isVisible = !1;
		}
		show() {
			this.isVisible = !0;
		}
		scheduleRender(e = !0) {
			if (this.options.visualElement?.scheduleRender(), e) {
				let e = this.getStack();
				e && e.scheduleRender();
			}
			this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = fl(), this.projectionDelta = fl(), this.projectionDeltaWithTransform = fl();
		}
		setAnimationOrigin(e, t = !1, n) {
			let r = this.snapshot, i = r ? r.latestValues : {}, a = { ...this.latestValues }, o = fl();
			this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
			let s = ml(), c = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0), l = this.getStack(), u = !l || l.members.length <= 1, d = !(!c || u || this.options.crossfade !== !0 || this.path.some(tm));
			this.animationProgress = 0;
			let f, p = n?.interpolateProjection(e);
			this.mixTargetDelta = (t) => {
				let n = t / 1e3, r = p?.(n);
				r ? (o.x.translate = r.x, o.x.scale = M(e.x.scale, 1, n), o.x.origin = e.x.origin, o.x.originPoint = e.x.originPoint, o.y.translate = r.y, o.y.scale = M(e.y.scale, 1, n), o.y.origin = e.y.origin, o.y.originPoint = e.y.originPoint) : (Ep(o.x, e.x, n), Ep(o.y, e.y, n)), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (of(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), function(e, t, n, r) {
					em(e.x, t.x, n.x, r), em(e.y, t.y, n.y, r);
				}(this.relativeTarget, this.relativeTargetOrigin, s, n), f && function(e, t) {
					return hf(e.x, t.x) && hf(e.y, t.y);
				}(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= ml(), Td(f, this.relativeTarget)), c && (this.animationValues = a, function(e, t, n, r, i, a) {
					i ? (e.opacity = M(0, n.opacity ?? 1, Tf(r)), e.opacityExit = M(t.opacity ?? 1, 0, Ef(r))) : a && (e.opacity = M(t.opacity ?? 1, n.opacity ?? 1, r));
					for (let i = 0; i < xf; i++) {
						let a = ec[i], o = wf(t, a), s = wf(n, a);
						(o !== void 0 || s !== void 0) && (o ||= 0, s ||= 0, o === 0 || s === 0 || Cf(o) === Cf(s) ? (e[a] = Math.max(M(Sf(o), Sf(s), r), 0), (tn.test(s) || tn.test(o)) && (e[a] += "%")) : e[a] = s);
					}
					(t.rotate || n.rotate) && (e.rotate = M(t.rotate || 0, n.rotate || 0, r));
				}(a, i, this.latestValues, n, d, u)), r && r.rotate !== void 0 && (this.animationValues ||= a, this.animationValues.pathRotation = r.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n;
			}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(e) {
			this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation &&= (rt(this.pendingAnimation), void 0), this.pendingAnimation = A.update(() => {
				sp.hasAnimatedSinceResize = !0, this.motionValue ||= so(0), this.motionValue.jump(0, !1), this.currentAnimation = tp(this.motionValue, [0, 1e3], {
					...e,
					velocity: 0,
					isSync: !0,
					onUpdate: (t) => {
						this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
					},
					onComplete: () => {
						e.onComplete && e.onComplete(), this.completeAnimation();
					}
				}), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
			let e = this.getStack();
			e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation();
		}
		applyTransformsToTarget() {
			let e = this.getLead(), { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
			if (t && n && r) {
				if (this !== e && this.layout && r && om(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
					n = this.target || ml();
					let t = ef(this.layout.layoutBox.x);
					n.x.min = e.target.x.min, n.x.max = n.x.min + t;
					let r = ef(this.layout.layoutBox.y);
					n.y.min = e.target.y.min, n.y.max = n.y.min + r;
				}
				Td(t, n), bu(t, i), nf(this.projectionDeltaWithTransform, this.layoutCorrected, t, i);
			}
		}
		registerSharedNode(e, t) {
			this.sharedNodes.has(e) || this.sharedNodes.set(e, new op()), this.sharedNodes.get(e).add(t);
			let n = t.options.initialPromotionConfig;
			t.promote({
				transition: n ? n.transition : void 0,
				preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
			});
		}
		isLead() {
			let e = this.getStack();
			return !e || e.lead === this;
		}
		getLead() {
			let { layoutId: e } = this.options;
			return e && this.getStack()?.lead || this;
		}
		getPrevLead() {
			let { layoutId: e } = this.options;
			return e ? this.getStack()?.prevLead : void 0;
		}
		getStack() {
			let { layoutId: e } = this.options;
			if (e) return this.root.sharedNodes.get(e);
		}
		promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
			let r = this.getStack();
			r && r.promote(this, n), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({ transition: t });
		}
		relegate() {
			let e = this.getStack();
			return e ? e.relegate(this) : !1;
		}
		resetSkewAndRotation() {
			let { visualElement: e } = this.options;
			if (!e) return;
			let t = !1, { latestValues: n } = e;
			if ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0), !t) return;
			let r = {};
			n.z && R("z", e, r, this.animationValues);
			for (let t = 0; t < cp.length; t++) R(`rotate${cp[t]}`, e, r, this.animationValues), R(`skew${cp[t]}`, e, r, this.animationValues);
			e.render();
			for (let t in r) e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]);
			e.scheduleRender();
		}
		applyProjectionStyles(e, t) {
			if (!this.instance || this.isSVG) return;
			if (!this.isVisible) {
				e.visibility = "hidden";
				return;
			}
			let n = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = !1, e.visibility = "", e.opacity = "", e.pointerEvents = ap(t?.pointerEvents) || "", e.transform = n ? n(this.latestValues, "") : "none";
				return;
			}
			let r = this.getLead();
			if (!this.projectionDelta || !this.layout || !r.target) {
				this.options.layoutId && (e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity, e.pointerEvents = ap(t?.pointerEvents) || ""), this.hasProjected && !su(this.latestValues) && (e.transform = n ? n({}, "") : "none", this.hasProjected = !1);
				return;
			}
			e.visibility = "";
			let i = r.animationValues || r.latestValues;
			this.applyTransformsToTarget();
			let a = (
			// ../../node_modules/motion-dom/dist/es/projection/styles/transform.mjs
			function(e, t, n) {
				let r = "", i = e.x.translate / t.x, a = e.y.translate / t.y, o = n?.z || 0;
				if ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
					let { transformPerspective: e, rotate: t, pathRotation: i, rotateX: a, rotateY: o, skewX: s, skewY: c } = n;
					e && (r = `perspective(${e}px) ${r}`), t && (r += `rotate(${t}deg) `), i && (r += `rotate(${i}deg) `), a && (r += `rotateX(${a}deg) `), o && (r += `rotateY(${o}deg) `), s && (r += `skewX(${s}deg) `), c && (r += `skewY(${c}deg) `);
				}
				let s = e.x.scale * t.x, c = e.y.scale * t.y;
				return (s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || "none";
			})(this.projectionDeltaWithTransform, this.treeScale, i);
			n && (a = n(i, a)), e.transform = a;
			let { x: o, y: s } = this.projectionDelta;
			e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`, e.opacity = r.animationValues ? r === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : r === this ? i.opacity === void 0 ? "" : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
			for (let t in nd) {
				if (i[t] === void 0) continue;
				let { correct: n, applyTo: o, isCSSVariable: s } = nd[t], c = a === "none" ? i[t] : n(i[t], r);
				if (o) {
					let t = o.length;
					for (let n = 0; n < t; n++) e[o[n]] = c;
				} else s ? this.options.visualElement.renderState.vars[t] = c : e[t] = c;
			}
			this.options.layoutId && (e.pointerEvents = r === this ? ap(t?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((e) => e.currentAnimation?.stop()), this.root.nodes.forEach(gp), this.root.sharedNodes.clear();
		}
	};
}
function dp(e) {
	e.updateLayout();
}
function fp(e) {
	let t = e.resumeFrom?.snapshot || e.snapshot;
	if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
		let { layoutBox: n, measuredBox: r } = e.layout, { animationType: i } = e.options, a = t.source !== e.layout.source;
		if (i === "size") bf((e) => {
			let r = a ? t.measuredBox[e] : t.layoutBox[e], i = ef(r);
			r.min = n[e].min, r.max = r.min + i;
		});
		else if (i === "x" || i === "y") {
			let e = i === "x" ? "y" : "x";
			wd(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
		} else om(i, t.layoutBox, n) && bf((r) => {
			let i = a ? t.measuredBox[r] : t.layoutBox[r], o = ef(n[r]);
			i.max = i.min + o, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[r].max = e.relativeTarget[r].min + o);
		});
		let o = fl();
		nf(o, n, t.layoutBox);
		let s = fl();
		a ? nf(s, e.applyTransform(r, !0), t.measuredBox) : nf(s, n, t.layoutBox);
		let c = !mf(o), l = !1;
		if (!e.resumeFrom) {
			let r = e.getClosestProjectingParent();
			if (r && !r.resumeFrom) {
				let { snapshot: i, layout: a } = r;
				if (i && a) {
					let o = e.options.layoutAnchor || void 0, s = ml();
					of(s, t.layoutBox, i.layoutBox, o);
					let c = ml();
					of(c, n, a.layoutBox, o), _f(s, c) || (l = !0), r.options.layoutRoot && (e.relativeTarget = c, e.relativeTargetOrigin = s, e.relativeParent = r);
				}
			}
		}
		e.notifyListeners("didUpdate", {
			layout: n,
			snapshot: t,
			delta: s,
			layoutDelta: o,
			hasLayoutChanged: c,
			hasRelativeLayoutChanged: l
		});
	} else if (e.isLead()) {
		let { onExitComplete: t } = e.options;
		t && t();
	}
	e.options.transition = void 0;
}
function pp(e) {
	e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function mp(e) {
	e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function hp(e) {
	e.clearSnapshot();
}
function gp(e) {
	e.clearMeasurements();
}
function _p(e) {
	e.isLayoutDirty = !0, e.updateLayout();
}
function vp(e) {
	e.isLayoutDirty = !1;
}
function yp(e) {
	e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = !0);
}
function bp(e) {
	let { visualElement: t } = e.options;
	t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function xp(e) {
	e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Sp(e) {
	e.resolveTargetDelta();
}
function Cp(e) {
	e.calcProjection();
}
function wp(e) {
	e.resetSkewAndRotation();
}
function Tp(e) {
	e.removeLeadSnapshot();
}
function Ep(e, t, n) {
	e.translate = M(t.translate, 0, n), e.scale = M(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function em(e, t, n, r) {
	e.min = M(t.min, n.min, r), e.max = M(t.max, n.max, r);
}
function tm(e) {
	return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var nm = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
}, rm = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), im = rm("applewebkit/") && !rm("chrome/") ? Math.round : ne;
function am(e) {
	e.min = im(e.min), e.max = im(e.max);
}
function om(e, t, n) {
	return e === "position" || e === "preserve-aspect" && !function(e, t, n) {
		return Math.abs(e - t) <= n;
	}(vf(t), vf(n), .2);
}
function sm(e) {
	return e !== e.root && e.scroll?.wasRoot;
}
// ../../node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var cm = up({
	attachResizeListener: (e, t) => np(e, "resize", t),
	measureScroll: () => ({
		x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
		y: document.documentElement.scrollTop || document.body?.scrollTop || 0
	}),
	checkIsScrollRoot: () => !0
}), 
// ../../node_modules/motion-dom/dist/es/projection/node/HTMLProjectionNode.mjs
lm = { current: void 0 }, um = up({
	measureScroll: (e) => ({
		x: e.scrollLeft,
		y: e.scrollTop
	}),
	defaultParent: () => {
		if (!lm.current) {
			let e = new cm({});
			e.mount(window), e.setOptions({ layoutScroll: !0 }), lm.current = e;
		}
		return lm.current;
	},
	resetTransform: (e, t) => {
		e.style.transform = t === void 0 ? "none" : t;
	},
	checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), 
// ../../node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
dm = g.createContext({
	transformPagePoint: (e) => e,
	isStatic: !1,
	reducedMotion: "never"
});
// ../../node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
function fm(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function pm(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = fm(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : fm(e[t], null);
			}
		};
	};
}
function mm(...e) {
	return g.useCallback(pm(...e), e);
}
// ../../node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var z = n(), hm = class extends g.Component {
	getSnapshotBeforeUpdate(e) {
		let t = this.props.childRef.current;
		if (rc(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
			let e = t.offsetParent, n = rc(e) && e.offsetWidth || 0, r = rc(e) && e.offsetHeight || 0, i = getComputedStyle(t), a = this.props.sizeRef.current;
			a.height = parseFloat(i.height), a.width = parseFloat(i.width), a.top = t.offsetTop, a.left = t.offsetLeft, a.right = n - a.width - a.left, a.bottom = r - a.height - a.top, a.direction = i.direction;
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function gm({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i, pop: a }) {
	let o = g.useId(), s = g.useRef(null), c = g.useRef({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	}), { nonce: l } = g.useContext(dm), u = mm(s, a === !1 ? void 0 : e.props?.ref ?? e?.ref);
	return g.useInsertionEffect(() => {
		let { width: e, height: u, top: d, left: f, right: p, bottom: m, direction: h } = c.current;
		if (t || a === !1 || !s.current || !e || !u) return;
		let g = h === "rtl", _ = n === "left" ? g ? `right: ${p}` : `left: ${f}` : g ? `left: ${f}` : `right: ${p}`, v = r === "bottom" ? `bottom: ${m}` : `top: ${d}`;
		s.current.dataset.motionPopId = o;
		let y = document.createElement("style");
		l && (y.nonce = l);
		let b = i ?? document.head;
		return b.appendChild(y), y.sheet && y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `), () => {
			s.current?.removeAttribute("data-motion-pop-id"), b.contains(y) && b.removeChild(y);
		};
	}, [t]), z.jsx(hm, {
		isPresent: t,
		childRef: s,
		sizeRef: c,
		pop: a,
		children: a === !1 ? e : g.cloneElement(e, { ref: u })
	});
}
// ../../node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var _m = ({ children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o, anchorX: s, anchorY: c, root: l }) => {
	let u = v(vm), d = g.useId(), f = g.useRef(n), p = g.useRef(r);
	y(() => {
		f.current = n, p.current = r;
	});
	let m = !0, h = g.useMemo(() => (m = !1, {
		id: d,
		initial: t,
		isPresent: n,
		custom: i,
		onExitComplete: (e) => {
			u.set(e, !0);
			for (let e of u.values()) if (!e) return;
			r && r();
		},
		register: (e) => (u.set(e, !1), () => {
			u.delete(e), !f.current && !u.size && p.current?.();
		})
	}), [
		n,
		u,
		r
	]);
	return a && m && (h = { ...h }), g.useMemo(() => {
		u.forEach((e, t) => u.set(t, !1));
	}, [n]), g.useEffect(() => {
		!n && !u.size && r && r();
	}, [n]), e = z.jsx(gm, {
		pop: o === "popLayout",
		isPresent: n,
		anchorX: s,
		anchorY: c,
		root: l,
		children: e
	}), z.jsx(b.Provider, {
		value: h,
		children: e
	});
};
function vm() {
	return /* @__PURE__ */ new Map();
}
// ../../node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
function ym(e = !0) {
	let t = g.useContext(b);
	if (t === null) return [!0, null];
	let { isPresent: n, onExitComplete: r, register: i } = t, a = g.useId();
	g.useEffect(() => {
		if (e) return i(a);
	}, [e]);
	let o = g.useCallback(() => e && r && r(a), [
		a,
		r,
		e
	]);
	return !n && r ? [!1, o] : [!0];
}
// ../../node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var bm = (e) => e.key || "";
function xm(e) {
	let t = [];
	return g.Children.forEach(e, (e) => {
		g.isValidElement(e) && t.push(e);
	}), t;
}
// ../../node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
var Sm = ({ children: e, custom: t, initial: n = !0, onExitComplete: r, presenceAffectsLayout: i = !0, mode: a = "sync", propagate: o = !1, anchorX: s = "left", anchorY: c = "top", root: l }) => {
	let [u, d] = ym(o), f = g.useMemo(() => xm(e), [e]), p = o && !u ? [] : f.map(bm), m = g.useRef(!0), h = g.useRef(f), b = v(() => /* @__PURE__ */ new Map()), x = g.useRef(/* @__PURE__ */ new Set()), [S, C] = g.useState(f), [w, T] = g.useState(f);
	y(() => {
		m.current = !1, h.current = f;
		for (let e = 0; e < w.length; e++) {
			let t = bm(w[e]);
			p.includes(t) ? (b.delete(t), x.current.delete(t)) : b.get(t) !== !0 && b.set(t, !1);
		}
	}, [
		w,
		p.length,
		p.join("-")
	]);
	let E = [];
	if (f !== S) {
		let e = [...f];
		for (let t = 0; t < w.length; t++) {
			let n = w[t], r = bm(n);
			p.includes(r) || (e.splice(t, 0, n), E.push(n));
		}
		return a === "wait" && E.length && (e = E), T(xm(e)), C(f), null;
	}
	let { forceRender: ee } = g.useContext(_);
	return z.jsx(z.Fragment, { children: w.map((e) => {
		let g = bm(e), _ = o && !u ? !1 : f === w || p.includes(g);
		return z.jsx(_m, {
			isPresent: _,
			initial: !m.current || n ? void 0 : !1,
			custom: t,
			presenceAffectsLayout: i,
			mode: a,
			root: l,
			onExitComplete: _ ? void 0 : () => {
				if (x.current.has(g)) return;
				if (b.has(g)) x.current.add(g), b.set(g, !0);
				else return;
				let e = !0;
				b.forEach((t) => {
					t || (e = !1);
				}), e && (ee?.(), T(h.current), o && d?.(), r && r());
			},
			anchorX: s,
			anchorY: c,
			children: e
		}, g);
	}) });
}, 
// ../../node_modules/framer-motion/dist/es/context/LazyContext.mjs
Cm = g.createContext({ strict: !1 }), 
// ../../node_modules/framer-motion/dist/es/motion/features/definitions.mjs
wm = {
	animation: [
		"animate",
		"variants",
		"whileHover",
		"whileTap",
		"exit",
		"whileInView",
		"whileFocus",
		"whileDrag"
	],
	exit: ["exit"],
	drag: ["drag", "dragControls"],
	focus: ["whileFocus"],
	hover: [
		"whileHover",
		"onHoverStart",
		"onHoverEnd"
	],
	tap: [
		"whileTap",
		"onTap",
		"onTapStart",
		"onTapCancel"
	],
	pan: [
		"onPan",
		"onPanStart",
		"onPanSessionStart",
		"onPanEnd"
	],
	inView: [
		"whileInView",
		"onViewportEnter",
		"onViewportLeave"
	],
	layout: ["layout", "layoutId"]
}, Tm = !1;
function Em() {
	return function() {
		if (Tm) return;
		let e = {};
		for (let t in wm) e[t] = { isEnabled: (e) => wm[t].some((t) => !!e[t]) };
		I(e), Tm = !0;
	}(), F;
}
// ../../node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
var eh = /* @__PURE__ */ new Set(/* @__PURE__ */ "animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport".split("."));
function th(e) {
	return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || eh.has(e);
}
// __vite-optional-peer-dep:@emotion/is-prop-valid:framer-motion
var nh = /* @__PURE__ */ t({ default: () => rh }), rh, ih = ((e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
})((() => {
	throw rh = {}, Error("Could not resolve \"@emotion/is-prop-valid\" imported by \"framer-motion\". Is it installed?");
})), 
// ../../node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
ah = (e) => !th(e);
function oh(e) {
	typeof e == "function" && (ah = (t) => t.startsWith("on") ? !th(t) : e(t));
}
try {
	oh((ih(), l(nh)).default);
} catch {}
// ../../node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs
function sh({ children: e, isValidProp: t, ...n }) {
	t && oh(t);
	let r = g.useContext(dm);
	n = {
		...r,
		...n
	}, n.transition = co(n.transition, r.transition), n.isStatic = v(() => n.isStatic);
	let i = g.useMemo(() => n, [
		JSON.stringify(n.transition),
		n.transformPagePoint,
		n.reducedMotion,
		n.skipAnimations
	]);
	return z.jsx(dm.Provider, {
		value: i,
		children: e
	});
}
// ../../node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var ch = /* @__PURE__ */ g.createContext({});
function lh(e) {
	return Array.isArray(e) ? e.join(" ") : e;
}
// ../../node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
var uh = () => ({
	style: {},
	transform: {},
	transformOrigin: {},
	vars: {}
});
// ../../node_modules/framer-motion/dist/es/render/html/use-props.mjs
function dh(e, t, n) {
	for (let r in t) !Eo(t[r]) && !rd(r, n) && (e[r] = t[r]);
}
function fh({ transformTemplate: e }, t) {
	return g.useMemo(() => {
		let n = uh();
		return wu(n, t, e), Object.assign({}, n.vars, n.style);
	}, [t]);
}
// ../../node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
var ph = () => ({
	...uh(),
	attrs: {}
}), 
// ../../node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
mh = [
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
	"view"
];
// ../../node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
function hh(e) {
	return typeof e != "string" || e.includes("-") ? !1 : !!(mh.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
// ../../node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function gh(e, t, n, { latestValues: r }, i, a = !1, o) {
	let s = (o ?? hh(e) ?
	// ../../node_modules/framer-motion/dist/es/render/svg/use-props.mjs
	function(e, t, n, r) {
		let i = g.useMemo(() => {
			let n = ph();
			return dd(n, t, pd(r), e.transformTemplate, e.style), {
				...n.attrs,
				style: { ...n.style }
			};
		}, [t]);
		if (e.style) {
			let t = {};
			dh(t, e.style, e), i.style = {
				...t,
				...i.style
			};
		}
		return i;
	} : function(e, t) {
		let n = {}, r = function(e, t) {
			let n = e.style || {}, r = {};
			return dh(r, n, e), Object.assign(r, fh(e, t)), r;
		}(e, t);
		return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
	})(t, r, i, e), c = function(e, t, n) {
		let r = {};
		for (let i in e) i === "values" && typeof e.values == "object" || Eo(e[i]) || (ah(i) || n === !0 && th(i) || !t && !th(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
		return r;
	}(t, typeof e == "string", a), l = e === g.Fragment ? {} : {
		...c,
		...s,
		ref: n
	}, { children: u } = t, d = g.useMemo(() => Eo(u) ? u.get() : u, [u]);
	return g.createElement(e, {
		...l,
		children: d
	});
}
// ../../node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function _h({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
	return {
		latestValues: function(e, t, n, r) {
			let i = {}, a = r(e, {});
			for (let e in a) i[e] = ap(a[e]);
			let { initial: o, animate: s } = e, c = bl(e), l = xl(e);
			t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
			let u = n ? n.initial === !1 : !1;
			u ||= o === !1;
			let d = u ? s : o;
			if (d && typeof d != "boolean" && !gl(d)) {
				let t = Array.isArray(d) ? d : [d];
				for (let n = 0; n < t.length; n++) {
					let r = bo(e, t[n]);
					if (r) {
						let { transitionEnd: e, transition: t, ...n } = r;
						for (let e in n) {
							let t = n[e];
							if (Array.isArray(t)) {
								let e = u ? t.length - 1 : 0;
								t = t[e];
							}
							t !== null && (i[e] = t);
						}
						for (let t in e) i[t] = e[t];
					}
				}
			}
			return i;
		}(n, r, i, e),
		renderState: t()
	};
}
var vh = (e) => (t, n) => {
	let r = g.useContext(ch), i = g.useContext(b), a = () => _h(e, t, r, i);
	return n ? a() : v(a);
}, 
// ../../node_modules/framer-motion/dist/es/render/html/use-html-visual-state.mjs
yh = /*@__PURE__*/ vh({
	scrapeMotionValuesFromProps: id,
	createRenderState: uh
}), 
// ../../node_modules/framer-motion/dist/es/render/svg/use-svg-visual-state.mjs
bh = /*@__PURE__*/ vh({
	scrapeMotionValuesFromProps: md,
	createRenderState: ph
}), 
// ../../node_modules/framer-motion/dist/es/motion/utils/symbol.mjs
xh = Symbol.for("motionComponentSymbol"), 
// ../../node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
Sh = g.createContext({});
// ../../node_modules/framer-motion/dist/es/utils/is-ref-object.mjs
function Ch(e) {
	return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function wh(e) {
	if (e) return e.options.allowProjection === !1 ? wh(e.parent) : e.projection;
}
// ../../node_modules/framer-motion/dist/es/motion/index.mjs
function Th(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
	r && (
	// ../../node_modules/framer-motion/dist/es/motion/features/load-features.mjs
	function(e) {
		let t = Em();
		for (let n in e) t[n] = {
			...t[n],
			...e[n]
		};
		I(t);
	})(r);
	let a = n ? n === "svg" : hh(e), o = a ? bh : yh;
	function s(n, r) {
		let s, c = {
			...g.useContext(dm),
			...n,
			layoutId: Eh(n)
		}, { isStatic: l } = c, u = (
		// ../../node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
		function(e) {
			let { initial: t, animate: n } = (
			// ../../node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
			function(e, t) {
				if (bl(e)) {
					let { initial: t, animate: n } = e;
					return {
						initial: t === !1 || _l(t) ? t : void 0,
						animate: _l(n) ? n : void 0
					};
				}
				return e.inherit === !1 ? {} : t;
			})(e, g.useContext(ch));
			return g.useMemo(() => ({
				initial: t,
				animate: n
			}), [lh(t), lh(n)]);
		})(n), d = o(n, l);
		if (!l && typeof window < "u") {
			g.useContext(Cm).strict;
			let t = function(e) {
				let { drag: t, layout: n } = Em();
				if (!t && !n) return {};
				let r = {
					...t,
					...n
				};
				return {
					MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
					ProjectionNode: r.ProjectionNode
				};
			}(c);
			s = t.MeasureLayout, u.visualElement = (
			// ../../node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
			function(e, t, n, r, i, a) {
				let { visualElement: o } = g.useContext(ch), s = g.useContext(Cm), c = g.useContext(b), l = g.useContext(dm), u = l.reducedMotion, d = l.skipAnimations, f = g.useRef(null), p = g.useRef(!1);
				r ||= s.renderer, !f.current && r && (f.current = r(e, {
					visualState: t,
					parent: o,
					props: n,
					presenceContext: c,
					blockInitialAnimation: c ? c.initial === !1 : !1,
					reducedMotionConfig: u,
					skipAnimations: d,
					isSVG: a
				}), p.current && f.current && (f.current.manuallyAnimateOnMount = !0));
				let m = f.current, h = g.useContext(Sh);
				m && !m.projection && i && (m.type === "html" || m.type === "svg") && function(e, t, n, r) {
					let { layoutId: i, layout: a, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l, layoutAnchor: u, layoutCrossfade: d } = t;
					e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : wh(e.parent)), e.projection.setOptions({
						layoutId: i,
						layout: a,
						alwaysMeasureLayout: !!o || s && Ch(s),
						visualElement: e,
						animationType: typeof a == "string" ? a : "both",
						initialPromotionConfig: r,
						crossfade: d,
						layoutScroll: c,
						layoutRoot: l,
						layoutAnchor: u
					});
				}(f.current, n, i, h);
				let _ = g.useRef(!1);
				g.useInsertionEffect(() => {
					m && _.current && m.update(n, c);
				});
				let v = n[ns], x = g.useRef(!!v && typeof window < "u" && !window.MotionHandoffIsComplete?.(v) && window.MotionHasOptimisedAnimation?.(v));
				return y(() => {
					p.current = !0, m && (_.current = !0, window.MotionIsMounted = !0, m.updateFeatures(), m.scheduleRenderMicrotask(), x.current && m.animationState && m.animationState.animateChanges());
				}), g.useEffect(() => {
					m && (!x.current && m.animationState && m.animationState.animateChanges(), x.current &&= (queueMicrotask(() => {
						window.MotionHandoffMarkAsComplete?.(v);
					}), !1), m.enteringChildren = void 0);
				}), m;
			})(e, d, c, i, t.ProjectionNode, a);
		}
		return z.jsxs(ch.Provider, {
			value: u,
			children: [s && u.visualElement ? z.jsx(s, {
				visualElement: u.visualElement,
				...c
			}) : null, gh(e, n, (
			// ../../node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
			function(e, t, n) {
				let r = g.useRef(n);
				g.useInsertionEffect(() => {
					r.current = n;
				});
				let i = g.useRef(null);
				return g.useCallback((n) => {
					n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount());
					let a = r.current;
					if (typeof a == "function") {
						if (n) {
							let e = a(n);
							typeof e == "function" && (i.current = e);
						} else i.current ? (i.current(), i.current = null) : a(n);
					} else a && (a.current = n);
				}, [t]);
			})(d, u.visualElement, r), d, l, t, a)]
		});
	}
	s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
	let c = g.forwardRef(s);
	return c[xh] = e, c;
}
function Eh({ layoutId: e }) {
	let t = g.useContext(_).id;
	return t && e !== void 0 ? t + "-" + e : e;
}
// ../../node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var eg = (e, t) => t.isSVG ?? hh(e) ? new hd(t) : new ad(t, { allowProjection: e !== g.Fragment }), 
// ../../node_modules/framer-motion/dist/es/motion/features/animation/index.mjs
tg = class extends nu {
	constructor(e) {
		super(e), e.animationState ||= function(e) {
			let t = function(e) {
				return (t) => Promise.all(t.map(({ animation: t, options: n }) => cs(e, t, n)));
			}(e), n = Cd(), r = !0, i = !1, a = (t) => (n, r) => {
				let i = xo(e, r, t === "exit" ? e.presenceContext?.custom : void 0);
				if (i) {
					let { transition: e, transitionEnd: t, ...r } = i;
					n = {
						...n,
						...r,
						...t
					};
				}
				return n;
			};
			function o(o) {
				let { props: s } = e, c = _d(e.parent) || {}, l = [], u = /* @__PURE__ */ new Set(), d = {}, f = 1e400;
				for (let t = 0; t < bd; t++) {
					let p = yd[t], m = n[p], h = s[p] === void 0 ? c[p] : s[p], g = _l(h), _ = p === o ? m.isActive : null;
					_ === !1 && (f = t);
					let v = h === c[p] && h !== s[p] && g;
					if (v && (r || i) && e.manuallyAnimateOnMount && (v = !1), m.protectedKeys = { ...d }, !m.isActive && _ === null || !h && !m.prevProp || gl(h) || typeof h == "boolean") continue;
					if (p === "exit" && m.isActive && _ !== !0) {
						m.prevResolvedValues && (d = {
							...d,
							...m.prevResolvedValues
						});
						continue;
					}
					let y = xd(m.prevProp, h), b = y || p === o && m.isActive && !v && g || t > f && g, x = !1, S = Array.isArray(h) ? h : [h], C = S.reduce(a(p), {});
					_ === !1 && (C = {});
					let { prevResolvedValues: w = {} } = m, T = {
						...w,
						...C
					}, E = (t) => {
						b = !0, u.has(t) && (x = !0, u.delete(t)), m.needsAnimating[t] = !0;
						let n = e.getValue(t);
						n && (n.liveStyle = !1);
					};
					for (let e in T) {
						let t = C[e], n = w[e];
						d.hasOwnProperty(e) || ((Co(t) && Co(n) ? !vd(t, n) || y : t !== n) ? t == null ? u.add(e) : E(e) : t !== void 0 && u.has(e) ? E(e) : m.protectedKeys[e] = !0);
					}
					m.prevProp = h, m.prevResolvedValues = C, m.isActive && (d = {
						...d,
						...C
					}), (r || i) && e.blockInitialAnimation && (b = !1);
					let ee = v && y;
					b && (!ee || x) && l.push(...S.map((t) => {
						let n = { type: p };
						if (typeof t == "string" && (r || i) && !ee && e.manuallyAnimateOnMount && e.parent) {
							let { parent: r } = e, i = xo(r, t);
							if (r.enteringChildren && i) {
								let { delayChildren: t } = i.transition || {};
								n.delay = ro(r.enteringChildren, e, t);
							}
						}
						return {
							animation: t,
							options: n
						};
					}));
				}
				if (u.size) {
					let t = {};
					if (typeof s.initial != "boolean") {
						let n = xo(e, Array.isArray(s.initial) ? s.initial[0] : s.initial);
						n && n.transition && (t.transition = n.transition);
					}
					u.forEach((n) => {
						let r = e.getBaseTarget(n), i = e.getValue(n);
						i && (i.liveStyle = !0), t[n] = r ?? null;
					}), l.push({ animation: t });
				}
				let p = !!l.length;
				return r && (s.initial === !1 || s.initial === s.animate) && !e.manuallyAnimateOnMount && (p = !1), r = !1, i = !1, p ? t(l) : Promise.resolve();
			}
			return {
				animateChanges: o,
				setActive: function(t, r) {
					if (n[t].isActive === r) return Promise.resolve();
					e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)), n[t].isActive = r;
					let i = o(t);
					for (let e in n) n[e].protectedKeys = {};
					return i;
				},
				setAnimateFunction: function(n) {
					t = n(e);
				},
				getState: () => n,
				reset: () => {
					n = Cd(), i = !0;
				}
			};
		}(e);
	}
	updateAnimationControlsSubscription() {
		let { animate: e } = this.node.getProps();
		gl(e) && (this.unmountControls = e.subscribe(this.node));
	}
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		let { animate: e } = this.node.getProps(), { animate: t } = this.node.prevProps || {};
		e !== t && this.updateAnimationControlsSubscription();
	}
	unmount() {
		this.node.animationState.reset(), this.unmountControls?.();
	}
}, 
// ../../node_modules/framer-motion/dist/es/motion/features/animation/exit.mjs
ng = 0, 
// ../../node_modules/framer-motion/dist/es/motion/features/animations.mjs
rg = {
	animation: { Feature: tg },
	exit: { Feature: class extends nu {
		constructor() {
			super(...arguments), this.id = ng++, this.isExitComplete = !1;
		}
		update() {
			if (!this.node.presenceContext) return;
			let { isPresent: e, onExitComplete: t } = this.node.presenceContext, { isPresent: n } = this.node.prevPresenceContext || {};
			if (!this.node.animationState || e === n) return;
			if (e && n === !1) {
				if (this.isExitComplete) {
					let { initial: e, custom: t } = this.node.getProps();
					if (typeof e == "string" || typeof e == "object" && e && !Array.isArray(e)) {
						let n = xo(this.node, e, t);
						if (n) {
							let { transition: e, transitionEnd: t, ...r } = n;
							for (let e in r) this.node.getValue(e)?.jump(r[e]);
						}
					}
					this.node.animationState.reset(), this.node.animationState.animateChanges();
				} else this.node.animationState.setActive("exit", !1);
				this.isExitComplete = !1;
				return;
			}
			let r = this.node.animationState.setActive("exit", !e);
			t && !e && r.then(() => {
				this.isExitComplete = !0, t(this.id);
			});
		}
		mount() {
			let { register: e, onExitComplete: t } = this.node.presenceContext || {};
			t && t(this.id), e && (this.unmount = e(this.id));
		}
		unmount() {}
	} }
};
// ../../node_modules/framer-motion/dist/es/events/event-info.mjs
function ig(e) {
	return { point: {
		x: e.pageX,
		y: e.pageY
	} };
}
var ag = (e) => (t) => dc(t) && e(t, ig(t));
// ../../node_modules/framer-motion/dist/es/events/add-pointer-event.mjs
function og(e, t, n, r) {
	return np(e, t, ag(n), r);
}
// ../../node_modules/framer-motion/dist/es/utils/get-context-window.mjs
var sg = ({ current: e }) => e ? e.ownerDocument.defaultView : null, 
// ../../node_modules/framer-motion/dist/es/utils/distance.mjs
cg = (e, t) => Math.abs(e - t), 
// ../../node_modules/framer-motion/dist/es/gestures/pan/PanSession.mjs
lg = /*#__PURE__*/ new Set(["auto", "scroll"]), ug = class {
	constructor(e, t, { transformPagePoint: n, contextWindow: r = window, dragSnapToOrigin: i = !1, distanceThreshold: a = 3, element: o } = {}) {
		if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (e) => {
			this.handleScroll(e.target);
		}, this.onWindowScroll = () => {
			this.handleScroll(window);
		}, this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.lastRawMoveEventInfo && (this.lastMoveEventInfo = dg(this.lastRawMoveEventInfo, this.transformPagePoint));
			let e = pg(this.lastMoveEventInfo, this.history), t = this.startEvent !== null, n = function(e, t) {
				let n = cg(e.x, t.x), r = cg(e.y, t.y);
				return Math.sqrt(n ** 2 + r ** 2);
			}(e.offset, {
				x: 0,
				y: 0
			}) >= this.distanceThreshold;
			if (!t && !n) return;
			let { point: r } = e, { timestamp: i } = it;
			this.history.push({
				...r,
				timestamp: i
			});
			let { onStart: a, onMove: o } = this.handlers;
			t || (a && a(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), o && o(this.lastMoveEvent, e);
		}, this.handlePointerMove = (e, t) => {
			this.lastMoveEvent = e, this.lastRawMoveEventInfo = t, this.lastMoveEventInfo = dg(t, this.transformPagePoint), A.update(this.updatePoint, !0);
		}, this.handlePointerUp = (e, t) => {
			this.end();
			let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
			if ((this.dragSnapToOrigin || !this.startEvent) && i && i(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			let a = pg(e.type === "pointercancel" ? this.lastMoveEventInfo : dg(t, this.transformPagePoint), this.history);
			this.startEvent && n && n(e, a), r && r(e, a);
		}, !dc(e)) return;
		this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.distanceThreshold = a, this.contextWindow = r || window;
		let s = dg(ig(e), this.transformPagePoint), { point: c } = s, { timestamp: l } = it;
		this.history = [{
			...c,
			timestamp: l
		}];
		let { onSessionStart: u } = t;
		u && u(e, pg(s, this.history));
		let d = {
			passive: !0,
			capture: !0
		};
		this.removeListeners = re(og(this.contextWindow, "pointermove", this.handlePointerMove, d), og(this.contextWindow, "pointerup", this.handlePointerUp, d), og(this.contextWindow, "pointercancel", this.handlePointerUp, d)), o && this.startScrollTracking(o);
	}
	startScrollTracking(e) {
		let t = e.parentElement;
		for (; t;) {
			let e = getComputedStyle(t);
			(lg.has(e.overflowX) || lg.has(e.overflowY)) && this.scrollPositions.set(t, {
				x: t.scrollLeft,
				y: t.scrollTop
			}), t = t.parentElement;
		}
		this.scrollPositions.set(window, {
			x: window.scrollX,
			y: window.scrollY
		}), window.addEventListener("scroll", this.onElementScroll, { capture: !0 }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
			window.removeEventListener("scroll", this.onElementScroll, { capture: !0 }), window.removeEventListener("scroll", this.onWindowScroll);
		};
	}
	handleScroll(e) {
		let t = this.scrollPositions.get(e);
		if (!t) return;
		let n = e === window, r = n ? {
			x: window.scrollX,
			y: window.scrollY
		} : {
			x: e.scrollLeft,
			y: e.scrollTop
		}, i = {
			x: r.x - t.x,
			y: r.y - t.y
		};
		(i.x !== 0 || i.y !== 0) && (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r), A.update(this.updatePoint, !0));
	}
	updateHandlers(e) {
		this.handlers = e;
	}
	end() {
		this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), rt(this.updatePoint);
	}
};
function dg(e, t) {
	return t ? { point: t(e.point) } : e;
}
function fg(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function pg({ point: e }, t) {
	return {
		point: e,
		delta: fg(e, mg(t)),
		offset: fg(e, t[0]),
		velocity: function(e, t) {
			if (e.length < 2) return {
				x: 0,
				y: 0
			};
			let n = e.length - 1, r = null, i = mg(e);
			for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > /* @__PURE__ */ oe(t)));) n--;
			if (!r) return {
				x: 0,
				y: 0
			};
			r === e[0] && e.length > 2 && i.timestamp - r.timestamp > /* @__PURE__ */ oe(t) * 2 && (r = e[1]);
			let a = /* @__PURE__ */ se(i.timestamp - r.timestamp);
			if (a === 0) return {
				x: 0,
				y: 0
			};
			let o = {
				x: (i.x - r.x) / a,
				y: (i.y - r.y) / a
			};
			return o.x === 1e400 && (o.x = 0), o.y === 1e400 && (o.y = 0), o;
		}(t, .1)
	};
}
function mg(e) {
	return e[e.length - 1];
}
// ../../node_modules/framer-motion/dist/es/gestures/drag/utils/constraints.mjs
function hg(e, { min: t, max: n }, r) {
	return t !== void 0 && e < t ? e = r ? M(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? M(n, e, r.max) : Math.min(e, n)), e;
}
function gg(e, t, n) {
	return {
		min: t === void 0 ? void 0 : e.min + t,
		max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
	};
}
function _g(e, { top: t, left: n, bottom: r, right: i }) {
	return {
		x: gg(e.x, n, i),
		y: gg(e.y, t, r)
	};
}
function vg(e, t) {
	let n = t.min - e.min, r = t.max - e.max;
	return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
		min: n,
		max: r
	};
}
var yg = .35;
function bg(e = yg) {
	return e === !1 ? e = 0 : e === !0 && (e = yg), {
		x: xg(e, "left", "right"),
		y: xg(e, "top", "bottom")
	};
}
function xg(e, t, n) {
	return {
		min: Sg(e, t),
		max: Sg(e, n)
	};
}
function Sg(e, t) {
	return typeof e == "number" ? e : e[t] || 0;
}
// ../../node_modules/framer-motion/dist/es/gestures/drag/VisualElementDragControls.mjs
var Cg = /* @__PURE__ */ new WeakMap(), wg = class {
	constructor(e) {
		this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
			x: 0,
			y: 0
		}, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = ml(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
	}
	start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
		let { presenceContext: r } = this.visualElement;
		if (r && r.isPresent === !1) return;
		let i = (e) => {
			t && this.snapToCursor(ig(e).point), this.stopAnimation();
		}, a = (e, t) => {
			let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
			if (n && !r && (this.openDragLock && this.openDragLock(), this.openDragLock = (
			// ../../node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
			function(e) {
				return e === "x" || e === "y" ? oc[e] ? null : (oc[e] = !0, () => {
					oc[e] = !1;
				}) : oc.x || oc.y ? null : (oc.x = oc.y = !0, () => {
					oc.x = oc.y = !1;
				});
			})(n), !this.openDragLock)) return;
			this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), bf((e) => {
				let t = this.getAxisMotionValue(e).get() || 0;
				if (tn.test(t)) {
					let { projection: n } = this.visualElement;
					if (n && n.layout) {
						let r = n.layout.layoutBox[e];
						r && (t = ef(r) * (parseFloat(t) / 100));
					}
				}
				this.originPoint[e] = t;
			}), i && A.update(() => i(e, t), !1, !0), es(this.visualElement, "transform");
			let { animationState: a } = this.visualElement;
			a && a.setActive("whileDrag", !0);
		}, o = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t;
			let { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a } = this.getProps();
			if (!n && !this.openDragLock) return;
			let { offset: o } = t;
			r && this.currentDirection === null ? (this.currentDirection = e_(o), this.currentDirection !== null && i && i(this.currentDirection)) : (this.updateAxis("x", t.point, o), this.updateAxis("y", t.point, o), this.visualElement.render(), a && A.update(() => a(e, t), !1, !0));
		}, s = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t, this.stop(e, t), this.latestPointerEvent = null, this.latestPanInfo = null;
		}, c = () => {
			let { dragSnapToOrigin: e } = this.getProps();
			(e || this.constraints) && this.startAnimation({
				x: 0,
				y: 0
			});
		}, { dragSnapToOrigin: l } = this.getProps();
		this.panSession = new ug(e, {
			onSessionStart: i,
			onStart: a,
			onMove: o,
			onSessionEnd: s,
			resumeAnimation: c
		}, {
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin: l,
			distanceThreshold: n,
			contextWindow: sg(this.visualElement),
			element: this.visualElement.current
		});
	}
	stop(e, t) {
		let n = e || this.latestPointerEvent, r = t || this.latestPanInfo, i = this.isDragging;
		if (this.cancel(), !i || !r || !n) return;
		let { velocity: a } = r;
		this.startAnimation(a);
		let { onDragEnd: o } = this.getProps();
		o && A.postRender(() => o(n, r));
	}
	cancel() {
		this.isDragging = !1;
		let { projection: e, animationState: t } = this.visualElement;
		e && (e.isAnimationBlocked = !1), this.endPanSession();
		let { dragPropagation: n } = this.getProps();
		!n && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t && t.setActive("whileDrag", !1);
	}
	endPanSession() {
		this.panSession && this.panSession.end(), this.panSession = void 0;
	}
	updateAxis(e, t, n) {
		let { drag: r } = this.getProps();
		if (!n || !Eg(e, r, this.currentDirection)) return;
		let i = this.getAxisMotionValue(e), a = this.originPoint[e] + n[e];
		this.constraints && this.constraints[e] && (a = hg(a, this.constraints[e], this.elastic[e])), i.set(a);
	}
	resolveConstraints() {
		let { dragConstraints: e, dragElastic: t } = this.getProps(), n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, r = this.constraints;
		e && Ch(e) ? this.constraints ||= this.resolveRefConstraints() : this.constraints = e && n ? _g(n.layoutBox, e) : !1, this.elastic = bg(t), r !== this.constraints && !Ch(e) && n && this.constraints && !this.hasMutatedConstraints && bf((e) => {
			this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = function(e, t) {
				let n = {};
				return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
			}(n.layoutBox[e], this.constraints[e]));
		});
	}
	resolveRefConstraints() {
		let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
		if (!e || !Ch(e)) return !1;
		let n = e.current, { projection: r } = this.visualElement;
		if (!r || !r.layout) return !1;
		r.root && (r.root.scroll = void 0, r.root.updateScroll());
		let i = function(e, t, n) {
			let r = xu(e, n), { scroll: i } = t;
			return i && (_u(r.x, i.offset.x), _u(r.y, i.offset.y)), r;
		}(n, r.root, this.visualElement.getTransformPagePoint()), a = function(e, t) {
			return {
				x: vg(e.x, t.x),
				y: vg(e.y, t.y)
			};
		}(r.layout.layoutBox, i);
		if (t) {
			let e = t(iu(a));
			this.hasMutatedConstraints = !!e, e && (a = ru(e));
		}
		return a;
	}
	startAnimation(e) {
		let { drag: t, dragMomentum: n, dragElastic: r, dragTransition: i, dragSnapToOrigin: a, onDragTransitionEnd: o } = this.getProps(), s = this.constraints || {}, c = bf((o) => {
			if (!Eg(o, t, this.currentDirection)) return;
			let c = s && s[o] || {};
			(a === !0 || a === o) && (c = {
				min: 0,
				max: 0
			});
			let l = r ? 200 : 1e6, u = r ? 40 : 1e7, d = {
				type: "inertia",
				velocity: n ? e[o] : 0,
				bounceStiffness: l,
				bounceDamping: u,
				timeConstant: 750,
				restDelta: 1,
				restSpeed: 10,
				...i,
				...c
			};
			return this.startAxisValueAnimation(o, d);
		});
		return Promise.all(c).then(o);
	}
	startAxisValueAnimation(e, t) {
		let n = this.getAxisMotionValue(e);
		return es(this.visualElement, e), n.start(go(e, n, 0, t, this.visualElement, !1));
	}
	stopAnimation() {
		bf((e) => this.getAxisMotionValue(e).stop());
	}
	getAxisMotionValue(e) {
		let t = `_drag${e.toUpperCase()}`;
		return this.visualElement.getProps()[t] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
	}
	snapToCursor(e) {
		bf((t) => {
			let { drag: n } = this.getProps();
			if (!Eg(t, n, this.currentDirection)) return;
			let { projection: r } = this.visualElement, i = this.getAxisMotionValue(t);
			if (r && r.layout) {
				let { min: n, max: a } = r.layout.layoutBox[t], o = i.get() || 0;
				i.set(e[t] - M(n, a, .5) + o);
			}
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		let { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
		if (!Ch(t) || !n || !this.constraints) return;
		this.stopAnimation();
		let r = {
			x: 0,
			y: 0
		};
		bf((e) => {
			let t = this.getAxisMotionValue(e);
			if (t && this.constraints !== !1) {
				let n = t.get();
				r[e] = function(e, t) {
					let n = .5, r = ef(e), i = ef(t);
					return i > r ? n = /* @__PURE__ */ ie(t.min, t.max - r, e.min) : r > i && (n = /* @__PURE__ */ ie(e.min, e.max - i, t.min)), C(0, 1, n);
				}({
					min: n,
					max: n
				}, this.constraints[e]);
			}
		});
		let { transformTemplate: i } = this.visualElement.getProps();
		this.visualElement.current.style.transform = i ? i({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), bf((t) => {
			if (!Eg(t, e, null)) return;
			let n = this.getAxisMotionValue(t), { min: i, max: a } = this.constraints[t];
			n.set(M(i, a, r[t]));
		}), this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		Cg.set(this.visualElement, this);
		let e = this.visualElement.current, t = og(e, "pointerdown", (t) => {
			let { drag: n, dragListener: r = !0 } = this.getProps(), i = t.target, a = i !== e && (pc.has(i.tagName) || i.isContentEditable === !0);
			n && r && !a && this.start(t);
		}), n, r = () => {
			let { dragConstraints: t } = this.getProps();
			Ch(t) && t.current && (this.constraints = this.resolveRefConstraints(), n ||= function(e, t, n) {
				let r = il(e, Tg(n)), i = il(t, Tg(n));
				return () => {
					r(), i();
				};
			}(e, t.current, () => this.scalePositionWithinConstraints()));
		}, { projection: i } = this.visualElement, a = i.addEventListener("measure", r);
		i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), A.read(r);
		let o = np(window, "resize", () => this.scalePositionWithinConstraints()), s = i.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
			this.isDragging && t && (bf((t) => {
				let n = this.getAxisMotionValue(t);
				n && (this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate));
			}), this.visualElement.render());
		}));
		return () => {
			o(), t(), a(), s && s(), n && n();
		};
	}
	getProps() {
		let e = this.visualElement.getProps(), { drag: t = !1, dragDirectionLock: n = !1, dragPropagation: r = !1, dragConstraints: i = !1, dragElastic: a = yg, dragMomentum: o = !0 } = e;
		return {
			...e,
			drag: t,
			dragDirectionLock: n,
			dragPropagation: r,
			dragConstraints: i,
			dragElastic: a,
			dragMomentum: o
		};
	}
};
function Tg(e) {
	let t = !0;
	return () => {
		t ? t = !1 : e();
	};
}
function Eg(e, t, n) {
	return (t === !0 || t === e) && (n === null || n === e);
}
function e_(e, t = 10) {
	let n = null;
	return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
// ../../node_modules/framer-motion/dist/es/gestures/drag/index.mjs
var t_ = class extends nu {
	constructor(e) {
		super(e), this.removeGroupControls = ne, this.removeListeners = ne, this.controls = new wg(e);
	}
	mount() {
		let { dragControls: e } = this.node.getProps();
		e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ne;
	}
	update() {
		let { dragControls: e } = this.node.getProps(), { dragControls: t } = this.node.prevProps || {};
		e !== t && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
	}
}, 
// ../../node_modules/framer-motion/dist/es/gestures/pan/index.mjs
n_ = (e) => (t, n) => {
	e && A.update(() => e(t, n), !1, !0);
}, r_ = class extends nu {
	constructor() {
		super(...arguments), this.removePointerDownListener = ne;
	}
	onPointerDown(e) {
		this.session = new ug(e, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: sg(this.node)
		});
	}
	createPanHandlers() {
		let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
		return {
			onSessionStart: n_(e),
			onStart: n_(t),
			onMove: n_(n),
			onEnd: (e, t) => {
				delete this.session, r && A.postRender(() => r(e, t));
			}
		};
	}
	mount() {
		this.removePointerDownListener = og(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
	}
	update() {
		this.session && this.session.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener(), this.session && this.session.end();
	}
}, 
// ../../node_modules/framer-motion/dist/es/motion/features/layout/MeasureLayout.mjs
i_ = !1, a_ = class extends g.Component {
	componentDidMount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, { projection: i } = e;
		i && (t.group && t.group.add(i), n && n.register && r && n.register(i), i_ && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
			this.safeToRemove();
		}), i.setOptions({
			...i.options,
			layoutDependency: this.props.layoutDependency,
			onExitComplete: () => this.safeToRemove()
		})), sp.hasEverUpdated = !0;
	}
	getSnapshotBeforeUpdate(e) {
		let { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props, { projection: a } = n;
		return a && (a.isPresent = i, e.layoutDependency !== t && a.setOptions({
			...a.options,
			layoutDependency: t
		}), i_ = !0, r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i ? a.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? a.promote() : a.relegate() || A.postRender(() => {
			let e = a.getStack();
			e && e.members.length || this.safeToRemove();
		}))), null;
	}
	componentDidUpdate() {
		let { visualElement: e, layoutAnchor: t } = this.props, { projection: n } = e;
		n && (n.options.layoutAnchor = t, n.root.didUpdate(), ic.postRender(() => {
			!n.currentAnimation && n.isLead() && this.safeToRemove();
		}));
	}
	componentWillUnmount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props, { projection: r } = e;
		i_ = !0, r && (r.scheduleCheckAfterUnmount(), t && t.group && t.group.remove(r), n && n.deregister && n.deregister(r));
	}
	safeToRemove() {
		let { safeToRemove: e } = this.props;
		e && e();
	}
	render() {
		return null;
	}
};
function o_(e) {
	let [t, n] = ym(), r = g.useContext(_);
	return z.jsx(a_, {
		...e,
		layoutGroup: r,
		switchLayoutGroup: g.useContext(Sh),
		isPresent: t,
		safeToRemove: n
	});
}
// ../../node_modules/framer-motion/dist/es/motion/features/drag.mjs
var s_ = {
	pan: { Feature: r_ },
	drag: {
		Feature: t_,
		ProjectionNode: um,
		MeasureLayout: o_
	}
};
// ../../node_modules/framer-motion/dist/es/gestures/hover.mjs
function c_(e, t, n) {
	let { props: r } = e;
	e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
	let i = r["onHover" + n];
	i && A.postRender(() => i(t, ig(t)));
}
var l_ = class extends nu {
	mount() {
		let { current: e } = this.node;
		e && (this.unmount = lc(e, (e, t) => (c_(this.node, t, "Start"), (e) => c_(this.node, e, "End"))));
	}
	unmount() {}
}, 
// ../../node_modules/framer-motion/dist/es/gestures/focus.mjs
u_ = class extends nu {
	constructor() {
		super(...arguments), this.isActive = !1;
	}
	onFocus() {
		let e = !1;
		try {
			e = this.node.current.matches(":focus-visible");
		} catch {
			e = !0;
		}
		e && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
	}
	onBlur() {
		this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
	}
	mount() {
		this.unmount = re(np(this.node.current, "focus", () => this.onFocus()), np(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
// ../../node_modules/framer-motion/dist/es/gestures/press.mjs
function d_(e, t, n) {
	let { props: r } = e;
	if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
	e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
	let i = r["onTap" + (n === "End" ? "" : n)];
	i && A.postRender(() => i(t, ig(t)));
}
var f_ = class extends nu {
	mount() {
		let { current: e } = this.node;
		if (!e) return;
		let { globalTapTarget: t, propagate: n } = this.node.props;
		this.unmount = bc(e, (e, t) => (d_(this.node, t, "Start"), (e, { success: t }) => d_(this.node, e, t ? "End" : "Cancel")), {
			useGlobalTarget: t,
			stopPropagation: n?.tap === !1
		});
	}
	unmount() {}
}, 
// ../../node_modules/framer-motion/dist/es/motion/features/viewport/observers.mjs
p_ = /* @__PURE__ */ new WeakMap(), m_ = /* @__PURE__ */ new WeakMap(), h_ = (e) => {
	let t = p_.get(e.target);
	t && t(e);
}, g_ = (e) => {
	e.forEach(h_);
};
function __({ root: e, ...t }) {
	let n = e || document;
	m_.has(n) || m_.set(n, {});
	let r = m_.get(n), i = JSON.stringify(t);
	return r[i] || (r[i] = new IntersectionObserver(g_, {
		root: e,
		...t
	})), r[i];
}
// ../../node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var v_ = {
	some: 0,
	all: 1
};
function y_({ viewport: e = {} }, { viewport: t = {} } = {}) {
	return (n) => e[n] !== t[n];
}
// ../../node_modules/framer-motion/dist/es/motion/features/gestures.mjs
var b_ = {
	inView: { Feature: class extends nu {
		constructor() {
			super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
		}
		startObserver() {
			this.stopObserver?.();
			let { viewport: e = {} } = this.node.getProps(), { root: t, margin: n, amount: r = "some", once: i } = e, a = {
				root: t ? t.current : void 0,
				rootMargin: n,
				threshold: typeof r == "number" ? r : v_[r]
			}, o = (e) => {
				let { isIntersecting: t } = e;
				if (this.isInView === t || (this.isInView = t, i && !t && this.hasEnteredView)) return;
				t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
				let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(), a = t ? n : r;
				a && a(e);
			};
			this.stopObserver = function(e, t, n) {
				let r = __(t);
				return p_.set(e, n), r.observe(e), () => {
					p_.delete(e), r.unobserve(e);
				};
			}(this.node.current, a, o);
		}
		mount() {
			this.startObserver();
		}
		update() {
			if (typeof IntersectionObserver > "u") return;
			let { props: e, prevProps: t } = this.node;
			[
				"amount",
				"margin",
				"root"
			].some(y_(e, t)) && this.startObserver();
		}
		unmount() {
			this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
		}
	} },
	tap: { Feature: f_ },
	focus: { Feature: u_ },
	hover: { Feature: l_ }
}, 
// ../../node_modules/framer-motion/dist/es/motion/features/layout.mjs
x_ = { layout: {
	ProjectionNode: um,
	MeasureLayout: o_
} }, 
// ../../node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
S_ = /*@__PURE__*/ (
// ../../node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
function(e, t) {
	if (typeof Proxy > "u") return Th;
	let n = /* @__PURE__ */ new Map(), r = (n, r) => Th(n, r, e, t);
	return new Proxy((e, t) => r(e, t), { get: (i, a) => a === "create" ? r : (n.has(a) || n.set(a, Th(a, void 0, e, t)), n.get(a)) });
})({
	...rg,
	...b_,
	...s_,
	...x_
}, eg);
// ../../node_modules/framer-motion/dist/es/value/use-motion-value.mjs
function C_(e) {
	let t = v(() => so(e)), { isStatic: n } = g.useContext(dm);
	if (n) {
		let [, n] = g.useState(e);
		g.useEffect(() => t.on("change", n), []);
	}
	return t;
}
// ../../node_modules/framer-motion/dist/es/value/use-combine-values.mjs
function w_(e, t) {
	let n = C_(t()), r = () => n.set(t());
	return r(), y(() => {
		let t = () => A.preRender(r, !1, !0), n = e.map((e) => e.on("change", t));
		return () => {
			n.forEach((e) => e()), rt(r);
		};
	}), n;
}
// ../../node_modules/framer-motion/dist/es/value/use-transform.mjs
function T_(e, t, n, r) {
	if (typeof e == "function") return (
	// ../../node_modules/framer-motion/dist/es/value/use-computed.mjs
	function(e) {
		ao.current = [], e();
		let t = w_(ao.current, e);
		return ao.current = void 0, t;
	})(e);
	if (n !== void 0 && !Array.isArray(n) && typeof t != "function") return function(e, t, n, r) {
		let i = v(() => Object.keys(n)), a = v(() => ({}));
		for (let o of i) a[o] = T_(e, t, n[o], r);
		return a;
	}(e, t, n, r);
	let i = typeof t == "function" ? t : ol(t, n, r), a = Array.isArray(e) ? E_(e, i) : E_([e], ([e]) => i(e)), o = Array.isArray(e) ? void 0 : e.accelerate;
	return o && !o.isTransformed && typeof t != "function" && Array.isArray(n) && r?.clamp !== !1 && (a.accelerate = {
		...o,
		times: t,
		keyframes: n,
		isTransformed: !0,
		...r?.ease ? { ease: r.ease } : {}
	}), a;
}
function E_(e, t) {
	let n = v(() => []);
	return w_(e, () => {
		n.length = 0;
		let r = e.length;
		for (let t = 0; t < r; t++) n[t] = e[t].get();
		return t(n);
	});
}
// ../../node_modules/framer-motion/dist/es/value/use-follow-value.mjs
function e1(e, t = {}) {
	let { isStatic: n } = g.useContext(dm), r = () => Eo(e) ? e.get() : e;
	if (n) return T_(r);
	let i = C_(r());
	return g.useInsertionEffect(() => sl(i, e, t), [i, JSON.stringify(t)]), i;
}
// ../../node_modules/framer-motion/dist/es/value/use-spring.mjs
function t1(e, t = {}) {
	return e1(e, {
		type: "spring",
		...t
	});
}
// ../../node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function n1(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// ../../node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function r1(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && n1(t) ? tc(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// ../../node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function i1(e, t, n) {
	return e * (t + 1) + n * t;
}
// ../../node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function a1(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : r.get(t) ?? e;
}
function o1(e, t, n, r, i, a) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n.at > i && n.at < a && (S(e, n), t--);
	}
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: M(i, a, r[o]),
		easing: /* @__PURE__ */ Te(n, o)
	});
}
// ../../node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function s1(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// ../../node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function B(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// ../../node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var c1 = "easeInOut", l1 = 20;
function u1(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
	let a = t.duration || .3, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = {}, l = /* @__PURE__ */ new Map(), u = 0, d = 0, f = 0;
	for (let n = 0; n < e.length; n++) {
		let o = e[n];
		if (typeof o == "string") {
			l.set(o, d);
			continue;
		}
		if (!Array.isArray(o)) {
			l.set(o.name, a1(d, o.at, u, l));
			continue;
		}
		let [p, m, h = {}] = o;
		h.at !== void 0 && (d = a1(d, h.at, u, l));
		let g = 0, _ = (e, n, r, o = 0, s = 0) => {
			let c = p1(e), { delay: l = 0, times: u = wr(c), type: p = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: b } = n, x = typeof l == "function" ? l(o, s) : l, S = c.length, C = pa(p) ? p : i?.[p || "keyframes"];
			if (S <= 2 && C) {
				let e = 100;
				if (S === 2 && g1(c)) {
					let t = c[1] - c[0];
					e = Math.abs(t);
				}
				let n = {
					...t,
					...v
				};
				b !== void 0 && (n.duration = /* @__PURE__ */ oe(b));
				let r = dr(n, e, C);
				y = r.ease, b = r.duration;
			}
			b ??= a;
			let w = d + x;
			u.length === 1 && u[0] === 0 && (u[1] = 1);
			let T = u.length - c.length;
			if (T > 0 && Cr(u, T), c.length === 1 && c.unshift(null), m && `${m}${l1}`, m && m < l1) {
				let e = b > 0 ? _ / b : 0;
				b = i1(b, m, _);
				let t = [...c], n = [...u];
				y = Array.isArray(y) ? [...y] : [y];
				let r = [...y], i = h === "reverse" || h === "mirror", a = t, o = r;
				i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ he(e) : e)));
				for (let s = 0; s < m; s++) {
					let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
					e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
					for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ Te(f, e - 1));
				}
				s1(u, m, e);
			}
			let E = w + b;
			o1(r, c, y, u, w, E), g = Math.max(x + b, g), f = Math.max(E, f);
		};
		if (Eo(p)) {
			let e = d1(p, s);
			_(m, h, f1("default", e));
		} else {
			let e = r1(p, m, r, c), t = e.length;
			for (let n = 0; n < t; n++) {
				m = m, h = h;
				let r = d1(e[n], s);
				for (let e in m) _(m[e], m1(h, e), f1(e, r), n, t);
			}
		}
		u = d, d += g;
	}
	return s.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(B);
			let s = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				s.push(n), c.push(/* @__PURE__ */ ie(0, f, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), s.unshift(s[0]), l.unshift(c1)), c[c.length - 1] !== 1 && (c.push(1), s.push(null)), o.has(r) || o.set(r, {
				keyframes: {},
				transition: {}
			});
			let u = o.get(r);
			u.keyframes[i] = s;
			let { type: d, ...p } = t;
			u.transition[i] = {
				...p,
				duration: f,
				ease: l,
				times: c,
				...n
			};
		}
	}), o;
}
function d1(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function f1(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function p1(e) {
	return Array.isArray(e) ? e : [e];
}
function m1(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var h1 = (e) => typeof e == "number", g1 = (e) => e.every(h1);
// ../../node_modules/framer-motion/dist/es/animation/utils/create-visual-element.mjs
function _1(e) {
	let t = {
		presenceContext: null,
		props: {},
		visualState: {
			renderState: {
				transform: {},
				transformOrigin: {},
				style: {},
				vars: {},
				attrs: {}
			},
			latestValues: {}
		}
	}, n = xc(e) && !al(e) ? new hd(t) : new ad(t);
	n.mount(e), hl.set(e, n);
}
function v1(e) {
	let t = new od({
		presenceContext: null,
		props: {},
		visualState: {
			renderState: { output: {} },
			latestValues: {}
		}
	});
	t.mount(e), hl.set(e, t);
}
function y1(e, t, n, r) {
	let i = [];
	if (Eo(e) || typeof e == "number" || typeof e == "string" && !n1(t)) i.push(tp(e, n1(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = r1(e, t, r), o = a.length;
		for (let e = 0; e < o; e++) {
			let r = a[e], s = r instanceof Element ? _1 : v1;
			hl.has(r) || s(r);
			let c = hl.get(r), l = { ...n };
			"delay" in l && typeof l.delay == "function" && (l.delay = l.delay(e, o)), i.push(...as(c, {
				...t,
				transition: l
			}, {}));
		}
	}
	return i;
}
function b1(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	return function(e, i, a) {
		let o = [], s, c = {};
		if (n !== void 0 && (c.reduceMotion = n), r !== void 0 && (c.skipAnimations = r), Array.isArray(e) && e.some(Array.isArray)) {
			let { onComplete: n, ...r } = i || {};
			typeof n == "function" && (s = n), o = (
			// ../../node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
			function(e, t, n) {
				let r = [];
				return u1(e.map((e) => {
					if (Array.isArray(e) && typeof e[0] == "function") {
						let t = e[0], n = so(0);
						return n.on("change", t), e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [
							n,
							[0, 1],
							e[1]
						] : [
							n,
							e[1],
							e[2]
						];
					}
					return e;
				}), t, n, { spring: P }).forEach(({ keyframes: e, transition: t }, n) => {
					r.push(...y1(n, e, t));
				}), r;
			})(e, {
				...c,
				...r
			}, t);
		} else {
			let { onComplete: n, ...r } = a || {};
			typeof n == "function" && (s = n), o = y1(e, i, {
				...c,
				...r
			}, t);
		}
		let l = new no(o);
		return s && l.finished.then(s), t && (t.animations.push(l), l.finished.then(() => {
			S(t.animations, l);
		})), l;
	};
}
var x1 = b1();
// ../../node_modules/framer-motion/dist/es/animation/hooks/use-animate.mjs
function S1() {
	let e = v(() => ({
		current: null,
		animations: []
	})), t = (
	// ../../node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion-config.mjs
	function() {
		let e = (
		// ../../node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs
		function() {
			!Cl.current && Tl();
			let [e] = g.useState(Sl.current);
			return e;
		})(), { reducedMotion: t } = g.useContext(dm);
		return t === "never" ? !1 : t === "always" || e;
	})() ?? void 0, { skipAnimations: n } = g.useContext(dm), r = g.useMemo(() => b1({
		scope: e,
		reduceMotion: t,
		skipAnimations: n
	}), [
		e,
		t,
		n
	]);
	return (
	// ../../node_modules/framer-motion/dist/es/utils/use-unmount-effect.mjs
	function(e) {
		return g.useEffect(() => () => e(), []);
	})(() => {
		e.animations.forEach((e) => e.stop()), e.animations.length = 0;
	}), [e, r];
}
// ../../node_modules/motion/dist/es/react.mjs
var C1 = p(), V = S_, 
// src/core/color.ts
w1 = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, T1 = (e) => e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055, E1 = (e) => Math.min(1, Math.max(0, e));
function e0(e) {
	if (!function(e) {
		return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e.trim());
	}(e)) throw Error(`liquid-glass-ui: color must be #RGB or #RRGGBB, got "${e}"`);
	let t = e.trim().slice(1);
	return t.length === 3 && (t = [...t].map((e) => e + e).join("")), [
		0,
		2,
		4
	].map((e) => parseInt(t.slice(e, e + 2), 16) / 255);
}
function t0(e) {
	let [t, n, r] = e0(e).map(w1), i = Math.cbrt(.4122214708 * t + .5363325363 * n + .0514459929 * r), a = Math.cbrt(.2119034982 * t + .6806995451 * n + .1073969566 * r), o = Math.cbrt(.0883024619 * t + .2817188376 * n + .6299787005 * r), s = 1.9779984951 * i - 2.428592205 * a + .4505937099 * o, c = .0259040371 * i + .7827717662 * a - .808675766 * o;
	return {
		l: .2104542553 * i + .793617785 * a - .0040720468 * o,
		c: Math.hypot(s, c),
		h: (Math.atan2(c, s) * 180 / Math.PI + 360) % 360
	};
}
function n0({ l: e, c: t, h: n }) {
	let r = t * Math.cos(n * Math.PI / 180), i = t * Math.sin(n * Math.PI / 180), a = (e + .3963377774 * r + .2158037573 * i) ** 3, o = (e - .1055613458 * r - .0638541728 * i) ** 3, s = (e - .0894841775 * r - 1.291485548 * i) ** 3;
	return [
		4.0767416621 * a - 3.3077115913 * o + .2309699292 * s,
		-1.2684380046 * a + 2.6097574011 * o - .3413193965 * s,
		-.0041960863 * a - .7034186147 * o + 1.707614701 * s
	];
}
var r0 = (e) => e.every((e) => e >= -5e-4 && e <= 1.0005);
function i0(e) {
	let t = n0(e);
	if (!r0(t)) {
		let n = 0, r = e.c;
		for (let t = 0; t < 18; t++) {
			let t = (n + r) / 2;
			r0(n0({
				...e,
				c: t
			})) ? n = t : r = t;
		}
		t = n0({
			...e,
			c: n
		});
	}
	return "#" + t.map((e) => Math.round(E1(T1(E1(e))) * 255).toString(16).padStart(2, "0")).join("");
}
function a0(e, t) {
	return e.slice(0, 7) + Math.round(E1(t) * 255).toString(16).padStart(2, "0");
}
function o0(e) {
	let [t, n, r] = e0(e.slice(0, 7)).map(w1);
	return .2126 * t + .7152 * n + .0722 * r;
}
function s0(e, t) {
	let [n, r] = [o0(e), o0(t)].sort((e, t) => t - e);
	return (n + .05) / (r + .05);
}
function c0(e, t, n) {
	let r = o0(t) > .18 ? -1 : 1, i = e.l, a = i0(e);
	for (; s0(a, t) < n && (r > 0 ? i < 1 : i > 0);) i = E1(i + r * .01), a = i0({
		...e,
		l: i
	});
	return a;
}
// src/core/feels.ts
var l0 = [
	"play",
	"work",
	"editorial",
	"bold",
	"pixel",
	"harvest"
], u0 = {
	play: {
		name: "Play",
		about: "Glass, springy and roomy",
		material: "glass",
		corner: 1,
		round: !0,
		border: 1,
		drop: 0,
		density: 1,
		font: "system",
		bounce: 1,
		speed: 1,
		frames: 0,
		canvas: {
			light: [.955, .015],
			dark: [.17, .03]
		},
		surface: {
			light: [.985, .006],
			dark: [.27, .03]
		},
		ink: {
			light: [.2, .03],
			dark: [.98, .005]
		},
		line: {
			light: [.17, .03],
			dark: [1, 0],
			alpha: .12
		}
	},
	work: {
		name: "Work",
		about: "Compact, crisp and quiet",
		material: "sheet",
		corner: .36,
		round: !0,
		border: 1,
		drop: 0,
		density: .82,
		font: "system",
		bounce: 0,
		speed: 1.6,
		frames: 0,
		canvas: {
			light: [.965, .006],
			dark: [.17, .012]
		},
		surface: {
			light: [.995, .002],
			dark: [.225, .014]
		},
		ink: {
			light: [.22, .02],
			dark: [.95, .006]
		},
		line: {
			light: [.2, .03],
			dark: [1, 0],
			alpha: .15
		}
	},
	editorial: {
		name: "Editorial",
		about: "Big type, open space and thin lines",
		material: "paper",
		corner: 0,
		round: !0,
		border: 1,
		drop: 0,
		density: 1.08,
		font: "serif",
		bounce: 0,
		speed: .75,
		frames: 0,
		canvas: {
			light: [.982, .005],
			dark: [.16, .006]
		},
		surface: {
			light: [.982, .005],
			dark: [.16, .006]
		},
		ink: {
			light: [.18, .01],
			dark: [.95, .008]
		},
		line: {
			light: [.18, .01],
			dark: [.95, .008],
			alpha: .34
		}
	},
	bold: {
		name: "Bold",
		about: "Thick outlines, hard shadows and flat color",
		material: "block",
		corner: .4,
		round: !0,
		border: 2.5,
		drop: 5,
		density: 1,
		font: "heavy",
		bounce: .55,
		speed: 1.7,
		frames: 0,
		canvas: {
			light: [.91, .07],
			dark: [.24, .07]
		},
		surface: {
			light: [.995, .003],
			dark: [.31, .05]
		},
		ink: {
			light: [.17, .03],
			dark: [.98, .01]
		},
		line: {
			light: [.17, .03],
			dark: [.98, .01],
			alpha: 1
		}
	},
	pixel: {
		name: "Pixel",
		about: "Square pixels, few colors and stepped motion",
		material: "pixel",
		corner: 0,
		round: !1,
		border: 3,
		drop: 0,
		density: 1,
		font: "pixel",
		bounce: 0,
		speed: 1.5,
		frames: 12,
		canvas: {
			light: [.88, .05],
			dark: [.2, .05]
		},
		surface: {
			light: [.975, .012],
			dark: [.29, .05]
		},
		ink: {
			light: [.2, .05],
			dark: [.97, .02]
		},
		line: {
			light: [.2, .05],
			dark: [.86, .05],
			alpha: 1
		}
	},
	harvest: {
		name: "Harvest",
		about: "Wood, parchment and a gentle bounce",
		material: "wood",
		corner: .8,
		round: !0,
		border: 3,
		drop: 0,
		density: 1.04,
		font: "rounded",
		bounce: .75,
		speed: .9,
		frames: 0,
		canvas: {
			light: [.89, .06],
			dark: [.23, .035]
		},
		surface: {
			light: [
				.958,
				.032,
				86
			],
			dark: [
				.3,
				.03,
				62
			]
		},
		ink: {
			light: [
				.29,
				.05,
				50
			],
			dark: [
				.95,
				.025,
				86
			]
		},
		line: {
			light: [
				.52,
				.085,
				56
			],
			dark: [
				.62,
				.08,
				62
			],
			alpha: 1
		}
	}
}, 
// src/core/series.ts
d0 = [[
	[
		.152286,
		1.052583,
		-.204868
	],
	[
		.114503,
		.786281,
		.099216
	],
	[
		-.003882,
		-.048116,
		1.051998
	]
], [
	[
		.367322,
		.860646,
		-.227968
	],
	[
		.280085,
		.672501,
		.047413
	],
	[
		-.01182,
		.04294,
		.968881
	]
]], f0 = [
	"#257de0",
	"#f47230",
	"#00b894",
	"#f2a600",
	"#ee7fac",
	"#008a17",
	"#6a4ce2",
	"#ec4647"
], p0 = [
	"#338ced",
	"#e76624",
	"#00a888",
	"#d28e05",
	"#e24d8b",
	"#0aac23",
	"#9887ef",
	"#eb6263"
], m0 = (e) => [
	1,
	3,
	5
].map((t) => {
	let n = parseInt(e.slice(t, t + 2), 16) / 255;
	return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
});
function h0([e, t, n]) {
	let r = Math.cbrt(.4122214708 * e + .5363325363 * t + .0514459929 * n), i = Math.cbrt(.2119034982 * e + .6806995451 * t + .1073969566 * n), a = Math.cbrt(.0883024619 * e + .2817188376 * t + .6299787005 * n);
	return [
		.2104542553 * r + .793617785 * i - .0040720468 * a,
		1.9779984951 * r - 2.428592205 * i + .4505937099 * a,
		.0259040371 * r + .7827717662 * i - .808675766 * a
	];
}
var g0 = (e, t) => 100 * Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]);
function _0(e, t) {
	let [n, r] = [m0(e), m0(t)], i = (e, t) => h0(e.map((e) => Math.min(1, Math.max(0, e[0] * t[0] + e[1] * t[1] + e[2] * t[2]))));
	return {
		normal: g0(h0(n), h0(r)),
		cvd: Math.min(...d0.map((e) => g0(i(e, n), i(e, r))))
	};
}
function v0(e, t) {
	let n = [e, ...(t ? p0 : f0).filter((t) => _0(e, t).normal > 12)], r = n.map((e) => n.map((t) => {
		let n = _0(e, t);
		return Math.min(n.cvd / 8, n.normal / 15);
	})), i = [], a = -1, o = (e, t) => {
		if (!(t <= a)) {
			if (e.length === 6) {
				let n = Math.min(t, r[e[e.length - 1]][0]);
				n > a && ([i, a] = [e, n]);
			} else for (let i = 1; i < n.length; i++) e.includes(i) || o([...e, i], Math.min(t, r[e[e.length - 1]][i]));
		}
	};
	return o([0], 1e400), {
		colors: i.map((e) => n[e]),
		score: a
	};
}
// src/core/tokens.ts
var y0 = "#2F6BFF", b0 = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 24,
	xxl: 32
}, H = {
	sm: 12,
	md: 18,
	lg: 26,
	xl: 34,
	pill: 999
}, x0 = {
	display: {
		fontSize: 34,
		lineHeight: 40,
		fontWeight: "700",
		letterSpacing: -.6
	},
	title: {
		fontSize: 20,
		lineHeight: 26,
		fontWeight: "600",
		letterSpacing: -.3
	},
	body: {
		fontSize: 16,
		lineHeight: 22,
		fontWeight: "400"
	},
	label: {
		fontSize: 16,
		lineHeight: 21,
		fontWeight: "600",
		letterSpacing: -.1
	},
	caption: {
		fontSize: 13,
		lineHeight: 18,
		fontWeight: "400"
	}
};
function S0(e = y0, t = "dark", n = "play") {
	let r = u0[n], i = t === "dark", a = t0(e), o = a.c < .02, s = a.h, c = (e) => o ? 0 : e, l = (e, t, n = s) => i0({
		l: e,
		c: c(t),
		h: (n + 360) % 360
	}), u = ([e, t, n]) => n === void 0 ? l(e, t) : i0({
		l: e,
		c: t,
		h: n
	}), d = u(r.canvas[t]), f = u(r.surface[t]), p = i || n === "play" ? f : d, m = "#ffffff", h = l(.17, .03), g = (e) => s0(m, e) >= 4.5 ? m : s0(h, e) >= 4.5 ? h : "#000000", _ = (e) => s0(m, e) >= 3 ? c0(t0(e), m, 4.5) : e, v = i ? 5.5 : 4.5, y = _(c0(a, d, i ? 3 : 1.6)), b = (e, t, n) => {
		let r = {
			l: t,
			c: n,
			h: o ? e : function(e, t, n) {
				let r = (t - e + 540) % 360 - 180;
				return (e + Math.max(-10, Math.min(n, r * .2)) + 360) % 360;
			}(e, s, 10)
		}, i = _(i0(r));
		return {
			fill: i,
			on: g(i),
			text: c0(r, p, v)
		};
	}, x = b(25, .6, .21), S = b(152, .68, .17), C = b(75, .78, .16), w = function(e, t, n) {
		let r = t0(e), [i, a] = t ? [.5, .7] : [.45, .74], o = {
			l: Math.min(a, Math.max(i, r.l)),
			c: r.c < .02 ? 0 : Math.max(.14, r.c),
			h: r.h
		};
		for (; s0(i0(o), n) < 3 && (t ? o.l < a : o.l > i);) o.l += t ? .01 : -.01;
		let s = v0(i0(o), t);
		for (let e of [
			.03,
			-.03,
			.06,
			-.06,
			.09,
			-.09,
			.12,
			-.12
		]) {
			if (s.score >= 1) break;
			let r = o.l + e, c = i0({
				...o,
				l: r
			});
			if (r < i || r > a || s0(c, n) < 3) continue;
			let l = v0(c, t);
			l.score > s.score && (s = l);
		}
		return s.colors;
	}(e, i, f).map((e) => s0(m, e) >= 4 ? c0(t0(e), m, 4.5) : e), T = Math.min(.2, Math.max(.1, a.c));
	return {
		scheme: t,
		feel: n,
		space: b0,
		radius: H,
		type: x0,
		color: {
			seed: e,
			canvas: d,
			orbs: i ? [
				l(.34, T * .8),
				l(.3, T * .75, s + 38),
				l(.4, T * .6, s - 44),
				l(.26, T * .6, s + 12)
			] : [
				l(.78, T * .8),
				l(.86, T * .6, s + 38),
				l(.82, T * .7, s - 44),
				l(.9, T * .4, s + 12)
			],
			text: u(r.ink[t]),
			textMuted: c0({
				l: i ? .84 : .42,
				c: r.ink[t][2] === void 0 ? c(.025) : .04,
				h: r.ink[t][2] ?? s
			}, p, 5.5),
			accent: y,
			onAccent: g(y),
			accentText: c0(a, p, v),
			accentSoft: a0(y, i ? .28 : .18),
			accentShade: g(y) === m ? a0(h, .5) : a0(m, .45),
			danger: x.fill,
			onDanger: x.on,
			dangerText: x.text,
			success: S.fill,
			onSuccess: S.on,
			successText: S.text,
			warning: C.fill,
			onWarning: C.on,
			warningText: C.text,
			glassFill: a0(f, i ? .56 : .52),
			glassDense: a0(f, i ? .66 : .7),
			glassSolid: f,
			glassTint: a0(f, i ? .08 : .1),
			rimLight: a0(m, i ? .42 : .95),
			rimShade: a0(i ? m : h, i ? .12 : .08),
			sheen: a0(m, i ? .12 : .45),
			glow: a0(i ? l(.92, .06) : m, i ? .34 : .8),
			well: a0(i ? m : h, i ? .16 : .12),
			knob: m,
			onKnob: h,
			lens: a0(i ? m : h, i ? .16 : .09),
			lensRaised: a0(m, i ? .2 : .8),
			series: w,
			onSeries: w.map(g),
			heat: [a0(i ? m : h, i ? .1 : .07), ...[
				.3,
				.52,
				.76,
				1
			].map((e) => a0(y, e))],
			hairline: a0(i ? m : h, .12),
			line: a0(u(r.line[t]), r.line.alpha),
			shadow: a0(l(i ? .08 : .3, .04), i ? .45 : .16),
			scrim: a0(l(.1, .02), i ? .5 : .28)
		}
	};
}
// src/core/motion.ts
var C0 = {
	press: {
		damping: 22,
		stiffness: 480,
		mass: .6
	},
	release: {
		damping: 9,
		stiffness: 220,
		mass: .6
	},
	glide: {
		damping: 20,
		stiffness: 260,
		mass: .8
	},
	morph: {
		damping: 19,
		stiffness: 210,
		mass: .85
	},
	dock: {
		damping: 26,
		stiffness: 200,
		mass: .9
	},
	sheet: {
		damping: 30,
		stiffness: 280,
		mass: 1
	}
};
function w0({ damping: e, stiffness: t, mass: n }, r) {
	let { bounce: i, speed: a } = u0[r];
	if (i === 1 && a === 1) return {
		damping: e,
		stiffness: t,
		mass: n
	};
	let o = e / (2 * Math.sqrt(t * n)), s = o >= 1 ? o : 1 - (1 - o) * i, c = t * a * a;
	return {
		damping: s * 2 * Math.sqrt(c * n),
		stiffness: c,
		mass: n
	};
}
var T0 = "play", E0 = (e) => void (T0 = e), U = Object.defineProperties({}, Object.fromEntries(Object.entries(C0).map(([e, t]) => [e, {
	enumerable: !0,
	get: () => w0(t, T0)
}])));
function ev(e, t) {
	let n = Math.abs(e);
	return Math.sign(e) * t * (1 - 1 / (n * .55 / t + 1));
}
function tv(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
// src/feel.ts
var nv = g.createContext("play"), 
// src/refraction.ts
rv = /* @__PURE__ */ new Map(), 
// src/surface.tsx
iv = g.createContext(!1), av = ({ children: e }) => /* @__PURE__ */ z.jsx(iv.Provider, {
	value: !1,
	children: e
});
function ov({ radius: e, tone: t, clear: n, dense: r, glow: i }) {
	let { engine: a } = ny(), o = g.useContext(iv), s = g.useRef(null), c = `ui${g.useId().replace(/\W/g, "")}`, [l, u] = g.useState(null), d = a === "refract" && !o && !t;
	g.useLayoutEffect(() => {
		let e = s.current;
		if (!e || !d) return u(null);
		let t = 0, n = () => {
			let [t, n] = [Math.round(e.offsetWidth), Math.round(e.offsetHeight)];
			t > 0 && n > 0 && u((e) => e?.w === t && e.h === n ? e : {
				w: t,
				h: n
			});
		};
		n();
		let r = new ResizeObserver(() => {
			u((t) => t && (t.w !== Math.round(e.offsetWidth) || t.h !== Math.round(e.offsetHeight)) ? null : t), clearTimeout(t), t = window.setTimeout(n, 60);
		});
		return r.observe(e), () => {
			clearTimeout(t), r.disconnect();
		};
	}, [d]);
	let f = Math.min(26, Math.max(10, e)), p = { borderRadius: ey(e) };
	return l && (p.backdropFilter = `blur(${n ? 1 : r ? 10 : 5}px) url(#${c}) saturate(1.5)`), /* @__PURE__ */ z.jsxs("span", {
		ref: s,
		"aria-hidden": !0,
		className: "ui-fill",
		"data-tone": t,
		"data-clear": n || void 0,
		"data-dense": r || void 0,
		"data-nested": o || void 0,
		style: p,
		children: [l && /* @__PURE__ */ z.jsx("svg", {
			width: "0",
			height: "0",
			style: { position: "absolute" },
			children: /* @__PURE__ */ z.jsxs("filter", {
				id: c,
				x: "0",
				y: "0",
				width: l.w,
				height: l.h,
				filterUnits: "userSpaceOnUse",
				primitiveUnits: "userSpaceOnUse",
				colorInterpolationFilters: "sRGB",
				children: [/* @__PURE__ */ z.jsx("feImage", {
					href: function(e, t, n, r) {
						let i = `${e}/${t}/${n}/${r}`, a = rv.get(i);
						if (a) return a;
						let o = document.createElement("canvas");
						o.width = e, o.height = t;
						let s = o.getContext("2d");
						if (!s) return "";
						let c = s.createImageData(e, t), [l, u] = [e / 2, t / 2], d = Math.min(n, l, u);
						for (let n = 0; n < t; n++) for (let t = 0; t < e; t++) {
							let i = t + .5 - l, a = n + .5 - u, o = Math.abs(i) - l + d, s = Math.abs(a) - u + d, f = o > 0 && s > 0, p = f ? Math.hypot(o, s) : Math.max(o, s), m = d - p, [h, g] = [0, 0];
							if (m < r) {
								let e = 1 - Math.max(0, m) / r, t = 1 - Math.sqrt(1 - e * e);
								f ? [h, g] = [o / p * Math.sign(i), s / p * Math.sign(a)] : o > s ? h = Math.sign(i) : g = Math.sign(a), h *= t, g *= t;
							}
							let _ = (n * e + t) * 4;
							c.data[_] = 128 - h * 127, c.data[_ + 1] = 128 - g * 127, c.data[_ + 2] = 128, c.data[_ + 3] = 255;
						}
						s.putImageData(c, 0, 0);
						let f = o.toDataURL();
						return rv.size > 60 && rv.delete(rv.keys().next().value), rv.set(i, f), f;
					}(l.w, l.h, e, f),
					x: "0",
					y: "0",
					width: l.w,
					height: l.h,
					preserveAspectRatio: "none",
					result: "lens"
				}), /* @__PURE__ */ z.jsx("feDisplacementMap", {
					in: "SourceGraphic",
					in2: "lens",
					scale: f * 2.2,
					xChannelSelector: "R",
					yChannelSelector: "G"
				})]
			})
		}), i && /* @__PURE__ */ z.jsx("span", { className: "ui-glow" })]
	});
}
function sv({ radius: e = 26, tone: t, clear: n, dense: r, glow: i, className: a = "", style: o, children: s, ...c }) {
	return /* @__PURE__ */ z.jsxs("div", {
		...c,
		className: `ui-surface ${a}`,
		"data-tone": t,
		style: {
			borderRadius: ey(e),
			...o
		},
		children: [/* @__PURE__ */ z.jsx(ov, {
			radius: e,
			tone: t,
			clear: n,
			dense: r,
			glow: i
		}), /* @__PURE__ */ z.jsx(iv.Provider, {
			value: !0,
			children: s
		})]
	});
}
var W = ({ children: e }) => /* @__PURE__ */ z.jsx(iv.Provider, {
	value: !0,
	children: e
});
function cv(e) {
	let t = e.currentTarget.getBoundingClientRect();
	e.currentTarget.style.setProperty("--gx", `${e.clientX - t.left}px`), e.currentTarget.style.setProperty("--gy", `${e.clientY - t.top}px`);
}
// src/core/icons.ts
var lv = {
	home: "M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z",
	search: "M11 4.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13M16 16l4.5 4.5",
	inbox: "M4 13l2.5-8h11L20 13v5a1 1 0 01-1 1H5a1 1 0 01-1-1zM4 13h4.5l1.5 2.5h4l1.5-2.5H20",
	user: "M12 4a4 4 0 100 8 4 4 0 000-8M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5",
	users: "M9 5a3.5 3.5 0 100 7 3.5 3.5 0 000-7M2.5 19c.7-3.4 3.2-4.8 6.5-4.8s5.8 1.4 6.5 4.8M16 5.3a3.3 3.3 0 010 6.4M18 14.6c2 .6 3.1 2 3.5 4.4",
	mail: "M5.5 5.5h13A2.5 2.5 0 0121 8v8a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 16V8a2.5 2.5 0 012.5-2.5M4 7.5l8 6 8-6",
	lock: "M7.5 10.5h9A2.5 2.5 0 0119 13v4.5a2.5 2.5 0 01-2.5 2.5h-9A2.5 2.5 0 015 17.5V13a2.5 2.5 0 012.5-2.5M8 10.5V8a4 4 0 018 0v2.5",
	heart: "M12 20S4 15 4 9.3A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.3C20 15 12 20 12 20z",
	bookmark: "M7 4h10a1 1 0 011 1v15l-6-4-6 4V5a1 1 0 011-1z",
	star: "M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z",
	send: "M20.5 3.5L3.5 10.2l6.7 3.6 3.6 6.7zM20.5 3.5l-10.3 10.3",
	share: "M12 15V4M8 7.5L12 3.5l4 4M6 11v8a1 1 0 001 1h10a1 1 0 001-1v-8",
	trash: "M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7",
	camera: "M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 9.8a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4",
	mic: "M12 3.5a3 3 0 00-3 3v5a3 3 0 006 0v-5a3 3 0 00-3-3M5.5 12a6.5 6.5 0 0013 0M12 18.5V21",
	pencil: "M4 20l1-4L16.5 4.5l3 3L8 19z",
	copy: "M11 8.5h6a2.5 2.5 0 012.5 2.5v6a2.5 2.5 0 01-2.5 2.5h-6A2.5 2.5 0 018.5 17v-6A2.5 2.5 0 0111 8.5M15.5 5.5v-1h-11v11h1",
	wallet: "M6.5 6h11a3 3 0 013 3v7a3 3 0 01-3 3h-11a3 3 0 01-3-3V9a3 3 0 013-3M15 12.5h2",
	sun: "M12 8a4 4 0 100 8 4 4 0 000-8M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4",
	moon: "M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z",
	cloud: "M7.5 18.5a4 4 0 01-.4-8 5.5 5.5 0 0110.6 1.2 3.4 3.4 0 01-.2 6.8z",
	rain: "M7.5 15a3.7 3.7 0 01-.4-7.4A5.3 5.3 0 0117.3 9a3 3 0 01.2 6M9 18l-.8 2.5M12.5 18l-.8 2.5M16 18l-.8 2.5",
	snow: "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5",
	bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
	drop: "M12 3.5s6.5 6.7 6.5 11a6.5 6.5 0 01-13 0c0-4.3 6.5-11 6.5-11z",
	play: "M7.5 5l11 7-11 7z",
	pause: "M8.5 5.5v13M15.5 5.5v13",
	next: "M6 6l8.5 6L6 18zM18 6v12",
	previous: "M18 6l-8.5 6L18 18zM6 6v12",
	wifi: "M3 9.5a13 13 0 0118 0M6.2 13a8.5 8.5 0 0111.6 0M9.3 16.3a4 4 0 015.4 0M12 19.5h.01",
	bluetooth: "M7 8l10 8-5 4.5v-17L17 8 7 16",
	plane: "M12 2.8c-1.1 0-1.8 1.2-1.8 2.8v4L3 14.2v2.3l7.2-2.3v4l-2.4 1.7v1.6l4.2-1.2 4.2 1.2v-1.6l-2.4-1.7v-4l7.2 2.3v-2.3l-7.2-4.6v-4c0-1.6-.7-2.8-1.8-2.8z",
	torch: "M8 3.5h8V7l-2 3.5V20a.5.5 0 01-.5.5h-3a.5.5 0 01-.5-.5v-9.5L8 7zM8 7h8M12 13.5v1.5",
	phone: "M8.5 3h7A1.5 1.5 0 0117 4.5v15a1.5 1.5 0 01-1.5 1.5h-7A1.5 1.5 0 017 19.5v-15A1.5 1.5 0 018.5 3M11 18h2",
	watch: "M9 7h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9a2 2 0 012-2M9 7l.6-4h4.8L15 7M9 17l.6 4h4.8l.6-4M12 10v2h1.5",
	headphones: "M4 18v-5a8 8 0 0116 0v5M4 15h2.5a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1zM20 15h-2.5a1 1 0 00-1 1v3a1 1 0 001 1H19a1 1 0 001-1z",
	laptop: "M6.5 5.5h11A1.5 1.5 0 0119 7v8.5H5V7a1.5 1.5 0 011.5-1.5M2.5 18.5h19",
	calendar: "M6.5 5.5h11A2.5 2.5 0 0120 8v9.5a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5V8a2.5 2.5 0 012.5-2.5M4 10h16M8.5 3.5v4M15.5 3.5v4",
	clock: "M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M12 7.5V12l3 2",
	timer: "M12 5.5a7.5 7.5 0 100 15 7.5 7.5 0 000-15M12 9.5V13M9.5 2.5h5M18.5 5.5L20 7",
	bell: "M12 3.5a5.5 5.5 0 00-5.5 5.5c0 5-2 6.5-2 7.5h15c0-1-2-2.5-2-7.5A5.5 5.5 0 0012 3.5M10 19.5a2 2 0 004 0",
	gear: "M12 9a3 3 0 100 6 3 3 0 000-6M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8M12 6a6 6 0 100 12 6 6 0 000-12",
	image: "M6 4.5h12A1.5 1.5 0 0119.5 6v12a1.5 1.5 0 01-1.5 1.5H6A1.5 1.5 0 014.5 18V6A1.5 1.5 0 016 4.5M4.5 16l4.5-4.5 4 4 2.5-2.5 4 4M15 8.5h.01",
	file: "M7 3.5h7l4 4V19a1.5 1.5 0 01-1.5 1.5H7A1.5 1.5 0 015.5 19V5A1.5 1.5 0 017 3.5M14 3.5v4h4M9 12.5h6M9 16h4",
	clip: "M19 11.5l-7 7a4.3 4.3 0 01-6-6l7.5-7.5a2.9 2.9 0 014 4L10 16.5a1.4 1.4 0 01-2-2l6.5-6.5",
	upload: "M12 16V5M7.5 9L12 4.5 16.5 9M4.5 15v3a2 2 0 002 2h11a2 2 0 002-2v-3",
	refresh: "M19.5 12a7.5 7.5 0 11-2.2-5.3L19.5 9M19.5 4.5V9H15",
	cart: "M3.5 4.5H6l2 10.5h9.5l2-7.5H6.7M9.5 19h.01M16.5 19h.01",
	car: "M4 16.5V12l2-5.5h12l2 5.5v4.5zM4 12h16M6.5 16.5V19M17.5 16.5V19M7.5 14.2h.01M16.5 14.2h.01",
	box: "M12 3.5l8 4v9l-8 4-8-4v-9zM4 7.5l8 4 8-4M12 11.5v9",
	coffee: "M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10.5h1.5a2.5 2.5 0 010 5H16M8.5 3.5v2.5M12.5 3.5v2.5",
	sparkles: "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5v4M16.5 17.5h4",
	pin: "M12 21s6.5-6.2 6.5-11a6.5 6.5 0 00-13 0c0 4.8 6.5 11 6.5 11M12 7.8a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4",
	globe: "M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17",
	trophy: "M8 4h8v5.5a4 4 0 01-8 0zM8 5.5H4.5c0 3 1 4.5 3.7 5M16 5.5h3.5c0 3-1 4.5-3.7 5M12 13.5V17M8.5 20h7M10 17h4",
	bag: "M5.5 8h13l1 12h-15zM8.5 8a3.5 3.5 0 017 0",
	bed: "M3.5 5.5v13M3.5 15.5h17M20.5 18.5V13a3 3 0 00-3-3H11v5.5M6 10h2.5v2.5H6z",
	menu: "M4 7h16M4 12h16M4 17h16",
	sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 100 4 2 2 0 000-4M9 15a2 2 0 100 4 2 2 0 000-4",
	palette: "M12 4a8 8 0 100 16c1.5 0 1.5-1.5 1-2.5s0-2 1.5-2H17a3 3 0 003-3C20 7.5 16.5 4 12 4M8.5 11h.01M12 8h.01M15.5 10.5h.01",
	chart: "M4 4v16h16M8 14l3.5-4 3 2.5L20 7",
	tap: "M9 11V5.5a1.5 1.5 0 013 0V11l5.5 1.2a2 2 0 011.5 2.3L18 20h-7l-4.5-5.5a1.5 1.5 0 012.5-1.5zM6 8a4.5 4.5 0 119 0",
	logout: "M10 4.5H6A1.5 1.5 0 004.5 6v12A1.5 1.5 0 006 19.5h4M15 8l4 4-4 4M19 12H9.5",
	flag: "M6 21V4M6 5c4-2.5 7 2 12 0v9c-5 2-8-2.5-12 0",
	undo: "M8.5 5L4.5 9l4 4M4.5 9H14a5 5 0 010 10h-3",
	help: "M9 9.3a3 3 0 115 2.2c-1.3 1-2 1.5-2 3M12 18h.01",
	info: "M12 11v6M12 7v.01",
	alert: "M12 7v6M12 17v.01",
	check: "M5 12.5l4.6 4.6L19 7.5",
	close: "M6 6l12 12M18 6L6 18",
	plus: "M12 5v14M5 12h14",
	minus: "M5 12h14",
	more: "M5 12h.01M12 12h.01M19 12h.01",
	eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9a3 3 0 100 6 3 3 0 000-6",
	eyeOff: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9a3 3 0 100 6 3 3 0 000-6M4 4l16 16",
	up: "M12 20V4M5 11l7-7 7 7",
	down: "M12 4v16M5 13l7 7 7-7",
	right: "M9 5l7 7-7 7",
	left: "M15 5l-7 7 7 7",
	chevronDown: "M5 9l7 7 7-7",
	grip: "M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",
	grid: "M5.5 4.5h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1zM14.5 4.5h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1zM5.5 13.5h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1zM14.5 13.5h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1z",
	cards: "M6.5 10h11a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5v-5A2.5 2.5 0 016.5 10zM6 6.8h12M8 3.8h8",
	folder: "M5.5 5h4l2 2.5h7A2 2 0 0120.5 9.5v7a2 2 0 01-2 2h-13a2 2 0 01-2-2V7a2 2 0 012-2z",
	filter: "M4 7h16M7 12h10M10 17h4",
	activity: "M3 12.5h4l2.8-7.5 4.6 14 2.6-6.5h4",
	circleInfo: "M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M12 11v5M12 7.8v.01",
	circleAlert: "M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M12 7.5v5M12 16.2v.01",
	triangleAlert: "M10.7 4.5L3 18a1.5 1.5 0 001.3 2.3h15.4A1.5 1.5 0 0021 18L13.3 4.5a1.5 1.5 0 00-2.6 0zM12 9.5v4.5M12 17.2v.01"
}, uv = {
	check: 2.8,
	more: 3.6,
	info: 2.4,
	alert: 2.4,
	up: 2.8,
	down: 2.8,
	minus: 2.4,
	plus: 2.2,
	close: 2.2,
	right: 2.4,
	left: 2.4,
	chevronDown: 2.4,
	grip: 3.4,
	pause: 3.2,
	help: 2.2
}, dv = {
	home: "M8 2h1v1h-1zM7 3h2v1h-2zM6 4h1v1h-1zM9 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM6 9h5v1h-5zM13 9h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM10 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM6 11h1v1h-1zM10 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM6 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM2 13h5v1h-5zM10 13h4v1h-4z",
	search: "M5 3h6v1h-6zM4 4h1v1h-1zM10 4h1v1h-1zM3 5h1v1h-1zM10 5h1v1h-1zM3 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM11 7h1v1h-1zM3 8h1v1h-1zM11 8h1v1h-1zM3 9h1v1h-1zM11 9h1v1h-1zM3 10h2v1h-2zM9 10h2v1h-2zM5 11h4v1h-4zM11 11h1v1h-1zM12 12h1v1h-1zM13 13h1v1h-1z",
	inbox: "M5 3h6v1h-6zM4 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM12 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM2 8h3v1h-3zM10 8h4v1h-4zM2 9h1v1h-1zM5 9h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM6 10h3v1h-3zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h12v1h-12z",
	user: "M7 2h2v1h-2zM6 3h1v1h-1zM9 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM5 7h6v1h-6zM8 8h1v1h-1zM6 9h4v1h-4zM5 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM3 13h1v1h-1zM13 13h1v1h-1z",
	users: "M5 3h2v1h-2zM10 3h1v1h-1zM4 4h1v1h-1zM7 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM4 6h1v1h-1zM7 6h1v1h-1zM11 6h1v1h-1zM5 7h2v1h-2zM10 7h1v1h-1zM6 8h1v1h-1zM4 9h4v1h-4zM12 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1z",
	mail: "M2 3h12v1h-12zM2 4h1v1h-1zM13 4h1v1h-1zM2 5h2v1h-2zM12 5h3v1h-3zM2 6h1v1h-1zM4 6h1v1h-1zM10 6h2v1h-2zM14 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM14 7h1v1h-1zM2 8h1v1h-1zM6 8h3v1h-3zM14 8h1v1h-1zM2 9h1v1h-1zM8 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h12v1h-12z",
	lock: "M7 2h2v1h-2zM6 3h1v1h-1zM9 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM3 7h10v1h-10zM3 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h8v1h-8z",
	heart: "M4 3h8v1h-8zM3 4h1v1h-1zM8 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM7 12h2v1h-2zM7 13h1v1h-1z",
	bookmark: "M4 2h7v1h-7zM4 3h1v1h-1zM11 3h1v1h-1zM4 4h1v1h-1zM12 4h1v1h-1zM4 5h1v1h-1zM12 5h1v1h-1zM4 6h1v1h-1zM12 6h1v1h-1zM4 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM12 9h1v1h-1zM4 10h1v1h-1zM7 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM6 11h4v1h-4zM12 11h1v1h-1zM4 12h2v1h-2zM10 12h3v1h-3zM4 13h1v1h-1zM11 13h1v1h-1z",
	star: "M7 2h1v1h-1zM7 3h1v1h-1zM6 4h4v1h-4zM6 5h1v1h-1zM9 5h1v1h-1zM2 6h5v1h-5zM9 6h5v1h-5zM3 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM11 8h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM6 11h4v1h-4zM11 11h1v1h-1zM4 12h2v1h-2zM10 12h2v1h-2zM4 13h1v1h-1zM11 13h1v1h-1z",
	send: "M12 2h1v1h-1zM10 3h4v1h-4zM7 4h3v1h-3zM11 4h2v1h-2zM4 5h3v1h-3zM10 5h1v1h-1zM12 5h1v1h-1zM3 6h2v1h-2zM9 6h1v1h-1zM11 6h1v1h-1zM2 7h3v1h-3zM8 7h1v1h-1zM11 7h1v1h-1zM4 8h4v1h-4zM11 8h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM7 10h1v1h-1zM10 10h1v1h-1zM7 11h4v1h-4zM8 12h2v1h-2zM9 13h1v1h-1z",
	share: "M7 2h1v1h-1zM7 3h2v1h-2zM6 4h1v1h-1zM8 4h2v1h-2zM5 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM8 6h1v1h-1zM4 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM8 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM8 9h1v1h-1zM12 9h1v1h-1zM4 10h1v1h-1zM8 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM12 11h1v1h-1zM4 12h1v1h-1zM11 12h1v1h-1zM4 13h7v1h-7z",
	trash: "M9 3h1v1h-1zM3 4h10v1h-10zM4 5h1v1h-1zM11 5h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM5 8h1v1h-1zM11 8h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM5 11h1v1h-1zM10 11h1v1h-1zM5 12h1v1h-1zM10 12h1v1h-1zM5 13h6v1h-6z",
	camera: "M5 3h6v1h-6zM5 4h1v1h-1zM10 4h1v1h-1zM2 5h4v1h-4zM10 5h4v1h-4zM2 6h1v1h-1zM6 6h4v1h-4zM13 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM7 10h2v1h-2zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h12v1h-12z",
	mic: "M6 2h4v1h-4zM6 3h1v1h-1zM9 3h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM6 6h1v1h-1zM10 6h1v1h-1zM6 7h1v1h-1zM10 7h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM6 9h4v1h-4zM12 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM4 11h2v1h-2zM9 11h3v1h-3zM6 12h3v1h-3zM8 13h1v1h-1zM8 14h1v1h-1z",
	pencil: "M10 3h2v1h-2zM9 4h1v1h-1zM12 4h1v1h-1zM8 5h1v1h-1zM12 5h2v1h-2zM7 6h1v1h-1zM11 6h1v1h-1zM6 7h1v1h-1zM10 7h1v1h-1zM5 8h1v1h-1zM9 8h1v1h-1zM4 9h1v1h-1zM8 9h1v1h-1zM3 10h1v1h-1zM7 10h1v1h-1zM3 11h1v1h-1zM6 11h1v1h-1zM2 12h4v1h-4zM3 13h1v1h-1z",
	copy: "M3 3h8v1h-8zM3 4h1v1h-1zM3 5h1v1h-1zM7 5h6v1h-6zM3 6h1v1h-1zM6 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM5 7h1v1h-1zM13 7h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM13 8h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM13 10h1v1h-1zM5 11h1v1h-1zM12 11h1v1h-1zM5 12h3v1h-3zM11 12h1v1h-1zM8 13h3v1h-3z",
	wallet: "M2 4h12v1h-12zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM10 8h2v1h-2zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h12v1h-12z",
	sun: "M8 2h1v1h-1zM3 3h1v1h-1zM8 3h1v1h-1zM12 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM7 5h2v1h-2zM6 6h1v1h-1zM9 6h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM2 8h2v1h-2zM5 8h1v1h-1zM10 8h1v1h-1zM12 8h3v1h-3zM6 9h1v1h-1zM9 9h1v1h-1zM7 10h2v1h-2zM4 11h1v1h-1zM11 11h1v1h-1zM3 12h1v1h-1zM8 12h1v1h-1zM12 12h1v1h-1zM8 13h1v1h-1zM8 14h1v1h-1z",
	moon: "M6 2h1v1h-1zM3 3h3v1h-3zM3 4h1v1h-1zM5 4h1v1h-1zM2 5h4v1h-4zM2 6h1v1h-1zM4 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM2 8h1v1h-1zM5 8h1v1h-1zM2 9h1v1h-1zM6 9h1v1h-1zM12 9h1v1h-1zM2 10h1v1h-1zM7 10h1v1h-1zM10 10h4v1h-4zM3 11h1v1h-1zM8 11h3v1h-3zM12 11h1v1h-1zM4 12h1v1h-1zM10 12h3v1h-3zM5 13h6v1h-6z",
	cloud: "M6 4h3v1h-3zM5 5h1v1h-1zM9 5h2v1h-2zM4 6h1v1h-1zM11 6h1v1h-1zM2 7h2v1h-2zM12 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h2v1h-2zM3 11h1v1h-1zM12 11h1v1h-1zM4 12h8v1h-8z",
	rain: "M7 2h2v1h-2zM5 3h2v1h-2zM9 3h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1zM2 5h2v1h-2zM11 5h1v1h-1zM2 6h1v1h-1zM12 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h3v1h-3zM12 9h2v1h-2zM5 10h1v1h-1zM11 10h1v1h-1zM6 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM10 13h1v1h-1z",
	snow: "M8 2h1v1h-1zM6 3h4v1h-4zM8 4h1v1h-1zM2 5h2v1h-2zM8 5h1v1h-1zM12 5h2v1h-2zM4 6h3v1h-3zM8 6h4v1h-4zM6 7h4v1h-4zM6 8h4v1h-4zM5 9h2v1h-2zM8 9h3v1h-3zM3 10h2v1h-2zM8 10h1v1h-1zM11 10h2v1h-2zM2 11h1v1h-1zM8 11h1v1h-1zM13 11h1v1h-1zM7 12h2v1h-2zM6 13h1v1h-1zM8 13h2v1h-2zM8 14h1v1h-1z",
	bolt: "M7 2h1v1h-1zM7 3h1v1h-1zM7 4h2v1h-2zM6 5h1v1h-1zM8 5h1v1h-1zM5 6h1v1h-1zM8 6h1v1h-1zM4 7h1v1h-1zM8 7h5v1h-5zM4 8h1v1h-1zM10 8h1v1h-1zM3 9h5v1h-5zM10 9h1v1h-1zM7 10h1v1h-1zM9 10h1v1h-1zM6 11h3v1h-3zM6 12h2v1h-2zM6 13h1v1h-1zM6 14h1v1h-1z",
	drop: "M7 2h1v1h-1zM7 3h2v1h-2zM6 4h1v1h-1zM9 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM5 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM4 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM5 12h1v1h-1zM10 12h1v1h-1zM6 13h4v1h-4zM8 14h1v1h-1z",
	play: "M5 3h1v1h-1zM5 4h2v1h-2zM5 5h1v1h-1zM7 5h2v1h-2zM5 6h1v1h-1zM9 6h1v1h-1zM5 7h1v1h-1zM10 7h2v1h-2zM5 8h1v1h-1zM10 8h3v1h-3zM5 9h1v1h-1zM9 9h1v1h-1zM5 10h1v1h-1zM8 10h1v1h-1zM5 11h3v1h-3zM5 12h1v1h-1z",
	pause: "M5 3h1v1h-1zM10 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM5 11h1v1h-1zM10 11h1v1h-1zM5 12h1v1h-1zM10 12h1v1h-1z",
	next: "M5 4h1v1h-1zM12 4h1v1h-1zM5 5h1v1h-1zM12 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM12 6h1v1h-1zM4 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM8 8h2v1h-2zM12 8h1v1h-1zM4 9h1v1h-1zM7 9h2v1h-2zM12 9h1v1h-1zM4 10h3v1h-3zM12 10h1v1h-1zM4 11h1v1h-1zM12 11h1v1h-1zM4 12h1v1h-1zM12 12h1v1h-1z",
	previous: "M4 4h1v1h-1zM11 4h2v1h-2zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM4 6h1v1h-1zM7 6h3v1h-3zM12 6h1v1h-1zM4 7h1v1h-1zM7 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM6 8h2v1h-2zM12 8h1v1h-1zM4 9h1v1h-1zM7 9h2v1h-2zM12 9h1v1h-1zM4 10h1v1h-1zM9 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM10 11h3v1h-3zM4 12h1v1h-1zM12 12h1v1h-1z",
	wifi: "M6 3h3v1h-3zM4 4h2v1h-2zM9 4h3v1h-3zM3 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM13 6h2v1h-2zM5 7h6v1h-6zM4 8h1v1h-1zM11 8h1v1h-1zM6 10h4v1h-4zM8 13h1v1h-1z",
	bluetooth: "M8 2h1v1h-1zM8 3h1v1h-1zM8 4h3v1h-3zM4 5h1v1h-1zM8 5h1v1h-1zM10 5h2v1h-2zM5 6h1v1h-1zM8 6h3v1h-3zM6 7h4v1h-4zM6 8h4v1h-4zM5 9h1v1h-1zM8 9h3v1h-3zM4 10h1v1h-1zM8 10h1v1h-1zM10 10h2v1h-2zM8 11h3v1h-3zM8 12h1v1h-1zM8 13h1v1h-1z",
	plane: "M7 1h1v1h-1zM6 2h4v1h-4zM6 3h1v1h-1zM9 3h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM5 6h1v1h-1zM9 6h1v1h-1zM4 7h1v1h-1zM10 7h1v1h-1zM2 8h3v1h-3zM11 8h3v1h-3zM2 9h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM2 10h5v1h-5zM9 10h6v1h-6zM2 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM6 13h5v1h-5zM5 14h1v1h-1zM10 14h1v1h-1z",
	torch: "M5 2h6v1h-6zM5 3h1v1h-1zM10 3h1v1h-1zM5 4h6v1h-6zM6 5h1v1h-1zM9 5h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM6 7h1v1h-1zM9 7h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM6 10h1v1h-1zM8 10h2v1h-2zM6 11h1v1h-1zM9 11h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM6 13h4v1h-4z",
	phone: "M4 2h8v1h-8zM4 3h1v1h-1zM11 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM4 5h1v1h-1zM11 5h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM4 8h1v1h-1zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM4 12h1v1h-1zM7 12h2v1h-2zM11 12h1v1h-1zM5 13h1v1h-1zM10 13h1v1h-1zM6 14h4v1h-4z",
	watch: "M6 2h4v1h-4zM6 3h1v1h-1zM9 3h1v1h-1zM6 4h4v1h-4zM5 5h1v1h-1zM10 5h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM8 7h1v1h-1zM11 7h1v1h-1zM4 8h1v1h-1zM9 8h1v1h-1zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM6 11h4v1h-4zM6 12h1v1h-1zM9 12h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM6 14h4v1h-4z",
	headphones: "M6 3h4v1h-4zM5 4h1v1h-1zM10 4h1v1h-1zM4 5h1v1h-1zM11 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h4v1h-4zM11 10h3v1h-3zM2 11h1v1h-1zM5 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM3 13h1v1h-1zM11 13h3v1h-3z",
	laptop: "M3 3h10v1h-10zM3 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM12 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h10v1h-10zM1 12h14v1h-14z",
	calendar: "M5 2h1v1h-1zM10 2h1v1h-1zM4 3h8v1h-8zM3 4h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM2 6h12v1h-12zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h8v1h-8z",
	clock: "M6 2h5v1h-5zM3 3h3v1h-3zM11 3h2v1h-2zM3 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM9 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h2v1h-2zM10 12h3v1h-3zM5 13h5v1h-5z",
	timer: "M6 1h4v1h-4zM7 3h3v1h-3zM12 3h1v1h-1zM5 4h2v1h-2zM10 4h4v1h-4zM4 5h1v1h-1zM12 5h1v1h-1zM3 6h1v1h-1zM8 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM8 8h1v1h-1zM12 8h2v1h-2zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM5 12h1v1h-1zM10 12h1v1h-1zM6 13h4v1h-4z",
	bell: "M6 2h4v1h-4zM5 3h1v1h-1zM10 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM4 5h1v1h-1zM11 5h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM3 8h1v1h-1zM11 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM3 11h11v1h-11zM6 13h4v1h-4zM8 14h1v1h-1z",
	gear: "M8 2h1v1h-1zM3 3h1v1h-1zM8 3h1v1h-1zM12 3h1v1h-1zM4 4h8v1h-8zM4 5h2v1h-2zM10 5h2v1h-2zM4 6h1v1h-1zM6 6h4v1h-4zM11 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM9 7h1v1h-1zM11 7h1v1h-1zM2 8h3v1h-3zM6 8h1v1h-1zM9 8h6v1h-6zM4 9h1v1h-1zM6 9h4v1h-4zM11 9h1v1h-1zM4 10h2v1h-2zM8 10h1v1h-1zM10 10h2v1h-2zM4 11h8v1h-8zM3 12h1v1h-1zM8 12h1v1h-1zM12 12h1v1h-1zM8 13h1v1h-1zM8 14h1v1h-1z",
	image: "M3 3h10v1h-10zM3 4h1v1h-1zM13 4h1v1h-1zM3 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM3 6h1v1h-1zM13 6h1v1h-1zM3 7h1v1h-1zM6 7h1v1h-1zM13 7h1v1h-1zM3 8h4v1h-4zM10 8h1v1h-1zM13 8h1v1h-1zM3 9h1v1h-1zM7 9h4v1h-4zM13 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM11 10h3v1h-3zM3 11h1v1h-1zM12 11h2v1h-2zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h9v1h-9z",
	file: "M3 2h7v1h-7zM3 3h1v1h-1zM9 3h2v1h-2zM3 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM9 5h4v1h-4zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM6 8h5v1h-5zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM6 10h3v1h-3zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM11 12h1v1h-1zM3 13h8v1h-8z",
	clip: "M9 3h3v1h-3zM8 4h1v1h-1zM11 4h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h2v1h-2zM5 7h1v1h-1zM7 7h1v1h-1zM9 7h2v1h-2zM12 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM8 8h2v1h-2zM11 8h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h2v1h-2zM10 9h1v1h-1zM3 10h1v1h-1zM5 10h3v1h-3zM9 10h1v1h-1zM3 11h4v1h-4zM8 11h1v1h-1zM5 12h3v1h-3z",
	upload: "M7 3h1v1h-1zM6 4h1v1h-1zM8 4h2v1h-2zM5 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM5 6h1v1h-1zM8 6h1v1h-1zM11 6h1v1h-1zM8 7h1v1h-1zM8 8h1v1h-1zM8 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM3 13h9v1h-9z",
	refresh: "M5 3h6v1h-6zM13 3h1v1h-1zM4 4h1v1h-1zM11 4h3v1h-3zM3 5h1v1h-1zM12 5h2v1h-2zM3 6h1v1h-1zM10 6h4v1h-4zM2 7h2v1h-2zM3 8h1v1h-1zM13 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM5 12h6v1h-6zM7 13h1v1h-1z",
	cart: "M2 3h3v1h-3zM4 4h1v1h-1zM4 5h10v1h-10zM4 6h1v1h-1zM12 6h1v1h-1zM4 7h1v1h-1zM12 7h1v1h-1zM5 8h1v1h-1zM12 8h1v1h-1zM5 9h1v1h-1zM11 9h1v1h-1zM5 10h7v1h-7zM6 12h1v1h-1zM11 12h1v1h-1z",
	car: "M3 4h10v1h-10zM3 5h1v1h-1zM12 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM2 8h12v1h-12zM2 9h1v1h-1zM5 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h12v1h-12zM4 12h1v1h-1zM11 12h1v1h-1z",
	box: "M6 2h3v1h-3zM4 3h2v1h-2zM9 3h3v1h-3zM2 4h3v1h-3zM11 4h3v1h-3zM2 5h3v1h-3zM11 5h3v1h-3zM2 6h1v1h-1zM4 6h2v1h-2zM9 6h3v1h-3zM13 6h1v1h-1zM2 7h1v1h-1zM6 7h3v1h-3zM13 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM8 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM2 11h3v1h-3zM8 11h1v1h-1zM12 11h2v1h-2zM5 12h2v1h-2zM8 12h4v1h-4zM7 13h2v1h-2z",
	coffee: "M5 2h1v1h-1zM8 2h1v1h-1zM5 3h1v1h-1zM8 3h1v1h-1zM5 4h1v1h-1zM8 4h1v1h-1zM3 6h8v1h-8zM3 7h1v1h-1zM10 7h4v1h-4zM3 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM3 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM10 10h2v1h-2zM4 11h1v1h-1zM9 11h1v1h-1zM5 12h4v1h-4z",
	sparkles: "M7 2h1v1h-1zM7 3h1v1h-1zM6 4h3v1h-3zM6 5h1v1h-1zM8 5h1v1h-1zM4 6h3v1h-3zM8 6h3v1h-3zM2 7h3v1h-3zM10 7h3v1h-3zM4 8h3v1h-3zM8 8h3v1h-3zM6 9h1v1h-1zM8 9h1v1h-1zM6 10h3v1h-3zM12 10h1v1h-1zM7 11h1v1h-1zM11 11h3v1h-3zM7 12h1v1h-1zM12 12h1v1h-1zM12 13h1v1h-1z",
	pin: "M6 2h4v1h-4zM5 3h1v1h-1zM10 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM6 5h4v1h-4zM12 5h1v1h-1zM3 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM6 7h4v1h-4zM12 7h1v1h-1zM4 8h1v1h-1zM8 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM7 12h2v1h-2zM8 13h1v1h-1zM8 14h1v1h-1z",
	globe: "M6 2h4v1h-4zM3 3h10v1h-10zM3 4h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM2 8h12v1h-12zM2 9h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM3 12h10v1h-10zM6 13h4v1h-4z",
	trophy: "M5 2h6v1h-6zM3 3h3v1h-3zM10 3h4v1h-4zM3 4h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM3 6h3v1h-3zM10 6h3v1h-3zM5 7h1v1h-1zM10 7h1v1h-1zM5 8h6v1h-6zM8 9h1v1h-1zM8 10h1v1h-1zM6 11h4v1h-4zM5 13h6v1h-6z",
	bag: "M6 3h4v1h-4zM6 4h1v1h-1zM9 4h1v1h-1zM3 5h10v1h-10zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM3 13h11v1h-11z",
	bed: "M2 3h1v1h-1zM2 4h1v1h-1zM2 5h1v1h-1zM2 6h1v1h-1zM5 6h1v1h-1zM7 6h5v1h-5zM2 7h1v1h-1zM5 7h1v1h-1zM7 7h1v1h-1zM12 7h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM7 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM7 9h1v1h-1zM13 9h1v1h-1zM2 10h12v1h-12zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1z",
	menu: "M2 4h12v1h-12zM2 8h12v1h-12zM2 11h12v1h-12z",
	sliders: "M8 3h4v1h-4zM2 4h7v1h-7zM11 4h3v1h-3zM8 5h4v1h-4zM10 6h1v1h-1zM4 10h4v1h-4zM2 11h3v1h-3zM7 11h7v1h-7zM4 12h4v1h-4z",
	palette: "M7 2h3v1h-3zM5 3h2v1h-2zM10 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM12 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM8 10h4v1h-4zM4 11h1v1h-1zM8 11h1v1h-1zM5 12h1v1h-1zM8 12h1v1h-1zM6 13h3v1h-3z",
	chart: "M2 2h1v1h-1zM2 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM2 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM11 6h1v1h-1zM2 7h1v1h-1zM7 7h4v1h-4zM2 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM2 9h1v1h-1zM5 9h1v1h-1zM2 10h1v1h-1zM2 11h1v1h-1zM2 12h1v1h-1zM2 13h12v1h-12z",
	tap: "M6 2h3v1h-3zM4 3h6v1h-6zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h2v1h-2zM4 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM6 7h1v1h-1zM8 7h3v1h-3zM5 8h1v1h-1zM11 8h1v1h-1zM4 9h1v1h-1zM12 9h1v1h-1zM5 10h1v1h-1zM12 10h1v1h-1zM6 11h1v1h-1zM12 11h1v1h-1zM7 12h1v1h-1zM12 12h1v1h-1zM8 13h5v1h-5z",
	logout: "M3 3h4v1h-4zM3 4h1v1h-1zM3 5h1v1h-1zM10 5h1v1h-1zM3 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM11 7h1v1h-1zM3 8h1v1h-1zM6 8h7v1h-7zM3 9h1v1h-1zM10 9h1v1h-1zM3 10h1v1h-1zM10 10h1v1h-1zM3 11h1v1h-1zM3 12h1v1h-1zM4 13h3v1h-3z",
	flag: "M4 2h3v1h-3zM4 3h1v1h-1zM7 3h6v1h-6zM4 4h1v1h-1zM12 4h1v1h-1zM4 5h1v1h-1zM12 5h1v1h-1zM4 6h1v1h-1zM12 6h1v1h-1zM4 7h1v1h-1zM12 7h1v1h-1zM4 8h3v1h-3zM12 8h1v1h-1zM4 9h1v1h-1zM7 9h6v1h-6zM4 10h1v1h-1zM4 11h1v1h-1zM4 12h1v1h-1zM4 13h1v1h-1zM4 14h1v1h-1z",
	undo: "M5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM4 6h7v1h-7zM4 7h1v1h-1zM11 7h1v1h-1zM5 8h1v1h-1zM12 8h1v1h-1zM12 9h1v1h-1zM12 10h1v1h-1zM11 11h1v1h-1zM7 12h4v1h-4z",
	help: "M6 4h4v1h-4zM6 5h1v1h-1zM9 5h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM8 7h1v1h-1zM8 8h1v1h-1zM8 9h1v1h-1zM8 12h1v1h-1z",
	info: "M8 4h1v1h-1zM8 7h1v1h-1zM8 8h1v1h-1zM8 9h1v1h-1zM8 10h1v1h-1zM8 11h1v1h-1z",
	alert: "M8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM8 8h1v1h-1zM8 11h1v1h-1z",
	check: "M11 5h2v1h-2zM10 6h1v1h-1zM9 7h1v1h-1zM3 8h1v1h-1zM8 8h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM5 10h2v1h-2zM6 11h1v1h-1z",
	close: "M4 4h1v1h-1zM11 4h2v1h-2zM5 5h1v1h-1zM10 5h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM7 7h2v1h-2zM7 8h2v1h-2zM6 9h1v1h-1zM9 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM4 12h1v1h-1zM12 12h1v1h-1z",
	plus: "M8 3h1v1h-1zM8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM3 8h10v1h-10zM8 9h1v1h-1zM8 10h1v1h-1zM8 11h1v1h-1zM8 12h1v1h-1z",
	minus: "M3 8h10v1h-10z",
	more: "M3 8h1v1h-1zM8 8h1v1h-1zM12 8h1v1h-1z",
	eye: "M6 3h3v1h-3zM5 4h1v1h-1zM9 4h2v1h-2zM4 5h1v1h-1zM11 5h1v1h-1zM3 6h1v1h-1zM6 6h4v1h-4zM12 6h1v1h-1zM1 7h2v1h-2zM6 7h1v1h-1zM9 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM6 8h1v1h-1zM9 8h2v1h-2zM13 8h2v1h-2zM3 9h1v1h-1zM6 9h4v1h-4zM12 9h1v1h-1zM4 10h1v1h-1zM8 10h1v1h-1zM11 10h1v1h-1zM5 11h2v1h-2zM9 11h2v1h-2zM7 12h2v1h-2z",
	eyeOff: "M2 2h1v1h-1zM3 3h1v1h-1zM6 3h3v1h-3zM4 4h2v1h-2zM9 4h2v1h-2zM4 5h2v1h-2zM11 5h1v1h-1zM3 6h1v1h-1zM6 6h4v1h-4zM12 6h1v1h-1zM1 7h2v1h-2zM6 7h2v1h-2zM9 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM6 8h1v1h-1zM8 8h3v1h-3zM13 8h2v1h-2zM3 9h1v1h-1zM6 9h4v1h-4zM12 9h1v1h-1zM4 10h1v1h-1zM8 10h1v1h-1zM10 10h2v1h-2zM5 11h2v1h-2zM9 11h3v1h-3zM7 12h2v1h-2zM12 12h1v1h-1zM13 13h1v1h-1z",
	up: "M7 2h1v1h-1zM7 3h2v1h-2zM6 4h1v1h-1zM8 4h2v1h-2zM5 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM8 8h1v1h-1zM8 9h1v1h-1zM8 10h1v1h-1zM8 11h1v1h-1zM8 12h1v1h-1zM8 13h1v1h-1z",
	down: "M8 2h1v1h-1zM8 3h1v1h-1zM8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM3 8h1v1h-1zM8 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM8 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM6 11h1v1h-1zM8 11h2v1h-2zM7 12h2v1h-2zM7 13h1v1h-1z",
	right: "M6 3h1v1h-1zM7 4h1v1h-1zM8 5h1v1h-1zM9 6h1v1h-1zM9 7h1v1h-1zM9 8h2v1h-2zM8 9h1v1h-1zM7 10h1v1h-1zM6 11h1v1h-1zM6 12h1v1h-1z",
	left: "M10 3h1v1h-1zM9 4h1v1h-1zM8 5h1v1h-1zM7 6h1v1h-1zM6 7h1v1h-1zM5 8h2v1h-2zM7 9h1v1h-1zM8 10h1v1h-1zM9 11h1v1h-1zM10 12h1v1h-1z",
	chevronDown: "M3 6h1v1h-1zM11 6h2v1h-2zM4 7h1v1h-1zM10 7h1v1h-1zM5 8h1v1h-1zM9 8h1v1h-1zM6 9h3v1h-3zM8 10h1v1h-1z",
	grip: "M6 4h1v1h-1zM10 4h1v1h-1zM6 8h1v1h-1zM10 8h1v1h-1zM6 12h1v1h-1zM10 12h1v1h-1z",
	grid: "M3 3h5v1h-5zM9 3h5v1h-5zM3 4h1v1h-1zM7 4h1v1h-1zM9 4h1v1h-1zM13 4h1v1h-1zM3 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM13 5h1v1h-1zM3 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM3 7h3v1h-3zM9 7h3v1h-3zM3 9h5v1h-5zM9 9h5v1h-5zM3 10h1v1h-1zM7 10h1v1h-1zM9 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM3 13h3v1h-3zM9 13h3v1h-3z",
	cards: "M5 2h6v1h-6zM4 4h9v1h-9zM4 6h8v1h-8zM3 7h1v1h-1zM12 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h8v1h-8z",
	folder: "M2 3h4v1h-4zM2 4h1v1h-1zM6 4h1v1h-1zM2 5h1v1h-1zM7 5h7v1h-7zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h12v1h-12z",
	filter: "M2 4h12v1h-12zM4 8h8v1h-8zM6 11h4v1h-4z",
	activity: "M6 3h1v1h-1zM5 4h3v1h-3zM5 5h1v1h-1zM7 5h1v1h-1zM5 6h1v1h-1zM7 6h1v1h-1zM4 7h1v1h-1zM8 7h1v1h-1zM2 8h2v1h-2zM8 8h1v1h-1zM11 8h4v1h-4zM8 9h1v1h-1zM10 9h1v1h-1zM8 10h2v1h-2zM9 11h1v1h-1zM9 12h1v1h-1z",
	circleInfo: "M6 2h5v1h-5zM3 3h3v1h-3zM11 3h2v1h-2zM3 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM8 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h2v1h-2zM10 12h3v1h-3zM5 13h5v1h-5z",
	circleAlert: "M6 2h5v1h-5zM3 3h3v1h-3zM11 3h2v1h-2zM3 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM2 6h1v1h-1zM8 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h2v1h-2zM10 12h3v1h-3zM5 13h5v1h-5z",
	triangleAlert: "M7 2h1v1h-1zM7 3h2v1h-2zM6 4h1v1h-1zM9 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM4 7h1v1h-1zM8 7h1v1h-1zM11 7h1v1h-1zM3 8h1v1h-1zM8 8h1v1h-1zM11 8h1v1h-1zM3 9h1v1h-1zM8 9h1v1h-1zM12 9h1v1h-1zM2 10h1v1h-1zM12 10h1v1h-1zM2 11h1v1h-1zM8 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM14 12h1v1h-1zM1 13h13v1h-13z"
};
// src/components/icons.tsx
function fv({ name: e, size: t = 22, filled: n, ...r }) {
	return g.useContext(nv) === "pixel" ? /* @__PURE__ */ z.jsxs("svg", {
		width: t,
		height: t,
		viewBox: "0 0 16 16",
		fill: "currentColor",
		shapeRendering: "crispEdges",
		"aria-hidden": !0,
		...r,
		className: `ui-icon ${r.className ?? ""}`,
		children: [n && /* @__PURE__ */ z.jsx("path", {
			d: lv[e],
			transform: "scale(0.6667)"
		}), /* @__PURE__ */ z.jsx("path", { d: dv[e] })]
	}) : /* @__PURE__ */ z.jsx("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: n ? "currentColor" : "none",
		stroke: "currentColor",
		strokeWidth: uv[e] ?? 1.9,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0,
		...r,
		className: `ui-icon ${r.className ?? ""}`,
		children: /* @__PURE__ */ z.jsx("path", { d: lv[e] })
	});
}
var pv = ({ size: e = 16 }) => /* @__PURE__ */ z.jsx("svg", {
	width: e,
	height: e,
	viewBox: "0 0 24 24",
	"aria-hidden": !0,
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ z.jsx(V.path, {
		d: lv.check,
		initial: { pathLength: 0 },
		animate: { pathLength: 1 },
		transition: {
			duration: .32,
			ease: "easeOut"
		}
	})
}), mv = (e, t) => (n) => /* @__PURE__ */ z.jsx(fv, {
	name: e,
	size: n.size ?? t
}), hv = mv("close", 16), gv = mv("more", 22), _v = mv("alert", 18), vv = mv("info", 18), yv = ({ off: e }) => /* @__PURE__ */ z.jsx(fv, {
	name: e ? "eyeOff" : "eye",
	size: 20
}), bv = () => /* @__PURE__ */ z.jsxs("span", {
	className: "ui-dots",
	"aria-hidden": !0,
	children: [
		/* @__PURE__ */ z.jsx("i", {}),
		/* @__PURE__ */ z.jsx("i", {}),
		/* @__PURE__ */ z.jsx("i", {})
	]
}), 
// src/components/Toast.tsx
xv = g.createContext(null);
function Sv({ children: e }) {
	let [t, n] = g.useState(null), r = g.useRef(0), i = g.useRef(null), a = g.useCallback((e) => n({
		...e,
		id: ++r.current
	}), []), o = g.useCallback((e) => n((t) => t?.id === e ? null : t), []);
	return g.useEffect(() => {
		let e = i.current;
		t && e?.showPopover && (e.matches(":popover-open") && e.hidePopover(), e.showPopover());
	}, [t?.id]), /* @__PURE__ */ z.jsxs(xv.Provider, {
		value: a,
		children: [e, /* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx("div", {
			ref: i,
			popover: "manual",
			className: "ui-toasts",
			role: "status",
			children: /* @__PURE__ */ z.jsx(Sm, {
				mode: "popLayout",
				children: t && /* @__PURE__ */ z.jsx(Cv, {
					item: t,
					onGone: o
				}, t.id)
			})
		}) })]
	});
}
function Cv({ item: e, onGone: t }) {
	let [n, r] = g.useState(!1), i = e.tone ?? "accent";
	return g.useEffect(() => {
		if (n) return;
		let r = setTimeout(() => t(e.id), e.duration ?? (e.action ? 6e3 : 3500));
		return () => clearTimeout(r);
	}, [
		n,
		e,
		t
	]), /* @__PURE__ */ z.jsx(V.div, {
		drag: "y",
		dragConstraints: {
			top: 0,
			bottom: 0
		},
		dragElastic: {
			top: .9,
			bottom: .15
		},
		onDragEnd: (n, r) => (r.offset.y < -24 || r.velocity.y < -300) && t(e.id),
		onPointerEnter: () => r(!0),
		onPointerLeave: () => r(!1),
		onFocus: () => r(!0),
		onBlur: () => r(!1),
		initial: {
			y: -90,
			scale: .7
		},
		animate: {
			y: 0,
			scale: 1
		},
		exit: {
			y: -110,
			scale: .8,
			transition: { duration: .22 }
		},
		transition: {
			type: "spring",
			damping: 14,
			stiffness: 190,
			mass: .8
		},
		children: /* @__PURE__ */ z.jsxs(sv, {
			radius: 28,
			dense: !0,
			className: "ui-toast",
			children: [
				/* @__PURE__ */ z.jsx("span", {
					className: "ui-toast-icon",
					"data-tone": i,
					children: i === "success" ? /* @__PURE__ */ z.jsx(pv, { size: 18 }) : i === "accent" ? /* @__PURE__ */ z.jsx(vv, {}) : /* @__PURE__ */ z.jsx(_v, {})
				}),
				/* @__PURE__ */ z.jsxs("span", {
					className: "ui-toast-text",
					children: [/* @__PURE__ */ z.jsx("b", { children: e.title }), e.message && /* @__PURE__ */ z.jsx("small", { children: e.message })]
				}),
				e.action && /* @__PURE__ */ z.jsx("button", {
					type: "button",
					onClick: () => {
						e.action.onPress(), t(e.id);
					},
					children: e.action.label
				})
			]
		})
	});
}
// src/provider.tsx
var wv = g.createContext(null);
function Tv(e) {
	let t = g.useCallback((t) => {
		let n = matchMedia(e);
		return n.addEventListener("change", t), () => n.removeEventListener("change", t);
	}, [e]);
	return g.useSyncExternalStore(t, () => matchMedia(e).matches, () => !1);
}
var Ev = (e) => e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`), ey = (e) => `calc(${typeof e == "number" ? `${e}px` : e} * var(--ui-r))`;
function ty({ color: e = y0, scheme: t = "system", feel: n = "play", engine: r, children: i, className: a = "", style: o, ...s }) {
	let [c, l] = g.useState(e), [u, d] = g.useState(t), [f, p] = g.useState(n), [m, h] = g.useState(null), _ = Tv("(prefers-color-scheme: dark)"), v = Tv("(prefers-reduced-transparency: reduce)"), y = u === "system" ? _ ? "dark" : "light" : u;
	g.useEffect(() => l(e), [e]), g.useEffect(() => d(t), [t]), g.useEffect(() => p(n), [n]), g.useContext(wv) === null && E0(f);
	let b = u0[f].material === "glass" ? r ?? (v ? "solid" : typeof navigator > "u" ? "blur" : (navigator.userAgentData?.brands)?.some((e) => e.brand === "Chromium") ? "refract" : "blur") : "solid", x = g.useMemo(() => S0(c, y, f), [
		c,
		y,
		f
	]), S = g.useMemo(() => ({
		theme: x,
		engine: b,
		feel: f,
		color: c,
		scheme: y,
		setColor: l,
		setScheme: d,
		setFeel: p,
		layer: m
	}), [
		x,
		b,
		f,
		c,
		y,
		m
	]);
	return /* @__PURE__ */ z.jsx(nv.Provider, {
		value: f,
		children: /* @__PURE__ */ z.jsx(wv.Provider, {
			value: S,
			children: /* @__PURE__ */ z.jsxs("div", {
				...s,
				className: `ui-root ${a}`,
				"data-engine": b,
				"data-feel": f,
				style: {
					...function(e) {
						return Object.fromEntries(Object.entries(e).flatMap(([e, t]) => typeof t == "string" ? [[`--ui-${Ev(e)}`, t]] : t.map((t, n) => [`--ui-${Ev(e)}-${n}`, t])));
					}(x.color),
					...function(e) {
						let t = u0[e];
						return {
							"--ui-r": t.corner,
							"--ui-round": t.round ? "50%" : "0",
							"--ui-d": t.density,
							"--ui-border": `${t.border}px`,
							"--ui-drop": `${t.drop}px`
						};
					}(f),
					colorScheme: y,
					...o
				},
				children: [/* @__PURE__ */ z.jsx(sh, {
					reducedMotion: "user",
					children: /* @__PURE__ */ z.jsx(Sv, { children: i })
				}), /* @__PURE__ */ z.jsx("div", {
					ref: h,
					className: "ui-layer"
				})]
			})
		})
	});
}
function ny() {
	let e = g.useContext(wv);
	if (!e) throw Error("ui-component-web: wrap your app in <UIProvider>");
	return e;
}
function ry({ children: e }) {
	let { layer: t } = ny();
	return t ? C1.createPortal(e, t) : null;
}
// src/components/Button.tsx
function iy() {
	let e = t1(0, U.release), t = t1(0, U.release), n = t1(1, U.release), r = t1(1, U.release), i = g.useRef(null), a = () => {
		i.current = null, e.set(0), t.set(0), n.set(1), r.set(1);
	};
	return {
		style: {
			x: e,
			y: t,
			scaleX: n,
			scaleY: r
		},
		handlers: {
			onPointerDown: (e) => {
				cv(e), i.current = {
					x: e.clientX,
					y: e.clientY
				}, n.set(1.05), r.set(1.05);
			},
			onPointerMove: (a) => {
				if (cv(a), !i.current) return;
				let [o, s] = [tv((a.clientX - i.current.x) / 60, -1, 1), tv((a.clientY - i.current.y) / 60, -1, 1)];
				e.set(o * 7), t.set(s * 7), n.set(1.05 + Math.abs(o) * .07 - Math.abs(s) * .03), r.set(1.05 + Math.abs(s) * .1 - Math.abs(o) * .04);
			},
			onPointerUp: a,
			onPointerLeave: a,
			onPointerCancel: a
		}
	};
}
function ay({ label: e, icon: t, tone: n, size: r = "md", status: i = "idle", disabled: a, className: o = "", ...s }) {
	let c = iy(), l = i === "success" ? "success" : n, u = r === "sm" ? 19 : 25;
	return /* @__PURE__ */ z.jsxs(V.button, {
		type: "button",
		...s,
		...c.handlers,
		layout: !0,
		transition: { layout: {
			type: "spring",
			...U.morph
		} },
		"aria-label": e,
		"aria-busy": i === "loading" || void 0,
		disabled: a || i !== "idle",
		"data-off": a || void 0,
		"data-tone": l,
		"data-size": r,
		className: `ui-button ${o}`,
		style: {
			...c.style,
			borderRadius: ey(u)
		},
		children: [/* @__PURE__ */ z.jsx(ov, {
			radius: u,
			tone: l,
			glow: !0
		}), /* @__PURE__ */ z.jsx(W, { children: /* @__PURE__ */ z.jsx(Sm, {
			mode: "popLayout",
			initial: !1,
			children: /* @__PURE__ */ z.jsx(V.span, {
				layout: "position",
				className: "ui-button-face",
				initial: {
					opacity: 0,
					scale: .5
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .5
				},
				transition: {
					type: "spring",
					...U.glide
				},
				children: i === "loading" ? /* @__PURE__ */ z.jsx(bv, {}) : i === "success" ? /* @__PURE__ */ z.jsx(pv, { size: 20 }) : /* @__PURE__ */ z.jsxs(z.Fragment, { children: [t, e] })
			}, i)
		}) })]
	});
}
// src/components/Switch.tsx
var oy = 20;
function sy({ label: e, checked: t, onChange: n, disabled: r }) {
	let i = C_(+!!t), a = C_(0), o = g.useRef(null), s = g.useRef(!1), c = (e) => x1(i, +!!e, {
		type: "spring",
		...U.glide
	});
	g.useEffect(() => void c(t), [t]);
	let l = (e) => {
		let r = o.current;
		if (o.current = null, x1(a, 0, {
			type: "spring",
			...U.release
		}), !r?.moved) return;
		s.current = e.type === "pointerup";
		let l = i.get() > .5;
		c(l), l !== t && n(l);
	};
	return /* @__PURE__ */ z.jsxs("button", {
		type: "button",
		role: "switch",
		"aria-checked": t,
		"aria-label": e,
		disabled: r,
		className: "ui-switch",
		onPointerDown: (e) => {
			s.current = !1, e.currentTarget.setPointerCapture(e.pointerId), o.current = {
				x: e.clientX,
				from: i.get(),
				moved: !1,
				dir: getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
			}, x1(a, 1, {
				type: "spring",
				...U.press
			});
		},
		onPointerMove: (e) => {
			let t = o.current;
			if (!t) return;
			let n = (e.clientX - t.x) * t.dir;
			Math.abs(n) > 4 && (t.moved = !0), t.moved && i.set(tv(t.from + n / oy, 0, 1));
		},
		onPointerUp: l,
		onPointerCancel: l,
		onClick: () => {
			s.current || n(!t), s.current = !1;
		},
		children: [/* @__PURE__ */ z.jsx(V.span, {
			className: "ui-switch-on",
			style: { opacity: i }
		}), /* @__PURE__ */ z.jsx(V.span, {
			className: "ui-switch-slot",
			style: { "--p": i },
			children: /* @__PURE__ */ z.jsx(V.span, {
				className: "ui-knob",
				style: {
					scale: T_(a, (e) => 1 + e * .38),
					"--active": a
				}
			})
		})]
	});
}
// src/components/Slider.tsx
var cy = 38;
function ly({ label: e, value: t, onChange: n, min: r = 0, max: i = 100, step: a = 1, format: o = String, disabled: s }) {
	let c = (e) => (e - r) / (i - r || 1), l = C_(c(t)), u = C_(0), d = C_(0), f = g.useRef(null), p = g.useRef(null), m = g.useRef(t);
	m.current = t, g.useEffect(() => {
		p.current || x1(l, c(t), {
			type: "spring",
			...U.glide
		});
	}, [
		t,
		r,
		i
	]);
	let h = (e) => {
		let t = (String(a).split(".")[1] ?? "").length, o = Number(tv(r + Math.round(e * (i - r) / a) * a, r, i).toFixed(t));
		o !== m.current && n(m.current = o);
	}, _ = (e) => {
		let t = f.current.getBoundingClientRect(), n = getComputedStyle(f.current).direction === "rtl", r = t.width - cy;
		return {
			raw: ((n ? t.right - e.clientX : e.clientX - t.left) - cy / 2) / r,
			travel: r
		};
	}, v = () => {
		p.current && (p.current = null, x1(u, 0, {
			type: "spring",
			...U.release
		}), x1(d, 0, {
			type: "spring",
			...U.release
		}), x1(l, c(m.current), {
			type: "spring",
			...U.glide
		}));
	}, y = T_(d, (e) => 1 + Math.abs(e) / 260);
	return /* @__PURE__ */ z.jsxs("div", {
		ref: f,
		className: "ui-slider",
		"data-off": s || void 0,
		onPointerDown: (e) => {
			if (s || e.button) return;
			e.currentTarget.setPointerCapture(e.pointerId);
			let { raw: t, travel: n } = _(e), r = Math.abs(t - l.get()) * n < cy / 2;
			p.current = { offset: r ? t - l.get() : 0 }, x1(u, 1, {
				type: "spring",
				...U.press
			}), r || (x1(l, tv(t, 0, 1), {
				type: "spring",
				...U.glide
			}), h(tv(t, 0, 1)));
		},
		onPointerMove: (e) => {
			if (!p.current) return;
			let { raw: t, travel: n } = _(e), r = t - p.current.offset;
			l.set(tv(r, 0, 1)), d.set(ev((r - tv(r, 0, 1)) * n, 18)), h(tv(r, 0, 1));
		},
		onPointerUp: v,
		onPointerCancel: v,
		children: [
			/* @__PURE__ */ z.jsx("input", {
				type: "range",
				"aria-label": e,
				"aria-valuetext": o(t),
				min: r,
				max: i,
				step: a,
				value: t,
				disabled: s,
				onChange: (e) => n(Number(e.target.value))
			}),
			/* @__PURE__ */ z.jsx(V.span, {
				className: "ui-rail",
				style: {
					scaleX: y,
					x: T_(d, (e) => e / 2),
					"--p": l
				},
				children: /* @__PURE__ */ z.jsx("span", {})
			}),
			/* @__PURE__ */ z.jsxs(V.span, {
				className: "ui-slider-slot",
				style: {
					"--p": l,
					x: d
				},
				children: [/* @__PURE__ */ z.jsx(V.span, {
					className: "ui-bubble",
					style: {
						opacity: u,
						y: T_(u, (e) => e * -36),
						scale: T_(u, (e) => .6 + e * .4),
						x: "-50%"
					},
					children: o(t)
				}), /* @__PURE__ */ z.jsx(V.span, {
					className: "ui-knob",
					style: {
						scale: T_(u, (e) => 1 + e * .36),
						"--active": u
					}
				})]
			})
		]
	});
}
// src/core/lens.ts
function uy(e, t, n) {
	let r = C_(t), i = C_(0), a = g.useRef(null), o = g.useRef(null), s = g.useRef(!1);
	g.useEffect(() => void x1(r, t, {
		type: "spring",
		...U.glide
	}), [t]);
	let c = (e) => {
		let a = o.current;
		if (o.current = null, x1(i, 0, {
			type: "spring",
			...U.release
		}), !a?.moved) return;
		s.current = e.type === "pointerup";
		let c = Math.round(r.get());
		x1(r, c, {
			type: "spring",
			...U.glide
		}), c !== t && n(c);
	};
	return {
		pos: r,
		active: i,
		row: a,
		pick: (e) => {
			!s.current && e !== t && n(e), s.current = !1;
		},
		handlers: {
			onPointerDown: (e) => {
				s.current = !1, o.current = {
					x: e.clientX,
					from: r.get(),
					moved: !1
				}, x1(i, 1, {
					type: "spring",
					...U.press
				});
			},
			onPointerMove: (t) => {
				let n = o.current;
				if (!n) return;
				let i = a.current.getBoundingClientRect(), s = getComputedStyle(a.current).direction === "rtl" ? -1 : 1;
				!n.moved && Math.abs(t.clientX - n.x) > 5 && (n.moved = !0, a.current.setPointerCapture(t.pointerId)), n.moved && r.set(tv(n.from + s * (t.clientX - n.x) / (i.width / e), 0, e - 1));
			},
			onPointerUp: c,
			onPointerCancel: c,
			onPointerLeave: (e) => void (!o.current?.moved && c(e))
		}
	};
}
// src/components/TabBar.tsx
function dy({ tabs: e, index: t, onChange: n, label: r = "Main", minimized: i, floating: a }) {
	let { pos: o, active: s, row: c, pick: l, handlers: u } = uy(e.length, t, n);
	return /* @__PURE__ */ z.jsx("nav", {
		"aria-label": r,
		className: "ui-tabbar",
		"data-floating": a || void 0,
		"data-min": i || void 0,
		children: /* @__PURE__ */ z.jsx(sv, {
			radius: 32,
			dense: !0,
			children: /* @__PURE__ */ z.jsxs("div", {
				ref: c,
				className: "ui-tabs",
				...u,
				children: [/* @__PURE__ */ z.jsx(V.span, {
					"aria-hidden": !0,
					className: "ui-lens",
					style: {
						"--i": o,
						"--n": e.length,
						scale: T_(s, (e) => 1 + e * .1),
						"--active": s
					}
				}), e.map((e, n) => /* @__PURE__ */ z.jsxs("button", {
					type: "button",
					"aria-current": n === t ? "page" : void 0,
					"aria-label": e.badge ? `${e.label}, ${e.badge} new` : e.label,
					className: "ui-tab",
					onClick: () => l(n),
					children: [/* @__PURE__ */ z.jsxs(V.span, {
						className: "ui-tab-icon",
						initial: n === t && { y: -5 },
						animate: { y: 0 },
						transition: {
							type: "spring",
							...U.release
						},
						children: [e.icon, !!e.badge && /* @__PURE__ */ z.jsx("b", { children: e.badge > 99 ? "99+" : e.badge })]
					}, n === t ? "on" : "off"), /* @__PURE__ */ z.jsx("span", {
						className: "ui-tab-label",
						children: e.label
					})]
				}, e.key))]
			})
		})
	});
}
// src/components/Sheet.tsx
function fy({ open: e, onClose: t, title: n, detents: r = [.5, .9], children: i }) {
	let [a, o] = g.useState(e);
	return e && !a && o(!0), a ? /* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx(G, {
		open: e,
		onClose: t,
		title: n,
		detents: r,
		onGone: () => o(!1),
		children: i
	}) }) : null;
}
function G({ open: e, onClose: t, title: n, detents: r, onGone: i, children: a }) {
	let o = g.useRef(null), s = Math.max(...r), c = C_(0), l = g.useRef(null), [u, d] = g.useState(0), f = g.useRef(i);
	f.current = i, g.useLayoutEffect(() => {
		let e = o.current;
		return e.open || e.showModal(), () => e.close();
	}, []), g.useEffect(() => {
		let t = x1(c, e ? r[Math.min(u, r.length - 1)] : 0, {
			type: "spring",
			...U.sheet
		});
		return e || t.then(() => f.current()), () => t.stop();
	}, [e, u]);
	let p = () => {
		let e = l.current;
		if (l.current = null, !e) return;
		let n = c.get() - e.speed * .18;
		if (n < r[0] * .55) return t();
		let i = r.reduce((e, t, i) => Math.abs(t - n) < Math.abs(r[e] - n) ? i : e, 0);
		i === u && x1(c, r[i], {
			type: "spring",
			...U.sheet
		}), d(i);
	}, m = (e) => {
		u + e < 0 ? t() : d(Math.min(r.length - 1, u + e));
	};
	return /* @__PURE__ */ z.jsxs("dialog", {
		ref: o,
		className: "ui-dialog",
		"aria-label": n,
		onCancel: (e) => {
			e.preventDefault(), t();
		},
		onClick: (e) => e.target === e.currentTarget && t(),
		children: [/* @__PURE__ */ z.jsx(V.div, {
			className: "ui-scrim",
			style: { opacity: T_(c, [0, r[0]], [0, 1]) },
			onClick: t
		}), /* @__PURE__ */ z.jsx(V.div, {
			className: "ui-sheet",
			style: {
				height: `${s * 100}dvh`,
				y: T_(c, (e) => `${(s - e) * 100}dvh`)
			},
			children: /* @__PURE__ */ z.jsx(av, { children: /* @__PURE__ */ z.jsxs(sv, {
				radius: 34,
				dense: !0,
				className: "ui-sheet-pane",
				children: [/* @__PURE__ */ z.jsxs("div", {
					className: "ui-sheet-head",
					onPointerDown: (e) => {
						e.target.closest(".ui-close") || (e.currentTarget.setPointerCapture(e.pointerId), l.current = {
							y: e.clientY,
							from: c.get(),
							at: e.clientY,
							time: e.timeStamp,
							speed: 0
						});
					},
					onPointerMove: (e) => {
						let t = l.current;
						if (!t) return;
						let n = innerHeight;
						t.speed = (e.clientY - t.at) / n / Math.max(.001, (e.timeStamp - t.time) / 1e3), [t.at, t.time] = [e.clientY, e.timeStamp];
						let r = t.from - (e.clientY - t.y) / n;
						c.set(r > s ? s + ev((r - s) * n, 24) / n : Math.max(0, r));
					},
					onPointerUp: p,
					onPointerCancel: p,
					children: [
						/* @__PURE__ */ z.jsx("button", {
							type: "button",
							className: "ui-grabber",
							"aria-label": "Sheet height. Use the up and down arrow keys",
							onKeyDown: (e) => {
								(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), m(e.key === "ArrowUp" ? 1 : -1));
							},
							children: /* @__PURE__ */ z.jsx("i", {})
						}),
						/* @__PURE__ */ z.jsx("h2", { children: n }),
						/* @__PURE__ */ z.jsx("button", {
							type: "button",
							className: "ui-close",
							"aria-label": "Close",
							onClick: t,
							children: /* @__PURE__ */ z.jsx(hv, {})
						})
					]
				}), /* @__PURE__ */ z.jsx(V.div, {
					className: "ui-sheet-body",
					style: { paddingBottom: T_(c, (e) => `calc(${Math.max(0, s - e) * 100}dvh + 24px)`) },
					children: a
				})]
			}) })
		})]
	});
}
// src/core/dom.ts
var K = (e, t) => !!t && e.composedPath().includes(t), q = (e) => (e?.getRootNode() ?? document).activeElement, 
// src/components/Menu.tsx
J = 236, Y = 48;
function py({ items: e, label: t, icon: n = /* @__PURE__ */ z.jsx(gv, {}) }) {
	let r = g.useRef(null), i = g.useRef(null), [a, o] = g.useState(null), s = g.useRef(!1), [c, l] = g.useState(!1), u = (e = !0) => {
		o(null), e && (s.current = !0);
	};
	g.useEffect(() => {
		if (!a) return;
		i.current?.querySelector("button")?.focus({ preventScroll: !0 });
		let e = () => o(null);
		return addEventListener("resize", e), addEventListener("scroll", e, !0), () => {
			removeEventListener("resize", e), removeEventListener("scroll", e, !0);
		};
	}, [a]), g.useEffect(() => {
		!c && s.current && r.current?.focus({ preventScroll: !0 }), s.current = !1;
	}, [c]);
	let d = (e) => {
		let t = [...i.current?.querySelectorAll("button") ?? []], n = t.indexOf(q(i.current)), r = {
			ArrowDown: n + 1,
			ArrowUp: n - 1,
			Home: 0,
			End: t.length - 1
		}[e.key];
		if (e.key === "Escape" || e.key === "Tab") u();
		else if (r !== void 0) t[(r + t.length) % t.length].focus();
		else return;
		e.preventDefault();
	}, f = e.length * Y + 16, p = a && {
		left: Math.max(12, Math.min(a.left + a.width / 2 < innerWidth / 2 ? a.left : a.right - J, innerWidth - J - 12)),
		top: a.top + f > innerHeight - 12 ? Math.max(12, a.bottom - f) : a.top
	};
	return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [/* @__PURE__ */ z.jsxs("button", {
		ref: r,
		type: "button",
		className: "ui-icon-button",
		"aria-label": t,
		"aria-haspopup": "menu",
		"aria-expanded": !!a,
		style: { visibility: c ? "hidden" : void 0 },
		onClick: () => {
			l(!0), o(r.current.getBoundingClientRect());
		},
		children: [/* @__PURE__ */ z.jsx(ov, {
			radius: 24,
			glow: !0
		}), n]
	}), /* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx(Sm, {
		onExitComplete: () => l(!1),
		children: a && p && /* @__PURE__ */ z.jsxs(av, { children: [/* @__PURE__ */ z.jsx("div", {
			className: "ui-catch",
			onPointerDown: () => u()
		}), /* @__PURE__ */ z.jsxs(V.div, {
			ref: i,
			role: "menu",
			"aria-label": t,
			className: "ui-menu",
			onKeyDown: d,
			initial: {
				left: a.left,
				top: a.top,
				width: a.width,
				height: a.height
			},
			animate: {
				...p,
				width: J,
				height: f
			},
			exit: {
				left: a.left,
				top: a.top,
				width: a.width,
				height: a.height
			},
			transition: {
				type: "spring",
				...U.morph
			},
			children: [/* @__PURE__ */ z.jsx(ov, {
				radius: 24,
				dense: !0
			}), /* @__PURE__ */ z.jsxs(W, { children: [/* @__PURE__ */ z.jsx(V.span, {
				className: "ui-menu-icon",
				initial: { opacity: 1 },
				animate: { opacity: 0 },
				exit: { opacity: 1 },
				transition: { duration: .14 },
				children: n
			}), /* @__PURE__ */ z.jsx(V.div, {
				className: "ui-menu-items",
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: {
					opacity: 0,
					transition: { duration: .1 }
				},
				transition: {
					delay: .06,
					duration: .2
				},
				children: e.map((e) => /* @__PURE__ */ z.jsxs("button", {
					type: "button",
					role: "menuitem",
					tabIndex: -1,
					"data-danger": e.danger || void 0,
					onPointerEnter: (e) => e.currentTarget.focus({ preventScroll: !0 }),
					onClick: () => {
						u(), e.onPress();
					},
					children: [/* @__PURE__ */ z.jsx("span", { children: e.label }), e.icon]
				}, e.key))
			})] })]
		})] }, "menu")
	}) })] });
}
// src/components/Card.tsx
function my({ children: e, onPress: t, label: n, radius: r = 26, tone: i, clear: a, className: o = "" }) {
	let s = iy();
	return t ? /* @__PURE__ */ z.jsxs(V.button, {
		type: "button",
		"aria-label": n,
		onClick: t,
		...s.handlers,
		"data-tone": i,
		className: `ui-surface ui-card ui-card-button ${o}`,
		style: {
			...s.style,
			borderRadius: ey(r)
		},
		children: [/* @__PURE__ */ z.jsx(ov, {
			radius: r,
			tone: i,
			clear: a,
			glow: !0
		}), /* @__PURE__ */ z.jsx(W, { children: e })]
	}) : /* @__PURE__ */ z.jsx(sv, {
		radius: r,
		tone: i,
		clear: a,
		className: `ui-card ${o}`,
		children: e
	});
}
// src/components/TextField.tsx
function hy({ label: e, value: t, onChange: n, icon: r, hint: i, error: a, rows: o, type: s = "text", disabled: c, id: l, className: u = "", ref: d, ...f }) {
	let p = g.useId(), m = l ?? p, [h, _] = g.useState(!1), [v, y] = S1();
	g.useEffect(() => {
		a && !matchMedia("(prefers-reduced-motion: reduce)").matches && y(v.current, { x: [
			0,
			-8,
			7,
			-5,
			3,
			0
		] }, { duration: .38 });
	}, [a]);
	let b = {
		id: m,
		disabled: c,
		value: t,
		placeholder: " ",
		"aria-invalid": !!a || void 0,
		"aria-describedby": a || i ? `${m}-note` : void 0,
		onChange: (e) => n(e.target.value)
	};
	return /* @__PURE__ */ z.jsxs("div", {
		className: `ui-field ${u}`,
		"data-off": c || void 0,
		children: [/* @__PURE__ */ z.jsxs("div", {
			ref: v,
			className: "ui-field-box",
			"data-error": !!a || void 0,
			"data-icon": !!r || void 0,
			"data-rows": !!o || void 0,
			children: [
				/* @__PURE__ */ z.jsx(ov, { radius: 18 }),
				r && /* @__PURE__ */ z.jsx("span", {
					className: "ui-field-icon",
					"aria-hidden": !0,
					children: r
				}),
				/* @__PURE__ */ z.jsxs("span", {
					className: "ui-field-in",
					children: [o ? /* @__PURE__ */ z.jsx("textarea", {
						...f,
						...b,
						rows: o
					}) : /* @__PURE__ */ z.jsx("input", {
						...f,
						...b,
						ref: d,
						type: s === "password" && h ? "text" : s
					}), /* @__PURE__ */ z.jsx("label", {
						htmlFor: m,
						children: e
					})]
				}),
				s === "password" && /* @__PURE__ */ z.jsx("button", {
					type: "button",
					"aria-label": h ? "Hide password" : "Show password",
					"aria-pressed": h,
					disabled: c,
					onClick: () => _(!h),
					children: /* @__PURE__ */ z.jsx(yv, { off: h })
				})
			]
		}), (a || i) && /* @__PURE__ */ z.jsxs("p", {
			id: `${m}-note`,
			role: a ? "alert" : void 0,
			"data-error": !!a || void 0,
			children: [a && /* @__PURE__ */ z.jsx(_v, { size: 15 }), a ?? i]
		})]
	});
}
// src/core/chart.ts
function gy(e, t, n = 4) {
	if (!Number.isFinite(e) || !Number.isFinite(t)) return [0, 1];
	if (e === t) {
		if (e === 0) return [0, 1];
		[e, t] = e > 0 ? [0, t] : [e, 0];
	}
	let r = (t - e) / n, i = 10 ** Math.floor(Math.log10(r)), a = [
		1,
		2,
		2.5,
		5,
		10
	].map((e) => e * i).find((e) => e >= r - 1e-9) ?? 10 * i, o = [];
	for (let n = Math.floor(e / a + 1e-9) * a; n < t + a - 1e-9; n += a) o.push(Number(n.toPrecision(12)));
	return o;
}
function _y(e) {
	let t = Math.abs(e);
	for (let [n, r] of [
		[1e9, "B"],
		[1e6, "M"],
		[1e4, "K"]
	]) if (t >= n) return `${Number((e / (r === "K" ? 1e3 : n)).toFixed(1))}${r}`;
	let [n, r] = String(Number(e.toFixed(2))).split(".");
	return n.replace(/\B(?=(\d{3})+$)/g, ",") + (r ? `.${r}` : "");
}
function vy(e) {
	if (!e.length) return "";
	let t = e.length, n = (e) => e.toFixed(2);
	if (t < 3) return e.map((e, t) => `${t ? "L" : "M"}${n(e.x)} ${n(e.y)}`).join("");
	let r = e.slice(1).map((t, n) => (t.y - e[n].y) / (t.x - e[n].x || 1)), i = e.map((e, n) => {
		if (n === 0) return r[0];
		if (n === t - 1) return r[t - 2];
		let [i, a] = [r[n - 1], r[n]];
		return i * a <= 0 ? 0 : 2 * i * a / (i + a);
	}), a = `M${n(e[0].x)} ${n(e[0].y)}`;
	for (let r = 0; r < t - 1; r++) {
		let t = (e[r + 1].x - e[r].x) / 3;
		a += `C${n(e[r].x + t)} ${n(e[r].y + i[r] * t)} ${n(e[r + 1].x - t)} ${n(e[r + 1].y - i[r + 1] * t)} ${n(e[r + 1].x)} ${n(e[r + 1].y)}`;
	}
	return a;
}
var yy = (e) => `var(--ui-series-${e % 6})`;
function by({ names: e, line: t }) {
	return e.length > 1 ? /* @__PURE__ */ z.jsx("figcaption", {
		"data-box": !t || void 0,
		children: e.map((e, t) => /* @__PURE__ */ z.jsxs("span", { children: [/* @__PURE__ */ z.jsx("i", { style: { background: yy(t) } }), e] }, e))
	}) : null;
}
function xy({ at: e, width: t, title: n, rows: r, low: i }) {
	return /* @__PURE__ */ z.jsxs("div", {
		className: "ui-tip",
		"data-low": i || void 0,
		style: { left: tv(e, 76, Math.max(76, t - 70)) },
		children: [/* @__PURE__ */ z.jsx("small", { children: n }), r.map((e, t) => /* @__PURE__ */ z.jsxs("span", { children: [
			/* @__PURE__ */ z.jsx("i", { style: { background: e.color } }),
			/* @__PURE__ */ z.jsx("b", { children: e.value }),
			e.name
		] }, e.name ?? t))]
	});
}
function Sy({ series: e, labels: t, label: n, height: r, format: i, ticks: a, goal: o, bands: s, neutral: c, children: l }) {
	let [u, d] = function() {
		let e = g.useRef(null), [t, n] = g.useState(0);
		return g.useLayoutEffect(() => {
			let t = e.current;
			n(t.clientWidth);
			let r = new ResizeObserver(() => n(t.clientWidth));
			return r.observe(t), () => r.disconnect();
		}, []), [e, t];
	}(), f = g.useId().replace(/\W/g, ""), [p, m] = g.useState(null);
	g.useEffect(() => m(null), [t.length]);
	let h = t.length - 1, _ = p !== null && p <= h ? p : null, [v, y] = [a[0], a[a.length - 1]], b = Math.max(1, d - 44 - (s ? 0 : 10)), x = b / Math.max(1, t.length), S = (e) => 44 + (s ? (e + .5) * x : h > 0 ? e / h * b : b / 2), C = s ? 0 : 8, w = (e) => 8 + (1 - (e - v) / (y - v)) * (r - 8 - C), T = (e) => {
		let n = (e - u.current.getBoundingClientRect().left - 44) / b;
		m(tv(s ? Math.floor(n * t.length) : Math.round(n * h), 0, h));
	}, E = (e) => s ? "middle" : e === h ? "end" : e === 0 ? "start" : "middle";
	return /* @__PURE__ */ z.jsxs("div", {
		ref: u,
		role: "slider",
		tabIndex: 0,
		"aria-label": n,
		"aria-valuemin": 0,
		"aria-valuemax": Math.max(0, h),
		"aria-valuenow": _ ?? Math.max(0, h),
		"aria-valuetext": ((n) => t.length ? `${t[n]}: ${e.map((t) => (e.length > 1 ? `${t.name} ` : "") + i(t.data[n])).join(", ")}` : "")(_ ?? h),
		className: "ui-plot",
		dir: "ltr",
		onPointerMove: (e) => T(e.clientX),
		onPointerDown: (e) => T(e.clientX),
		onPointerLeave: () => m(null),
		onBlur: () => m(null),
		onKeyDown: (e) => {
			let t = _ ?? h, n = {
				ArrowLeft: t - 1,
				ArrowRight: _ === null && s ? 0 : t + 1,
				Home: 0,
				End: h
			}[e.key];
			n !== void 0 && (e.preventDefault(), m(tv(n, 0, h)));
		},
		children: [d > 0 && /* @__PURE__ */ z.jsxs("svg", {
			width: d,
			height: r + 24,
			"aria-hidden": !0,
			children: [
				/* @__PURE__ */ z.jsx("defs", { children: /* @__PURE__ */ z.jsx("clipPath", {
					id: `${f}c`,
					children: /* @__PURE__ */ z.jsx("rect", {
						className: "ui-curtain",
						x: "0",
						y: "-10",
						width: d,
						height: r + 20
					}, `${e.length}:${t.length}`)
				}) }),
				a.map((e) => /* @__PURE__ */ z.jsxs("g", { children: [/* @__PURE__ */ z.jsx("line", {
					x1: 44,
					x2: d,
					y1: w(e),
					y2: w(e),
					className: "ui-grid"
				}), /* @__PURE__ */ z.jsx("text", {
					x: 36,
					y: w(e) + 4,
					textAnchor: "end",
					children: i(e)
				})] }, e)),
				l({
					x: S,
					y: w,
					band: x,
					width: d,
					index: _,
					clip: `url(#${f}c)`
				}),
				o && /* @__PURE__ */ z.jsxs("g", { children: [/* @__PURE__ */ z.jsx("line", {
					x1: 44,
					x2: d,
					y1: w(o.value),
					y2: w(o.value),
					className: "ui-goal"
				}), /* @__PURE__ */ z.jsx("text", {
					x: d,
					y: w(o.value) - 6,
					textAnchor: "end",
					children: o.label
				})] }),
				function(e, t) {
					let n = Math.max(1, Math.ceil(e / t));
					return Array.from({ length: Math.ceil(e / n) }, (t, r) => e - 1 - r * n).reverse();
				}(t.length, Math.max(2, Math.floor(b / 56))).map((e) => /* @__PURE__ */ z.jsx("text", {
					x: S(e),
					y: r + 18,
					textAnchor: E(e),
					dx: E(e) === "end" ? 6 : 0,
					children: t[e]
				}, e))
			]
		}), _ !== null && /* @__PURE__ */ z.jsx(xy, {
			at: S(_),
			width: d,
			title: t[_],
			rows: e.map((t, n) => ({
				color: c ? "transparent" : yy(n),
				value: i(t.data[_]),
				name: e.length > 1 ? t.name : void 0
			}))
		})]
	});
}
// src/components/LineChart.tsx
function Cy({ series: e, labels: t, label: n, height: r = 180, format: i = _y, goal: a }) {
	let o = g.useId().replace(/\W/g, ""), s = t.length - 1, c = [...e.flatMap((e) => e.data), ...a ? [a.value] : []];
	return /* @__PURE__ */ z.jsxs("figure", {
		className: "ui-chart",
		children: [/* @__PURE__ */ z.jsx(by, {
			line: !0,
			names: e.map((e) => e.name)
		}), /* @__PURE__ */ z.jsx(Sy, {
			series: e,
			labels: t,
			label: n,
			height: r,
			format: i,
			goal: a,
			ticks: gy(Math.min(...c), Math.max(...c)),
			children: ({ x: t, y: n, index: i, clip: a }) => {
				let c = (e) => vy(e.data.map((e, r) => ({
					x: t(r),
					y: n(e)
				})));
				return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [/* @__PURE__ */ z.jsx("defs", { children: /* @__PURE__ */ z.jsxs("linearGradient", {
					id: o,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ z.jsx("stop", {
						offset: "0",
						stopColor: yy(0),
						stopOpacity: "0.28"
					}), /* @__PURE__ */ z.jsx("stop", {
						offset: "1",
						stopColor: yy(0),
						stopOpacity: "0"
					})]
				}) }), /* @__PURE__ */ z.jsxs("g", {
					clipPath: a,
					children: [
						e.length === 1 && s > 0 && /* @__PURE__ */ z.jsx("path", {
							d: `${c(e[0])}L${t(s)} ${r}L${t(0)} ${r}Z`,
							fill: `url(#${o})`
						}),
						e.map((e, t) => /* @__PURE__ */ z.jsx("path", {
							d: c(e),
							fill: "none",
							stroke: yy(t),
							strokeWidth: "2",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						}, e.name)),
						i !== null && /* @__PURE__ */ z.jsx("line", {
							x1: t(i),
							x2: t(i),
							y1: "0",
							y2: r,
							className: "ui-cross"
						}),
						s >= 0 && e.map((e, r) => /* @__PURE__ */ z.jsx("circle", {
							cx: t(i ?? s),
							cy: n(e.data[i ?? s]),
							r: i === null ? 4 : 5.5,
							fill: yy(r),
							className: "ui-dot"
						}, e.name))
					]
				})] });
			}
		})]
	});
}
// src/components/StatCard.tsx
function wy({ label: e, value: t, format: n = _y, delta: r, trend: i, icon: a, onPress: o }) {
	return /* @__PURE__ */ z.jsxs(my, {
		onPress: o,
		label: o ? `${e}, ${n(t)}` : void 0,
		className: "ui-stat",
		children: [
			/* @__PURE__ */ z.jsxs("span", {
				className: "ui-stat-top",
				children: [/* @__PURE__ */ z.jsx("span", { children: e }), a]
			}),
			/* @__PURE__ */ z.jsx(Ty, { text: n(t) }),
			i && i.length > 1 && /* @__PURE__ */ z.jsx(Ey, { data: i }),
			r && /* @__PURE__ */ z.jsx(e2, { ...r })
		]
	});
}
function Ty({ text: e }) {
	let t = [...e];
	return /* @__PURE__ */ z.jsx("span", {
		className: "ui-roll",
		role: "img",
		"aria-label": e,
		children: t.map((e, n) => {
			let r = t.length - n;
			return /\d/.test(e) ? /* @__PURE__ */ z.jsx("span", {
				"aria-hidden": !0,
				className: "ui-digit",
				children: /* @__PURE__ */ z.jsx("span", {
					style: { transform: `translateY(${-10 * Number(e)}%)` },
					children: [..."0123456789"].map((e) => /* @__PURE__ */ z.jsx("i", { children: e }, e))
				})
			}, r) : /* @__PURE__ */ z.jsx("span", {
				"aria-hidden": !0,
				children: e
			}, `${r}${e}`);
		})
	});
}
function Ey({ data: e, width: t = 112, height: n = 32 }) {
	if (!e.length) return null;
	let [r, i] = [Math.min(...e), Math.max(...e)], a = e.map((a, o) => ({
		x: 4 + o / Math.max(1, e.length - 1) * (t - 8),
		y: 4 + (1 - (i === r ? .5 : (a - r) / (i - r))) * (n - 8)
	})), o = a[a.length - 1];
	return /* @__PURE__ */ z.jsxs("svg", {
		width: t,
		height: n,
		"aria-hidden": !0,
		className: "ui-spark",
		children: [/* @__PURE__ */ z.jsx("path", {
			pathLength: "1",
			d: vy(a),
			fill: "none",
			stroke: "var(--ui-series-0)",
			strokeWidth: "2",
			strokeLinecap: "round"
		}), /* @__PURE__ */ z.jsx("circle", {
			cx: o.x,
			cy: o.y,
			r: "3",
			fill: "var(--ui-series-0)"
		})]
	});
}
function e2({ value: e, versus: t, upIsGood: n = !0 }) {
	return /* @__PURE__ */ z.jsxs("span", {
		className: "ui-delta",
		"data-good": e === 0 ? void 0 : e > 0 === n,
		children: [
			/* @__PURE__ */ z.jsx("span", {
				className: "ui-sr",
				children: `${e > 0 ? "Up" : e < 0 ? "Down" : "No change"} ${Math.abs(e)} percent ${t ?? ""}`
			}),
			/* @__PURE__ */ z.jsx("svg", {
				"aria-hidden": !0,
				width: "13",
				height: "13",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "3",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ z.jsx("path", { d: e > 0 ? "M12 20V4M5 11l7-7 7 7" : e < 0 ? "M12 4v16M5 13l7 7 7-7" : "M5 12h14" })
			}),
			/* @__PURE__ */ z.jsxs("b", {
				"aria-hidden": !0,
				children: [Math.abs(e), "%"]
			}),
			t && /* @__PURE__ */ z.jsx("span", {
				"aria-hidden": !0,
				children: t
			})
		]
	});
}
// src/components/Actions.tsx
function t2({ icon: e, label: t, tone: n, size: r = 48, disabled: i, className: a = "", ...o }) {
	let s = iy();
	return /* @__PURE__ */ z.jsxs(V.button, {
		type: "button",
		title: t,
		...o,
		...s.handlers,
		"aria-label": t,
		disabled: i,
		"data-off": i || void 0,
		"data-tone": n,
		className: `ui-button ui-icon-button ${a}`,
		style: {
			...s.style,
			width: r,
			height: r,
			borderRadius: ey(r / 2)
		},
		children: [/* @__PURE__ */ z.jsx(ov, {
			radius: r / 2,
			tone: n,
			glow: !0
		}), /* @__PURE__ */ z.jsx(W, { children: e })]
	});
}
function n2({ label: e, selected: t, onPress: n, icon: r, disabled: i }) {
	return /* @__PURE__ */ z.jsxs(V.button, {
		layout: !0,
		type: "button",
		"aria-pressed": t,
		disabled: i,
		"data-tone": t ? "accent" : void 0,
		"data-off": i || void 0,
		className: "ui-chip",
		style: { borderRadius: ey(19) },
		whileTap: { scale: .94 },
		transition: {
			type: "spring",
			...U.morph
		},
		onClick: n,
		children: [
			/* @__PURE__ */ z.jsx(ov, {
				radius: 19,
				tone: t ? "accent" : void 0,
				glow: !0
			}),
			/* @__PURE__ */ z.jsx(Sm, {
				mode: "popLayout",
				initial: !1,
				children: t ? /* @__PURE__ */ z.jsx(V.span, {
					layout: !0,
					initial: { scale: 0 },
					animate: { scale: 1 },
					exit: { scale: 0 },
					children: /* @__PURE__ */ z.jsx(pv, { size: 16 })
				}, "on") : r && /* @__PURE__ */ z.jsx(V.span, {
					layout: !0,
					initial: { scale: 0 },
					animate: { scale: 1 },
					exit: { scale: 0 },
					children: r
				}, "icon")
			}),
			/* @__PURE__ */ z.jsx(V.span, {
				layout: "position",
				children: e
			})
		]
	});
}
// src/components/Choice.tsx
function r2({ label: e, detail: t, checked: n, onChange: r, disabled: i }) {
	return /* @__PURE__ */ z.jsxs("label", {
		className: "ui-choice",
		"data-off": i || void 0,
		children: [
			/* @__PURE__ */ z.jsx("input", {
				type: "checkbox",
				checked: n,
				disabled: i,
				onChange: (e) => r(e.target.checked)
			}),
			/* @__PURE__ */ z.jsx("span", {
				className: "ui-mark",
				"aria-hidden": !0,
				children: /* @__PURE__ */ z.jsx("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 24 24",
					children: /* @__PURE__ */ z.jsx("path", {
						d: "M5 12.5l4.6 4.6L19 7.5",
						pathLength: 1
					})
				})
			}),
			/* @__PURE__ */ z.jsxs("span", { children: [e, t && /* @__PURE__ */ z.jsx("small", { children: t })] })
		]
	});
}
function i2({ label: e, options: t, value: n, onChange: r, disabled: i }) {
	let a = g.useId();
	return /* @__PURE__ */ z.jsx("div", {
		role: "radiogroup",
		"aria-label": e,
		children: t.map((e) => /* @__PURE__ */ z.jsxs("label", {
			className: "ui-choice",
			"data-off": i || void 0,
			children: [
				/* @__PURE__ */ z.jsx("input", {
					type: "radio",
					name: a,
					checked: e.value === n,
					disabled: i,
					onChange: () => r(e.value)
				}),
				/* @__PURE__ */ z.jsx("span", {
					className: "ui-mark",
					"data-round": !0,
					"aria-hidden": !0,
					children: /* @__PURE__ */ z.jsx("i", {})
				}),
				/* @__PURE__ */ z.jsxs("span", { children: [e.label, e.detail && /* @__PURE__ */ z.jsx("small", { children: e.detail })] })
			]
		}, e.value))
	});
}
function a2({ label: e, options: t, index: n, onChange: r, icons: i }) {
	let a = g.useId(), { pos: o, active: s, row: c, pick: l, handlers: u } = uy(t.length, n, r);
	return /* @__PURE__ */ z.jsx("div", {
		role: "radiogroup",
		"aria-label": e,
		className: "ui-segmented",
		children: /* @__PURE__ */ z.jsxs("div", {
			ref: c,
			className: "ui-segments",
			...u,
			children: [/* @__PURE__ */ z.jsx(V.span, {
				"aria-hidden": !0,
				hidden: n < 0,
				className: "ui-lens",
				"data-raised": !0,
				style: {
					"--i": o,
					"--n": t.length,
					scale: T_(s, (e) => 1 + e * .08),
					"--active": s
				}
			}), t.map((e, t) => /* @__PURE__ */ z.jsxs("label", {
				onClick: (e) => {
					e.target.tagName !== "INPUT" && (e.preventDefault(), l(t));
				},
				children: [/* @__PURE__ */ z.jsx("input", {
					type: "radio",
					name: a,
					checked: t === n,
					onChange: () => r(t)
				}), /* @__PURE__ */ z.jsxs("span", { children: [i?.[t], e] })]
			}, e))]
		})
	});
}
function o2({ label: e, value: t, onChange: n, min: r = 0, max: i = 99, step: a = 1 }) {
	let [o, s] = S1(), c = g.useRef(0), l = g.useRef({
		value: t,
		onChange: n
	});
	l.current = {
		value: t,
		onChange: n
	};
	let u = () => {
		clearTimeout(c.current), removeEventListener("pointerup", u), removeEventListener("pointercancel", u);
	};
	g.useEffect(() => u, []);
	let d = (e) => {
		let t = tv(l.current.value + e * a, r, i);
		if (s(o.current, { x: [
			0,
			e * 5,
			0
		] }, { duration: .3 }), t === l.current.value) return u();
		l.current.onChange(t);
	}, f = (n) => /* @__PURE__ */ z.jsx("button", {
		type: "button",
		tabIndex: -1,
		"aria-label": `${n > 0 ? "More" : "Less"} ${e.toLowerCase()}`,
		disabled: n > 0 ? t >= i : t <= r,
		onClick: (e) => e.detail === 0 && d(n),
		onPointerDown: () => {
			d(n);
			let e = () => {
				d(n), c.current = window.setTimeout(e, 90);
			};
			u(), c.current = window.setTimeout(e, 380), addEventListener("pointerup", u), addEventListener("pointercancel", u);
		},
		children: /* @__PURE__ */ z.jsx(fv, { name: n > 0 ? "plus" : "minus" })
	});
	return /* @__PURE__ */ z.jsx("div", {
		ref: o,
		className: "ui-stepper",
		children: /* @__PURE__ */ z.jsx(sv, {
			radius: 24,
			children: /* @__PURE__ */ z.jsxs("div", {
				role: "group",
				"aria-label": e,
				className: "ui-stepper-row",
				children: [
					f(-1),
					/* @__PURE__ */ z.jsx("div", {
						role: "spinbutton",
						tabIndex: 0,
						"aria-label": e,
						"aria-valuenow": t,
						"aria-valuemin": r,
						"aria-valuemax": i,
						onKeyDown: (e) => {
							let t = {
								ArrowUp: 1,
								ArrowRight: 1,
								ArrowDown: -1,
								ArrowLeft: -1
							}[e.key];
							t && (e.preventDefault(), d(t));
						},
						children: /* @__PURE__ */ z.jsx(Ty, { text: String(t) })
					}),
					f(1)
				]
			})
		})
	});
}
// src/components/Fields.tsx
function s2({ value: e, onChange: t, placeholder: n = "Search", onSubmit: r, collapsed: i = !0 }) {
	let [a, o] = g.useState(!i), s = g.useRef(null), c = a || !!e, l = () => {
		t(""), i && o(!1);
	};
	return /* @__PURE__ */ z.jsxs(V.form, {
		role: "search",
		className: "ui-search",
		initial: !1,
		animate: { width: c ? "100%" : 50 },
		transition: {
			type: "spring",
			...U.morph
		},
		onSubmit: (t) => {
			t.preventDefault(), r?.(e);
		},
		children: [
			/* @__PURE__ */ z.jsx(ov, {
				radius: 25,
				glow: !0
			}),
			/* @__PURE__ */ z.jsx("button", {
				type: "button",
				"aria-label": n,
				"aria-expanded": c,
				onClick: () => {
					o(!0), s.current?.focus();
				},
				children: /* @__PURE__ */ z.jsx(fv, { name: "search" })
			}),
			/* @__PURE__ */ z.jsx("input", {
				ref: s,
				type: "search",
				enterKeyHint: "search",
				"aria-label": n,
				placeholder: n,
				tabIndex: c ? 0 : -1,
				"aria-hidden": !c || void 0,
				value: e,
				onChange: (e) => t(e.target.value),
				onFocus: () => o(!0),
				onBlur: () => i && o(!1),
				onKeyDown: (e) => {
					e.key === "Escape" && (e.preventDefault(), l());
				}
			}),
			/* @__PURE__ */ z.jsx(Sm, { children: e && /* @__PURE__ */ z.jsx(V.button, {
				type: "button",
				"aria-label": "Clear",
				initial: { scale: 0 },
				animate: { scale: 1 },
				exit: { scale: 0 },
				onPointerDown: (e) => e.preventDefault(),
				onClick: () => {
					t(""), s.current?.focus();
				},
				children: /* @__PURE__ */ z.jsx(fv, {
					name: "close",
					size: 16
				})
			}, "x") })
		]
	});
}
// src/components/Popover.tsx
function c2({ open: e, onClose: t, anchor: n, label: r, children: i, match: a, role: o = "dialog" }) {
	return /* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx(Sm, { children: e && /* @__PURE__ */ z.jsx(l2, {
		onClose: t,
		anchor: n,
		label: r,
		match: a,
		role: o,
		children: i
	}, "pane") }) });
}
function l2({ onClose: e, anchor: t, label: n, children: r, match: i, role: a }) {
	let o = g.useRef(null), s = g.useRef(null), c = g.useRef(e);
	c.current = e;
	let [l, u] = g.useState(null);
	return g.useLayoutEffect(() => {
		s.current?.showPopover?.();
		let e = () => {
			let [e, n] = [t.current?.getBoundingClientRect(), o.current];
			if (!e || !n) return;
			let [r, a] = [i ? e.width : n.offsetWidth, n.offsetHeight], s = e.bottom + 8 + a > innerHeight - 8 && e.top - 8 - a > 8;
			u({
				left: Math.max(8, Math.min(e.left, innerWidth - r - 8)),
				top: s ? e.top - 8 - a : Math.min(e.bottom + 8, Math.max(8, innerHeight - a - 8)),
				width: i ? e.width : void 0,
				up: s
			});
		};
		e();
		let n = (e) => {
			!K(e, o.current) && !K(e, t.current) && c.current();
		}, r = (e) => {
			e.key === "Escape" && (e.stopPropagation(), e.preventDefault(), c.current());
		}, a = new ResizeObserver(e);
		return a.observe(o.current), addEventListener("scroll", e, !0), addEventListener("resize", e), addEventListener("pointerdown", n, !0), addEventListener("keydown", r, !0), () => {
			a.disconnect(), removeEventListener("scroll", e, !0), removeEventListener("resize", e), removeEventListener("pointerdown", n, !0), removeEventListener("keydown", r, !0);
		};
	}, []), g.useEffect(() => {
		let e = (e) => o.current?.querySelector(e);
		return (e("[data-focus], [aria-selected=\"true\"]") ?? e("button, input, [tabindex=\"0\"]"))?.focus({ preventScroll: !0 }), () => {
			let e = document.activeElement, n = t.current?.getRootNode()?.host, r = q(t.current);
			(!e || e === document.body || o.current?.contains(e) || e === n && (!r || o.current?.contains(r))) && t.current?.focus({ preventScroll: !0 });
		};
	}, []), /* @__PURE__ */ z.jsx("div", {
		ref: s,
		popover: "manual",
		className: "ui-pop-layer",
		children: /* @__PURE__ */ z.jsx(V.div, {
			ref: o,
			role: a === "none" ? void 0 : a,
			"aria-label": n,
			className: "ui-pop",
			style: {
				left: l?.left,
				top: l?.top,
				width: l?.width,
				transformOrigin: l?.up ? "50% 100%" : "50% 0"
			},
			initial: {
				opacity: 0,
				scale: .92
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			exit: {
				opacity: 0,
				scale: .95,
				transition: { duration: .12 }
			},
			transition: {
				type: "spring",
				...U.glide
			},
			children: /* @__PURE__ */ z.jsx(av, { children: /* @__PURE__ */ z.jsx(sv, {
				radius: 24,
				dense: !0,
				className: "ui-pop-pane",
				children: r
			}) })
		})
	});
}
// src/components/Pickers.tsx
function u2({ label: e, value: t, onChange: n, options: r, disabled: i }) {
	let [a, o] = g.useState(!1), s = g.useRef(null), c = g.useRef(null), l = g.useRef({
		text: "",
		time: 0
	}), u = r.find((e) => e.value === t);
	return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [/* @__PURE__ */ z.jsx(d2, {
		ref: s,
		label: e,
		text: u?.label,
		icon: u?.icon,
		open: a,
		popup: "listbox",
		disabled: i,
		onPress: () => o(!a)
	}), /* @__PURE__ */ z.jsx(c2, {
		open: a,
		onClose: () => o(!1),
		anchor: s,
		label: e,
		match: !0,
		role: "listbox",
		children: /* @__PURE__ */ z.jsx("div", {
			ref: c,
			className: "ui-options",
			onKeyDown: (e) => {
				let t = [...c.current?.querySelectorAll("[role=option]") ?? []], n = t.indexOf(q(c.current)), i = {
					ArrowDown: Math.min(n + 1, t.length - 1),
					ArrowUp: Math.max(n - 1, 0),
					Home: 0,
					End: t.length - 1
				}[e.key];
				if (i !== void 0) t[i].focus();
				else if (e.key === "Tab") o(!1);
				else if (e.key.length === 1 && e.key !== " ") {
					l.current = {
						text: (e.timeStamp - l.current.time < 700 ? l.current.text : "") + e.key.toLowerCase(),
						time: e.timeStamp
					};
					let n = r.findIndex((e) => e.label.toLowerCase().startsWith(l.current.text));
					n >= 0 && t[n].focus();
					return;
				} else return;
				e.preventDefault();
			},
			children: r.map((e) => /* @__PURE__ */ z.jsxs("button", {
				type: "button",
				role: "option",
				tabIndex: -1,
				"aria-selected": e.value === t,
				onPointerEnter: (e) => e.currentTarget.focus({ preventScroll: !0 }),
				onClick: () => {
					n(e.value), o(!1);
				},
				children: [
					e.icon,
					/* @__PURE__ */ z.jsxs("span", { children: [e.label, e.detail && /* @__PURE__ */ z.jsx("small", { children: e.detail })] }),
					e.value === t && /* @__PURE__ */ z.jsx(pv, { size: 18 })
				]
			}, e.value))
		})
	})] });
}
function d2({ ref: e, label: t, text: n, icon: r, open: i, popup: a, disabled: o, onPress: s }) {
	return /* @__PURE__ */ z.jsxs("button", {
		ref: e,
		type: "button",
		className: "ui-field-box ui-field-button",
		"aria-haspopup": a,
		"aria-expanded": i,
		"aria-label": n ? `${t}, ${n}` : t,
		disabled: o,
		"data-off": o || void 0,
		onClick: s,
		children: [
			/* @__PURE__ */ z.jsx(ov, {
				radius: 18,
				glow: !0
			}),
			r && /* @__PURE__ */ z.jsx("span", {
				className: "ui-field-icon",
				children: r
			}),
			/* @__PURE__ */ z.jsxs("span", {
				className: "ui-field-text",
				"data-up": !!n || void 0,
				children: [/* @__PURE__ */ z.jsx("small", { children: t }), n && /* @__PURE__ */ z.jsx("span", { children: n })]
			}),
			/* @__PURE__ */ z.jsx(V.span, {
				className: "ui-field-end",
				animate: { rotate: i ? 180 : 0 },
				children: /* @__PURE__ */ z.jsx(fv, {
					name: "chevronDown",
					size: 18
				})
			})
		]
	});
}
// src/components/Overlays.tsx
function f2({ label: e, role: t, onClose: n, className: r = "", bare: i, children: a }) {
	let o = g.useRef(null);
	return g.useLayoutEffect(() => {
		let e = o.current;
		return e.open || e.showModal(), e.querySelector("[data-focus]")?.focus(), () => e.close();
	}, []), /* @__PURE__ */ z.jsxs("dialog", {
		ref: o,
		role: t,
		"aria-label": e,
		className: `ui-dialog ${r}`,
		onCancel: (e) => {
			e.preventDefault(), n();
		},
		children: [!i && /* @__PURE__ */ z.jsx(V.div, {
			className: "ui-scrim",
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: .2 },
			onClick: n
		}), /* @__PURE__ */ z.jsx(av, { children: a })]
	});
}
function p2({ open: e, onClose: t, title: n, message: r, confirmLabel: i, onConfirm: a, cancelLabel: o = "Cancel", tone: s = "accent" }) {
	let c = s === "danger";
	return /* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx(Sm, { children: e && /* @__PURE__ */ z.jsx(f2, {
		role: "alertdialog",
		label: n,
		onClose: t,
		className: "ui-center",
		children: /* @__PURE__ */ z.jsx(V.div, {
			className: "ui-alert",
			initial: {
				opacity: 0,
				scale: .82
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			exit: {
				opacity: 0,
				scale: .94,
				transition: { duration: .13 }
			},
			transition: {
				type: "spring",
				damping: 15,
				stiffness: 260,
				mass: .8
			},
			children: /* @__PURE__ */ z.jsxs(sv, {
				radius: 32,
				dense: !0,
				className: "ui-alert-pane",
				children: [
					/* @__PURE__ */ z.jsx("h2", { children: n }),
					r && /* @__PURE__ */ z.jsx("p", { children: r }),
					/* @__PURE__ */ z.jsxs("div", { children: [/* @__PURE__ */ z.jsx(ay, {
						label: o,
						"data-focus": c || void 0,
						onClick: t
					}), /* @__PURE__ */ z.jsx(ay, {
						label: i,
						tone: s,
						"data-focus": !c || void 0,
						onClick: () => {
							a(), t();
						}
					})] })
				]
			})
		})
	}, "dialog") }) });
}
function m2({ text: e, on: t = "hover", children: n }) {
	let r = g.useId(), i = g.useRef(null), a = g.useRef(0), [o, s] = g.useState(!1), c = (e, t) => {
		clearTimeout(a.current), a.current = window.setTimeout(() => s(e), t);
	};
	return g.useEffect(() => () => clearTimeout(a.current), []), g.useEffect(() => {
		if (!o) return;
		let e = (e) => e.key === "Escape" && s(!1), t = (e) => !K(e, i.current) && s(!1), n = () => s(!1);
		return addEventListener("keydown", e), addEventListener("pointerdown", t), addEventListener("scroll", n, !0), () => {
			removeEventListener("keydown", e), removeEventListener("pointerdown", t), removeEventListener("scroll", n, !0);
		};
	}, [o]), /* @__PURE__ */ z.jsxs("span", {
		ref: i,
		className: "ui-tooltip",
		onPointerEnter: (e) => e.pointerType === "mouse" && c(!0, 350),
		onPointerLeave: (e) => e.pointerType === "mouse" && c(!1, 120),
		onFocus: (e) => e.target.matches(":focus-visible") && s(!0),
		onBlur: () => s(!1),
		onClick: () => {
			clearTimeout(a.current), s(t === "press" && !o);
		},
		children: [
			g.cloneElement(n, {
				"aria-describedby": r,
				title: void 0
			}),
			/* @__PURE__ */ z.jsx("span", {
				id: r,
				hidden: !0,
				children: e
			}),
			/* @__PURE__ */ z.jsx(ry, { children: /* @__PURE__ */ z.jsx(Sm, { children: o && /* @__PURE__ */ z.jsx(h2, {
				text: e,
				anchor: () => i.current?.firstElementChild
			}, "tip") }) })
		]
	});
}
function h2({ text: e, anchor: t }) {
	let n = g.useRef(null), r = g.useRef(null), [i, a] = g.useState(null);
	return g.useLayoutEffect(() => {
		n.current?.showPopover?.();
		let e = t()?.getBoundingClientRect();
		if (!e || !r.current) return;
		let { offsetWidth: i, offsetHeight: o } = r.current, s = e.left + e.width / 2, c = tv(s - i / 2, 12, Math.max(12, innerWidth - i - 12)), l = e.top - o - 12 > 0;
		a({
			left: c,
			top: l ? e.top - o - 10 : e.bottom + 10,
			point: tv(s - c, 18, Math.max(18, i - 18)),
			above: l
		});
	}, []), /* @__PURE__ */ z.jsx("div", {
		ref: n,
		popover: "manual",
		className: "ui-pop-layer",
		"aria-hidden": !0,
		children: /* @__PURE__ */ z.jsx(V.div, {
			ref: r,
			className: "ui-hint",
			"data-above": i?.above || void 0,
			style: {
				left: i?.left,
				top: i?.top,
				"--point": `${i?.point ?? 0}px`,
				transformOrigin: `${i?.point ?? 0}px ${i?.above ? "100%" : "0"}`
			},
			initial: {
				opacity: 0,
				scale: .6
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			exit: {
				opacity: 0,
				transition: { duration: .12 }
			},
			transition: {
				type: "spring",
				damping: 14,
				stiffness: 300,
				mass: .6
			},
			children: e
		})
	});
}
// src/components/Status.tsx
function g2({ title: e, message: t, tone: n = "accent", open: r = !0, action: i, onDismiss: a }) {
	return /* @__PURE__ */ z.jsx(Sm, {
		initial: !1,
		children: r && /* @__PURE__ */ z.jsx(V.div, {
			className: "ui-banner",
			initial: {
				height: 0,
				opacity: 0,
				scale: .95
			},
			animate: {
				height: "auto",
				opacity: 1,
				scale: 1
			},
			exit: {
				height: 0,
				opacity: 0,
				scale: .95
			},
			transition: {
				type: "spring",
				...U.sheet
			},
			children: /* @__PURE__ */ z.jsx(sv, {
				radius: 24,
				className: "ui-banner-pane",
				children: /* @__PURE__ */ z.jsxs("div", {
					role: n === "danger" ? "alert" : "status",
					children: [
						/* @__PURE__ */ z.jsx("i", {
							"data-tone": n,
							children: n === "success" ? /* @__PURE__ */ z.jsx(pv, { size: 18 }) : n === "accent" ? /* @__PURE__ */ z.jsx(vv, {}) : /* @__PURE__ */ z.jsx(_v, {})
						}),
						/* @__PURE__ */ z.jsxs("div", { children: [
							/* @__PURE__ */ z.jsx("strong", { children: e }),
							t && /* @__PURE__ */ z.jsx("p", { children: t }),
							i && /* @__PURE__ */ z.jsx("button", {
								type: "button",
								className: "ui-banner-action",
								onClick: i.onPress,
								children: i.label
							})
						] }),
						a && /* @__PURE__ */ z.jsx("button", {
							type: "button",
							className: "ui-banner-close",
							"aria-label": "Dismiss",
							onClick: a,
							children: /* @__PURE__ */ z.jsx(hv, {})
						})
					]
				})
			})
		}, "banner")
	});
}
function _2({ value: e, label: t, height: n = 10 }) {
	let r = e === void 0 ? void 0 : tv(e, 0, 1);
	return /* @__PURE__ */ z.jsx("div", {
		role: "progressbar",
		"aria-label": t,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": r === void 0 ? void 0 : Math.round(r * 100),
		"data-endless": r === void 0 || void 0,
		className: "ui-progress",
		style: {
			height: n,
			"--p": r
		},
		children: /* @__PURE__ */ z.jsx("i", {})
	});
}
// src/components/People.tsx
var v2 = (e) => e.trim().split(/\s+/).map((e) => [...e][0]).filter((e, t, n) => t === 0 || t === n.length - 1).join("").toUpperCase(), y2 = (e) => [...e].reduce((e, t) => e * 31 + (t.codePointAt(0) ?? 0) >>> 0, 7) % 6;
function b2({ name: e, src: t, size: n = 44, online: r, hue: i }) {
	let [a, o] = g.useState(), s = i ?? y2(e);
	return /* @__PURE__ */ z.jsxs("span", {
		role: "img",
		"aria-label": r ? `${e}, online` : e,
		className: "ui-avatar",
		style: {
			width: n,
			fontSize: Math.max(12, n * .36),
			background: `var(--ui-series-${s})`,
			color: `var(--ui-on-series-${s})`
		},
		children: [t && t !== a ? /* @__PURE__ */ z.jsx("img", {
			src: t,
			alt: "",
			onError: () => o(t)
		}) : v2(e), r && /* @__PURE__ */ z.jsx("i", {})]
	});
}
var x2 = {
	accent: "circleInfo",
	success: "check",
	warning: "triangleAlert",
	danger: "circleAlert"
};
function S2({ label: e, tone: t, icon: n }) {
	return /* @__PURE__ */ z.jsxs("span", {
		className: "ui-tag",
		"data-ink": t,
		children: [n ?? (t && /* @__PURE__ */ z.jsx(fv, {
			name: x2[t],
			size: 14,
			strokeWidth: 2.4
		})), e]
	});
}
function C2({ value: e, onChange: t, max: n = 5, size: r = t ? 30 : 18, label: i = "Rating" }) {
	let a = g.useId(), [o, s] = g.useState(0), c = Array.from({ length: n }, (e, t) => t + 1), l = (e) => /* @__PURE__ */ z.jsxs("span", {
		className: "ui-star",
		style: {
			width: r,
			height: r
		},
		children: [/* @__PURE__ */ z.jsx(fv, {
			name: "star",
			size: r,
			strokeWidth: 1.6
		}), /* @__PURE__ */ z.jsx("span", {
			style: { width: `${Math.min(1, Math.max(0, e)) * 100}%` },
			children: /* @__PURE__ */ z.jsx(fv, {
				name: "star",
				size: r,
				strokeWidth: 1.6,
				filled: !0
			})
		})]
	});
	return t ? /* @__PURE__ */ z.jsx("span", {
		role: "radiogroup",
		"aria-label": i,
		className: "ui-stars",
		"data-live": !0,
		onPointerLeave: () => s(0),
		children: c.map((r) => /* @__PURE__ */ z.jsxs("label", {
			onPointerEnter: (e) => e.pointerType === "mouse" && s(r),
			children: [/* @__PURE__ */ z.jsx("input", {
				type: "radio",
				name: a,
				"aria-label": `${r} of ${n} stars`,
				checked: e === r,
				onChange: () => t(r)
			}), /* @__PURE__ */ z.jsx(V.span, {
				initial: e >= r && { scale: .6 },
				animate: { scale: 1 },
				transition: {
					type: "spring",
					...U.release,
					delay: r * .03
				},
				children: l(+((o || e) >= r))
			}, String(e >= r))]
		}, r))
	}) : /* @__PURE__ */ z.jsx("span", {
		role: "img",
		"aria-label": `${e} of ${n} stars`,
		className: "ui-stars",
		children: c.map((t) => /* @__PURE__ */ z.jsx("span", { children: l(e - t + 1) }, t))
	});
}
// src/components/Charts.tsx
function w2() {
	let [e, t] = g.useState(!1);
	return g.useEffect(() => {
		let e = requestAnimationFrame(() => t(!0));
		return () => cancelAnimationFrame(e);
	}, []), e;
}
function T2({ series: e, labels: t, label: n, stacked: r, height: i = 180, format: a = _y, goal: o }) {
	let s = ny().feel === "pixel", c = w2(), l = r ? t.map((t, n) => e.reduce((e, t) => e + t.data[n], 0)) : e.flatMap((e) => e.data);
	return /* @__PURE__ */ z.jsxs("figure", {
		className: "ui-chart",
		children: [/* @__PURE__ */ z.jsx(by, { names: e.map((e) => e.name) }), /* @__PURE__ */ z.jsx(Sy, {
			bands: !0,
			series: e,
			labels: t,
			label: n,
			height: i,
			format: a,
			goal: o,
			ticks: gy(0, Math.max(...l, o?.value ?? 0)),
			children: ({ x: n, y: i, band: a, index: o }) => {
				let l = Math.max(2, r ? Math.min(24, a * .62) : Math.min(24, a * .72 / e.length - 2));
				return t.map((a, u) => {
					let d = 0;
					return /* @__PURE__ */ z.jsx("g", {
						style: {
							opacity: o !== null && o !== u ? .4 : 1,
							transition: "opacity 0.15s"
						},
						children: e.map((a, o) => {
							let f = Math.max(0, a.data[u]), p = r ? d : 0;
							d += f;
							let m = i(p + f), h = Math.max(0, i(p) - m - (r && o ? 2 : 0)), g = !r || o === e.length - 1 ? Math.min(s ? 0 : 4, l / 2, h) : 0, _ = r ? n(u) - l / 2 : n(u) - (e.length * (l + 2) - 2) / 2 + o * (l + 2);
							return /* @__PURE__ */ z.jsx("path", {
								fill: yy(o),
								className: "ui-column",
								d: `M${_} ${m + h}V${m + g}Q${_} ${m} ${_ + g} ${m}H${_ + l - g}Q${_ + l} ${m} ${_ + l} ${m + g}V${m + h}Z`,
								style: {
									transformOrigin: `0 ${i(0)}px`,
									transform: c ? void 0 : "scaleY(0)",
									transitionDelay: `${u / t.length * .25}s`
								}
							}, a.name);
						})
					}, `${a}${u}`);
				});
			}
		})]
	});
}
function E2({ size: e, r: t, width: n, stroke: r, from: i = 0, share: a, gap: o = 0, turn: s = -90, ...c }) {
	let l = 2 * Math.PI * t, { round: u, delay: d, className: f } = c;
	return /* @__PURE__ */ z.jsx("circle", {
		cx: e / 2,
		cy: e / 2,
		r: t,
		fill: "none",
		stroke: r,
		strokeWidth: n,
		strokeLinecap: u ? "round" : void 0,
		strokeDasharray: `${Math.max(.01, a * l - o)} ${l}`,
		transform: `rotate(${s + i * 360} ${e / 2} ${e / 2})`,
		className: `ui-arc ${f ?? ""}`,
		style: { transitionDelay: d ? `${d}s` : void 0 }
	});
}
function e4({ parts: e, format: t = _y, total: n = "Total", size: r = 148 }) {
	let i = w2(), a = e.length > 6 ? [...e.slice(0, 5), {
		name: "Other",
		value: e.slice(5).reduce((e, t) => e + t.value, 0)
	}] : e, o = a.reduce((e, t) => e + t.value, 0), s = function(e) {
		let t = e.reduce((e, t) => e + t, 0);
		if (t <= 0) return e.map(() => 0);
		let n = e.map((e) => e / t * 100), r = n.map(Math.floor), i = n.map((e, t) => [e - r[t], t]).sort((e, t) => t[0] - e[0]);
		for (let e = 100 - r.reduce((e, t) => e + t, 0), t = 0; t < e; t++) r[i[t][1]]++;
		return r;
	}(a.map((e) => e.value)), [c, l] = g.useState(null), [u, d] = g.useState(null), f = u ?? c, p = 0;
	return /* @__PURE__ */ z.jsxs("div", {
		className: "ui-donut",
		children: [/* @__PURE__ */ z.jsxs("div", {
			style: {
				width: r,
				height: r
			},
			children: [/* @__PURE__ */ z.jsx("svg", {
				width: r,
				height: r,
				"aria-hidden": !0,
				children: a.map((e, t) => {
					let n = o > 0 ? e.value / o : 0, a = p;
					return p += n, /* @__PURE__ */ z.jsx(E2, {
						size: r,
						r: (r - 24) / 2,
						width: f === t ? 22 : 16,
						stroke: yy(t),
						from: a,
						share: i ? n : 0,
						gap: 2,
						delay: i && f === null ? t * .08 : 0
					}, e.name);
				})
			}), /* @__PURE__ */ z.jsxs("span", { children: [/* @__PURE__ */ z.jsx("b", { children: f === null ? t(o) : `${s[f]}%` }), /* @__PURE__ */ z.jsx("small", { children: f === null ? n : a[f].name })] }, f ?? "all")]
		}), /* @__PURE__ */ z.jsx("div", {
			onPointerLeave: () => d(null),
			children: a.map((e, n) => /* @__PURE__ */ z.jsxs("button", {
				type: "button",
				"aria-pressed": c === n,
				"aria-label": `${e.name}, ${t(e.value)}, ${s[n]} percent`,
				"data-on": f === n || void 0,
				onPointerEnter: (e) => e.pointerType === "mouse" && d(n),
				onClick: () => l(c === n ? null : n),
				children: [
					/* @__PURE__ */ z.jsx("i", { style: { background: yy(n) } }),
					/* @__PURE__ */ z.jsx("span", { children: e.name }),
					/* @__PURE__ */ z.jsx("small", { children: t(e.value) })
				]
			}, e.name))
		})]
	});
}
// src/components/DataGrid.tsx
var t4 = 44, n4 = () => /* @__PURE__ */ z.jsxs("svg", {
	width: "16",
	height: "16",
	viewBox: "0 0 24 24",
	"aria-hidden": !0,
	children: [/* @__PURE__ */ z.jsx("path", { d: "M5 12.5l4.6 4.6L19 7.5" }), /* @__PURE__ */ z.jsx("path", { d: "M6 12h12" })]
});
function r4({ label: e, rows: t, columns: n, rowKey: r, height: i = 400, selected: a, onSelectedChange: o, onOpen: s }) {
	let c = g.useId(), l = g.useRef(null), [u, d] = g.useState(0), [f, p] = g.useState(null), [m, h] = g.useState({}), [_, v] = g.useState({
		row: 0,
		col: 0
	}), y = g.useRef(null), b = g.useRef(null), x = !!a && !!o, S = g.useMemo(() => {
		let e = n.find((e) => e.key === f?.key);
		if (!e || !f) return t;
		let r = f.down ? -1 : 1;
		return [...t].sort((t, n) => {
			let [i, a] = [e.value(t), e.value(n)];
			return r * (typeof i == "number" && typeof a == "number" ? i - a : String(i).localeCompare(String(a), void 0, { numeric: !0 }));
		});
	}, [
		t,
		n,
		f
	]), C = (e) => m[e.key] ?? e.width ?? 140, w = [x && "48px", ...n.map((e, t) => t === n.length - 1 ? `minmax(${C(e)}px, 1fr)` : `${C(e)}px`)].filter(Boolean).join(" "), T = (x ? 48 : 0) + n.reduce((e, t) => e + C(t), 0), E = Math.max(0, Math.floor(u / t4) - 6), ee = S.slice(E, E + Math.ceil(i / t4) + 12);
	g.useEffect(() => v((e) => ({
		...e,
		row: tv(e.row, 0, Math.max(0, t.length - 1))
	})), [t.length]);
	let te = (e, t) => {
		let r = l.current, i = e * t4;
		i < r.scrollTop ? r.scrollTop = i : i + t4 > r.scrollTop + r.clientHeight - t4 && (r.scrollTop = i + 88 - r.clientHeight);
		let a = (x ? 48 : 0) + n.slice(0, t).reduce((e, t) => e + C(t), 0);
		a < r.scrollLeft ? r.scrollLeft = a : a + C(n[t]) > r.scrollLeft + r.clientWidth && (r.scrollLeft = a + C(n[t]) - r.clientWidth);
	}, ne = (e, t) => {
		if (!x) return;
		let n = new Set(a), i = !n.has(r(S[e])), [s, c] = t && y.current !== null ? [Math.min(y.current, e), Math.max(y.current, e)] : [e, e];
		for (let e = s; e <= c; e++) i || t ? n.add(r(S[e])) : n.delete(r(S[e]));
		y.current = e, o(n);
	};
	return /* @__PURE__ */ z.jsx(sv, {
		radius: 24,
		className: "ui-data",
		children: /* @__PURE__ */ z.jsxs("div", {
			ref: l,
			role: "grid",
			tabIndex: 0,
			"aria-label": e,
			"aria-rowcount": t.length + 1,
			"aria-colcount": n.length,
			"aria-multiselectable": x || void 0,
			"aria-activedescendant": S.length ? `${c}-${_.row}-${_.col}` : void 0,
			style: { height: i },
			onScroll: (e) => d(e.currentTarget.scrollTop),
			onKeyDown: (e) => {
				if (e.target !== e.currentTarget) return;
				let c = Math.floor(i / t4) - 2, l = S.length - 1, u = e.metaKey || e.ctrlKey, d = {
					ArrowDown: { row: u ? l : _.row + 1 },
					ArrowUp: { row: u ? 0 : _.row - 1 },
					ArrowRight: { col: _.col + 1 },
					ArrowLeft: { col: _.col - 1 },
					PageDown: { row: _.row + c },
					PageUp: { row: _.row - c },
					Home: u ? {
						row: 0,
						col: 0
					} : { col: 0 },
					End: u ? {
						row: l,
						col: n.length - 1
					} : { col: n.length - 1 }
				}[e.key];
				if (d) {
					let t = {
						row: tv(d.row ?? _.row, 0, l),
						col: tv(d.col ?? _.col, 0, n.length - 1)
					};
					v(t), te(t.row, t.col), e.shiftKey && d.row !== void 0 && ne(t.row, !0);
				} else if (e.key === " ") ne(_.row, e.shiftKey);
				else if (e.key === "Enter" && S[_.row]) s?.(S[_.row]);
				else if (e.key === "a" && u && x) o(new Set(a.size === t.length ? [] : t.map(r)));
				else return;
				e.preventDefault();
			},
			children: [/* @__PURE__ */ z.jsxs("div", {
				role: "row",
				"aria-rowindex": 1,
				className: "ui-data-head",
				style: {
					gridTemplateColumns: w,
					minWidth: T
				},
				children: [x && /* @__PURE__ */ z.jsx("span", {
					role: "columnheader",
					children: /* @__PURE__ */ z.jsx("button", {
						type: "button",
						role: "checkbox",
						"aria-label": "Select all",
						"aria-checked": a.size ? a.size === t.length || "mixed" : !1,
						className: "ui-tick",
						onClick: () => o(new Set(a.size === t.length ? [] : t.map(r))),
						children: /* @__PURE__ */ z.jsx(n4, {})
					})
				}), n.map((e) => /* @__PURE__ */ z.jsxs("span", {
					role: "columnheader",
					"aria-sort": f?.key === e.key ? f.down ? "descending" : "ascending" : "none",
					"data-end": e.align === "end" || void 0,
					children: [/* @__PURE__ */ z.jsxs("button", {
						type: "button",
						onClick: () => p(f?.key === e.key ? f.down ? null : {
							key: e.key,
							down: !0
						} : {
							key: e.key,
							down: !1
						}),
						children: [e.label, /* @__PURE__ */ z.jsx("span", {
							className: "ui-data-sort",
							"data-on": f?.key === e.key || void 0,
							"data-down": f?.key === e.key && f.down || void 0,
							children: /* @__PURE__ */ z.jsx(fv, {
								name: "up",
								size: 14
							})
						})]
					}), /* @__PURE__ */ z.jsx("i", {
						role: "separator",
						"aria-orientation": "vertical",
						"aria-label": `Width of ${e.label}`,
						"aria-valuenow": C(e),
						tabIndex: 0,
						onPointerDown: (t) => {
							t.currentTarget.setPointerCapture(t.pointerId), b.current = {
								key: e.key,
								x: t.clientX,
								from: t.currentTarget.parentElement.offsetWidth
							};
						},
						onPointerMove: (e) => {
							let t = b.current;
							t && h((n) => ({
								...n,
								[t.key]: tv(t.from + e.clientX - t.x, 64, 640)
							}));
						},
						onPointerUp: () => b.current = null,
						onPointerCancel: () => b.current = null,
						onDoubleClick: () => h(({ [e.key]: t, ...n }) => n),
						onKeyDown: (t) => {
							let n = {
								ArrowLeft: -16,
								ArrowRight: 16
							}[t.key];
							n && (t.preventDefault(), h((t) => ({
								...t,
								[e.key]: tv(C(e) + n, 64, 640)
							})));
						}
					})]
				}, e.key))]
			}), /* @__PURE__ */ z.jsx("div", {
				role: "rowgroup",
				style: {
					height: S.length * t4,
					minWidth: T
				},
				className: "ui-data-body",
				children: ee.map((e, t) => {
					let i = E + t, o = r(e), l = a?.has(o);
					return /* @__PURE__ */ z.jsxs("div", {
						role: "row",
						"aria-rowindex": i + 2,
						"aria-selected": x ? !!l : void 0,
						"data-odd": i % 2 == 1 || void 0,
						style: {
							transform: `translateY(${i * t4}px)`,
							gridTemplateColumns: w
						},
						onDoubleClick: () => s?.(e),
						children: [x && /* @__PURE__ */ z.jsx("span", {
							role: "gridcell",
							onMouseDown: (e) => e.shiftKey && e.preventDefault(),
							onClick: (e) => {
								v({
									row: i,
									col: 0
								}), ne(i, e.shiftKey);
							},
							children: /* @__PURE__ */ z.jsx("span", {
								role: "checkbox",
								"aria-label": `Select row ${i + 1}`,
								"aria-checked": !!l,
								className: "ui-tick",
								children: /* @__PURE__ */ z.jsx(n4, {})
							})
						}), n.map((t, n) => /* @__PURE__ */ z.jsx("span", {
							id: `${c}-${i}-${n}`,
							role: "gridcell",
							"data-end": t.align === "end" || void 0,
							"data-at": _.row === i && _.col === n || void 0,
							onPointerDown: () => v({
								row: i,
								col: n
							}),
							children: t.cell?.(e) ?? t.value(e)
						}, t.key))]
					}, o);
				})
			})]
		})
	});
}
// ../../node_modules/scheduler/cjs/scheduler.production.js
var i4 = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, te());
			else {
				var t = n(l);
				t !== null && ie(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function ee() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ie(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? te() : S = !1;
			}
		}
	}
	var te;
	if (typeof y == "function") te = function() {
		y(ee);
	};
	else if (typeof MessageChannel < "u") {
		var ne = new MessageChannel(), re = ne.port2;
		ne.port1.onmessage = ee, te = function() {
			re.postMessage(null);
		};
	} else te = function() {
		_(ee, 0);
	};
	function ie(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ie(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, te()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// ../../node_modules/scheduler/index.js
a4 = /* @__PURE__ */ e(((e, t) => {
	t.exports = i4();
})), 
// ../../node_modules/react-dom/cjs/react-dom-client.production.js
o4 = /* @__PURE__ */ e(((e) => {
	var t = a4(), n = d(), r = p();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = l(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function u(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && u(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function f(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = f(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function x(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function S(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function C(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), ae = Symbol.for("react.context"), oe = Symbol.for("react.forward_ref"), se = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), ue = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), pe = Symbol.for("react.memo_cache_sentinel"), me = Symbol.for("react.view_transition"), he = Symbol.for("react.recoverable"), ge = Symbol.iterator;
	function _e(e) {
		return typeof e != "object" || !e ? null : typeof (e = ge && e[ge] || e["@@iterator"]) == "function" ? e : null;
	}
	var ve = Symbol.for("react.client.reference");
	function ye(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ve ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case te: return "Fragment";
			case re: return "Profiler";
			case ne: return "StrictMode";
			case se: return "Suspense";
			case ce: return "SuspenseList";
			case de: return "Activity";
			case me: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ee: return "Portal";
			case ae: return e.displayName || "Context";
			case ie: return (e._context.displayName || "Context") + ".Consumer";
			case oe:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case le: return (t = e.displayName || null) === null ? ye(e.type) || "Memo" : t;
			case ue:
				t = e._payload, e = e._init;
				try {
					return ye(e(t));
				} catch {}
		}
		return null;
	}
	var be = Array.isArray, D = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xe = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Se = [], Ce = -1;
	function we(e) {
		return { current: e };
	}
	function Te(e) {
		0 > Ce || (e.current = Se[Ce], Se[Ce] = null, Ce--);
	}
	function k(e, t) {
		Ce++, Se[Ce] = e.current, e.current = t;
	}
	var Ee = we(null), et = we(null), tt = we(null), nt = we(null);
	function A(e, t) {
		switch (k(tt, t), k(et, e), k(Ee, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Te(Ee), k(Ee, e);
	}
	function rt() {
		Te(Ee), Te(et), Te(tt);
	}
	function it(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, k(nt, e)), t = Ee.current;
		var n = _6(t, e.type);
		t !== n && (k(et, e), k(Ee, n));
	}
	function at(e) {
		et.current === e && (Te(Ee), Te(et)), nt.current === e && (Te(nt), Cx._currentValue = xe);
	}
	var ot, st;
	function ct(e) {
		if (ot === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ot = t && t[1] || "", st = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ot + e + st;
	}
	var lt = !1;
	function ut(e, t) {
		if (!e || lt) return "";
		lt = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			lt = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ct(n) : "";
	}
	function dt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ct(e.type);
			case 16: return ct("Lazy");
			case 13: return e.child !== t && t !== null ? ct("Suspense Fallback") : ct("Suspense");
			case 19: return ct("SuspenseList");
			case 0:
			case 15: return ut(e.type, !1);
			case 11: return ut(e.type.render, !1);
			case 1: return ut(e.type, !0);
			case 31: return ct("Activity");
			case 30: return ct("ViewTransition");
			default: return "";
		}
	}
	function ft(e) {
		try {
			var t = "", n = null;
			do
				t += dt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var pt = Object.prototype.hasOwnProperty, mt = t.unstable_scheduleCallback, ht = t.unstable_cancelCallback, gt = t.unstable_shouldYield, _t = t.unstable_requestPaint, vt = t.unstable_now, yt = t.unstable_getCurrentPriorityLevel, bt = t.unstable_ImmediatePriority, xt = t.unstable_UserBlockingPriority, St = t.unstable_NormalPriority, Ct = t.unstable_LowPriority, wt = t.unstable_IdlePriority, Tt = t.log, Et = t.unstable_setDisableYieldValue, en = null, tn = null;
	function j(e) {
		if (typeof Tt == "function" && Et(e), tn && typeof tn.setStrictMode == "function") try {
			tn.setStrictMode(en, e);
		} catch {}
	}
	var nn = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (rn(e) / an | 0) | 0;
	}, rn = Math.log, an = Math.LN2, on = 256, sn = 262144, cn = 4194304;
	function ln(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function un(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = ln(n)) : i = ln(o) : i = ln(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = ln(n)) : i = ln(o) : i = ln(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function dn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function fn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - nn(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function pn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function mn() {
		var e = cn;
		return !((cn <<= 1) & 62914560) && (cn = 4194304), e;
	}
	function hn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function gn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function _n(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - nn(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function vn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - nn(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function yn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : bn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function bn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function xn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function M() {
		var e = O.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function Sn(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var Cn = Math.random().toString(36).slice(2), wn = "__reactFiber$" + Cn, Tn = "__reactProps$" + Cn, En = "__reactContainer$" + Cn, er = "__reactEvents$" + Cn, tr = "__reactListeners$" + Cn, nr = "__reactHandles$" + Cn, rr = "__reactResources$" + Cn, ir = "__reactMarker$" + Cn, ar = "__reactLoad$" + Cn;
	function or(e) {
		delete e[wn], delete e[Tn], delete e[tr], delete e[nr];
	}
	function sr(e) {
		var t;
		if (t = e[wn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[En] || n[wn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[wn]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function cr(e) {
		if (e = e[wn] || e[En]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function lr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function ur(e) {
		var t = e[rr];
		return t ||= e[rr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function dr(e) {
		e[ir] = !0;
	}
	function N(e) {
		e[ar] = void 0;
	}
	var fr = /* @__PURE__ */ new Set(), pr = {};
	function mr(e, t) {
		hr(e, t), hr(e + "Capture", t);
	}
	function hr(e, t) {
		for (pr[e] = t, e = 0; e < t.length; e++) fr.add(t[e]);
	}
	var gr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), _r = {}, vr = {}, P = !1;
	function yr() {
		var e = P;
		return P = !1, e;
	}
	function br(e, t, n) {
		if (pt.call(vr, t) || !pt.call(_r, t) && (gr.test(t) ? vr[t] = !0 : (_r[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function xr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Sr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Cr(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function wr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Tr(e) {
		if (!e._valueTracker) {
			var t = wr(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function Er(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = wr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ei = /[\n"\\]/g;
	function ti(e) {
		return e.replace(ei, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ni(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Cr(t)) : e.value !== "" + Cr(t) && (e.value = "" + Cr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ii(e, Cr(n)) : o === "number" && e.value == t ? ii(e, Cr(e.value)) : ii(e, Cr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Cr(s) : e.removeAttribute("name");
	}
	function ri(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Tr(e);
				return;
			}
			n = n == null ? "" : "" + Cr(n), t = t == null ? n : "" + Cr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Tr(e);
	}
	function ii(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ai(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Cr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function oi(e, t, n) {
		t != null && ((t = "" + Cr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Cr(n);
	}
	function si(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (be(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = Cr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), Tr(e);
	}
	function ci(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var li = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ui(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || li.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function di(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", P = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ui(e, a, r), P = !0);
		} else for (var o in t) t.hasOwnProperty(o) && ui(e, o, t[o]);
	}
	function fi(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var pi = /* @__PURE__ */ new Map([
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
		["maskType", "mask-type"],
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
		["xHeight", "x-height"]
	]), mi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function hi(e) {
		return mi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function gi() {}
	var _i = null;
	function vi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var yi = null, bi = null;
	function xi(e) {
		var t = cr(e);
		if (t && (e = t.stateNode)) {
			var n = e[Tn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ni(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ti("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Tn] || null;
								if (!a) throw Error(i(90));
								ni(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && Er(r);
					}
					break;
				case "textarea":
					oi(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ai(e, !!n.multiple, t, !1);
			}
		}
	}
	var Si = !1;
	function Ci(e, t, n) {
		if (Si) return e(t, n);
		Si = !0;
		try {
			return e(t);
		} finally {
			if (Si = !1, (yi !== null || bi !== null) && (T2(), yi && (t = yi, e = bi, bi = yi = null, xi(t), e))) for (t = 0; t < e.length; t++) xi(e[t]);
		}
	}
	function wi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Tn] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Ti = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Ei = !1;
	if (Ti) try {
		var ea = {};
		Object.defineProperty(ea, "passive", { get: function() {
			Ei = !0;
		} }), window.addEventListener("test", ea, ea), window.removeEventListener("test", ea, ea);
	} catch {
		Ei = !1;
	}
	var ta = null, na = null, ra = null;
	function ia() {
		if (ra) return ra;
		var e, t = na, n = t.length, r, i = "value" in ta ? ta.value : ta.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ra = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function aa(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function oa() {
		return !0;
	}
	function sa() {
		return !1;
	}
	function ca(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? oa : sa, this.isPropagationStopped = sa, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = oa);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = oa);
			},
			persist: function() {},
			isPersistent: oa
		}), t;
	}
	var la = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ua = ca(la), da = w({}, la, {
		view: 0,
		detail: 0
	}), fa = ca(da), pa, ma, ha, ga = w({}, da, {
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
		getModifierState: eo,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ha && (ha && e.type === "mousemove" ? (pa = e.screenX - ha.screenX, ma = e.screenY - ha.screenY) : ma = pa = 0, ha = e), pa);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ma;
		}
	}), _a = ca(ga), va = ca(w({}, ga, { dataTransfer: 0 })), ya = ca(w({}, da, { relatedTarget: 0 })), ba = ca(w({}, la, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), xa = ca(w({}, la, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Sa = ca(w({}, la, { data: 0 })), Ca = {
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
		MozPrintableKey: "Unidentified"
	}, wa = {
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
		224: "Meta"
	}, Ta = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Ea(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Ta[e]) ? !!t[e] : !1;
	}
	function eo() {
		return Ea;
	}
	var to = ca(w({}, da, {
		key: function(e) {
			if (e.key) {
				var t = Ca[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = aa(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? wa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: eo,
		charCode: function(e) {
			return e.type === "keypress" ? aa(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? aa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), no = ca(w({}, ga, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), ro = ca(w({}, la, { submitter: 0 })), io = ca(w({}, da, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: eo
	})), ao = ca(w({}, la, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), oo = ca(w({}, ga, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), so = ca(w({}, la, {
		newState: 0,
		oldState: 0,
		source: 0
	})), co = [
		9,
		13,
		27,
		32
	], lo = Ti && "CompositionEvent" in window, uo = null;
	Ti && "documentMode" in document && (uo = document.documentMode);
	var fo = Ti && "TextEvent" in window && !uo, po = Ti && (!lo || uo && 8 < uo && 11 >= uo), mo = " ", ho = !1;
	function go(e, t) {
		switch (e) {
			case "keyup": return co.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function _o(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var vo = !1, yo = {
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
		week: !0
	};
	function bo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!yo[e.type] : t === "textarea";
	}
	function xo(e, t, n, r) {
		yi ? bi ? bi.push(r) : bi = [r] : yi = r, t = t6(t, "onChange"), 0 < t.length && (n = new ua("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var So = null, Co = null;
	function wo(e) {
		x3(e, 0);
	}
	function To(e) {
		if (Er(lr(e))) return e;
	}
	function Eo(e, t) {
		if (e === "change") return t;
	}
	var es = !1;
	if (Ti) {
		var ts;
		if (Ti) {
			var ns = "oninput" in document;
			if (!ns) {
				var rs = document.createElement("div");
				rs.setAttribute("oninput", "return;"), ns = typeof rs.oninput == "function";
			}
			ts = ns;
		} else ts = !1;
		es = ts && (!document.documentMode || 9 < document.documentMode);
	}
	function is() {
		So && (So.detachEvent("onpropertychange", as), Co = So = null);
	}
	function as(e) {
		if (e.propertyName === "value" && To(Co)) {
			var t = [];
			xo(t, Co, e, vi(e)), Ci(wo, t);
		}
	}
	function os(e, t, n) {
		e === "focusin" ? (is(), So = t, Co = n, So.attachEvent("onpropertychange", as)) : e === "focusout" && is();
	}
	function ss(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return To(Co);
	}
	function cs(e, t) {
		if (e === "click") return To(t);
	}
	function ls(e, t) {
		if (e === "input" || e === "change") return To(t);
	}
	var us = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ds(e, t) {
		if (us(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!pt.call(t, i) || !us(e[i], t[i])) return !1;
		}
		return !0;
	}
	function fs(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ps(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ms(e, t) {
		var n = ps(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = ps(n);
		}
	}
	function hs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function gs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = fs(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = fs(e.document);
		}
		return t;
	}
	function _s(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var vs = Ti && "documentMode" in document && 11 >= document.documentMode, ys = null, bs = null, xs = null, Ss = !1;
	function Cs(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Ss || ys == null || ys !== fs(r) || (r = ys, "selectionStart" in r && _s(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), xs && ds(xs, r) || (xs = r, r = t6(bs, "onSelect"), 0 < r.length && (t = new ua("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ys)));
	}
	function ws(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Ts = {
		animationend: ws("Animation", "AnimationEnd"),
		animationiteration: ws("Animation", "AnimationIteration"),
		animationstart: ws("Animation", "AnimationStart"),
		transitionrun: ws("Transition", "TransitionRun"),
		transitionstart: ws("Transition", "TransitionStart"),
		transitioncancel: ws("Transition", "TransitionCancel"),
		transitionend: ws("Transition", "TransitionEnd")
	}, Es = {}, ec = {};
	Ti && (ec = document.createElement("div").style, "AnimationEvent" in window || (delete Ts.animationend.animation, delete Ts.animationiteration.animation, delete Ts.animationstart.animation), "TransitionEvent" in window || delete Ts.transitionend.transition);
	function tc(e) {
		if (Es[e]) return Es[e];
		if (!Ts[e]) return e;
		var t = Ts[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ec) return Es[e] = t[n];
		return e;
	}
	var nc = tc("animationend"), rc = tc("animationiteration"), ic = tc("animationstart"), ac = tc("transitionrun"), oc = tc("transitionstart"), sc = tc("transitioncancel"), cc = tc("transitionend"), lc = /* @__PURE__ */ new Map(), uc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	uc.push("scrollEnd");
	function dc(e, t) {
		lc.set(e, t), mr(t, [e]);
	}
	var fc = 0;
	function pc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = o2.identifierPrefix;
		var n = fc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function mc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = m2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function hc(e, t) {
		return e = mc(e), (t = mc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var gc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, _c = [], vc = 0, yc = 0;
	function bc() {
		for (var e = vc, t = yc = vc = 0; t < e;) {
			var n = _c[t];
			_c[t++] = null;
			var r = _c[t];
			_c[t++] = null;
			var i = _c[t];
			_c[t++] = null;
			var a = _c[t];
			if (_c[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && wc(n, i, a);
		}
	}
	function xc(e, t, n, r) {
		_c[vc++] = e, _c[vc++] = t, _c[vc++] = n, _c[vc++] = r, yc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function Sc(e, t, n, r) {
		return xc(e, t, n, r), Tc(e);
	}
	function Cc(e, t) {
		return xc(e, null, null, t), Tc(e);
	}
	function wc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - nn(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Tc(e) {
		if (50 < h2) throw h2 = 0, g2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ec = {};
	function el(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function tl(e, t, n, r) {
		return new el(e, t, n, r);
	}
	function nl(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function rl(e, t) {
		var n = e.alternate;
		return n === null ? (n = tl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function il(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function al(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") nl(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, Ee.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case de: return e = tl(31, n, t, a), e.elementType = de, e.lanes = o, e;
			case te: return ol(n.children, a, o, t);
			case ne:
				s = 8, a |= 24;
				break;
			case re: return e = tl(12, n, t, a | 2), e.elementType = re, e.lanes = o, e;
			case se: return e = tl(13, n, t, a), e.elementType = se, e.lanes = o, e;
			case ce: return e = tl(19, n, t, a), e.elementType = ce, e.lanes = o, e;
			case fe:
			case me: return e = a | 32, e = tl(30, n, t, e), e.elementType = me, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ae:
						s = 10;
						break e;
					case ie:
						s = 9;
						break e;
					case oe:
						s = 11;
						break e;
					case le:
						s = 14;
						break e;
					case ue:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = tl(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ol(e, t, n, r) {
		return e = tl(7, e, r, t), e.lanes = n, e;
	}
	function sl(e, t, n) {
		return e = tl(6, e, null, t), e.lanes = n, e;
	}
	function cl(e) {
		var t = tl(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ll(e, t, n) {
		return t = tl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var ul = /* @__PURE__ */ new WeakMap();
	function dl(e, t) {
		if (typeof e == "object" && e) {
			var n = ul.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ft(t)
			}, ul.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ft(t)
		};
	}
	var fl = [], pl = 0, ml = null, hl = 0, gl = [], _l = 0, vl = null, yl = 1, bl = "";
	function xl(e, t) {
		fl[pl++] = hl, fl[pl++] = ml, ml = e, hl = t;
	}
	function Sl(e, t, n) {
		gl[_l++] = yl, gl[_l++] = bl, gl[_l++] = vl, vl = e;
		var r = yl;
		e = bl;
		var i = 32 - nn(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - nn(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, yl = 1 << 32 - nn(t) + i | n << i | r, bl = a + e;
		} else yl = 1 << a | n << i | r, bl = e;
	}
	function Cl(e) {
		e.return !== null && (xl(e, 1), Sl(e, 1, 0));
	}
	function wl(e) {
		for (; e === ml;) ml = fl[--pl], fl[pl] = null, hl = fl[--pl], fl[pl] = null;
		for (; e === vl;) vl = gl[--_l], gl[_l] = null, bl = gl[--_l], gl[_l] = null, yl = gl[--_l], gl[_l] = null;
	}
	function Tl(e, t) {
		gl[_l++] = yl, gl[_l++] = bl, gl[_l++] = vl, yl = t.id, bl = t.overflow, vl = e;
	}
	var El = null, F = null, I = !1, eu = null, tu = !1, nu = Error(i(519));
	function ru(e) {
		throw lu(dl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), nu;
	}
	function iu(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[wn] = e, t[Tn] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < y3.length; n++) Q(y3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), ri(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), si(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || s6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = gi), t = !0) : t = !1, t || ru(e, !0);
	}
	function au(e) {
		for (El = e.return; El;) switch (El.tag) {
			case 5:
			case 31:
			case 13:
				tu = !1;
				return;
			case 27:
			case 3:
				tu = !0;
				return;
			default: El = El.return;
		}
	}
	function ou(e) {
		if (e !== El) return !1;
		if (!I) return au(e), I = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && F && ru(e), au(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			F = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			F = p8(e);
		} else t === 27 ? (t = F, eb(e.type) ? (e = f8, f8 = null, F = e) : F = t) : F = El ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function su() {
		F = El = null, I = !1;
	}
	function cu() {
		var e = eu;
		return e !== null && (Ty === null ? Ty = e : Ty.push.apply(Ty, e), eu = null), e;
	}
	function lu(e) {
		eu === null ? eu = [e] : eu.push(e);
	}
	var uu = we(null), du = null, fu = null;
	function pu(e, t, n) {
		k(uu, t._currentValue), t._currentValue = n;
	}
	function mu(e) {
		e._currentValue = uu.current, Te(uu);
	}
	function hu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function gu(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), hu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), hu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), hu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function _u(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					us(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === nt.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			a = a.return;
		}
		return e !== null && gu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function vu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!us(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function yu(e) {
		du = e, fu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function bu(e) {
		return Su(du, e);
	}
	function xu(e, t) {
		return du === null && yu(e), Su(e, t);
	}
	function Su(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, fu === null) {
			if (e === null) throw Error(i(308));
			fu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else fu = fu.next = t;
		return n;
	}
	var Cu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, wu = t.unstable_scheduleCallback, Tu = t.unstable_NormalPriority, Eu = {
		$$typeof: ae,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ed() {
		return {
			controller: new Cu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function td(e) {
		e.refCount--, e.refCount === 0 && wu(Tu, function() {
			e.controller.abort();
		});
	}
	function nd(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var rd = null, id = null, ad = 0, od = 0, sd = null;
	function cd() {
		if (--ad === 0 && (rd = null, id !== null)) {
			sd !== null && (sd.status = "fulfilled");
			var e = id;
			id = null, od = 0, sd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ld(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ud = D.S;
	D.S = function(e, t) {
		if (t2 = vt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (id === null) {
				var n = id = [];
				ad = 0, od = h3(), sd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return ad++, t.then(cd, cd), t;
		}(e, t), rd !== null) for (var n = n3; n !== null;) nd(n, rd), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = n3; r !== null;) nd(r, n), r = r.next;
			if (od !== 0) {
				(r = rd) === null && (r = rd = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		ud !== null && ud(e, t);
	};
	var dd = we(null);
	function fd() {
		var e = dd.current;
		return e === null ? K.pooledCache : e;
	}
	function pd(e, t) {
		t === null ? k(dd, dd.current) : k(dd, t.pool);
	}
	function md() {
		var e = fd();
		return e === null ? null : {
			parent: Eu._currentValue,
			pool: e
		};
	}
	var hd = Error(i(460)), gd = Error(i(474)), _d = Error(i(542)), vd = { then: function() {} };
	function yd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function bd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(gi, gi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, wd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(gi, gi);
				else {
					if ((e = K) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, wd(e), e;
				}
				throw Sd = t, hd;
		}
	}
	function xd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Sd = e, hd) : e;
		}
	}
	var Sd = null;
	function Cd() {
		if (Sd === null) throw Error(i(459));
		var e = Sd;
		return Sd = null, e;
	}
	function wd(e) {
		if (e === hd || e === _d) throw Error(i(483));
	}
	var Td = null, Ed = 0;
	function ef(e) {
		var t = Ed;
		return Ed += 1, Td === null && (Td = []), bd(Td, e, t);
	}
	function tf(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function nf(e, t) {
		throw t.$$typeof === T ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function rf(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = rl(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? sl(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === te ? (e = d(e, t, n.props.children, r, n.key), tf(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ue && xd(i) === t.type) ? a(t, n.props) : al(n.type, n.key, n.props, null, e.mode, r), tf(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ll(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? ol(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = sl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = al(t.type, t.key, t.props, null, e.mode, n), tf(n, t), n.return = e, n;
					case ee: return t = ll(t, e.mode, n), t.return = e, t;
					case ue: return t = xd(t), f(e, t, n);
				}
				if (be(t) || _e(t)) return t = ol(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ef(t), n);
				if (t.$$typeof === ae) return f(e, xu(e, t), n);
				nf(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case E: return n.key === i ? l(e, t, n, r) : null;
					case ee: return n.key === i ? u(e, t, n, r) : null;
					case ue: return n = xd(n), p(e, t, n, r);
				}
				if (be(n) || _e(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ef(n), r);
				if (n.$$typeof === ae) return p(e, t, xu(e, n), r);
				nf(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ee: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ue: return r = xd(r), m(e, t, n, r, i);
				}
				if (be(r) || _e(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ef(r), i);
				if (r.$$typeof === ae) return m(e, t, n, xu(t, r), i);
				nf(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === te && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case E:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === te) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), tf(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === ue && xd(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), tf(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === te ? ol(u.props.children, c.mode, d, u.key) : al(u.type, u.key, u.props, null, c.mode, d), tf(d, u), d.return = c, c = d;
						}
						return s(c);
					case ee:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = ll(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case ue: return u = xd(u), h(c, l, u, d);
				}
				if (be(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), I && xl(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return I && xl(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), I && xl(i, h), l;
				}(c, l, u, d);
				if (_e(u)) {
					if (typeof (g = _e(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), I && xl(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return I && xl(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), I && xl(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, ef(u), d);
				if (u.$$typeof === ae) return h(c, l, xu(c, u), d);
				nf(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = sl(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				Ed = 0;
				var i = h(e, t, n, r);
				return Td = null, i;
			} catch (t) {
				if (t === hd || t === _d) throw t;
				var a = tl(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var af = rf(!0), of = rf(!1), sf = !1;
	function cf(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function lf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function uf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function df(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, G & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Tc(e), wc(e, null, n), t;
		}
		return xc(e, r, t, n), Tc(e);
	}
	function ff(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vn(e, n);
		}
	}
	function pf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var mf = !1;
	function hf() {
		if (mf) {
			var e = sd;
			if (e !== null) throw e;
		}
	}
	function gf(e, t, n, r) {
		mf = !1;
		var i = e.updateQueue;
		sf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (J & f) === f : (r & f) === f) {
					f !== 0 && f === od && (mf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = w({}, d, f);
								break e;
							case 2: sf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), yy |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function _f(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function vf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) _f(n[e], t);
	}
	var yf = we(null), bf = we(0);
	function xf(e, t) {
		e = _y, k(bf, e), k(yf, t), _y = e | t.baseLanes;
	}
	function Sf() {
		k(bf, _y), k(yf, yf.current);
	}
	function Cf() {
		_y = bf.current, Te(yf), Te(bf);
	}
	var wf = we(null), Tf = null;
	function Ef(e) {
		var t = e.alternate;
		k(ip, ip.current & 1), k(wf, e), Tf === null && (t === null || yf.current !== null || t.memoizedState !== null) && (Tf = e);
	}
	function ep(e) {
		k(ip, ip.current), k(wf, e), Tf === null && (Tf = e);
	}
	function tp(e) {
		e.tag === 22 ? (k(ip, ip.current), k(wf, e), Tf === null && (Tf = e)) : np();
	}
	function np() {
		k(ip, ip.current), k(wf, wf.current);
	}
	function rp(e) {
		Te(wf), Tf === e && (Tf = null), Te(ip);
	}
	var ip = we(0);
	function ap(e, t) {
		k(wf, wf.current), k(ip, t);
	}
	function op(e) {
		Te(ip), Te(wf), Tf === e && (Tf = null);
	}
	function sp(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var cp = 0, L = null, R = null, lp = null, up = !1, dp = !1, fp = !1, pp = 0, mp = 0, hp = null, gp = 0;
	function _p() {
		throw Error(i(321));
	}
	function vp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!us(e[n], t[n])) return !1;
		return !0;
	}
	function yp(e, t, n, r, i, a) {
		return cp = a, L = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? sg : cg, fp = !1, a = n(r, i), fp = !1, dp && (a = xp(t, n, r, i)), bp(e), a;
	}
	function bp(e) {
		D.H = og;
		var t = R !== null && R.next !== null;
		if (cp = 0, lp = R = L = null, up = !1, mp = 0, hp = null, t) throw Error(i(300));
		e === null || Tg || (e = e.dependencies) !== null && vu(e) && (Tg = !0);
	}
	function xp(e, t, n, r) {
		L = e;
		var a = 0;
		do {
			if (dp && (hp = null), mp = 0, dp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, lp = R = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			D.H = lg, o = t(n, r);
		} while (dp);
		return o;
	}
	function Sp() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? nm(t) : t, e = e.useState()[0], (R === null ? null : R.memoizedState) !== e && (L.flags |= 1024), t;
	}
	function Cp() {
		var e = pp !== 0;
		return pp = 0, e;
	}
	function wp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Tp(e) {
		if (up) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			up = !1;
		}
		cp = 0, lp = R = L = null, dp = !1, mp = pp = 0, hp = null;
	}
	function Ep() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return lp === null ? L.memoizedState = lp = e : lp = lp.next = e, lp;
	}
	function em() {
		if (R === null) {
			var e = L.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = R.next;
		var t = lp === null ? L.memoizedState : lp.next;
		if (t !== null) lp = t, R = e;
		else {
			if (e === null) throw L.alternate === null ? Error(i(467)) : Error(i(310));
			R = e, e = {
				memoizedState: R.memoizedState,
				baseState: R.baseState,
				baseQueue: R.baseQueue,
				queue: R.queue,
				next: null
			}, lp === null ? L.memoizedState = lp = e : lp = lp.next = e;
		}
		return lp;
	}
	function tm() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function nm(e) {
		var t = mp;
		return mp += 1, hp === null && (hp = []), e = bd(hp, e, t), t = L, (lp === null ? t.memoizedState : lp.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? sg : cg), e;
	}
	function rm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return nm(e);
			if (e.$$typeof === he) return;
			if (e.$$typeof === ae) return bu(e);
		}
		throw Error(i(438, String(e)));
	}
	function im(e) {
		var t = null, n = L.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = L.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = tm(), L.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = pe;
		return t.index++, n;
	}
	function am(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function om(e) {
		return sm(em(), R, e);
	}
	function sm(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (cp & f) === f : (J & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === od && (d = !0);
					else if ((cp & p) === p) {
						u = u.next, p === od && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, L.lanes |= p, yy |= p;
					f = u.action, fp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, L.lanes |= f, yy |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !us(o, e.memoizedState) && (Tg = !0, d && (n = sd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function cm(e) {
		var t = em(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			us(o, t.memoizedState) || (Tg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function lm(e, t, n) {
		var r = L, a = em(), o = I;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !us((R || a).memoizedState, n);
		if (s && (a.memoizedState = n, Tg = !0), a = a.queue, oh(fm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || lp !== null && !!(lp.memoizedState.tag & 1), th(e ? 9 : 8, { destroy: void 0 }, dm.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, K === null) throw Error(i(349));
			o || cp & 127 || um(r, t, n);
		}
		return n;
	}
	function um(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = L.updateQueue) === null ? (t = tm(), L.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function dm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, pm(t) && mm(e);
	}
	function fm(e, t, n) {
		return n(function() {
			pm(t) && mm(e);
		});
	}
	function pm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !us(e, n);
		} catch {
			return !0;
		}
	}
	function mm(e) {
		var t = Cc(e, 2);
		t !== null && b2(t, e, 2);
	}
	function z(e) {
		var t = Ep();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), fp) {
				j(!0);
				try {
					n();
				} finally {
					j(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: am,
			lastRenderedState: e
		}, t;
	}
	function hm(e, t, n, r) {
		return e.baseState = n, sm(e, R, typeof r == "function" ? r : am);
	}
	function gm(e, t, n, r, a) {
		if (rg(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			D.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, _m(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function _m(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			o.types = a === null ? null : a.types, D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), vm(e, t, s);
			} catch (n) {
				bm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), vm(e, t, a);
		} catch (n) {
			bm(e, t, n);
		}
	}
	function vm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ym(e, t, n);
		}, function(n) {
			return bm(e, t, n);
		}) : ym(e, t, n);
	}
	function ym(e, t, n) {
		t.status = "fulfilled", t.value = n, xm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, _m(e, n)));
	}
	function bm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, xm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function xm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Sm(e, t) {
		return t;
	}
	function Cm(e, t) {
		if (I) {
			var n = K.formState;
			if (n !== null) {
				e: {
					var r = L;
					if (I) {
						if (F) {
							t: {
								for (var i = F, a = tu; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								F = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ru(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Ep(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Sm,
			lastRenderedState: t
		}, n.queue = r, n = eg.bind(null, L, r), r.dispatch = n, r = z(!1), a = ng.bind(null, L, !1, r.queue), r = Ep(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = gm.bind(null, L, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function wm(e) {
		return Tm(em(), R, e);
	}
	function Tm(e, t, n) {
		if (t = sm(e, t, Sm)[0], e = om(am)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = nm(t);
		} catch (e) {
			throw e === hd ? _d : e;
		}
		else r = t;
		t = em();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (L.flags |= 2048, th(9, { destroy: void 0 }, Em.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Em(e, t) {
		e.action = t;
	}
	function eh(e) {
		var t = em(), n = R;
		if (n !== null) return Tm(t, n, e);
		em(), t = t.memoizedState, n = em();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function th(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = L.updateQueue) === null && (t = tm(), L.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function nh() {
		return em().memoizedState;
	}
	function rh(e, t, n, r) {
		var i = Ep();
		L.flags |= e, i.memoizedState = th(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ih(e, t, n, r) {
		var i = em();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		R !== null && r !== null && vp(r, R.memoizedState.deps) ? i.memoizedState = th(t, a, n, r) : (L.flags |= e, i.memoizedState = th(1 | t, a, n, r));
	}
	function ah(e, t) {
		rh(8390656, 8, e, t);
	}
	function oh(e, t) {
		ih(2048, 8, e, t);
	}
	function sh(e) {
		var t = em().memoizedState;
		return function(e) {
			L.flags |= 4;
			var t = L.updateQueue;
			if (t === null) t = tm(), L.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (G & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ch(e, t) {
		return ih(4, 2, e, t);
	}
	function lh(e, t) {
		return ih(4, 4, e, t);
	}
	function uh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function dh(e, t, n) {
		n = n == null ? null : n.concat([e]), ih(4, 4, uh.bind(null, t, e), n);
	}
	function fh() {}
	function ph(e, t) {
		var n = em();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && vp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function mh(e, t) {
		var n = em();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && vp(t, r[1])) return r[0];
		if (r = e(), fp) {
			j(!0);
			try {
				e();
			} finally {
				j(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function hh(e, t, n) {
		return n === void 0 || cp & 0x40000000 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = v2(), L.lanes |= e, yy |= e, n);
	}
	function gh(e, t, n, r) {
		return us(n, t) ? n : yf.current === null ? !(cp & 106) || cp & 0x40000000 && !(J & 261930) ? (Tg = !0, e.memoizedState = n) : (e = v2(), L.lanes |= e, yy |= e, t) : (e = hh(e, n, r), us(e, t) || (Tg = !0), e);
	}
	function _h(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		s.types = o === null ? null : o.types, D.T = s, ng(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? tg(e, t, ld(c, r), _2(e)) : tg(e, t, r, _2(e));
		} catch (n) {
			tg(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _2());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function vh() {}
	function yh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		_h(e, bh(e).queue, t, xe, n === null ? vh : function() {
			return xh(e), n(r);
		});
	}
	function bh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: xe,
			baseState: xe,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: am,
				lastRenderedState: xe
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: am,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function xh(e) {
		var t = bh(e);
		t.next === null && (t = e.alternate.memoizedState), tg(e, t.next.queue, {}, _2());
	}
	function Sh() {
		return bu(Cx);
	}
	function Ch() {
		return em().memoizedState;
	}
	function wh() {
		return em().memoizedState;
	}
	function Th(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _2();
					e = uf(n);
					var r = df(t, e, n);
					r !== null && (b2(r, t, n), ff(r, t, n)), t = { cache: ed() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Eh(e, t, n) {
		var r = _2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, rg(e) ? ig(t, n) : (n = Sc(e, t, n, r)) !== null && (b2(n, e, r), ag(n, t, r));
	}
	function eg(e, t, n) {
		tg(e, t, n, _2());
	}
	function tg(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (rg(e)) ig(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, us(s, o)) return xc(e, t, i, 0), K === null && bc(), !1;
			} catch {}
			if ((n = Sc(e, t, i, r)) !== null) return b2(n, e, r), ag(n, t, r), !0;
		}
		return !1;
	}
	function ng(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: h3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, rg(e)) {
			if (t) throw Error(i(479));
		} else (t = Sc(e, n, r, 2)) !== null && b2(t, e, 2);
	}
	function rg(e) {
		var t = e.alternate;
		return e === L || t !== null && t === L;
	}
	function ig(e, t) {
		dp = up = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ag(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vn(e, n);
		}
	}
	var og = {
		readContext: bu,
		use: rm,
		useCallback: _p,
		useContext: _p,
		useEffect: _p,
		useImperativeHandle: _p,
		useLayoutEffect: _p,
		useInsertionEffect: _p,
		useMemo: _p,
		useReducer: _p,
		useRef: _p,
		useState: _p,
		useDebugValue: _p,
		useDeferredValue: _p,
		useTransition: _p,
		useSyncExternalStore: _p,
		useId: _p,
		useHostTransitionStatus: _p,
		useFormState: _p,
		useActionState: _p,
		useOptimistic: _p,
		useMemoCache: _p,
		useCacheRefresh: _p,
		useEffectEvent: _p
	}, sg = {
		readContext: bu,
		use: rm,
		useCallback: function(e, t) {
			return Ep().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: bu,
		useEffect: ah,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), rh(4194308, 4, uh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return rh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			rh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Ep();
			t = t === void 0 ? null : t;
			var r = e();
			if (fp) {
				j(!0);
				try {
					e();
				} finally {
					j(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Ep();
			if (n !== void 0) {
				var i = n(t);
				if (fp) {
					j(!0);
					try {
						n(t);
					} finally {
						j(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Eh.bind(null, L, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Ep();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = z(e);
			var t = e.queue, n = eg.bind(null, L, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			return hh(Ep(), e, t);
		},
		useTransition: function() {
			var e = z(!1);
			return e = _h.bind(null, L, e.queue, !0, !1), Ep().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = L, a = Ep();
			if (I) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), K === null) throw Error(i(349));
				J & 127 || um(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ah(fm.bind(null, r, o, e), [e]), r.flags |= 2048, th(9, { destroy: void 0 }, dm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Ep(), t = K.identifierPrefix;
			if (I) {
				var n = bl, r = yl;
				n = (r & ~(1 << 32 - nn(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = pp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = gp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Sh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e) {
			var t = Ep();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = ng.bind(null, L, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: im,
		useCacheRefresh: function() {
			return Ep().memoizedState = Th.bind(null, L);
		},
		useEffectEvent: function(e) {
			var t = Ep(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (G & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, cg = {
		readContext: bu,
		use: rm,
		useCallback: ph,
		useContext: bu,
		useEffect: oh,
		useImperativeHandle: dh,
		useInsertionEffect: ch,
		useLayoutEffect: lh,
		useMemo: mh,
		useReducer: om,
		useRef: nh,
		useState: function() {
			return om(am);
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			return gh(em(), R.memoizedState, e, t);
		},
		useTransition: function() {
			var e = om(am)[0], t = em().memoizedState;
			return [typeof e == "boolean" ? e : nm(e), t];
		},
		useSyncExternalStore: lm,
		useId: Ch,
		useHostTransitionStatus: Sh,
		useFormState: wm,
		useActionState: wm,
		useOptimistic: function(e, t) {
			return hm(em(), R, e, t);
		},
		useMemoCache: im,
		useCacheRefresh: wh,
		useEffectEvent: sh
	}, lg = {
		readContext: bu,
		use: rm,
		useCallback: ph,
		useContext: bu,
		useEffect: oh,
		useImperativeHandle: dh,
		useInsertionEffect: ch,
		useLayoutEffect: lh,
		useMemo: mh,
		useReducer: cm,
		useRef: nh,
		useState: function() {
			return cm(am);
		},
		useDebugValue: fh,
		useDeferredValue: function(e, t) {
			var n = em();
			return R === null ? hh(n, e, t) : gh(n, R.memoizedState, e, t);
		},
		useTransition: function() {
			var e = cm(am)[0], t = em().memoizedState;
			return [typeof e == "boolean" ? e : nm(e), t];
		},
		useSyncExternalStore: lm,
		useId: Ch,
		useHostTransitionStatus: Sh,
		useFormState: eh,
		useActionState: eh,
		useOptimistic: function(e, t) {
			var n = em();
			return R === null ? (n.baseState = e, [e, n.queue.dispatch]) : hm(n, R, e, t);
		},
		useMemoCache: im,
		useCacheRefresh: wh,
		useEffectEvent: sh
	};
	function ug(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var dg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = uf(r);
			i.payload = t, n != null && (i.callback = n), (t = df(e, i, r)) !== null && (b2(t, e, r), ff(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = uf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = df(e, i, r)) !== null && (b2(t, e, r), ff(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _2(), r = uf(n);
			r.tag = 2, t != null && (r.callback = t), (t = df(e, r, n)) !== null && (b2(t, e, n), ff(t, e, n));
		}
	};
	function fg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ds(n, r) || !ds(i, a) : !0;
	}
	function pg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && dg.enqueueReplaceState(t, t.state, null);
	}
	function mg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function hg(e) {
		gc(e);
	}
	function gg(e) {
		console.error(e);
	}
	function _g(e) {
		gc(e);
	}
	function vg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function bg(e, t, n) {
		return n = uf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			vg(e, t);
		}, n;
	}
	function xg(e) {
		return e = uf(e), e.tag = 3, e;
	}
	function Sg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				yg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			yg(t, n, r), typeof i != "function" && (i2 === null ? i2 = /* @__PURE__ */ new Set([this]) : i2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Cg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && _u(t, n, a, !0), (n = wf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Tf === null ? o4() : n.alternate === null && vy === 0 && (vy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === vd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), w4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === vd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), w4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return w4(e, r, a), o4(), !1;
		}
		if (I) return (t = wf.current) === null ? (r !== nu && (t = Error(i(423), { cause: r }), lu(dl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = dl(r, n), a = bg(e.stateNode, r, a), pf(e, a), vy !== 4 && (vy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== nu && (e = Error(i(422), { cause: r }), lu(dl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = dl(o, n), wy === null ? wy = [o] : wy.push(o), vy !== 4 && (vy = 2), t === null) return !0;
		r = dl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = bg(n.stateNode, r, e), pf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (i2 === null || !i2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = xg(a), Sg(a, e, n, r), pf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var wg = Error(i(461)), Tg = !1;
	function Eg(e, t, n, r) {
		t.child = e === null ? of(t, null, n, r) : af(t, e.child, n, r);
	}
	function e_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return yu(t), r = yp(e, t, n, o, a, i), s = Cp(), e !== null && !Tg ? (wp(e, t, i), e1(e, t, i)) : (I && s && Cl(t), t.flags |= 1, Eg(e, t, r, i), t.child);
	}
	function t_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !nl(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, n_(e, t, a, r, i)) : (e = al(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !t1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ds : n, n(o, r) && e.ref === t.ref) return e1(e, t, i);
		}
		return t.flags |= 1, e = rl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function n_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ds(a, r) && e.ref === t.ref) {
				if (Tg = !1, t.pendingProps = r = a, t1(e, i)) e.flags & 131072 && (Tg = !0);
				else return t.lanes = e.lanes, e1(e, t, i);
			}
		}
		return u_(e, t, n, r, i);
	}
	function r_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return a_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && pd(t, a === null ? null : a.cachePool), a === null ? Sf() : xf(t, a), tp(t);
			else return r = t.lanes = 536870912, a_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && pd(t, null), Sf(), np()) : (pd(t, a.cachePool), xf(t, a), np(), t.memoizedState = null);
		return Eg(e, t, i, n), t.child;
	}
	function i_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function a_(e, t, n, r, i) {
		var a = fd();
		return a = a === null ? null : {
			parent: Eu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && pd(t, null), Sf(), tp(t), e !== null && _u(e, t, r, !0), t.childLanes = i, null;
	}
	function o_(e, t) {
		return t = y_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function s_(e, t, n) {
		return af(t, e.child, null, n), e = o_(t, t.pendingProps), e.flags |= 2, rp(t), t.memoizedState = null, e;
	}
	function c_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (I) {
				if (r.mode === "hidden") return e = o_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, i_(null, e);
				if (ep(t), (e = F) ? (e = s8(e, tu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: vl === null ? null : {
						id: yl,
						overflow: bl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = cl(e), n.return = t, t.child = n, El = t, F = null)) : e = null, e === null) throw ru(t);
				return t.lanes = 536870912, null;
			}
			return o_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (ep(t), a) {
				if (t.flags & 256) t.flags &= -257, t = s_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Tg || _u(e, t, n, !1), a = (n & e.childLanes) !== 0, Tg || a) {
				if (yf.current === null) {
					if ((r = K) !== null && (s = yn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, Cc(e, s), b2(r, e, s), wg;
					o4();
				}
				t = s_(e, t, n);
			} else e = o.treeContext, F = d8(s.nextSibling), El = t, I = !0, eu = null, tu = !1, e !== null && Tl(t, e), t = o_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = rl(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function l_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function u_(e, t, n, r, i) {
		return yu(t), n = yp(e, t, n, r, void 0, i), r = Cp(), e !== null && !Tg ? (wp(e, t, i), e1(e, t, i)) : (I && r && Cl(t), t.flags |= 1, Eg(e, t, n, i), t.child);
	}
	function d_(e, t, n, r, i, a) {
		return yu(t), t.updateQueue = null, n = xp(t, r, n, i), bp(e), r = Cp(), e !== null && !Tg ? (wp(e, t, a), e1(e, t, a)) : (I && r && Cl(t), t.flags |= 1, Eg(e, t, n, a), t.child);
	}
	function f_(e, t, n, r, i) {
		if (yu(t), t.stateNode === null) {
			var a = Ec, o = n.contextType;
			typeof o == "object" && o && (a = bu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = dg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, cf(t), o = n.contextType, a.context = typeof o == "object" && o ? bu(o) : Ec, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (ug(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && dg.enqueueReplaceState(a, a.state, null), gf(t, r, a, i), hf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = mg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ec, typeof u == "object" && u && (o = bu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && pg(t, a, r, o), sf = !1;
			var f = t.memoizedState;
			a.state = f, gf(t, r, a, i), hf(), l = t.memoizedState, s || f !== l || sf ? (typeof d == "function" && (ug(t, n, d, r), l = t.memoizedState), (c = sf || fg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, lf(e, t), o = t.memoizedProps, u = mg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ec, typeof l == "object" && l && (c = bu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && pg(t, a, r, c), sf = !1, f = t.memoizedState, a.state = f, gf(t, r, a, i), hf();
			var p = t.memoizedState;
			o !== d || f !== p || sf || e !== null && e.dependencies !== null && vu(e.dependencies) ? (typeof s == "function" && (ug(t, n, s, r), p = t.memoizedState), (u = sf || fg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && vu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, l_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = af(t, e.child, null, i), t.child = af(t, null, n, i)) : Eg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = e1(e, t, i), e;
	}
	function p_(e, t, n, r) {
		return su(), t.flags |= 256, Eg(e, t, n, r), t.child;
	}
	var m_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function h_(e) {
		return {
			baseLanes: e,
			cachePool: md()
		};
	}
	function g_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Sy), e;
	}
	function __(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ip.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (I) {
				if (a ? Ef(t) : np(), (e = F) ? (e = s8(e, tu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: vl === null ? null : {
						id: yl,
						overflow: bl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = cl(e), n.return = t, t.child = n, El = t, F = null)) : e = null, e === null) throw ru(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (np(), a = t.mode, o = y_({
				mode: "hidden",
				children: o
			}, a), r = ol(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = h_(n), r.childLanes = g_(e, s, n), t.memoizedState = m_, i_(null, r)) : (Ef(t), v_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (Ef(t), t.flags &= -257, b_(e, t, c)) : t.memoizedState === null ? (np(), o = a.fallback, s = t.mode, a = y_({
					mode: "visible",
					children: a.children
				}, s), o = ol(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, af(t, e.child, null, c), a = t.child, a.memoizedState = h_(c), a.childLanes = g_(e, r, c), t.memoizedState = m_, i_(null, a)) : (np(), t.child = e.child, t.flags |= 128, null);
				if (Ef(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, lu({
						value: a,
						source: null,
						stack: null
					})), b_(e, t, c);
				}
				if (Tg || _u(e, t, c, !1), r = (c & e.childLanes) !== 0, Tg || r) {
					if (yf.current !== null) return b_(e, t, c);
					if ((r = K) !== null && (a = yn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, Cc(e, a), b2(r, e, a), wg;
					return c8(o) || o4(), b_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, F = d8(o.nextSibling), El = t, I = !0, eu = null, tu = !1, e !== null && Tl(t, e), t = v_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (np(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = rl(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = ol(a, o, n, null), a.flags |= 2) : a = rl(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, i_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = h_(n) : ((o = a.cachePool) === null ? o = md() : (c = Eu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = g_(e, s, n), t.memoizedState = m_, i_(e.child, r)) : (Ef(t), n = e.child, e = n.sibling, n = rl(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function v_(e, t) {
		return t = y_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function y_(e, t) {
		return e = tl(22, e, null, t), e.lanes = 0, e;
	}
	function b_(e, t, n) {
		return af(t, e.child, null, n), e = v_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function x_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), hu(e.return, t, n);
	}
	function S_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && sp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function C_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function w_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function T_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ip.current;
		if (t.flags & 128) return ap(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ap(t, o), i === "backwards" && e !== null ? (w_(e), Eg(e, t, r, n), w_(e)) : Eg(e, t, r, n), r = I ? hl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && x_(e, n, t);
			else if (e.tag === 19) x_(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = S_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, w_(t)), C_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && sp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				C_(t, !0, n, null, a, r);
				break;
			case "together":
				C_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = S_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), C_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function E_(e, t, n) {
		var r = t.pendingProps;
		return pu(t, t.type, r.value), Eg(e, t, r.children, n), t.child;
	}
	function e1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), yy |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (_u(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = rl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = rl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function t1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && vu(e));
	}
	function n1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Tg = !0;
			else {
				if (!t1(e, n) && !(t.flags & 128)) return Tg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							A(t, t.stateNode.containerInfo), pu(t, Eu, e.memoizedState.cache), su();
							break;
						case 27:
						case 5:
							it(t);
							break;
						case 4:
							A(t, t.stateNode.containerInfo);
							break;
						case 10:
							pu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, ep(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return Ef(t), t.flags |= 128, null;
								r = _u(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? __(e, t, n) : (Ef(t), (e = e1(e, t, n)) === null ? null : e.sibling);
							}
							Ef(t);
							break;
						case 19:
							if (t.flags & 128) return T_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (_u(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return T_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ap(t, ip.current), r) break;
							return null;
						case 22: return t.lanes = 0, r_(e, t, n, t.pendingProps);
						case 24: pu(t, Eu, e.memoizedState.cache);
					}
					return e1(e, t, n);
				}(e, t, n);
				Tg = !!(e.flags & 131072);
			}
		} else Tg = !1, I && t.flags & 1048576 && Sl(t, hl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = xd(t.elementType), t.type = e, typeof e == "function") nl(e) ? (r = mg(e, r), t.tag = 1, t = f_(null, t, e, r, n)) : (t.tag = 0, t = u_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === oe) {
								t.tag = 11, t = e_(null, t, e, r, n);
								break e;
							}
							if (a === le) {
								t.tag = 14, t = t_(null, t, e, r, n);
								break e;
							}
							if (a === ae) {
								t.tag = 10, t.type = e, t = E_(null, t, n);
								break e;
							}
						}
						throw t = ye(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return u_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = mg(r, t.pendingProps), f_(e, t, r, a, n);
			case 3:
				e: {
					if (A(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, lf(e, t), gf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, pu(t, Eu, r), r !== o.cache && gu(t, [Eu], n, !0), hf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = p_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = dl(Error(i(424)), t), lu(a), t = p_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, F = d8(e.firstChild), El = t, I = !0, eu = null, tu = !0, n = of(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (su(), r === a) {
							t = e1(e, t, n);
							break e;
						}
						Eg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return l_(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : I || (t.stateNode = v6(t.type, t.pendingProps, tt.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return it(t), e === null && I && (r = t.stateNode = h8(t.type, t.pendingProps, tt.current), El = t, tu = !0, a = F, eb(t.type) ? (f8 = a, F = d8(r.firstChild)) : F = a), Eg(e, t, t.pendingProps.children, n), l_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && I && ((a = r = F) && ((r = a8(r, t.type, t.pendingProps, tu)) === null ? a = !1 : (t.stateNode = r, El = t, F = d8(r.firstChild), tu = !1, a = !0)), a || ru(t)), it(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(a, o) ? r = null : s !== null && y6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = yp(e, t, Sp, null, null, n), Cx._currentValue = a), l_(e, t), Eg(e, t, r, n), t.child;
			case 6: return e === null && I && ((e = n = F) && ((n = o8(n, t.pendingProps, tu)) === null ? e = !1 : (t.stateNode = n, El = t, F = null, e = !0)), e || ru(t)), null;
			case 13: return __(e, t, n);
			case 4: return A(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = af(t, null, r, n) : Eg(e, t, r, n), t.child;
			case 11: return e_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, l_(e, t), Eg(e, t, r, n), t.child;
			case 8:
			case 12: return Eg(e, t, t.pendingProps.children, n), t.child;
			case 10: return E_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, yu(t), a = bu(a), r = r(a), t.flags |= 1, Eg(e, t, r, n), t.child;
			case 14: return t_(e, t, t.type, t.pendingProps, n);
			case 15: return n_(e, t, t.type, t.pendingProps, n);
			case 19: return T_(e, t, n);
			case 31: return c_(e, t, n);
			case 22: return r_(e, t, n, t.pendingProps);
			case 24: return yu(t), r = bu(Eu), e === null ? ((a = fd()) === null && (a = K, o = ed(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, cf(t), pu(t, Eu, a)) : ((e.lanes & n) !== 0 && (lf(e, t), gf(t, null, null, n), hf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, pu(t, Eu, r), r !== a.cache && gu(t, [Eu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), pu(t, Eu, r))), Eg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : I && Cl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : l_(e, t), Eg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function r1(e) {
		e.flags |= 4;
	}
	function i1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (n4()) e.flags |= 8192;
				else throw Sd = vd, gd;
			}
		} else e.flags &= -16777217;
	}
	function a1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (n4()) e.flags |= 8192;
			else throw Sd = vd, gd;
		}
	}
	function o1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : mn(), e.lanes |= t, Cy |= t);
	}
	function s1(e, t) {
		if (!I) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function B(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function c1(e, t, n) {
		var r = t.pendingProps;
		switch (wl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return B(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), mu(Eu), rt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ou(t) ? r1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, cu())), B(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (r1(t), o === null ? (B(t), i1(t, a, null, r, n)) : (B(t), a1(t, o))) : o ? o === e.memoizedState ? (B(t), t.flags &= -16777217) : (r1(t), B(t), a1(t, o)) : ((e = e.memoizedProps) !== r && r1(t), B(t), i1(t, a, e, r, n)), null;
			case 27:
				if (at(t), n = tt.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return B(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ee.current, ou(t) ? iu(t, e) : (e = h8(a, r, n), t.stateNode = e, r1(t));
				}
				return B(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (at(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return B(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ee.current, ou(t)) iu(t, o);
					else {
						var s = h6(tt.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[wn] = t, o[Tn] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && r1(t);
					}
				}
				return B(t), t.subtreeFlags &= -33554433, i1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && r1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = tt.current, ou(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = El) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[wn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || s6(e.nodeValue, n))) || ru(t, !0);
					} else e = h6(e).createTextNode(r), e[wn] = t, t.stateNode = e;
				}
				return B(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ou(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[wn] = t;
						} else su(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						B(t), e = !1;
					} else n = cu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (rp(t), t) : (rp(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return B(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ou(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[wn] = t;
						} else su(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						B(t), a = !1;
					} else a = cu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (rp(t), t) : (rp(t), null);
				}
				return rp(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), o1(t, t.updateQueue), B(t), null);
			case 4: return rt(), e === null && w3(t.stateNode.containerInfo), t.flags |= 67108864, B(t), null;
			case 10: return mu(t.type), B(t), null;
			case 19:
				if (op(t), (r = t.memoizedState) === null) return B(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) s1(r, !1);
					else {
						if (vy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = sp(e)) !== null) {
								for (t.flags |= 128, s1(r, !1), e = o.updateQueue, t.updateQueue = e, o1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) il(n, e), n = n.sibling;
								return ap(t, ip.current & 1 | 2), I && xl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && vt() > n2 && (t.flags |= 128, a = !0, s1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = sp(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, o1(t, e), s1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !I) return B(t), null;
						} else 2 * vt() - r.renderingStartTime > n2 && n !== 536870912 && (t.flags |= 128, a = !0, s1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = vt(), e.sibling = null, o = ip.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || I ? ap(t, o) : (n = o, k(wf, t), k(ip, n), Tf === null && (Tf = t)), I && xl(t, r.treeForkCount), e;
				}
				return B(t), null;
			case 22:
			case 23: return rp(t), Cf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (B(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : B(t), (n = t.updateQueue) !== null && o1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Te(dd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), mu(Eu), B(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, B(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function l1(e, t) {
		switch (wl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return mu(Eu), rt(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return at(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (rp(t), t.alternate === null) throw Error(i(340));
					su();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (rp(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					su();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return op(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return rt(), null;
			case 10: return mu(t.type), null;
			case 22:
			case 23: return rp(t), Cf(), e !== null && Te(dd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return mu(Eu), null;
			default: return null;
		}
	}
	function u1(e, t) {
		switch (wl(t), t.tag) {
			case 3:
				mu(Eu), rt();
				break;
			case 26:
			case 27:
			case 5:
				at(t);
				break;
			case 4:
				rt();
				break;
			case 31:
				t.memoizedState !== null && rp(t);
				break;
			case 13:
				rp(t);
				break;
			case 19:
				op(t);
				break;
			case 10:
				mu(t.type);
				break;
			case 22:
			case 23:
				rp(t), Cf(), e !== null && Te(dd);
				break;
			case 24: mu(Eu);
		}
	}
	function d1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function f1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function p1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				vf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function m1(e, t, n) {
		n.props = mg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function h1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = pc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							u(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function g1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function _1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function v1(e) {
		for (var t = e.return; t !== null && (x1(t) && n8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function y1(e) {
		for (var t = e.return; t !== null && (x1(t) && r8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function b1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function x1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function S1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function C1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[Tn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function V(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function w1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || V(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function T1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = gi)), _1(e, r), P = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (T1(e, t, n, r), e = e.sibling; e !== null;) T1(e, t, n, r), e = e.sibling;
	}
	function E1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), _1(e, r), P = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (E1(e, t, n, r), e = e.sibling; e !== null;) E1(e, t, n, r), e = e.sibling;
	}
	function e0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[wn] = e, t[Tn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var t0 = !1, n0 = null;
	function r0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (t0 = !0);
	}
	var i0 = null;
	function a0() {
		var e = i0;
		return i0 = null, e;
	}
	var o0 = 0;
	function s0(e, t, n, r, i) {
		return o0 = 0, c0(e.child, t, n, r, i);
	}
	function c0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				t0 = !0, rb(o, o0 === 0 ? t : t + "_" + o0, n), o0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || c0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function l0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || l0(e.child, t), e = e.sibling;
	}
	function u0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (u0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = hc(t.default, t.share)) !== "none" && (s0(e, n, t, null, !1) || l0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function d0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = pc(r, n), a = hc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? u0(e) : s0(e, i, a, null, !1) ? (u0(e), n.paired || t || y2(e, r.onEnter)) : l0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) d0(e, t), e = e.sibling;
		else u0(e);
	}
	function f0(e) {
		if (n0 !== null && n0.size !== 0) {
			var t = n0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = hc(n.default, n.share);
								if (a !== "none" && (s0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, y2(e, n.onShare)) : l0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					f0(e);
				}
				e = e.sibling;
			}
		}
	}
	function p0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = pc(t, e.stateNode), r = n0 === null ? void 0 : n0.get(n), i = hc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (s0(e, n, i, null, !1) ? r === void 0 ? y2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, n0.delete(n), y2(e, t.onShare)) : l0(e.child, !1)), n0 !== null && f0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) p0(e), e = e.sibling;
		else n0 !== null && f0(e);
	}
	function m0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = pc(t, e.stateNode);
				t = hc(t.default, t.update), e.flags &= -5, t !== "none" && s0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && m0(e);
			e = e.sibling;
		}
	}
	function h0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, l0(e.child, !1));
				}
				h0(e);
			}
			e = e.sibling;
		}
	}
	function g0(e) {
		if (e.tag === 30) e.stateNode.paired = null, l0(e.child, !1), h0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) g0(e), e = e.sibling;
		else h0(e);
	}
	function _0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? l0(e.child, !1) : e.subtreeFlags & 33554432 && _0(e), e = e.sibling;
	}
	function v0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && o0 < a.length) {
					var l = a[o0], u = ob(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && rb(c, o0 === 0 ? n : n + "_" + o0, i), s && e.flags & 4 || (i0 === null && (i0 = []), i0.push(c, o0 === 0 ? r : r + "_" + o0, t.memoizedProps)), o0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : v0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function y0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = pc(n, r), a = hc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				o0 = 0, i = v0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || y2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && y0(e, t);
			e = e.sibling;
		}
	}
	var b0 = !1, H = !1, x0 = !1, S0 = !1, C0 = typeof WeakSet == "function" ? WeakSet : Set, w0 = null, T0 = !1, E0 = !1, U = !1, ev = !1;
	function tv(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = gs(e), _s(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, w0 = t, t = n ? 9270 : 1024; w0 !== null;) {
			if (e = w0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && p0(r[a]);
			if (e.alternate === null && e.flags & 2) n && r0(e), nv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && p0(r), nv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && r0(e), nv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, w0 = r) : (n && m0(e), nv(n));
			}
		}
		n0 = null;
	}
	function nv(e) {
		for (; w0 !== null;) {
			var t = w0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = mg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = pc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = hc(a.default, a.update)) !== "none" && s0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, w0 = r;
				break;
			}
			w0 = t.return;
		}
	}
	function rv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				xv(e, n), r & 4 && d1(5, n);
				break;
			case 1:
				if (xv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = mg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && p1(n), r & 512 && h1(n, n.return);
				break;
			case 3:
				if (xv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						vf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && e0(n);
			case 26:
			case 5:
				xv(e, n), t === null && r & 4 && S1(n), r & 512 && h1(n, n.return);
				break;
			case 12:
				xv(e, n);
				break;
			case 31:
				xv(e, n), r & 4 && dv(e, n);
				break;
			case 13:
				xv(e, n), r & 4 && fv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = e3.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || b0)) {
					var a = t !== null && t.memoizedState !== null || H;
					t = b0, i = H, b0 = r, (H = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Cv(e, n, r)) : xv(e, n), b0 = t, H = i;
				}
				break;
			case 30:
				xv(e, n), r & 512 && h1(n, n.return);
				break;
			case 7: r & 512 && h1(n, n.return);
			default: xv(e, n);
		}
	}
	function iv(e, t) {
		for (e = e.child; e !== null;) av(e, t), e = e.sibling;
	}
	function av(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				ov(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, P = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && iv(e, t);
				break;
			default: iv(e, t);
		}
	}
	function ov(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						av(n, r);
						break e;
					case 22:
						n.memoizedState === null && ov(n, r);
						break e;
					default: ov(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function sv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, sv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && or(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var W = null, cv = !1;
	function lv(e, t, n) {
		for (n = n.child; n !== null;) uv(e, t, n), n = n.sibling;
	}
	function uv(e, t, n) {
		if (tn && typeof tn.onCommitFiberUnmount == "function") try {
			tn.onCommitFiberUnmount(en, n);
		} catch {}
		switch (n.tag) {
			case 26:
				H || g1(n, t), lv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !H && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				H || g1(n, t), y1(n);
				var r = W, i = cv;
				eb(n.type) && (W = n.stateNode, cv = !1), lv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), W = r, cv = i;
				break;
			case 5: H || g1(n, t), y1(n);
			case 6:
				if (n.tag === 6 && y1(n), r = W, i = cv, W = null, lv(e, t, n), W = r, cv = i, W !== null) {
					if (cv) try {
						(W.nodeType === 9 ? W.body : W.nodeName === "HTML" ? W.ownerDocument.body : W).removeChild(n.stateNode), P = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						W.removeChild(n.stateNode), P = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				W !== null && (cv ? (e = W, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(W, n.stateNode));
				break;
			case 4:
				r = W, i = cv, W = n.stateNode.containerInfo, cv = !0, lv(e, t, n), W = r, cv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				f1(2, n, t), H || f1(4, n, t), lv(e, t, n);
				break;
			case 1:
				H || (g1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && m1(n, t, r)), lv(e, t, n);
				break;
			case 21:
				lv(e, t, n);
				break;
			case 22:
				H = (r = H) || n.memoizedState !== null, lv(e, t, n), H = r;
				break;
			case 30:
				g1(n, t), lv(e, t, n);
				break;
			case 7:
				H || g1(n, t), lv(e, t, n);
				break;
			default: lv(e, t, n);
		}
	}
	function dv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function pv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new C0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new C0()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = t3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function mv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							W = l.stateNode, cv = !1;
							break e;
						}
						break;
					case 5:
						W = l.stateNode, cv = !1;
						break e;
					case 3:
					case 4:
						W = l.stateNode.containerInfo, cv = !0;
						break e;
				}
				l = l.return;
			}
			if (W === null) throw Error(i(160));
			uv(s, c, o), W = null, cv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gv(t, e, n), t = t.sibling;
	}
	var hv = null;
	function gv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				mv(t, e, n), _v(e), a & 4 && (f1(3, e, e.return), d1(3, e), f1(5, e, e.return));
				break;
			case 1:
				mv(t, e, n), _v(e), a & 512 && (H || r === null || g1(r, r.return)), a & 64 && b0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = hv, mv(t, e, n), _v(e), a & 512 && (H || r === null || g1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (b0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[ir] || r[wn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), l6(r, t, n), r[wn] = e, dr(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[wn] = e, dr(r), t = r;
									}
									e.stateNode = t;
								}
							} else b0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && C1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || H || t.parentNode.removeChild(t) : a.count--, n === null ? b0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				mv(t, e, n), _v(e), a & 512 && (H || r === null || g1(r, r.return)), r !== null && a & 4 && C1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = x0, x0 = !1, mv(t, e, n), x0 = o, _v(e), a & 512 && (H || r === null || g1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						ci(t, ""), P = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, C1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (S0 = !0);
				break;
			case 6:
				if (mv(t, e, n), _v(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, P = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (P = !1, cx = null, o = hv, hv = b8(t.containerInfo), mv(t, e, n), hv = o, _v(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				S0 && (S0 = !1, vv(e)), P = !1;
				break;
			case 4:
				a = x0, x0 = b0, r = yr(), o = hv, hv = b8(e.stateNode.containerInfo), mv(t, e, n), _v(e), hv = o, P && E0 && (U = !0), P = r, x0 = a;
				break;
			case 12:
				mv(t, e, n), _v(e);
				break;
			case 31:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 13:
				mv(t, e, n), _v(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (e2 = vt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = b0, l = H, u = x0;
				b0 = c || o, x0 = u || o, H = l || s, mv(t, e, n), H = l, x0 = u, b0 = c, _v(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || b0 || H || (t = s || H, n = b0, r = H, b0 = o || b0, H = t, Sv(e, 2), b0 = n, H = r), !o && x0 || iv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, pv(e, n));
				break;
			case 19:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 30:
				a & 512 && (H || r === null || g1(r, r.return)), a = yr(), o = E0, s = (n & 335544064) === n, c = e.memoizedProps, E0 = s && hc(c.default, c.update) !== "none", mv(t, e, n), _v(e), s && r !== null && P && (e.flags |= 4), E0 = o, P = a;
				break;
			case 21: break;
			case 7: a & 512 && (H || r === null || g1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: mv(t, e, n), _v(e);
		}
	}
	function _v(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (V(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (x1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (b1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						E1(e, w1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (ci(l, ""), n.flags &= -33), E1(e, w1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						T1(e, w1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function yv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) bv(t, e), t = t.sibling;
		else y0(t, !1);
	}
	function bv(e, t) {
		var n = e.alternate;
		if (n === null) d0(e, !1);
		else switch (e.tag) {
			case 3:
				if (ev = T0 = !1, a0(), yv(t, e), !T0 && !U) {
					if ((e = i0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), ev = !0;
				}
				i0 = null;
				break;
			case 5:
				yv(t, e);
				break;
			case 4:
				r = T0, T0 = !1, yv(t, e), T0 && (U = !0), T0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? yv(t, e) : d0(e, !1));
				break;
			case 30:
				r = T0, i = a0(), T0 = !1, yv(t, e), T0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = pc(a, o), o = pc(n.memoizedProps, o);
				var s = hc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, o0 = 0, t = v0(e, n, t, o, s, a, !0), o0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (y2(e, e.memoizedProps.onUpdate), i0 = i) : i !== null && (i.push.apply(i, i0), i0 = i), T0 = e.flags & 32 ? !0 : r;
				break;
			default: yv(t, e);
		}
	}
	function xv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) rv(e, t.alternate, t), t = t.sibling;
	}
	function Sv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					f1(4, n, n.return), Sv(n, r);
					break;
				case 1:
					g1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && m1(n, n.return, i), Sv(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					g1(n, n.return), n.tag !== 5 && n.tag !== 27 || y1(n), Sv(n, r);
					break;
				case 6:
					y1(n);
					break;
				case 26:
					g1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || H || i.parentNode.removeChild(i), Sv(n, r);
					break;
				case 22:
					n.memoizedState === null && Sv(n, r);
					break;
				case 30:
					g1(n, n.return), Sv(n, r);
					break;
				case 7: g1(n, n.return);
				default: Sv(n, r);
			}
			e = e.sibling;
		}
	}
	function Cv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Cv(i, a, n), d1(4, a);
					break;
				case 1:
					if (Cv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) _f(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && p1(a), h1(a, a.return);
					break;
				case 27: n & 2 && e0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || v1(a), Cv(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 6:
					v1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || b0 || ux(b8(c.ownerDocument), a.type, c), Cv(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 12:
					Cv(i, a, n);
					break;
				case 31:
					Cv(i, a, n), s && o & 4 && dv(i, a);
					break;
				case 13:
					Cv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 22:
					a.memoizedState === null && Cv(i, a, n), h1(a, a.return);
					break;
				case 30:
					Cv(i, a, n), h1(a, a.return);
					break;
				case 7: h1(a, a.return);
				default: Cv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function wv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && td(n));
	}
	function Tv(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && td(e));
	}
	function Ev(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ey(e, t, n, r), t = t.sibling;
		else i && _0(t);
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && g0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ev(e, t, n, r), a & 2048 && d1(9, t);
				break;
			case 1:
				Ev(e, t, n, r);
				break;
			case 3:
				Ev(e, t, n, r), i && ev && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && td(a)));
				break;
			case 12:
				if (a & 2048) {
					Ev(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Ev(e, t, n, r);
				break;
			case 31:
			case 13:
				Ev(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && g0(t), o._visibility & 2 ? Ev(e, t, n, r) : (o._visibility |= 2, ty(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && g0(s), o._visibility & 2 ? Ev(e, t, n, r) : ny(e, t)), a & 2048 && wv(s, t);
				break;
			case 24:
				Ev(e, t, n, r), a & 2048 && Tv(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (l0(a.child, !0), l0(t.child, !0)), Ev(e, t, n, r);
				break;
			default: Ev(e, t, n, r);
		}
	}
	function ty(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ty(a, o, s, c, i), d1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ty(a, o, s, c, i)) : u._visibility & 2 ? ty(a, o, s, c, i) : ny(a, o), i && l & 2048 && wv(o.alternate, o);
					break;
				case 24:
					ty(a, o, s, c, i), i && l & 2048 && Tv(o.alternate, o);
					break;
				default: ty(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ny(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ny(n, r), i & 2048 && wv(r.alternate, r);
					break;
				case 24:
					ny(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				default: ny(n, r);
			}
			t = t.sibling;
		}
	}
	var ry = 8192;
	function iy(e, t, n) {
		if (e.subtreeFlags & ry) for (e = e.child; e !== null;) ay(e, t, n), e = e.sibling;
	}
	function ay(e, t, n) {
		switch (e.tag) {
			case 26:
				iy(e, t, n), e.flags & ry && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, hv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				iy(e, t, n), e.flags & ry && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = hv;
				hv = b8(e.stateNode.containerInfo), iy(e, t, n), hv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = ry, ry = 16777216, iy(e, t, n), ry = r) : iy(e, t, n));
				break;
			case 30:
				if ((e.flags & ry) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, n0 === null && (n0 = /* @__PURE__ */ new Map()), n0.set(r, i);
				}
				iy(e, t, n);
				break;
			default: iy(e, t, n);
		}
	}
	function oy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function sy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, uy(r, e);
			}
			oy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) cy(e), e = e.sibling;
	}
	function cy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				sy(e), e.flags & 2048 && f1(9, e, e.return);
				break;
			case 3:
			case 12:
				sy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ly(e)) : sy(e);
				break;
			default: sy(e);
		}
	}
	function ly(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, uy(r, e);
			}
			oy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					f1(8, t, t.return), ly(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, ly(t));
					break;
				default: ly(t);
			}
			e = e.sibling;
		}
	}
	function uy(e, t) {
		for (; w0 !== null;) {
			var n = w0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					f1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: td(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, w0 = r;
			else for (n = e; w0 !== null;) {
				r = w0;
				var i = r.sibling, a = r.return;
				if (sv(r), r === n) {
					w0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, w0 = i;
					break;
				}
				w0 = a;
			}
		}
	}
	var dy = {
		getCacheForType: function(e) {
			var t = bu(Eu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return bu(Eu).controller.signal;
		}
	}, fy = typeof WeakMap == "function" ? WeakMap : Map, G = 0, K = null, q = null, J = 0, Y = 0, py = null, my = !1, hy = !1, gy = !1, _y = 0, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = null, Ty = null, Ey = !1, e2 = 0, t2 = 0, n2 = 1e400, r2 = null, i2 = null, a2 = 0, o2 = null, s2 = null, c2 = 0, l2 = 0, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = 0, g2 = null;
	function _2() {
		return G & 2 && J !== 0 ? J & -J : D.T === null ? M() : h3();
	}
	function v2() {
		if (Sy === 0) {
			if (!(J & 536870912) || I) {
				var e = sn;
				!((sn <<= 1) & 3932160) && (sn = 262144), Sy = e;
			} else Sy = 536870912;
		}
		return (e = wf.current) !== null && (e.flags |= 32), Sy;
	}
	function y2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(pc(e.memoizedProps, n))), p2 === null && (p2 = []), p2.push(t.bind(null, r));
		}
	}
	function b2(e, t, n) {
		(e === K && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (e4(e, 0), w2(e, J, Sy, !1)), gn(e, n), G & 2 && e === K || (e === K && (!(G & 2) && (by |= n), vy === 4 && w2(e, J, Sy, !1)), c3(e));
	}
	function x2(e, t, n) {
		if (G & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || dn(e, t), a = r ? function(e, t) {
			var n = G;
			G |= 2;
			var r = r4(), a = i4();
			K !== e || J !== t ? (r2 = null, n2 = vt() + 500, e4(e, t)) : hy = dn(e, t);
			e: do
				try {
					if (Y !== 0 && q !== null) {
						t = q;
						var o = py;
						t: switch (Y) {
							case 1:
								Y = 0, py = null, f4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (yd(o)) {
									Y = 0, py = null, d4(t);
									break;
								}
								t = function() {
									Y !== 2 && Y !== 9 || K !== e || (Y = 7), c3(e);
								}, o.then(t, t);
								break e;
							case 3:
								Y = 7;
								break e;
							case 4:
								Y = 5;
								break e;
							case 7:
								yd(o) ? (Y = 0, py = null, d4(t)) : (Y = 0, py = null, f4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (q.tag) {
									case 26: s = q.memoizedState;
									case 5:
									case 27:
										var c = q;
										if (s ? fx(s) : c.stateNode.complete) {
											Y = 0, py = null;
											var l = c.sibling;
											if (l !== null) q = l;
											else {
												var u = c.return;
												u === null ? q = null : (q = u, p4(u));
											}
											break t;
										}
								}
								Y = 0, py = null, f4(e, t, o, 5);
								break;
							case 6:
								Y = 0, py = null, f4(e, t, o, 6);
								break;
							case 8:
								E2(), vy = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					l4();
					break;
				} catch (t) {
					t4(e, t);
				}
			while (1);
			return fu = du = null, D.H = r, D.A = a, G = n, q === null ? (K = null, J = 0, bc(), vy) : 0;
		}(e, t) : s4(e, t, !0), o = r;
		do {
			if (a === 0) {
				hy && !r && w2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !C2(n)) a = s4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = wy;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (e4(c, s).flags |= 256), (s = s4(c, s, !1)) !== 2 && s !== 6) {
								if (gy && !l) {
									c.errorRecoveryDisabledLanes |= o, by |= o, a = 4;
									break e;
								}
								o = Ty, Ty = a, o !== null && (Ty === null ? Ty = o : Ty.push.apply(Ty, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					e4(e, 0), w2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							w2(r, t, Sy, !my);
							break e;
						case 2:
							Ty = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = e2 + 300 - vt(), 10 < a)) {
						if (w2(r, t, Sy, !my), un(r, 0, !0) !== 0) break e;
						c2 = t, r.timeoutHandle = x6(S2.bind(null, r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, "Throttled", -0, 0), a);
						break e;
					}
					S2(r, n, Ty, r2, Ey, t, Sy, by, Cy, my, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		c3(e);
	}
	function S2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: gi
		}, n0 = null, ay(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? e2 - vt() : (a & 4194048) === a ? t2 - vt() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (c2 = a, e.cancelPendingCommit = m(h4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), w2(e, a, o, !l)) : h4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function C2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!us(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function w2(e, t, n, r) {
		t = fn(e, t), t &= ~xy, t &= ~by, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - nn(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && _n(e, n, t);
	}
	function T2() {
		return G & 6 ? !0 : (l3(0, !1), !1);
	}
	function E2() {
		if (q !== null) {
			if (Y === 0) var e = q.return;
			else e = q, fu = du = null, Tp(e), Td = null, Ed = 0, e = q;
			for (; e !== null;) u1(e.alternate, e), e = e.return;
			q = null;
		}
	}
	function e4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), c2 = 0, E2(), K = e, q = n = rl(e.current, null), J = t, Y = 0, py = null, my = !1, hy = dn(e, t), gy = !1, Cy = Sy = xy = by = yy = vy = 0, Ty = wy = null, Ey = !1, _y = fn(e, t), bc(), n;
	}
	function t4(e, t) {
		L = null, D.H = og, t === hd || t === _d ? (t = Cd(), Y = 3) : t === gd ? (t = Cd(), Y = 4) : Y = t === wg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, py = t, q === null && (vy = 1, vg(e, dl(t, e.current)));
	}
	function n4() {
		var e = wf.current;
		return e === null ? !0 : (J & 4194048) === J ? Tf === null : (J & 62914560) === J || J & 536870912 ? e === Tf : !1;
	}
	function r4() {
		var e = D.H;
		return D.H = og, e === null ? og : e;
	}
	function i4() {
		var e = D.A;
		return D.A = dy, e;
	}
	function o4() {
		vy = 4, my || (J & 4194048) !== J && wf.current !== null || (hy = !0), !(yy & 0x7ffffff) && !(by & 0x7ffffff) || K === null || w2(K, J, Sy, !1);
	}
	function s4(e, t, n) {
		var r = G;
		G |= 2;
		var i = r4(), a = i4();
		(K !== e || J !== t) && (r2 = null, e4(e, t)), t = !1;
		var o = vy;
		e: do
			try {
				if (Y !== 0 && q !== null) {
					var s = q, c = py;
					switch (Y) {
						case 8:
							E2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							wf.current === null && (t = !0);
							var l = Y;
							if (Y = 0, py = null, f4(e, s, c, l), n && hy) {
								o = 0;
								break e;
							}
							break;
						default: l = Y, Y = 0, py = null, f4(e, s, c, l);
					}
				}
				c4(), o = vy;
				break;
			} catch (t) {
				t4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, fu = du = null, G = r, D.H = i, D.A = a, q === null && (K = null, J = 0, bc()), o;
	}
	function c4() {
		for (; q !== null;) u4(q);
	}
	function l4() {
		for (; q !== null && !gt();) u4(q);
	}
	function u4(e) {
		var t = n1(e.alternate, e, _y);
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : q = t;
	}
	function d4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = d_(n, t, t.pendingProps, t.type, void 0, J);
				break;
			case 11:
				t = d_(n, t, t.pendingProps, t.type.render, t.ref, J);
				break;
			case 5:
				Tp(t);
				var r = t;
				r === El && (I ? (au(r), r.tag === 5 && r.stateNode != null && (F = r.stateNode)) : (au(r), I = !0));
			default: u1(n, t), t = q = il(t, _y), t = n1(n, t, _y);
		}
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : q = t;
	}
	function f4(e, t, n, r) {
		fu = du = null, Tp(t), Td = null, Ed = 0;
		var i = t.return;
		try {
			if (Cg(e, i, t, n, J)) {
				vy = 1, vg(e, dl(n, e.current)), q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw q = i, t;
			vy = 1, vg(e, dl(n, e.current)), q = null;
			return;
		}
		t.flags & 32768 ? (I || r === 1 ? e = !0 : hy || J & 536870912 ? e = !1 : (my = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = wf.current) !== null && r.tag === 13 && (r.flags |= 16384)), m4(t, e)) : p4(t);
	}
	function p4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				m4(t, my);
				return;
			}
			e = t.return;
			var n = c1(t.alternate, t, _y);
			if (n !== null) {
				q = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				q = t;
				return;
			}
			q = t = e;
		} while (t !== null);
		vy === 0 && (vy = 5);
	}
	function m4(e, t) {
		do {
			var n = l1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, q = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				q = e;
				return;
			}
			q = e = n;
		} while (e !== null);
		vy = 6, q = null;
	}
	function h4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			x4();
		while (a2 !== 0);
		if (G & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === K && (q = K = null, J = 0), s2 = t, o2 = e, c2 = n, u2 = a, d2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (l2 = s, s |= yc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - nn(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && _n(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), p2 = null, (n & 335544064) === n ? (m2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (m2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return mt(e, t);
				}(St, function() {
					return S4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), t0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = D.T, D.T = null, i = O.p, O.p = 2, a = G, G |= 4;
					try {
						tv(e, t, n);
					} finally {
						G = a, O.p = i, D.T = r;
					}
				}
				a2 = 1, t0 ? f2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, m2, v4, y4, _4, b4, S4, g4, null, null) : (v4(), y4(), b4());
			}(e, t, n, s, c, l, f);
		}
	}
	function g4(e) {
		a2 !== 0 && (0, o2.onRecoverableError)(e, { componentStack: null });
	}
	function _4() {
		a2 === 3 && (a2 = 0, bv(s2, o2), a2 = 4);
	}
	function v4() {
		if (a2 === 1) {
			a2 = 0;
			var e = o2, t = s2, n = c2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null;
				var i = O.p;
				O.p = 2;
				var a = G;
				G |= 4;
				try {
					E0 = U = !1, gv(t, e, n), n = m6;
					var o = gs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && hs(s.ownerDocument.documentElement, s)) {
						if (c !== null && _s(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ms(s, h), v = ms(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					G = a, O.p = i, D.T = r;
				}
			}
			e.current = t, a2 = 2;
		}
	}
	function y4() {
		if (a2 === 2) {
			a2 = 0;
			var e = o2, t = s2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = G;
				G |= 4;
				try {
					rv(e, t.alternate, t);
				} finally {
					G = i, O.p = r, D.T = n;
				}
			}
			a2 = 3;
		}
	}
	function b4() {
		if (a2 === 4 || a2 === 3) {
			a2 = 0;
			var e = f2;
			f2 = null, _t();
			var t = o2, n = s2, r = c2, i = d2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? a2 = 5 : (a2 = 0, s2 = o2 = null, X(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (i2 = null), xn(r), n = n.stateNode, tn && typeof tn.onCommitFiberRoot == "function") try {
				tn.onCommitFiberRoot(en, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = D.T, a = O.p, O.p = 2, D.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					D.T = n, O.p = a;
				}
			}
			if (i = p2, o = m2, m2 = null, i !== null && (p2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			c2 & 3 && x4(), c3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === g2 ? h2++ : (h2 = 0, g2 = t) : (h2 = 0, g2 = null), l3(0, !1);
		}
	}
	function X(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, td(t));
	}
	function x4() {
		return f2 !== null && (f2.skipTransition(), f2 = null), v4(), y4(), b4(), S4();
	}
	function S4() {
		if (a2 !== 5) return !1;
		var e = o2, t = l2;
		l2 = 0;
		var n = xn(c2), r = D.T, a = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = u2, u2 = null;
			var o = o2, s = c2;
			if (a2 = 0, s2 = o2 = null, c2 = 0, G & 6) throw Error(i(331));
			var c = G;
			if (G |= 4, cy(o.current), ey(o, o.current, s, n), G = c, l3(0, !1), tn && typeof tn.onPostCommitFiberRoot == "function") try {
				tn.onPostCommitFiberRoot(en, o);
			} catch {}
			return !0;
		} finally {
			O.p = a, D.T = r, X(e, t);
		}
	}
	function C4(e, t, n) {
		t = dl(n, t), t = bg(e.stateNode, t, 2), (e = df(e, t, 2)) !== null && (gn(e, 2), c3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) C4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				C4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (i2 === null || !i2.has(r))) {
					e = dl(n, e), n = xg(2), (r = df(t, n, 2)) !== null && (Sg(n, r, t, e), gn(r, 2), c3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new fy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (gy = !0, i.add(n), e = T4.bind(null, e, t, n), t.then(e, e));
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, K === e && (J & n) === n && (vy === 4 || vy === 3 && (J & 62914560) === J && 300 > vt() - e2 ? G & 2 ? xy |= n : e4(e, 0) : xy |= n, Cy === J && (Cy = 0)), c3(e);
	}
	function E4(e, t) {
		t === 0 && (t = mn()), (e = Cc(e, t)) !== null && (gn(e, t), c3(e));
	}
	function e3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), E4(e, n);
	}
	function t3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), E4(e, n);
	}
	var n3 = null, r3 = null, i3 = !1, a3 = !1, o3 = !1, s3 = 0;
	function c3(e) {
		e !== r3 && e.next === null && (r3 === null ? n3 = r3 = e : r3 = r3.next = e), a3 = !0, i3 || (i3 = !0, T6(function() {
			G & 6 ? mt(bt, u3) : d3();
		}));
	}
	function l3(e, t) {
		if (!o3 && a3) {
			o3 = !0;
			do
				for (var n = !1, r = n3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - nn(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, m3(r, a));
						} else a = J, !((a = un(r, r === K ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || dn(r, a) || (n = !0, m3(r, a));
					}
					r = r.next;
				}
			while (n);
			o3 = !1;
		}
	}
	function u3() {
		d3();
	}
	function d3() {
		a3 = i3 = !1;
		var e = 0;
		s3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = s3);
		for (var t = vt(), n = null, r = n3; r !== null;) {
			var i = r.next, a = f3(r, t);
			a === 0 ? (r.next = null, n === null ? n3 = i : n.next = i, i === null && (r3 = n)) : (n = r, (e !== 0 || a & 3) && (a3 = !0)), r = i;
		}
		a2 !== 0 && a2 !== 5 || l3(e, !1), s3 !== 0 && (s3 = 0);
	}
	function f3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - nn(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = pn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = K, n = J, n = un(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ht(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || dn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && ht(r), xn(n)) {
				case 2:
				case 8:
					n = xt;
					break;
				case 32:
					n = St;
					break;
				case 268435456:
					n = wt;
					break;
				default: n = St;
			}
			return r = p3.bind(null, e), n = mt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ht(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function p3(e, t) {
		if (a2 !== 0 && a2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (x4() && e.callbackNode !== n) return null;
		var r = J;
		return (r = un(e, e === K ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (x2(e, r, t), f3(e, vt()), e.callbackNode != null && e.callbackNode === n ? p3.bind(null, e) : null);
	}
	function m3(e, t) {
		if (x4()) return null;
		x2(e, t, !0);
	}
	function h3() {
		if (s3 === 0) {
			var e = od;
			e === 0 && (e = on, !((on <<= 1) & 261888) && (on = 256)), s3 = e;
		}
		return s3;
	}
	function g3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : hi(e);
	}
	for (var _3 = 0; _3 < uc.length; _3++) {
		var v3 = uc[_3];
		dc(v3.toLowerCase(), "on" + (v3[0].toUpperCase() + v3.slice(1)));
	}
	dc(nc, "onAnimationEnd"), dc(rc, "onAnimationIteration"), dc(ic, "onAnimationStart"), dc("dblclick", "onDoubleClick"), dc("focusin", "onFocus"), dc("focusout", "onBlur"), dc(ac, "onTransitionRun"), dc(oc, "onTransitionStart"), dc(sc, "onTransitionCancel"), dc(cc, "onTransitionEnd"), hr("onMouseEnter", ["mouseout", "mouseover"]), hr("onMouseLeave", ["mouseout", "mouseover"]), hr("onPointerEnter", ["pointerout", "pointerover"]), hr("onPointerLeave", ["pointerout", "pointerover"]), mr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), mr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), mr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), mr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), mr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), mr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var y3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), b3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(y3));
	function x3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						gc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						gc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[er];
		n === void 0 && (n = t[er] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (T3(t, e, 2, !1), n.add(r));
	}
	function S3(e, t, n) {
		var r = 0;
		t && (r |= 4), T3(n, e, r, t);
	}
	var C3 = "_reactListening" + Math.random().toString(36).slice(2);
	function w3(e) {
		if (!e[C3]) {
			e[C3] = !0, fr.forEach(function(t) {
				t !== "selectionchange" && (b3.has(t) || S3(t, !1, e), S3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[C3] || (t[C3] = !0, S3("selectionchange", !1, t));
		}
	}
	function T3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ei || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function E3(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = sr(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Ci(function() {
			var r = o, i = vi(n), s = [];
			e: {
				var c = lc.get(e);
				if (c !== void 0) {
					var l = ua, u = e;
					switch (e) {
						case "keypress": if (aa(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = to;
							break;
						case "focusin":
							u = "focus", l = ya;
							break;
						case "focusout":
							u = "blur", l = ya;
							break;
						case "beforeblur":
						case "afterblur":
							l = ya;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = _a;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = va;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = io;
							break;
						case nc:
						case rc:
						case ic:
							l = ba;
							break;
						case cc:
							l = ao;
							break;
						case "scroll":
						case "scrollend":
							l = fa;
							break;
						case "wheel":
							l = oo;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = xa;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = no;
							break;
						case "submit":
							l = ro;
							break;
						case "toggle":
						case "beforetoggle": l = so;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = wi(m, p)) != null && d.push(e6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== _i && (u = n.relatedTarget || n.fromElement) && (sr(u) || u[En])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? sr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = _a, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = no, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : lr(c), h = l == null ? u : lr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, sr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, n6) : null, c !== null && r6(s, u, c, d, !1), l !== null && f !== null && r6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? lr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = Eo;
					else if (bo(c)) {
						if (es) _ = ls;
						else {
							_ = ss;
							var v = os;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && fi(r.elementType) && (_ = Eo) : _ = cs;
					if (_ &&= _(e, r)) {
						xo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? lr(r) : window, e) {
					case "focusin":
						(bo(v) || v.contentEditable === "true") && (ys = v, bs = r, xs = null);
						break;
					case "focusout":
						xs = bs = ys = null;
						break;
					case "mousedown":
						Ss = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Ss = !1, Cs(s, n, i);
						break;
					case "selectionchange": if (vs) break;
					case "keydown":
					case "keyup": Cs(s, n, i);
				}
				var y;
				if (lo) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else vo ? go(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (po && n.locale !== "ko" && (vo || b !== "onCompositionStart" ? b === "onCompositionEnd" && vo && (y = ia()) : (ta = i, na = "value" in ta ? ta.value : ta.textContent, vo = !0)), v = t6(r, b), 0 < v.length && (b = new Sa(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = _o(n)) !== null) && (b.data = y))), (y = fo ? function(e, t) {
					switch (e) {
						case "compositionend": return _o(t);
						case "keypress": return t.which === 32 ? (ho = !0, mo) : null;
						case "textInput": return (e = t.data) === mo && ho ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (vo) return e === "compositionend" || !lo && go(e, t) ? (e = ia(), ra = na = ta = null, vo = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return po && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = t6(r, "onBeforeInput"), 0 < b.length && (v = new Sa("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = g3((i[Tn] || null).action), o = r.submitter;
						o && (t = (t = o[Tn] || null) ? g3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new ua("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (s3 !== 0) {
											var e = new FormData(i, o);
											yh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), yh(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(s, e, r, n, i);
			}
			x3(s, t);
		});
	}
	function e6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function t6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = wi(e, n)) != null && r.unshift(e6(e, i, a)), (i = wi(e, t)) != null && r.push(e6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function n6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function r6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = wi(n, a)) != null && o.unshift(e6(n, l, c)) : i || (l = wi(n, a)) != null && o.push(e6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var i6 = /\r\n?/g, a6 = /\u0000|\uFFFD/g;
	function o6(e) {
		return (typeof e == "string" ? e : "" + e).replace(i6, "\n").replace(a6, "");
	}
	function s6(e, t) {
		return t = o6(t), o6(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || ci(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && ci(e, "" + r);
				else return;
				break;
			case "className":
				xr(e, "class", r);
				break;
			case "tabIndex":
				xr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				xr(e, n, r);
				break;
			case "style":
				di(e, r, o);
				return;
			case "data": if (t !== "object") {
				xr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = hi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = hi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = gi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = hi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), br(e, "popover", r);
				break;
			case "xlinkActuate":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				br(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = pi.get(n) || n, br(e, n, r);
			else return;
		}
		P = !0;
	}
	function c6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				di(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") ci(e, r);
				else if (typeof r == "number" || typeof r == "bigint") ci(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = gi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!pr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Tn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					P = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : br(e, n, r);
				}
				return;
		}
		P = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				ri(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ai(e, !!r, n, !0) : ai(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				si(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < y3.length; r++) Q(y3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (fi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (P = !0), o = m;
							break;
						case "name":
							m !== f && (P = !0), a = m;
							break;
						case "checked":
							m !== f && (P = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (P = !0), d = m;
							break;
						case "value":
							m !== f && (P = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (P = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ni(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (P = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (P = !0), c = o;
						break;
					case "multiple": o !== l && (P = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ai(e, !!n, n ? [] : "", !1) : ai(e, !!n, t, !0)) : ai(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (P = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (P = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				oi(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (P = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (fi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[wn] = r, n[Tn] = t, l6(n, e, t), dr(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[ir] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = _(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = _(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), u(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), u(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = f(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		u(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		u(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = f(this._fragmentFiber);
		e !== null && (e = _(e), (e = h6(e).activeElement) !== null && u(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), u(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), u(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return u(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = f(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = f(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		u(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = h(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = sr(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = f(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = C(n, a, S)) === null ? t = !1 : (u(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = C(r, a, S)) === null ? t = !1 : (u(t, !0, x, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		u(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || f(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = _(r), Eb(e, n);
				return;
			}
			if ((r = _(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Eb(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = _(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), or(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[ir]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === gi && (e.onclick = null), or(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		or(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = O.d;
	O.d = {
		f: function() {
			var e = x8.f(), t = T2();
			return e || t;
		},
		r: function(e) {
			var t = cr(e);
			t !== null && t.tag === 5 && t.type === "form" ? xh(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + ti(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ti(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ti(n.imageSizes) + "\"]")) : i += "[href=\"" + ti(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = w({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[ar] = !0, o.onload = o.onerror = function() {
						N(o);
					}), dr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ti(r) + "\"][href=\"" + ti(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = w({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), dr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = ur(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = w({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), dr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = ur(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = w({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						dr(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = ur(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = w({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), dr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = ti(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), dr(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var a = (a = tt.current) ? b8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = ur(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = ur(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = ur(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + ti(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[ar]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[ar] = !0, t.onload = t.onerror = N.bind(null, t), l6(t, "link", n), dr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + ti(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ti(n.href) + "\"]");
				if (r) return t.instance = r, dr(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), dr(r), l6(r, "style", a), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = T8(n.href);
				var o = e.querySelector(E8(a));
				if (o) return t.state.loading |= 4, t.instance = o, dr(o), o;
				r = ex(n), (a = v8.get(a)) && ox(r, a), o = (e.ownerDocument || e).createElement("link"), dr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (a = e.querySelector(rx(o))) ? (t.instance = a, dr(a), a) : (r = n, (a = v8.get(o)) && (r = w({}, n), sx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), dr(a), l6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ir] || a[wn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, dr(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), dr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: ae,
		Provider: null,
		Consumer: null,
		_currentValue: xe,
		_currentValue2: xe,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = hn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hn(0), this.hiddenUpdates = hn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = Ec : Ec;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = uf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = df(e, r, t)) !== null && (b2(n, e, t), ff(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Cc(e, 67108864);
			t !== null && b2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _2();
			t = bn(t);
			var n = Cc(e, t);
			n !== null && b2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, o5(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, o5(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) E3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = cr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = ln(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - nn(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									c3(a), !(G & 6) && (n2 = vt() + 500, l3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = Cc(a, 2)) !== null && b2(s, a, 2), T2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && E3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else E3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = vi(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = sr(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (yt()) {
				case bt: return 2;
				case xt: return 8;
				case St:
				case Ct: return 32;
				case wt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = cr(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = sr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, Sn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, Sn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				_i = r, n.target.dispatchEvent(r), _i = null;
			} else return (t = cr(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = cr(n);
				a !== null && (e.splice(t, 3), t -= 3, yh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Tn] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Tn] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Tx(t.current, _2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), T2(), t[En] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = M();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.0") throw Error(i(527, a7, "19.3.0"));
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : l(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.0",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.3.0"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			en = s7.inject(o7), tn = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = hg, o = gg, s = _g;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = tl(3, null, null, t), e.current = a, a.stateNode = e, t = ed(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, cf(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, n7), e[En] = t.current, w3(e), new r7(t);
	};
})), 
// src/elements/read.ts
s4 = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = o4();
})))(), 
// src/styles.css?inline
c4 = ".ui-root{isolation:isolate;color:var(--ui-text);-webkit-tap-highlight-color:transparent;font:400 16px/22px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;position:relative}.ui-root *,.ui-root :before{box-sizing:border-box}.ui-root button,.ui-root input,.ui-root textarea{font:inherit;color:inherit}.ui-root button{cursor:pointer;touch-action:manipulation;background:0 0;border:0;margin:0;padding:0}.ui-root button:disabled{cursor:default}.ui-root :is(button,a,[tabindex]):focus-visible{outline:2px solid var(--ui-accent-text);outline-offset:3px}.ui-sr{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.ui-surface{isolation:isolate;position:relative}.ui-fill{z-index:-1;pointer-events:none;background:linear-gradient(var(--ui-sheen), transparent 60%), var(--ui-glass-fill);-webkit-backdrop-filter:blur(16px)saturate(1.6);backdrop-filter:blur(16px)saturate(1.6);box-shadow:0 10px 30px -8px var(--ui-shadow), 0 1px 3px var(--ui-shadow);position:absolute;inset:0;overflow:hidden}.ui-fill:before{content:\"\";border-radius:inherit;background:linear-gradient(160deg, var(--ui-rim-light), var(--ui-rim-shade) 45%, var(--ui-rim-shade) 65%, var(--ui-rim-light));padding:1.2px;position:absolute;inset:0;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor,source-over;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}[data-engine=refract] .ui-fill{background:linear-gradient(var(--ui-sheen), transparent 55%), color-mix(in srgb, var(--ui-glass-fill) 88%, transparent)}.ui-fill[data-dense],[data-engine=refract] .ui-fill[data-dense]{background:linear-gradient(var(--ui-sheen), transparent 60%), var(--ui-glass-dense)}.ui-fill[data-clear],[data-engine] .ui-fill[data-clear]{background:linear-gradient(var(--ui-glass-tint), transparent)}.ui-fill[data-nested],[data-engine] .ui-fill[data-nested]{background:var(--ui-lens);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}[data-engine=solid] .ui-fill:not([data-tone]){background:var(--ui-glass-solid);-webkit-backdrop-filter:none;backdrop-filter:none}[data-engine=solid] .ui-fill[data-nested]:not([data-tone]){background:var(--ui-well)}[data-engine] .ui-fill[data-tone]{background:linear-gradient(var(--ui-sheen), transparent 70%), var(--tone);background-blend-mode:soft-light, normal;-webkit-backdrop-filter:none;backdrop-filter:none}[data-tone=accent]{--tone:var(--ui-accent);--on-tone:var(--ui-on-accent);--tone-text:var(--ui-accent-text)}[data-tone=danger]{--tone:var(--ui-danger);--on-tone:var(--ui-on-danger);--tone-text:var(--ui-danger-text)}[data-tone=success]{--tone:var(--ui-success);--on-tone:var(--ui-on-success);--tone-text:var(--ui-success-text)}[data-tone=warning]{--tone:var(--ui-warning);--on-tone:var(--ui-on-warning);--tone-text:var(--ui-warning-text)}.ui-surface[data-tone]{color:var(--on-tone)}.ui-glow{opacity:0;background:radial-gradient(90px circle at var(--gx,50%) var(--gy,50%), var(--ui-glow), transparent);mix-blend-mode:overlay;transition:opacity .25s;position:absolute;inset:0}:hover>.ui-fill>.ui-glow,:active>.ui-fill>.ui-glow{opacity:1}.ui-backdrop{z-index:-1;background:var(--ui-canvas);position:absolute;inset:0;overflow:hidden}.ui-backdrop i{aspect-ratio:1;border-radius:var(--ui-round);filter:blur(34px);opacity:.85;width:46%;position:absolute}.ui-backdrop i:first-child{background:var(--ui-orbs-0);top:-12%;left:-8%}.ui-backdrop i:nth-child(2){background:var(--ui-orbs-1);top:8%;right:-10%}.ui-backdrop i:nth-child(3){background:var(--ui-orbs-2);bottom:-18%;left:12%}.ui-backdrop i:nth-child(4){background:var(--ui-orbs-3);width:34%;bottom:-10%;right:6%}.ui-root .ui-button{isolation:isolate;letter-spacing:-.1px;white-space:nowrap;touch-action:none;-webkit-user-select:none;user-select:none;justify-content:center;align-items:center;min-width:50px;height:50px;padding:0 22px;font-weight:600;display:inline-flex;position:relative}.ui-root .ui-button[data-size=sm]{min-width:38px;height:38px;padding:0 16px;font-size:14px}.ui-button[data-tone]{color:var(--on-tone)}.ui-button[data-off]{opacity:.45}.ui-button-face{align-items:center;gap:8px;display:inline-flex}.ui-dots{gap:5px;display:inline-flex}.ui-dots i{border-radius:var(--ui-round);background:currentColor;width:7px;height:7px;animation:.9s ease-in-out infinite alternate ui-dot}.ui-dots i:nth-child(2){animation-delay:.2s}.ui-dots i:nth-child(3){animation-delay:.4s}@keyframes ui-dot{0%{opacity:.35;transform:translateY(2px)}to{opacity:1;transform:translateY(-3px)}}.ui-root .ui-icon-button{border-radius:calc(24px * var(--ui-r));isolation:isolate;justify-content:center;align-items:center;width:48px;height:48px;display:inline-flex;position:relative}.ui-knob{border-radius:calc(12px * var(--ui-r));background:color-mix(in srgb, var(--ui-knob) calc(100% - var(--active,0) * 72%), transparent);width:38px;height:24px;box-shadow:0 2px 6px var(--ui-shadow), inset 0 1px 0 var(--ui-rim-light), inset 0 0 0 calc(var(--active,0) * 1px) var(--ui-rim-light);position:absolute;top:0;left:0}.ui-root .ui-switch{border-radius:calc(15px * var(--ui-r));background:var(--ui-well);touch-action:pan-y;flex:none;width:64px;height:30px;position:relative}.ui-root .ui-switch:after{content:\"\";position:absolute;inset:-9px}.ui-switch:disabled{opacity:.45}.ui-switch-on{border-radius:inherit;background:var(--ui-accent);position:absolute;inset:0}.ui-switch-slot{top:3px;width:38px;height:24px;position:absolute;inset-inline-start:calc(3px + var(--p) * 20px)}.ui-slider{touch-action:pan-y;cursor:pointer;-webkit-user-select:none;user-select:none;width:100%;height:44px;position:relative}.ui-slider[data-off]{opacity:.45;cursor:default}.ui-slider input{opacity:0;pointer-events:none;width:100%;height:100%;margin:0;position:absolute;inset:0}.ui-slider:has(input:focus-visible) .ui-knob{outline:2px solid var(--ui-accent-text);outline-offset:3px}.ui-rail{border-radius:calc(4px * var(--ui-r));background:var(--ui-well);height:8px;position:absolute;top:18px;left:0;right:0;overflow:hidden}.ui-rail span{width:calc(19px + var(--p) * (100% - 38px));background:var(--ui-accent);border-radius:calc(4px * var(--ui-r));position:absolute;inset-block:0;inset-inline-start:0}.ui-slider-slot{top:10px;width:38px;height:24px;position:absolute;inset-inline-start:calc(var(--p) * (100% - 38px))}.ui-bubble{border-radius:calc(12px * var(--ui-r));font-variant-numeric:tabular-nums;white-space:nowrap;background:var(--ui-glass-solid);box-shadow:0 4px 12px var(--ui-shadow);pointer-events:none;padding:2px 10px;font-weight:600;position:absolute;top:0;left:50%}.ui-tabbar{max-width:100%;display:inline-block}.ui-tabbar[data-floating]{z-index:20;left:50%;bottom:max(18px, env(safe-area-inset-bottom));position:fixed;transform:translate(-50%)}.ui-tabs{touch-action:pan-y;-webkit-user-select:none;user-select:none;padding:5px;display:flex;position:relative}.ui-lens{width:calc((100% - 10px) / var(--n));border-radius:calc(27px * var(--ui-r));background:var(--ui-lens);box-shadow:inset 0 1px 0 color-mix(in srgb, var(--ui-rim-light) calc(var(--active,0) * 100%), transparent), 0 4px 14px color-mix(in srgb, var(--ui-shadow) calc(var(--active,0) * 100%), transparent);position:absolute;inset-block:5px;inset-inline-start:calc(5px + var(--i) * (100% - 10px) / var(--n))}.ui-lens[hidden]{display:none}.ui-root .ui-tab{border-radius:calc(27px * var(--ui-r));width:78px;min-width:0;height:54px;color:var(--ui-text-muted);flex-direction:column;justify-content:center;align-items:center;transition:width .42s cubic-bezier(.3,.8,.3,1),height .42s cubic-bezier(.3,.8,.3,1),color .2s;display:flex;position:relative}.ui-tab[aria-current]{color:var(--ui-accent-text)!important}.ui-tab-icon{display:flex;position:relative}.ui-tab-icon b{top:-5px;border-radius:calc(8px * var(--ui-r));background:var(--ui-danger);min-width:16px;color:var(--ui-on-danger);padding:0 4px;font-size:12px;line-height:17px;position:absolute;inset-inline-start:13px}.ui-tab-label{height:14px;margin-top:3px;font-size:12px;font-weight:600;line-height:14px;transition:height .42s cubic-bezier(.3,.8,.3,1),margin .42s,opacity .2s;overflow:hidden}.ui-tabbar[data-min] .ui-tab{width:56px;height:44px}.ui-tabbar[data-min] .ui-tab-label{opacity:0;height:0;margin-top:0}.ui-layer{z-index:100;position:relative}.ui-dialog{width:100%;max-width:none;height:100%;max-height:none;color:inherit;background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:clip}.ui-dialog::backdrop{background:0 0}.ui-scrim{background:var(--ui-scrim);position:absolute;inset:0}.ui-sheet{max-width:560px;margin:0 auto;padding:0 8px;position:absolute;bottom:0;left:0;right:0}.ui-sheet-pane{flex-direction:column;height:calc(100% + 40px);display:flex}.ui-sheet-head{touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;padding:26px 64px 12px 24px;position:relative}.ui-sheet-head:active{cursor:grabbing}.ui-sheet-head h2{letter-spacing:-.3px;margin:0;font-size:20px;font-weight:600;line-height:26px}.ui-root .ui-grabber{border-radius:calc(12px * var(--ui-r));cursor:inherit;padding:9px 20px;position:absolute;top:0;left:50%;transform:translate(-50%)}.ui-grabber i{border-radius:calc(3px * var(--ui-r));background:var(--ui-text-muted);opacity:.6;width:38px;height:5px;display:block}.ui-root .ui-close{top:18px;border-radius:var(--ui-round);background:var(--ui-lens);place-items:center;width:36px;height:36px;display:grid;position:absolute;inset-inline-end:18px}.ui-sheet-body{overscroll-behavior:contain;flex:1;min-height:0;padding:4px 24px 24px;overflow:auto}.ui-catch{position:fixed;inset:0}.ui-menu{isolation:isolate;border-radius:calc(24px * var(--ui-r));position:fixed;overflow:clip}.ui-menu-icon{top:0;pointer-events:none;place-items:center;width:48px;height:48px;display:grid;position:absolute;inset-inline-end:0}.ui-menu-items{width:236px;padding:8px;position:absolute;top:0;left:0}.ui-root .ui-menu-items button{border-radius:calc(16px * var(--ui-r));text-align:start;justify-content:space-between;align-items:center;width:100%;height:48px;padding:0 14px;display:flex}.ui-root .ui-menu-items button:focus{background:var(--ui-lens);outline:none}.ui-menu-items button[data-danger]{color:var(--ui-danger-text)!important}.ui-card{padding:18px}.ui-root .ui-card-button{text-align:start;touch-action:manipulation;padding:18px}.ui-field{width:100%}.ui-field[data-off]{opacity:.45}.ui-field-box{isolation:isolate;border-radius:calc(18px * var(--ui-r));align-items:center;min-height:58px;padding-inline:16px;transition:box-shadow .2s;display:flex;position:relative}.ui-field-box:focus-within{box-shadow:0 0 0 2px var(--ui-accent-text)}.ui-field-box[data-error]{box-shadow:0 0 0 2px var(--ui-danger-text)}.ui-field-icon{color:var(--ui-text-muted);margin-inline-end:12px;display:flex}.ui-field-in{flex:1;min-width:0;position:relative}.ui-root .ui-field-in :is(input,textarea){resize:none;background:0 0;border:0;outline:0;width:100%;padding:26px 0 9px;display:block}.ui-field-in textarea{field-sizing:content;max-height:200px;margin-top:24px;padding-top:2px!important}.ui-field-in label{inset-inline-start:0;color:var(--ui-text-muted);transform-origin:0 0;pointer-events:none;white-space:nowrap;transition:transform .2s cubic-bezier(.3,.8,.3,1);position:absolute;top:18px}[dir=rtl] .ui-field-in label{transform-origin:100% 0}.ui-field-in :is(input,textarea):is(:focus,:not(:placeholder-shown))+label{transform:translateY(-10px)scale(.76)}.ui-field-box button{color:var(--ui-text-muted);margin-inline-end:-8px;padding:8px;display:flex}.ui-field p{color:var(--ui-text-muted);align-items:center;gap:5px;margin:7px 16px 0;font-size:13px;line-height:18px;display:flex}.ui-field p[data-error]{color:var(--ui-text)}.ui-root [role=alert]>svg{border-radius:var(--ui-round);background:var(--ui-danger);color:var(--ui-on-danger);padding:1.5px}.ui-toasts{width:-moz-fit-content;width:fit-content;max-width:calc(100vw - 24px);color:inherit;background:0 0;border:0;margin:0 auto;padding:0 0 24px;position:fixed;inset:14px 0 auto;overflow:visible}.ui-toast{cursor:grab;align-items:center;gap:12px;min-width:240px;padding:12px 18px 12px 12px;display:flex}.ui-toast-icon{border-radius:var(--ui-round);background:var(--tone);width:34px;height:34px;color:var(--on-tone);flex:none;place-items:center;display:grid}.ui-toast-text{flex:1;display:grid}.ui-toast-text b{font-weight:600}.ui-toast-text small{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-root .ui-toast button{color:var(--ui-accent-text);padding:8px;font-weight:600}.ui-chart{width:100%;min-width:0;margin:0}.ui-chart figcaption{color:var(--ui-text-muted);flex-wrap:wrap;gap:4px 16px;margin-bottom:10px;font-size:13px;display:flex}.ui-chart figcaption span,.ui-tip span{align-items:center;gap:6px;display:flex}.ui-chart figcaption i,.ui-tip i{border-radius:calc(2px * var(--ui-r));width:12px;height:3px}.ui-plot{touch-action:pan-y;border-radius:calc(8px * var(--ui-r));min-width:0;position:relative}.ui-plot svg{display:block;overflow:visible}.ui-plot text{fill:var(--ui-text-muted);font-variant-numeric:tabular-nums;font-size:12px}.ui-grid{stroke:var(--ui-hairline)}.ui-goal{stroke:var(--ui-text-muted);stroke-dasharray:4 4}.ui-cross{stroke:var(--ui-text-muted)}.ui-dot{stroke:var(--ui-glass-solid);stroke-width:2px}.ui-curtain{transform-origin:0 0;animation:.9s cubic-bezier(.3,.7,.2,1) ui-curtain}@keyframes ui-curtain{0%{transform:scaleX(0)}}.ui-tip{border-radius:calc(14px * var(--ui-r));background:var(--ui-glass-solid);box-shadow:0 6px 20px var(--ui-shadow);pointer-events:none;white-space:nowrap;font-variant-numeric:tabular-nums;padding:8px 12px;font-size:13px;line-height:18px;position:absolute;bottom:calc(100% - 26px);transform:translate(-50%)}.ui-tip small{color:var(--ui-text-muted);font-size:12px}.ui-root .ui-stat{flex-direction:column;align-items:flex-start;gap:6px;min-width:168px;display:flex}.ui-stat-top{color:var(--ui-text-muted);justify-content:space-between;align-self:stretch;gap:12px;font-size:13px;line-height:18px;display:flex}.ui-stat-top svg{color:var(--ui-accent-text)}.ui-roll{--line:34px;font-size:28px;line-height:var(--line);letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-weight:700;display:inline-flex}.ui-digit{height:var(--line);overflow:hidden}.ui-digit>span{transition:transform .6s cubic-bezier(.3,1.3,.4,1);display:block}.ui-digit i{height:var(--line);font-style:normal;display:block}.ui-delta{color:var(--ui-text-muted);align-items:center;gap:4px;font-size:13px;line-height:18px;display:inline-flex}.ui-delta[data-good=true] :is(svg,b){color:var(--ui-success-text)}.ui-delta[data-good=false] :is(svg,b){color:var(--ui-danger-text)}.ui-liquid{pointer-events:none;vertical-align:top;display:inline-block;position:relative}.ui-liquid>div,.ui-liquid-pane{position:absolute;inset:0}.ui-liquid>div{filter:none}.ui-liquid svg{position:absolute}.ui-liquid>div>svg{filter:drop-shadow(0 6px 10px var(--ui-shadow));inset:0;overflow:visible}.ui-liquid-pane{background:linear-gradient(var(--ui-sheen), transparent 70%), var(--ui-glass-dense);-webkit-backdrop-filter:blur(12px)saturate(1.6);backdrop-filter:blur(12px)saturate(1.6)}.ui-liquid[data-tone] .ui-liquid-pane{background:var(--tone)}.ui-liquid[data-tone] button{color:var(--on-tone)}[data-engine=solid] .ui-liquid:not([data-tone]) .ui-liquid-pane{background:var(--ui-glass-solid);-webkit-backdrop-filter:none;backdrop-filter:none}.ui-root .ui-liquid button{border-radius:var(--ui-round);pointer-events:auto;place-items:center;display:grid;position:absolute}.ui-root .ui-liquid button[inert]{pointer-events:none}.ui-liquid button svg{position:static}@media (prefers-reduced-motion:reduce){.ui-root *,.ui-root :before{transition-duration:.01ms!important;animation-duration:.01ms!important}}.ui-root :is(.ui-link,.ui-tick,.ui-crumbs button,.ui-window-bar button,.ui-banner-close,.ui-head button,.ui-retro header button):after{content:\"\";position:absolute;inset:-6px}.ui-root .ui-tick.ui-tick:after{inset:-12px}.ui-root :is(input,textarea)::placeholder{color:var(--ui-text-muted);opacity:1}.ui-root [data-off]{opacity:.45;cursor:default}.ui-icon-button[data-tone]{color:var(--on-tone)}.ui-root .ui-icon-button{min-width:0;padding:0}.ui-root .ui-chip{isolation:isolate;white-space:nowrap;align-items:center;gap:6px;height:38px;padding:0 15px;font-size:14px;font-weight:600;display:inline-flex;position:relative}.ui-chip[data-tone]{color:var(--on-tone)}.ui-chip span{display:inline-flex}.ui-action{flex-direction:column;align-items:flex-end;display:inline-flex;position:relative}.ui-action[data-floating]{z-index:21;inset-inline-end:20px;bottom:max(20px, env(safe-area-inset-bottom));position:fixed}.ui-action-list{bottom:calc(100% + 12px);flex-direction:column;align-items:flex-end;gap:10px;display:flex;position:absolute;inset-inline-end:0}.ui-root .ui-action-item{isolation:isolate;border-radius:calc(23px * var(--ui-r));white-space:nowrap;transform-origin:100% 100%;align-items:center;gap:12px;height:46px;padding:0 16px 0 20px;font-weight:600;display:flex;position:relative}.ui-choice{cursor:pointer;align-items:center;gap:12px;min-height:48px;padding:6px 0;display:flex;position:relative}.ui-choice input{opacity:0;position:absolute}.ui-choice small{color:var(--ui-text-muted);font-size:13px;line-height:18px;display:block}.ui-mark{border-radius:calc(9px * var(--ui-r));background:var(--ui-well);width:26px;height:26px;color:var(--ui-on-accent);box-shadow:inset 0 0 0 1px var(--ui-hairline);flex:none;place-items:center;transition:background .2s,transform .35s cubic-bezier(.3,1.8,.4,1);display:grid}.ui-mark[data-round]{border-radius:var(--ui-round)}.ui-mark path{fill:none;stroke:currentColor;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1px;opacity:0;transition:stroke-dashoffset .28s ease-out,opacity 50ms}.ui-mark i{border-radius:var(--ui-round);background:currentColor;width:11px;height:11px;transition:transform .35s cubic-bezier(.3,1.8,.4,1);transform:scale(0)}.ui-choice:active .ui-mark{transform:scale(.86)}input:checked+.ui-mark{background:var(--ui-accent)}input:checked+.ui-mark path{stroke-dashoffset:0;opacity:1}input:checked+.ui-mark i{transform:scale(1)}.ui-choice input:focus-visible+.ui-mark{outline:2px solid var(--ui-accent-text);outline-offset:3px}.ui-segmented{border-radius:calc(22px * var(--ui-r));background:var(--ui-well);width:100%;padding:3px}.ui-segments{touch-action:pan-y;-webkit-user-select:none;user-select:none;display:flex;position:relative}.ui-lens[data-raised]{width:calc(100% / var(--n));border-radius:calc(19px * var(--ui-r));background:var(--ui-lens-raised);box-shadow:0 1px 4px var(--ui-shadow), inset 0 1px 0 var(--ui-rim-light);inset-block:0;inset-inline-start:calc(var(--i) * 100% / var(--n))}.ui-segments label{cursor:pointer;flex:1 1 0;place-items:center;min-width:0;height:38px;font-size:15px;font-weight:600;display:grid;position:relative}.ui-segments input{opacity:0;pointer-events:none;position:absolute}.ui-segments span{text-overflow:ellipsis;white-space:nowrap;max-width:100%;color:var(--ui-text-muted);align-items:center;gap:6px;padding-inline:6px;transition:color .2s;display:flex;overflow:hidden}.ui-segments input:checked+span{color:var(--ui-text)}.ui-segments label:has(input:focus-visible){outline:2px solid var(--ui-accent-text);border-radius:calc(19px * var(--ui-r))}.ui-stepper{display:inline-block}.ui-stepper-row{-webkit-user-select:none;user-select:none;align-items:center;height:48px;display:flex}.ui-stepper [role=spinbutton]{border-radius:calc(10px * var(--ui-r))}.ui-root .ui-stepper button{touch-action:none;place-items:center;width:48px;height:48px;transition:transform .15s;display:grid}.ui-stepper button:active{transform:scale(.8)}.ui-stepper button:disabled{opacity:.35}.ui-stepper .ui-roll{justify-content:center;min-width:34px;font-size:20px;line-height:26px}.ui-stepper .ui-digit,.ui-stepper .ui-digit i{height:26px}.ui-search{isolation:isolate;border-radius:calc(25px * var(--ui-r));align-items:center;height:50px;display:flex;position:relative;overflow:clip}.ui-search>button{flex:none;place-items:center;width:50px;height:50px;display:grid}.ui-root .ui-search input{appearance:none;background:0 0;border:0;outline:0;flex:1;min-width:0;height:100%;padding:0}.ui-search input::-webkit-search-cancel-button{display:none}.ui-search:focus-within{box-shadow:0 0 0 2px var(--ui-accent-text)}.ui-range{width:100%}.ui-range-head{justify-content:space-between;gap:16px;display:flex}.ui-range-head b{font-variant-numeric:tabular-nums;color:var(--ui-text-muted);font-weight:600}.ui-slider-slot:has(input:focus-visible) .ui-knob{outline:2px solid var(--ui-accent-text);outline-offset:3px}.ui-taginput{gap:10px;width:100%;display:grid}.ui-taginput p{color:var(--ui-text-muted);margin:0 16px;font-size:13px;line-height:18px}.ui-tag-box{cursor:text;padding:10px 14px 12px}.ui-tag-box label{color:var(--ui-text-muted);justify-content:space-between;font-size:13px;line-height:18px;display:flex}.ui-tag-box:focus-within{box-shadow:0 0 0 2px var(--ui-accent-text)}.ui-taginput .ui-tags{touch-action:auto;flex-wrap:wrap;gap:8px;padding:8px 0 0;display:flex}.ui-tag-item{border-radius:calc(18px * var(--ui-r));background:var(--ui-accent-soft);align-items:center;height:36px;padding-inline-start:14px;font-size:14px;font-weight:600;display:inline-flex}.ui-root .ui-tag-item button{place-items:center;width:36px;height:36px;display:grid}.ui-root .ui-tags input{background:0 0;border:0;outline:0;flex:1;min-width:80px;height:36px;padding:0}.ui-suggest{flex-wrap:wrap;gap:8px;display:flex}.ui-root .ui-suggest button{border-radius:calc(18px * var(--ui-r));background:var(--ui-well);align-items:center;gap:5px;height:36px;padding:0 13px;font-size:14px;display:inline-flex}.ui-code p{justify-content:center;align-items:center;gap:5px;margin:10px 0 0;font-size:13px;display:flex}.ui-code-boxes{justify-content:center;gap:8px;display:flex;position:relative}.ui-code-box{isolation:isolate;border-radius:calc(14px * var(--ui-r));flex:0 auto;place-items:center;width:46px;min-width:0;height:58px;font-size:24px;transition:box-shadow .15s;display:grid;position:relative}.ui-code-box[data-on]{box-shadow:0 0 0 2px var(--ui-accent-text)}.ui-code-box[data-error]{box-shadow:0 0 0 2px var(--ui-danger-text)}.ui-code-box i{border-radius:calc(1px * var(--ui-r));background:var(--ui-accent-text);width:2px;height:26px;animation:1s steps(2,jump-none) infinite ui-caret}@keyframes ui-caret{to{opacity:0}}.ui-root .ui-code-boxes input{opacity:0;width:100%;font-size:16px;position:absolute;inset:0}.ui-pop-layer{width:100%;height:100%;color:inherit;pointer-events:none;background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:visible}.ui-pop{pointer-events:auto;max-width:calc(100vw - 16px);position:fixed}.ui-pop-pane{max-height:calc(100dvh - 32px);overflow:clip auto}.ui-root .ui-field-button{text-align:start;width:100%;padding-inline:16px 12px}.ui-field-text{flex:1;min-width:0;display:grid;position:relative}.ui-field-text small{color:var(--ui-text-muted);font-size:16px;line-height:22px}.ui-field-text[data-up] small{font-size:12px;line-height:17px}.ui-field-text span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ui-field-end{color:var(--ui-text-muted);display:flex}.ui-options{padding:8px}.ui-root .ui-options button{border-radius:calc(16px * var(--ui-r));text-align:start;align-items:center;gap:12px;width:100%;min-height:48px;padding:7px 14px;display:flex}.ui-options button>span{flex:1}.ui-options button:focus{background:var(--ui-lens);outline:none}.ui-options button[aria-selected=true]{color:var(--ui-accent-text);font-weight:600}.ui-options small{color:var(--ui-text-muted);font-size:13px;font-weight:400;line-height:18px;display:block}.ui-calendar{width:332px;max-width:100%;padding:14px 12px 12px}.ui-cal-head{align-items:center;padding:0 0 8px 8px;display:flex}.ui-cal-head b{flex:1;font-weight:600}.ui-root .ui-cal-head button{border-radius:var(--ui-round);place-items:center;width:40px;height:40px;display:grid}.ui-cal-head button:hover{background:var(--ui-lens)}.ui-cal-clip{min-height:252px;overflow:clip}.ui-week{grid-template-columns:repeat(7,1fr);display:grid}.ui-week[aria-hidden]{text-align:center;color:var(--ui-text-muted);font-size:12px;line-height:24px}.ui-week>[role=gridcell]{background-clip:content-box;justify-items:center;height:42px;padding:1px 0;display:grid}.ui-week>[data-between]{background-color:var(--ui-accent-soft)}.ui-week>[data-start]{background-image:linear-gradient(to right, transparent 50%, var(--ui-accent-soft) 50%)}.ui-week>[data-end]{background-image:linear-gradient(to left, transparent 50%, var(--ui-accent-soft) 50%)}.ui-root .ui-week button{border-radius:var(--ui-round);font-variant-numeric:tabular-nums;width:40px;height:40px;position:relative}.ui-week button:hover{background:var(--ui-lens)}.ui-week button[data-today]{color:var(--ui-accent-text);font-weight:700}.ui-root .ui-week button[data-on]{background:var(--ui-accent);color:var(--ui-on-accent);font-weight:600}.ui-week button:disabled{opacity:.35}.ui-week button i{border-radius:var(--ui-round);background:currentColor;width:5px;height:5px;position:absolute;bottom:5px;left:calc(50% - 2.5px)}.ui-date-pop{flex-wrap:wrap;justify-content:center;align-items:center;padding:6px;display:flex}.ui-date-pop .ui-fill{display:none}.ui-time{justify-content:center;align-items:center;gap:6px;padding:0 12px;display:flex;position:relative}.ui-time>b{font-size:20px}.ui-time-band{inset-inline:6px;border-radius:calc(14px * var(--ui-r));background:var(--ui-lens);height:40px;position:absolute;top:calc(50% - 20px)}.ui-wheel{scroll-snap-type:y mandatory;scrollbar-width:none;box-sizing:border-box;border-radius:calc(14px * var(--ui-r));cursor:grab;-webkit-user-select:none;user-select:none;width:68px;height:200px;padding:80px 0;position:relative;overflow-y:scroll;-webkit-mask:linear-gradient(#0000,#000 35% 65%,#0000);mask:linear-gradient(#0000,#000 35% 65%,#0000)}.ui-wheel span{scroll-snap-align:center;font-variant-numeric:tabular-nums;place-items:center;height:40px;font-size:20px;transition:transform .15s,opacity .15s;display:grid}.ui-wheel span[data-far=\"0\"]{font-weight:600}.ui-wheel span[data-far=\"1\"]{opacity:.7;transform:scale(.9)rotateX(20deg)}.ui-wheel span[data-far=\"2\"],.ui-wheel span[data-far=\"3\"]{opacity:.45;transform:scale(.78)rotateX(40deg)}.ui-upload{gap:10px;width:100%;display:grid}.ui-root .ui-drop{isolation:isolate;border-radius:calc(24px * var(--ui-r));justify-items:center;gap:2px;width:100%;padding:24px 16px 20px;display:grid;position:relative}.ui-drop>span{color:var(--ui-accent-text)}.ui-drop b{font-weight:600}.ui-drop small,.ui-file small{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-drop[data-over]{box-shadow:0 0 0 2px var(--ui-accent-text)}.ui-file{align-items:center;gap:12px;min-height:58px;padding:10px 8px 10px 16px;display:flex}.ui-file>svg{color:var(--ui-text-muted);flex:none}.ui-file-text{flex:1;min-width:0;display:grid}.ui-file b{text-overflow:ellipsis;white-space:nowrap;font-weight:600;overflow:hidden}.ui-file small[data-error]{color:var(--ui-danger-text)}.ui-file-ok{color:var(--ui-success-text);display:flex}.ui-root .ui-file button{flex:none;place-items:center;width:40px;height:40px;display:grid}.ui-bar{border-radius:calc(3px * var(--ui-r));background:var(--ui-well);height:5px;margin-top:6px;overflow:hidden}.ui-bar i{border-radius:calc(3px * var(--ui-r));background:var(--ui-accent);height:100%;transition:width .4s cubic-bezier(.3,.8,.3,1);display:block}.ui-message{transform-origin:0 100%;flex-direction:column;align-items:flex-start;gap:3px;display:flex}.ui-message[data-mine]{transform-origin:100% 100%;align-items:flex-end}.ui-message small{color:var(--ui-text-muted);padding-inline:8px;font-size:12px;line-height:16px}.ui-bubble-pane{overflow-wrap:anywhere;white-space:pre-wrap;max-width:82%;padding:9px 15px}.ui-bubble-pane .ui-dots{align-items:center;height:22px}.ui-chatbar{align-items:flex-end;width:100%;padding:4px;display:flex}.ui-chatbar:focus-within{box-shadow:0 0 0 2px var(--ui-accent-text);border-radius:calc(26px * var(--ui-r))}.ui-root .ui-chatbar button{flex:none;place-items:center;width:44px;height:44px;display:grid}.ui-root .ui-chatbar .ui-send{border-radius:var(--ui-round);background:var(--tone);width:36px;height:36px;color:var(--on-tone);margin:4px}.ui-root .ui-chatbar textarea{resize:none;field-sizing:content;background:0 0;border:0;outline:0;flex:1;min-width:0;max-height:160px;padding:11px 12px}.ui-center[open]{place-items:center;display:grid}.ui-alert{width:min(340px,100vw - 48px);position:relative}.ui-alert-pane{padding:22px}.ui-alert-pane h2,.ui-drawer-head h2{letter-spacing:-.3px;margin:0;font-size:20px;font-weight:600;line-height:26px}.ui-alert-pane p{color:var(--ui-text-muted);margin:6px 0 0}.ui-alert-pane>div{gap:10px;margin-top:20px;display:flex}.ui-alert-pane>div>*{flex:1}.ui-drawer{max-width:calc(100vw - 64px);position:absolute;top:8px;bottom:8px}.ui-drawer-pane{flex-direction:column;gap:14px;height:100%;padding:18px 16px;display:flex;overflow:auto}.ui-drawer-pane>.ui-fill{position:absolute}.ui-drawer-head{padding:4px 56px 0 6px}.ui-tooltip{display:inline-flex}.ui-hint{border-radius:calc(14px * var(--ui-r));background:var(--ui-glass-solid);max-width:min(280px,100vw - 24px);box-shadow:0 6px 18px var(--ui-shadow), 0 0 0 1px var(--ui-rim-shade);padding:9px 13px;font-size:14px;line-height:20px;position:fixed}.ui-hint:after{content:\"\";left:calc(var(--point) - 6px);border-radius:calc(2px * var(--ui-r));background:inherit;width:12px;height:12px;position:absolute;top:-5px;transform:rotate(45deg)}.ui-hint[data-above]:after{top:auto;bottom:-5px}.ui-nav{align-items:center;gap:12px;width:100%;display:flex}.ui-nav>div{flex:1;min-width:0}.ui-nav :is(h1,p){text-overflow:ellipsis;white-space:nowrap;margin:0;overflow:hidden}.ui-nav h1{letter-spacing:-.1px;font-size:16px;font-weight:600;line-height:21px}.ui-nav p{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-badge{border-radius:calc(11px * var(--ui-r));text-align:center;font-variant-numeric:tabular-nums;background:var(--ui-danger);min-width:22px;color:var(--ui-on-danger);padding:0 7px;font-size:13px;font-weight:600;line-height:22px;display:inline-block}.ui-list{width:100%}.ui-list ul{border-radius:inherit;margin:0;padding:0;list-style:none;overflow:hidden}.ui-list li+li{box-shadow:inset 0 1px 0 var(--ui-hairline)}.ui-row{align-items:center;gap:12px;min-height:58px;padding:10px 16px;transition:background .15s;display:flex;position:relative}.ui-row[data-live]:hover{background:color-mix(in srgb, var(--ui-lens) 60%, transparent)}.ui-row[data-live]:active{background:var(--ui-lens)}.ui-row-icon{border-radius:calc(11px * var(--ui-r));background:var(--ui-accent-soft);flex:none;place-items:center;width:34px;height:34px;display:grid}.ui-row-icon svg{width:18px;height:18px}.ui-root .ui-row-text{text-align:start;min-width:0;color:inherit;letter-spacing:-.1px;flex-direction:column;flex:1;gap:1px;font-weight:600;text-decoration:none;display:flex;outline:none!important}.ui-row :is(a,button).ui-row-text:after{content:\"\";border-radius:calc(14px * var(--ui-r));position:absolute;inset:0}.ui-row-text:focus-visible:after{box-shadow:inset 0 0 0 2px var(--ui-accent-text)}.ui-row-text small{letter-spacing:0;color:var(--ui-text-muted);font-size:13px;font-weight:400;line-height:18px}.ui-row[data-danger] :is(.ui-row-icon,.ui-row-text){color:var(--ui-danger-text)}.ui-row-end{z-index:1;display:flex;position:relative}.ui-row-end:not(:has(button,input,select,a)){pointer-events:none}.ui-row-arrow{color:var(--ui-text-muted);flex:none;transition:transform .35s cubic-bezier(.3,1.6,.4,1)}.ui-row[data-live]:is(:hover,:active) .ui-row-arrow{transform:translate(4px)}[dir=rtl] :is(.ui-row-arrow,.ui-nav svg,.ui-carousel-foot svg){scale:-1 1}.ui-swipe{width:100%;position:relative}.ui-swipe-actions{justify-content:flex-end;align-items:center;display:flex;position:absolute;inset:0}.ui-root .ui-swipe-button{border-radius:var(--ui-round);background:var(--tone);width:50px;height:50px;color:var(--on-tone);flex:none;place-items:center;margin:0 12px;display:grid}.ui-swipe-row{touch-action:pan-y;-webkit-user-select:none;user-select:none;cursor:grab;position:relative}.ui-reorder{width:100%}.ui-reorder ul{margin:0;padding:0;list-style:none}.ui-reorder li{border-radius:calc(20px * var(--ui-r));align-items:center;min-height:60px;padding-inline-start:16px;display:flex;position:relative}.ui-reorder li:before{content:\"\";z-index:-1;border-radius:calc(20px * var(--ui-r));background:var(--ui-glass-solid);box-shadow:0 8px 22px var(--ui-shadow);opacity:0;transition:opacity .15s;position:absolute;inset:0 4px}.ui-reorder li[data-held]:before{opacity:1}.ui-reorder li+li:after{content:\"\";inset-inline:16px 0;background:var(--ui-hairline);height:1px;position:absolute;top:0}.ui-reorder li>div{flex:1;min-width:0}.ui-reorder b{font-weight:600}.ui-root .ui-grip{border-radius:calc(20px * var(--ui-r));width:56px;height:60px;color:var(--ui-text-muted);cursor:grab;touch-action:none;place-items:center;display:grid}.ui-grip:active{cursor:grabbing}.ui-root .ui-grip:focus-visible{outline-offset:-4px}.ui-accordion{interpolate-size:allow-keywords;width:100%}.ui-accordion details+details{border-top:1px solid var(--ui-hairline)}.ui-accordion summary{letter-spacing:-.1px;cursor:pointer;border-radius:calc(26px * var(--ui-r));justify-content:space-between;align-items:center;gap:12px;min-height:54px;padding:12px 18px;font-weight:600;list-style:none;display:flex}.ui-accordion summary::-webkit-details-marker{display:none}.ui-accordion summary:focus-visible{outline:2px solid var(--ui-accent-text);outline-offset:-4px}.ui-accordion summary svg{color:var(--ui-text-muted);flex:none;transition:transform .4s cubic-bezier(.3,1.3,.4,1)}.ui-accordion [open] summary svg{transform:rotate(180deg)}.ui-accordion details::details-content{opacity:0;height:0;transition:height .38s cubic-bezier(.3, 1.15, .4, 1), opacity .25s, content-visibility .38s allow-discrete;overflow:clip}.ui-accordion details[open]::details-content{opacity:1;height:auto}.ui-accordion details>div{color:var(--ui-text-muted);padding:0 18px 18px}.ui-carousel{width:100%}.ui-carousel ul{gap:var(--gap);scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;margin:-24px -20px;padding:24px 20px;scroll-padding-inline:20px;list-style:none;display:flex;overflow-x:auto}.ui-carousel ul::-webkit-scrollbar{display:none}.ui-carousel ul:focus-visible{outline:none}.ui-carousel ul:focus-visible+.ui-carousel-foot{outline:2px solid var(--ui-accent-text);outline-offset:4px;border-radius:calc(18px * var(--ui-r))}.ui-carousel li{flex:0 0 calc(100% - var(--peek));scroll-snap-align:start;scroll-snap-stop:always;transform:perspective(900px) scale(calc(1 - max(var(--off,0), -1 * var(--off,0)) * .07)) rotateY(calc(var(--off,0) * 7deg))}.ui-carousel li:last-child{margin-inline-end:var(--peek)}.ui-carousel li .ui-card{height:100%}.ui-carousel li>.ui-surface>.ui-fill{background:linear-gradient(var(--ui-sheen), transparent 60%), var(--ui-glass-dense);box-shadow:0 8px 22px -8px var(--ui-shadow)}.ui-carousel-foot{justify-content:center;align-items:center;gap:10px;margin-top:12px;display:flex}.ui-carousel-foot span{gap:6px;display:flex}.ui-carousel-foot i{border-radius:calc(4px * var(--ui-r));background:var(--ui-text);opacity:.35;width:7px;height:7px;transition:width .3s cubic-bezier(.3,1.3,.4,1),opacity .2s}.ui-carousel-foot i[data-on]{opacity:1;width:22px}.ui-root .ui-carousel-foot button{border-radius:var(--ui-round);place-items:center;width:36px;height:36px;transition:background .15s;display:grid}.ui-carousel-foot button:hover:not(:disabled){background:var(--ui-lens)!important}.ui-carousel-foot button:disabled{opacity:.35}.ui-steps{width:100%;margin:0;padding:0;list-style:none;display:flex}.ui-steps li{min-width:0;color:var(--ui-text-muted);flex:1;font-size:13px;line-height:18px;position:relative}.ui-steps li>*{text-align:center;justify-items:center;gap:6px;width:100%;display:grid}.ui-root .ui-steps button{border-radius:calc(14px * var(--ui-r))}.ui-steps li[aria-current]{color:var(--ui-text);font-weight:700}.ui-steps i{border-radius:var(--ui-round);background:var(--ui-glass-solid);width:30px;height:30px;box-shadow:inset 0 0 0 1px var(--ui-hairline);place-items:center;font-style:normal;font-weight:700;transition:transform .45s cubic-bezier(.3,1.8,.4,1),background .2s,color .2s;display:grid}.ui-steps li[data-reached] i{background:var(--ui-accent);color:var(--ui-on-accent)}.ui-steps li[aria-current] i{transform:scale(1.12)}.ui-steps li+li:before,.ui-steps li+li:after{content:\"\";top:14px;border-radius:calc(2px * var(--ui-r));background:var(--ui-well);width:calc(100% - 42px);height:3px;position:absolute;inset-inline-start:calc(21px - 50%)}.ui-steps li+li:after{background:var(--ui-accent);clip-path:inset(0 100% 0 0);transition:clip-path .4s ease-out}[dir=rtl] .ui-steps li+li:after{clip-path:inset(0 0 0 100%)}.ui-steps li[data-reached]+li[data-reached]:after{clip-path:inset(0)!important}.ui-timeline{width:100%;padding:18px}.ui-timeline ol{margin:0;padding:0;list-style:none}.ui-timeline li{gap:12px;display:flex;position:relative}.ui-timeline li:not(:last-child){padding-bottom:18px}.ui-timeline li:not(:last-child):before{content:\"\";top:32px;bottom:0;background:var(--ui-hairline);width:2px;position:absolute;inset-inline-start:15px}.ui-timeline i{border-radius:var(--ui-round);background:var(--tone,var(--ui-lens));width:32px;height:32px;color:var(--on-tone,inherit);flex:none;place-items:center;display:grid}.ui-timeline i svg{width:16px;height:16px}.ui-timeline i b{border-radius:var(--ui-round);background:currentColor;width:8px;height:8px}.ui-timeline li>div{flex:1;grid-template-columns:1fr auto;gap:0 8px;padding-top:5px;display:grid}.ui-timeline strong{font-weight:600}.ui-timeline :is(time,p){color:var(--ui-text-muted);margin:0;font-size:13px;line-height:20px}.ui-timeline p{grid-column:1/-1}.ui-banner{transform-origin:50% 0;width:100%}.ui-banner-pane>div{gap:12px;padding:14px;display:flex}.ui-banner i{border-radius:var(--ui-round);background:var(--tone);width:34px;height:34px;color:var(--on-tone);flex:none;place-items:center;display:grid}.ui-banner-pane>div>div{flex:1;padding-top:6px}.ui-banner strong{font-weight:600}.ui-banner p{color:var(--ui-text-muted);margin:1px 0 0;font-size:13px;line-height:18px}.ui-root .ui-banner-action{min-height:36px;color:var(--ui-accent-text);font-size:14px;font-weight:600}.ui-root .ui-banner-close{border-radius:var(--ui-round);width:32px;height:32px;color:var(--ui-text-muted);flex:none;place-items:center;margin:1px;display:grid;position:relative}.ui-banner-close:hover{background:var(--ui-lens)!important}.ui-empty{text-align:center;justify-items:center;gap:8px;width:100%;padding:26px;display:grid}.ui-empty>i{border-radius:var(--ui-round);background:var(--ui-accent-soft);place-items:center;width:64px;height:64px;margin-bottom:6px;display:grid}.ui-empty>i svg{width:28px;height:28px}.ui-empty h3{letter-spacing:-.3px;margin:0;font-size:20px;font-weight:600;line-height:26px}.ui-empty p{color:var(--ui-text-muted);margin:0 0 8px}.ui-loader{gap:calc(var(--s) * .6);padding:calc(var(--s) * .6) 0;display:inline-flex}.ui-loader i{width:var(--s);height:var(--s);border-radius:var(--ui-round);background:var(--ui-accent-text);animation:1s ease-in-out infinite ui-wave}.ui-loader i:nth-child(2){animation-delay:.14s}.ui-loader i:nth-child(3){animation-delay:.28s}@keyframes ui-wave{0%,50%,to{transform:none}25%{transform:translateY(-55%)scale(.88,1.25)}75%{transform:translateY(55%)scale(.88,1.25)}}.ui-progress{border-radius:calc(99px * var(--ui-r));background:var(--ui-well);width:100%;overflow:hidden}.ui-progress i{border-radius:inherit;background:var(--ui-accent);height:100%;transform:translateX(calc((var(--p) - 1) * 100%));transition:transform .55s cubic-bezier(.3,1.2,.4,1);display:block;position:relative;overflow:hidden}[dir=rtl] .ui-progress i{transform:translateX(calc((1 - var(--p)) * 100%))}.ui-progress i:after,.ui-skeleton:after{content:\"\";inset-block:0;background:linear-gradient(90deg, transparent 30%, var(--ui-glow), transparent 70%);width:100%;animation:2.2s linear infinite ui-shine;position:absolute;left:0}@keyframes ui-shine{0%{transform:translate(-100%)}to{transform:translate(100%)}}.ui-progress[data-endless] i{width:40%;animation:1.3s ease-in-out infinite ui-endless;transform:none}.ui-progress[data-endless] i:after{content:none}@keyframes ui-endless{0%{transform:translate(-100%)scaleX(.4)}50%{transform:translate(60%)scaleX(1.1)}to{transform:translate(260%)scaleX(.4)}}.ui-skeleton{background:var(--ui-well);max-width:100%;display:block;position:relative;overflow:hidden}.ui-skeleton:after{background:linear-gradient(90deg, transparent 25%, var(--ui-sheen), transparent 75%);animation-duration:1.5s}@media (prefers-reduced-motion:reduce){.ui-root :is(.ui-loader i,.ui-progress[data-endless] i){animation:1.6s infinite alternate ui-fade!important}}@keyframes ui-fade{0%{opacity:.4}}.ui-avatar{aspect-ratio:1;border-radius:var(--ui-round);letter-spacing:0;flex:none;place-items:center;font-weight:700;line-height:1;display:inline-grid;position:relative}.ui-avatar img{border-radius:var(--ui-round);object-fit:cover;width:100%;height:100%}.ui-avatar i{inset-inline-end:-1px;aspect-ratio:1;border-radius:var(--ui-round);box-sizing:border-box;background:var(--ui-success);border:2px solid var(--ui-glass-solid);width:30%;position:absolute;bottom:-1px}.ui-faces{display:inline-flex}.ui-faces>span{width:var(--size);height:var(--size);box-sizing:border-box;border-radius:var(--ui-round);border:2px solid var(--ui-glass-solid);background:var(--ui-glass-solid);place-items:center;transition:margin .35s cubic-bezier(.3,1.4,.4,1);display:grid}.ui-faces>span+span{margin-inline-start:calc(var(--size) * -.22)}.ui-faces:hover>span+span{margin-inline-start:2px}.ui-faces-more{font-size:13px;font-weight:700}.ui-tag{border-radius:calc(13px * var(--ui-r));white-space:nowrap;background:var(--ui-lens);align-items:center;gap:5px;padding:4px 10px;font-size:13px;font-weight:600;line-height:18px;display:inline-flex}.ui-tag[data-ink]{background:color-mix(in srgb, currentColor 14%, transparent)}.ui-tag[data-ink=accent]{color:var(--ui-accent-text)}.ui-tag[data-ink=success]{color:var(--ui-success-text)}.ui-tag[data-ink=warning]{color:var(--ui-warning-text)}.ui-tag[data-ink=danger]{color:var(--ui-danger-text)}.ui-stars{gap:2px;display:inline-flex}.ui-stars[data-live]{gap:0}.ui-stars label{border-radius:calc(12px * var(--ui-r));cursor:pointer;padding:6px 4px;position:relative}.ui-stars label:active .ui-star{transform:scale(.88)}.ui-stars label:has(:focus-visible){outline:2px solid var(--ui-accent-text)}.ui-stars input{opacity:0;cursor:inherit;margin:0;position:absolute;inset:0}.ui-stars label>span{display:block}.ui-star{color:var(--ui-text-muted);transition:transform .15s;display:block;position:relative}.ui-star svg{display:block}.ui-star>span{color:var(--ui-warning-text);position:absolute;inset-block:0;inset-inline-start:0;overflow:hidden}.ui-photos{width:100%;display:grid}.ui-root .ui-photos>button{aspect-ratio:1;border-radius:calc(16px * var(--ui-r));transition:transform .2s}.ui-photos>button:active{transform:scale(.95)}.ui-photos img{object-fit:cover;border-radius:calc(16px * var(--ui-r));width:100%;height:100%;display:block}.ui-viewer-back{background:var(--ui-canvas);position:absolute;inset:0}.ui-viewer-stage{touch-action:none;-webkit-user-select:none;user-select:none;direction:ltr;position:absolute;inset:0;overflow:hidden;outline:none!important}.ui-viewer-stage img{object-fit:cover;will-change:transform;max-width:none;position:absolute;top:0;left:0}.ui-viewer-chrome{pointer-events:none;position:absolute;inset:0}.ui-viewer-chrome>*{transition:opacity .18s}.ui-viewer-chrome[data-bare]:not(:has(:focus-visible))>*{opacity:0;visibility:hidden}.ui-viewer-chrome :is(button,nav){pointer-events:auto}.ui-viewer-chrome>div:first-child{top:max(16px, env(safe-area-inset-top));justify-content:space-between;align-items:center;display:flex;position:absolute;inset-inline:16px}.ui-viewer-count{font-variant-numeric:tabular-nums;padding:9px 14px;font-size:13px;line-height:18px}.ui-viewer-chrome nav{bottom:max(20px, env(safe-area-inset-bottom));pointer-events:none;justify-content:space-between;display:flex;position:absolute;inset-inline:16px}.ui-viewer-caption{bottom:max(20px, env(safe-area-inset-bottom));text-align:center;width:max-content;max-width:calc(100% - 160px);padding:11px 18px;left:50%;translate:-50%;position:absolute!important}[dir=rtl] .ui-viewer-chrome nav svg,[dir=rtl] .ui-split svg{scale:-1 1}.ui-columns{width:100%;display:flex}.ui-columns>div{flex-direction:column;flex:1;min-width:0;display:flex}.ui-split{align-items:start;gap:16px;width:100%;display:grid}.ui-split>div{min-width:0}.ui-split>div>.ui-icon-button:first-child{margin-bottom:12px}.ui-refresh{border-radius:calc(26px * var(--ui-r));width:100%;position:relative;overflow:hidden}.ui-refresh>div:first-child{overscroll-behavior-y:contain;scrollbar-width:none;-webkit-user-select:none;user-select:none;height:100%;overflow-y:auto}.ui-refresh-drop{pointer-events:none;position:absolute;top:0;left:calc(50% - 22px)}.ui-refresh-drop>div{place-items:center;width:44px;height:44px;display:grid}.ui-refresh-drop span{display:grid}.ui-chart figcaption[data-box] i,.ui-donut i,.ui-rings i{border-radius:calc(3px * var(--ui-r));flex:none;width:10px;height:10px}.ui-chart small,.ui-ranked small,.ui-donut small,.ui-gauge small,.ui-rings small,.ui-funnel small,.ui-chart-card small,.ui-score small,.ui-score p{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-tip[data-low]{top:calc(100% - 20px);bottom:auto}.ui-column{transition:transform .6s cubic-bezier(.3,1.2,.4,1)}.ui-ranked{gap:14px;width:100%;margin:0;padding:0;list-style:none;display:grid}.ui-ranked li{flex-wrap:wrap;align-items:center;column-gap:10px;font-size:15px;line-height:22px;display:flex}.ui-ranked li>span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.ui-ranked b,.ui-donut small,.ui-rings b,.ui-score b{font-variant-numeric:tabular-nums;font-weight:600}.ui-ranked i{background:var(--ui-series-0);border-start-end-radius:calc(4px * var(--ui-r));border-end-end-radius:calc(4px * var(--ui-r));flex:none;height:10px;margin-top:5px;transition:width .6s cubic-bezier(.3,1.2,.4,1)}.ui-ranked li:after{content:\"\";flex-basis:100%;order:1}.ui-ranked i{order:2}.ui-funnel{gap:14px;width:100%;display:grid}.ui-funnel i{border-radius:calc(5px * var(--ui-r));height:22px;margin-inline:auto}.ui-funnel b{text-align:end;min-width:52px}.ui-arc{transition:stroke-dasharray .7s cubic-bezier(.3,.7,.2,1),stroke-width .3s cubic-bezier(.3,1.6,.4,1),stroke .3s}.ui-swing{transition:stroke-dasharray 1s cubic-bezier(.3,1.25,.4,1),stroke .3s}.ui-track{opacity:.22}.ui-donut,.ui-rings{align-items:center;gap:16px;width:100%;display:flex}.ui-donut>div:first-child{flex:none;position:relative}.ui-donut svg,.ui-gauge svg{display:block;overflow:visible}.ui-donut>div:first-child>span,.ui-gauge>span{flex-direction:column;justify-content:center;align-items:center;display:flex;position:absolute;inset:0}.ui-donut>div:first-child>span{animation:.16s ui-fade-in}.ui-donut>div:first-child b{font-size:20px;font-weight:700;line-height:26px}.ui-donut{flex-wrap:wrap;justify-content:center}.ui-donut>div:last-child{flex:150px;min-width:0}.ui-root .ui-donut button{border-radius:calc(10px * var(--ui-r));text-align:start;align-items:center;gap:8px;width:100%;min-height:40px;padding:0 8px;font-size:13px;transition:background .15s;display:flex}.ui-root .ui-donut button[data-on]{background:var(--ui-lens)}.ui-donut button span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.ui-gauge{margin-inline:auto;position:relative}.ui-gauge b{letter-spacing:-.02em;font-weight:700;line-height:1.15}.ui-rings>div{flex:1;gap:10px;display:grid}.ui-rings>div>span{align-items:baseline;gap:8px;display:flex}.ui-rings>div>span>span{display:grid}.ui-rings b{font-size:15px;line-height:20px}.ui-split-bar{gap:12px;display:grid}.ui-split-bar>div{gap:2px;display:flex}.ui-split-bar>div span{box-sizing:border-box;border-radius:calc(4px * var(--ui-r));flex-basis:0;height:28px;padding-inline-start:8px;font-size:13px;font-weight:600;line-height:28px;overflow:hidden}.ui-split-bar>div span:empty{padding:0}.ui-split-bar figcaption{margin:0}.ui-heatmap rect{transition:fill .2s}.ui-heatmap rect[data-on]{stroke:var(--ui-text);stroke-width:2px}.ui-heatmap figcaption{justify-content:space-between;margin:10px 0 0}.ui-heatmap output{color:var(--ui-text)}.ui-chart .ui-heat-scale{gap:3px}.ui-chart .ui-heat-scale i{border-radius:calc(3px * var(--ui-r));width:11px;height:11px}.ui-heat-scale i:first-of-type{margin-inline-start:4px}.ui-heat-scale i:last-of-type{margin-inline-end:4px}.ui-radar{text-align:center}.ui-radar figcaption{justify-content:center}.ui-radar>svg{max-width:100%;overflow:visible}.ui-bloom{animation:.7s cubic-bezier(.3,1.2,.4,1) backwards ui-bloom}@keyframes ui-bloom{0%{transform:scale(0)}}.ui-scatter{gap:4px;display:grid}.ui-scatter figcaption{margin-bottom:6px}.ui-scatter .ui-dot{transition:opacity .15s}.ui-dot-on{stroke:var(--ui-text);stroke-width:2px}.ui-spark path{stroke-dasharray:1;animation:.9s cubic-bezier(.3,.7,.2,1) ui-draw}@keyframes ui-draw{0%{stroke-dashoffset:1px}}.ui-chart-card,.ui-score{box-sizing:border-box;width:100%;padding:18px}.ui-head{align-items:flex-start;gap:10px;display:flex}.ui-chart-card>.ui-head{margin-bottom:14px}.ui-head>div{flex:1;display:grid}.ui-chart-card h3,.ui-score h3{margin:0;font-size:16px;font-weight:600;line-height:22px}.ui-root .ui-head button{border-radius:var(--ui-round);background:var(--ui-lens);place-items:center;width:34px;height:34px;transition:transform .15s;display:grid;position:relative}.ui-head button:active{transform:scale(.88)}.ui-fade{animation:.22s ui-fade-in}@keyframes ui-fade-in{0%{opacity:0}}.ui-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;font-size:14px;line-height:20px}.ui-table :is(th,td){text-align:end;height:40px;padding:0;font-weight:400}.ui-table :is(th,td):first-child{text-align:start}.ui-table tbody tr{box-shadow:0 -1px var(--ui-hairline)}.ui-root .ui-table button{height:40px;color:var(--ui-text-muted);align-items:center;gap:3px;font-size:13px;display:inline-flex}.ui-root .ui-table button:hover{color:var(--ui-text)}.ui-stats{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;width:100%;display:grid}.ui-root .ui-stats .ui-stat{width:100%;min-width:0}.ui-score{gap:14px;display:grid}.ui-score .ui-head{justify-content:space-between;align-items:center;gap:8px;display:flex}.ui-score p{text-align:center;margin:0}.ui-score>[role=group]{grid-template-columns:1fr auto 34px;align-items:center;gap:6px 8px;font-size:15px;line-height:20px;display:grid}.ui-score>[role=group] b{text-align:end}.ui-meter{border-radius:calc(3px * var(--ui-r));grid-column:1/-1;height:6px;display:block;position:relative;overflow:hidden}.ui-meter:before{content:\"\";background:var(--ink);opacity:.22;position:absolute;inset:0}.ui-meter i{border-radius:calc(3px * var(--ui-r));background:var(--ink);height:100%;transition:width .7s cubic-bezier(.3,1.1,.4,1);display:block;position:relative}.ui-match .ui-head span{align-items:center;gap:8px;font-size:13px;font-weight:600;display:flex}.ui-live{border-radius:var(--ui-round);background:var(--ui-danger);width:8px;height:8px;position:relative}.ui-live:after{content:\"\";border-radius:var(--ui-round);background:inherit;animation:1.4s ease-out infinite ui-ping;position:absolute;inset:0}@keyframes ui-ping{0%{opacity:.7}to{opacity:0;transform:scale(2.8)}}.ui-match>div:not([class]){align-items:center;display:flex}.ui-side{flex:1;justify-items:center;gap:8px;min-width:0;font-size:15px;display:grid}.ui-match em{color:var(--ui-text-muted);font-size:20px;font-style:normal}.ui-tally{align-items:center;gap:8px;display:flex}.ui-tally .ui-roll{--line:50px;font-size:42px}.ui-tally [data-lost]{opacity:.6}.ui-board ol{gap:2px;margin:0 -8px;padding:0;list-style:none;display:grid}.ui-board li{border-radius:calc(16px * var(--ui-r));align-items:center;gap:10px;padding:8px;display:flex}.ui-board li[data-you]{background:var(--ui-lens)}.ui-rank{width:24px;color:var(--ui-text-muted);place-items:center;font-weight:600;display:grid}.ui-rank svg{color:var(--ui-warning-text)}.ui-board li>div{flex:1;grid-template-columns:1fr auto;gap:6px 8px;min-width:0;font-size:15px;font-weight:600;line-height:20px;display:grid}.ui-board .ui-roll{--line:20px;letter-spacing:0;font-size:15px}.ui-roll{white-space:pre}.ui-widgets{--across:2;width:100%;container-type:inline-size}.ui-widgets>div{--cell:calc((100cqw - 12px * (var(--across) - 1)) / var(--across));grid-template-columns:repeat(var(--across), minmax(0, 1fr));gap:12px;display:grid}@container (width>=636px){.ui-widgets>div{--across:4}}@container (width>=960px){.ui-widgets>div{--across:6}}.ui-root .ui-widget{box-sizing:border-box;width:auto;min-width:0;min-height:var(--cell,160px);text-align:start;flex-direction:column;align-items:stretch;gap:8px;padding:16px;display:flex}.ui-widget-wide,.ui-widget-tall{grid-column:span 2}.ui-root .ui-widget-tall{align-self:start;min-height:0}.ui-widget-head{color:var(--ui-text-muted);align-items:center;gap:5px;font-size:13px;font-weight:600;line-height:18px;display:flex}.ui-widget-head>svg{color:var(--ui-accent-text);flex:none}.ui-widget-head>span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.ui-widget small{color:var(--ui-text-muted);white-space:pre;font-size:13px;line-height:18px}.ui-widget b{font-weight:600}.ui-gap{flex:1}.ui-clock{flex:1;align-content:center;justify-items:center;gap:6px;font-size:13px;display:grid}.ui-clock svg{aspect-ratio:1;width:100%;max-width:128px;stroke:var(--ui-text);stroke-width:2px;stroke-linecap:round}.ui-clock line[style]{transform-origin:50px 50px;transition:transform .35s cubic-bezier(.3,1.9,.5,1)}.ui-clock .ui-minor{stroke:var(--ui-text-muted)}.ui-clock .ui-tick{stroke:var(--ui-accent-text)}.ui-clock circle{fill:var(--ui-accent-text);stroke:none}.ui-weather{justify-content:space-between;align-items:center;gap:6px;display:flex}.ui-weather .ui-roll{--line:50px;font-size:42px;font-weight:300}.ui-sky,.ui-sky svg{display:block}.ui-sky[data-sky=sunny]{color:var(--ui-warning-text);animation:24s linear infinite ui-sun}.ui-sky:not([data-sky=sunny]){animation:2.6s ease-in-out infinite alternate ui-drift}@keyframes ui-sun{to{transform:rotate(360deg)}}@keyframes ui-drift{0%{transform:translateY(-2.5px)}to{transform:translateY(2.5px)}}.ui-hours{justify-content:space-between;display:flex}.ui-hours>span{justify-items:center;gap:4px;font-size:13px;line-height:18px;display:grid}.ui-song{align-items:center;gap:14px;display:flex}.ui-song>span:nth-child(2){flex:1;min-width:0;display:grid}.ui-song :is(b,small){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ui-art{border-radius:calc(16px * var(--ui-r));background:var(--ui-accent);width:60px;height:60px;color:var(--ui-on-accent);place-items:center;transition:transform .4s cubic-bezier(.3,1.6,.4,1);display:grid;overflow:hidden;transform:scale(.88)}.ui-song[data-playing] .ui-art{transform:none}.ui-art img{object-fit:cover;width:100%;height:100%}.ui-beats{align-items:center;gap:3px;height:18px;display:flex}.ui-beats i{border-radius:calc(2px * var(--ui-r));background:var(--ui-accent-text);width:3px;height:18px;transition:transform .3s;transform:scaleY(.25)}.ui-song[data-playing] .ui-beats i{animation:ui-beat calc(.3s + var(--i) * 50ms) ease-in-out calc(var(--i) * 90ms) infinite alternate}@keyframes ui-beat{0%{transform:scaleY(.3)}to{transform:scaleY(1)}}.ui-deck{justify-content:center;align-items:center;gap:10px;display:flex}.ui-deck small{font-variant-numeric:tabular-nums;width:48px}.ui-deck small:first-child{margin-inline-end:auto}.ui-deck small:last-child{text-align:end;margin-inline-start:auto}.ui-root .ui-deck button{border-radius:var(--ui-round);place-items:center;width:48px;height:48px;transition:transform .15s;display:grid}.ui-deck button:active{transform:scale(.84)}.ui-root .ui-deck button[data-big]{background:var(--ui-lens)}.ui-deck button:disabled{opacity:.4}.ui-agenda{flex:1;gap:18px;display:flex}.ui-agenda>span:first-child{align-content:start;display:grid}.ui-agenda>span:first-child b{color:var(--ui-accent-text);font-size:13px;font-weight:700;line-height:18px}.ui-agenda time{letter-spacing:-.02em;font-size:46px;font-weight:300;line-height:54px}.ui-agenda>span:last-child{flex:1;align-content:start;gap:10px;min-width:0;display:grid}.ui-agenda [style]{border-radius:calc(2px * var(--ui-r));background:linear-gradient(var(--ink), var(--ink)) 0 / 4px 100% no-repeat;min-width:0;padding-inline-start:14px;font-size:15px;line-height:20px;display:grid}.ui-root:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)) .ui-agenda [style]{background-position:100% 0}.ui-quad{flex:1;grid-template-columns:1fr 1fr;align-content:center;place-items:center;gap:12px;display:grid}.ui-quad>*{aspect-ratio:1;width:100%}.ui-dial{aspect-ratio:1;display:block;position:relative}.ui-dial>svg{width:100%;height:100%;display:block}.ui-dial>span{flex-direction:column;justify-content:center;align-items:center;font-size:12px;line-height:15px;display:flex;position:absolute;inset:0}.ui-root .ui-quad button{border-radius:var(--ui-round);background:var(--ui-lens);place-items:center;transition:transform .15s,color .2s;display:grid;position:relative}.ui-quad button:before{content:\"\";border-radius:var(--ui-round);background:var(--ui-accent);opacity:0;transition:opacity .2s,transform .4s cubic-bezier(.3,1.8,.4,1);position:absolute;inset:0;transform:scale(.5)}.ui-quad button svg{position:relative}.ui-quad button:active{transform:scale(.88)}.ui-root .ui-quad button[aria-checked=true]{color:var(--ui-on-accent)}.ui-quad button[aria-checked=true]:before{opacity:1;transform:none}.ui-widget>.ui-rings{flex:1}.ui-quotes{margin:0;padding:0;list-style:none}.ui-quotes li{align-items:center;gap:8px;min-height:50px;display:flex}.ui-quotes li>b{flex:1}.ui-quotes li>span:last-child{justify-items:end;min-width:84px;display:grid}.ui-quotes .ui-roll{--line:21px;font-size:16px}.ui-tasks label{cursor:pointer;align-items:center;gap:12px;min-height:44px;font-size:15px;display:flex}.ui-tasks input{opacity:0;position:absolute}.ui-tasks i{box-sizing:border-box;border-radius:var(--ui-round);border:1.5px solid var(--ui-text-muted);width:24px;height:24px;position:relative}.ui-tasks i svg{box-sizing:border-box;border-radius:var(--ui-round);background:var(--ui-accent);width:24px;height:24px;color:var(--ui-on-accent);opacity:0;padding:4.5px;transition:opacity .15s,transform .4s cubic-bezier(.3,1.9,.4,1);position:absolute;inset:-1.5px;transform:scale(0)}.ui-tasks span{transition:opacity .2s}.ui-tasks input:checked+i svg{opacity:1;transform:none}.ui-tasks input:checked~span{opacity:.65;text-decoration:line-through}.ui-tasks input:focus-visible+i{outline:2px solid var(--ui-accent-text);outline-offset:2px}.ui-root .ui-timer{border-radius:calc(20px * var(--ui-r));flex:1;place-items:center;transition:transform .15s;display:grid}.ui-timer:active{transform:scale(.94)}.ui-timer .ui-dial{width:110px;max-width:100%}.ui-timer .ui-roll{--line:28px;font-size:22px}.ui-timer .ui-dial svg svg,.ui-timer .ui-dial>span>svg{color:var(--ui-text-muted)}.ui-root .ui-reset{border-radius:var(--ui-round);place-items:center;width:34px;height:34px;margin:-8px;display:grid}.ui-widget>.ui-roll{--line:40px;font-size:32px}.ui-goal{border-radius:calc(4px * var(--ui-r));background:color-mix(in srgb, var(--ui-series-0) 22%, transparent);height:8px;margin-top:4px;overflow:hidden}.ui-goal i{border-radius:calc(4px * var(--ui-r));background:var(--ui-series-0);height:100%;transition:width .6s cubic-bezier(.3,1.2,.4,1);display:block}.ui-root .ui-tilt{perspective:900px;text-align:start;touch-action:pan-y;border-radius:calc(24px * var(--ui-r));width:100%;max-width:420px;display:block}.ui-tilt-body{width:100%;height:100%;transform-style:preserve-3d;display:block;position:relative}.ui-tilt-face{backface-visibility:hidden;color:var(--ui-on-accent);background:linear-gradient(140deg, transparent, var(--ui-accent-shade)), var(--ui-accent);box-shadow:0 14px 30px var(--ui-shadow), inset 0 0 0 1px var(--ui-rim-shade), inset 0 1px 0 var(--ui-rim-light);display:block;position:absolute;inset:0;overflow:hidden}.ui-tilt-face[data-behind]{transform:rotateY(180deg)}.ui-tilt-light,.ui-tilt-light>*{position:absolute;inset:0}.ui-tilt-light i{opacity:calc(.35 + min(1, abs(var(--lx,0)) + abs(var(--ly,0))) * .65);background:linear-gradient(115deg, transparent 20%, color-mix(in srgb, var(--ui-series-1) 30%, transparent) 36%, color-mix(in srgb, var(--ui-series-2) 26%, transparent) 50%, color-mix(in srgb, var(--ui-series-3) 30%, transparent) 64%, transparent 80%);transform:translate(calc(var(--lx,0) * 40%), calc(var(--ly,0) * 30px));inset:-30%}.ui-tilt-light b{transform:translateX(calc(var(--lx,0) * -230%)) rotate(18deg);background:linear-gradient(90deg,#0000,#ffffff38,#0000);inset:-40% 30%}[data-feel]:not([data-feel=play]) .ui-tilt-light{display:none}.ui-bank{flex-direction:column;gap:6px;height:100%;padding:22px;display:flex;position:relative}.ui-bank>span{justify-content:space-between;align-items:center;gap:12px;display:flex}.ui-bank strong{white-space:pre;font-size:20px;font-weight:600;line-height:26px}.ui-bank strong[dir]{letter-spacing:2px;font-variant-numeric:tabular-nums}.ui-bank b{font-variant-numeric:tabular-nums;font-size:15px;font-weight:600}.ui-bank>i{border-radius:calc(7px * var(--ui-r));opacity:.85;background:linear-gradient(currentColor,currentColor) 0 33%/100% 1.5px no-repeat,linear-gradient(currentColor,currentColor) 0 67%/100% 1.5px no-repeat;border:1.5px solid;width:40px;height:30px;margin-block:auto}.ui-bank-back{flex-direction:column;gap:8px;height:100%;padding:0 22px;display:flex;position:relative}.ui-bank-back>i{background:var(--ui-accent-shade);height:44px;margin:24px -22px 12px}.ui-bank-back>span{justify-content:space-between;font-size:15px;display:flex}.ui-bank-back small{opacity:.86;font-size:13px}.ui-root .ui-expand{border-radius:calc(28px * var(--ui-r));width:100%;transition:transform .25s cubic-bezier(.3,1.6,.4,1);display:block}.ui-expand:active{transform:scale(.97)}.ui-expand>span{border-radius:calc(28px * var(--ui-r));height:100%;display:block;overflow:hidden}.ui-expand-page{background:var(--ui-canvas);box-shadow:0 24px 80px -12px var(--ui-shadow);flex-direction:column;display:flex;position:fixed;overflow:hidden}.ui-expand-head{touch-action:none;cursor:grab;flex:none;overflow:hidden}.ui-expand-head img{-webkit-user-drag:none;-webkit-user-select:none;user-select:none}.ui-expand-body{overscroll-behavior:contain;min-height:0;padding:20px 20px max(32px, env(safe-area-inset-bottom));flex-direction:column;flex:1;align-items:flex-start;gap:16px;display:flex;overflow-y:auto}.ui-expand-body>*{margin:0}.ui-expand-close{top:max(16px, env(safe-area-inset-top));opacity:var(--chrome,0);position:absolute;inset-inline-end:16px}.ui-deck-swipe{gap:18px;width:100%;display:grid}.ui-deck-swipe>div:first-child{position:relative}.ui-deck-card{touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none;will-change:transform;border-radius:calc(28px * var(--ui-r));outline:none;position:absolute;inset:0 0 28px}.ui-deck-card:active{cursor:grabbing}.ui-deck-card:focus-visible{outline:2px solid var(--ui-accent-text);outline-offset:3px}.ui-deck-card img{pointer-events:none}.ui-deck-empty{place-items:center;display:grid;position:absolute;inset:0}.ui-stamp{border-radius:var(--ui-round);width:64px;height:64px;box-shadow:0 6px 18px var(--ui-shadow);background:var(--ui-glass-solid);place-items:center;display:grid;position:absolute;top:20px}.ui-stamp[data-kind=start]{inset-inline-end:20px}.ui-stamp[data-kind=end]{background:var(--ui-accent);color:var(--ui-on-accent);inset-inline-start:20px}.ui-deck-keys{justify-content:center;align-items:center;gap:18px;display:flex}.ui-pill{inset:max(12px, env(safe-area-inset-top)) 0 auto;width:100%;color:inherit;pointer-events:none;background:0 0;border:0;justify-content:center;margin:0;padding:0;display:flex;position:fixed;overflow:visible}.ui-pill:not(:popover-open){display:none}.ui-pill>div{pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none}.ui-pill>div>div{position:relative}.ui-pill .ui-pill-pane{height:100%}.ui-pill-small,.ui-pill-big{opacity:0;transition:opacity .14s,scale .3s;position:absolute;top:0;left:50%;translate:-50%}.ui-pill-small{scale:1.15}.ui-pill-big{scale:.88}:is(.ui-pill-small,.ui-pill-big)[data-on]{opacity:1;scale:1}.ui-pill-big[data-on]{transition:opacity .22s 80ms,scale .35s}.ui-root .ui-pill-small button:first-child{white-space:nowrap;border-radius:calc(23px * var(--ui-r));align-items:center;gap:8px;height:46px;padding:0 16px 0 8px;font-size:15px;display:flex}.ui-pill-small b{font-weight:600}.ui-pill-small em{color:var(--ui-accent-text);font-variant-numeric:tabular-nums;font-style:normal;font-weight:600}.ui-pill-small span{width:30px;height:30px;color:var(--ui-accent-text);place-items:center;display:grid;position:relative}.ui-pill-small span>svg:first-child:not(:last-child){fill:none;stroke-width:3px;position:absolute;inset:0;transform:rotate(-90deg)}.ui-pill-small circle:first-child{stroke:var(--ui-well)}.ui-pill-small circle:last-child{stroke:var(--ui-accent-text);stroke-linecap:round;transition:stroke-dasharray .36s}.ui-pill-big{flex-direction:column;gap:12px;width:min(420px,100vw - 24px);padding:20px 20px 8px;display:flex}.ui-pill-big>*{margin:0}.ui-root .ui-pill-big>button:last-child{border-radius:calc(12px * var(--ui-r));align-self:center;padding:8px 20px}.ui-pill-big>button:last-child i{border-radius:calc(3px * var(--ui-r));background:var(--ui-text-muted);opacity:.6;width:36px;height:5px;display:block}.ui-magnify{width:100%;position:relative}.ui-loupe{border-radius:var(--ui-round);touch-action:none;cursor:grab;box-shadow:0 12px 28px var(--ui-shadow);position:absolute;top:0;left:0}.ui-loupe:active{cursor:grabbing}.ui-loupe>div{border-radius:var(--ui-round);background:var(--ui-canvas);position:absolute;inset:0;overflow:hidden}.ui-loupe>div>div{transform-origin:0 0}.ui-loupe .ui-fill,[data-engine] .ui-loupe .ui-fill{-webkit-backdrop-filter:none;backdrop-filter:none}.ui-loupe:after{content:\"\";border-radius:var(--ui-round);pointer-events:none;background:linear-gradient(150deg, var(--ui-sheen), transparent 40%);box-shadow:inset 0 0 14px var(--ui-shadow), inset 0 0 5px var(--ui-glow), inset 0 0 0 2px var(--ui-rim-light), 0 0 0 1px var(--ui-hairline);position:absolute;inset:0}.ui-slide{width:100%;height:64px}.ui-slide[data-off],.ui-hold[data-off]{opacity:.45}.ui-slide-track{border-radius:calc(32px * var(--ui-r));position:absolute;inset:0;overflow:hidden}.ui-slide-track i{border-radius:calc(32px * var(--ui-r));background:var(--tone);position:absolute;inset-block:0;inset-inline-start:0}.ui-slide[data-idle] .ui-slide-track:after{content:\"\";inset-block:0;background:linear-gradient(90deg, transparent, var(--ui-glow), transparent);width:120px;animation:2.2s ease-in-out infinite ui-beam;position:absolute;left:0}@keyframes ui-beam{0%{transform:translate(-120px)}to{transform:translate(100cqw)}}.ui-slide{container-type:inline-size}.ui-slide>b{pointer-events:none;place-items:center;padding-inline:64px 20px;font-weight:600;display:grid;position:absolute;inset:0}.ui-root .ui-slide>button{top:5px;border-radius:var(--ui-round);background:var(--ui-knob);width:54px;height:54px;color:var(--ui-on-knob);box-shadow:0 4px 14px var(--ui-shadow);touch-action:none;cursor:grab;place-items:center;display:grid;position:absolute;inset-inline-start:5px}.ui-slide>button svg:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){transform:scaleX(-1)}.ui-slide>span[data-tone]{color:var(--on-tone);place-items:center;display:grid;position:absolute;inset:0}.ui-outcome,.ui-outcome b{align-items:center;gap:8px;font-weight:600;display:inline-flex}.ui-outcome .ui-loader i{background:currentColor}.ui-root .ui-hold{border-radius:calc(29px * var(--ui-r));touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;width:100%;height:58px;font-weight:600;display:block}.ui-hold-pane{height:100%}.ui-hold-pane>span:not(.ui-fill){justify-content:center;align-items:center;gap:8px;display:flex;position:absolute;inset:0}.ui-hold-pane>span[data-tone]{color:var(--on-tone)}.ui-hold-pane>svg{border-radius:calc(29px * var(--ui-r));width:100%;height:100%;fill:var(--tone);position:absolute;inset:0;overflow:hidden}.ui-confetti{pointer-events:none;background:0 0;border:0;width:100vw;height:100vh;margin:0;padding:0;position:fixed;inset:0}.ui-shatter{width:100%;position:relative}.ui-shards{pointer-events:none;z-index:1;position:absolute;inset:0}.ui-shards>div{will-change:transform, opacity;position:absolute;inset:0}[data-engine] .ui-shards .ui-fill:not([data-tone]):not([data-nested]){background:color-mix(in srgb, var(--ui-glass-solid) 80%, transparent);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}.ui-radial{border-radius:calc(26px * var(--ui-r));-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:context-menu;width:100%}.ui-radial>img{display:block}.ui-radial-layer{width:100%;height:100%;color:inherit;direction:ltr;background:0 0;border:0;outline:none;margin:0;padding:0;position:fixed;inset:0;overflow:hidden}.ui-radial-layer>i{border-radius:var(--ui-round);border:2px solid var(--ui-rim-light);pointer-events:none;width:68px;height:68px;position:absolute}.ui-root .ui-radial-layer>button{border-radius:calc(28px * var(--ui-r));width:56px;height:56px;position:absolute}.ui-radial-layer>button>.ui-surface{place-items:center;height:100%;display:grid}.ui-radial-layer>span{pointer-events:none;font-weight:600;position:absolute;translate:-50%}.ui-radial-layer>span>.ui-surface{white-space:nowrap;padding:6px 14px}.ui-screen{border-radius:0;width:100%;height:100%;min-height:0;position:relative}.ui-screen>div:first-child{scrollbar-width:none;-webkit-user-select:auto;user-select:auto;flex-direction:column;height:100%;display:flex;overflow:hidden auto}.ui-screen>div:first-child::-webkit-scrollbar{display:none}.ui-screen.ui-refresh>div:first-child>div{flex-direction:column;flex:1 0 auto;display:flex}.ui-screen-page{flex-direction:column;flex:1 0 auto;display:flex;position:relative}.ui-screen-bar{z-index:5;min-height:64px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;box-sizing:border-box;align-items:center;gap:10px;display:flex;position:sticky;top:0}.ui-screen-bar:before,.ui-screen-foot:before{content:\"\";z-index:-1;pointer-events:none;opacity:var(--edge,0);background:color-mix(in srgb, var(--ui-canvas) 55%, transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);position:absolute;inset:0 0 -18px;-webkit-mask:linear-gradient(#000 55%,#0000);mask:linear-gradient(#000 55%,#0000)}.ui-screen-foot:before{opacity:1;inset:-22px 0 0;-webkit-mask:linear-gradient(#0000,#000 60%);mask:linear-gradient(#0000,#000 60%)}.ui-screen-name{min-width:0;opacity:var(--named,0);transform:translateY(calc((1 - var(--named,0)) * 8px));flex:1;align-items:center;gap:10px;display:flex}.ui-screen-name>div{min-width:0}.ui-root .ui-screen-name :is(h1,div>div,p){text-overflow:ellipsis;white-space:nowrap;letter-spacing:-.1px;margin:0;font-size:16px;font-weight:600;line-height:21px;overflow:hidden}.ui-root .ui-screen-name div>p{color:var(--ui-text-muted);font-size:13px;font-weight:400;line-height:18px}.ui-screen-hero{height:var(--hero);clip-path:inset(-600px 0 0);flex:none;margin-top:-64px}.ui-screen-hero>div{transform-origin:50% 100%;height:100%;transform:translateY(calc(max(0, var(--y,0)) * .35px)) scale(calc(1 + max(0, -1 * var(--y,0)) * 1px / var(--hero)))}.ui-screen-body{box-sizing:border-box;flex-direction:column;flex:1;gap:20px;width:100%;max-width:560px;margin:0 auto;padding:6px 20px 28px;display:flex}.ui-screen-hero+.ui-screen-body{padding-top:20px}.ui-screen-body[data-end]{justify-content:flex-end}.ui-screen-body>p{margin:0;line-height:24px}.ui-root .ui-screen-title h1,.ui-root .ui-start h1,.ui-root .ui-person h2,.ui-root .ui-result h1{letter-spacing:-.6px;text-wrap:balance;margin:0;font-size:32px;font-weight:700;line-height:38px}.ui-screen-title p{color:var(--ui-text-muted);margin:2px 0 0}.ui-screen-foot{z-index:4;width:100%;padding:6px 14px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box;position:sticky;bottom:0}.ui-screen-foot>div{max-width:560px;margin:0 auto}.ui-root .ui-link{color:var(--ui-accent-text);padding:4px 0;font-weight:600;position:relative}.ui-root .ui-link:hover{text-underline-offset:3px;text-decoration:underline}.ui-stack{gap:10px;display:grid}.ui-start{flex-direction:column;height:100%;display:flex;position:relative}.ui-start-skip{z-index:1;top:calc(12px + env(safe-area-inset-top));transition:opacity .2s;position:absolute;inset-inline-end:16px}.ui-start-skip[inert]{opacity:0}.ui-start ul{scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;outline:none;flex:1;min-height:0;margin:0;padding:0;list-style:none;display:flex;overflow:auto hidden}.ui-start ul::-webkit-scrollbar{display:none}.ui-start ul:focus-visible+.ui-start-foot span{outline:2px solid var(--ui-accent-text);outline-offset:6px;border-radius:calc(6px * var(--ui-r))}.ui-start li{box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;text-align:center;flex-direction:column;flex:0 0 100%;justify-content:center;align-items:center;min-width:0;padding:70px 28px 20px;display:flex;overflow:hidden}.ui-start li p{max-width:21em;color:var(--ui-text-muted);margin:10px 0 0;font-size:17px;line-height:25px}.ui-start-art{--k:max(var(--off,0), -1 * var(--off,0));transform:translateX(calc(var(--off,0) * 35cqw)) rotate(calc(var(--off,0) * 14deg)) scale(calc(1 - var(--k) * .22));margin-bottom:40px}.ui-start{container-type:size}.ui-start-art>.ui-surface{width:190px;height:190px;color:var(--ui-accent-text);place-items:center;display:grid}.ui-start-art>.ui-surface>svg{width:84px;height:84px}.ui-start-art img{object-fit:cover;border-radius:calc(40px * var(--ui-r));width:min(300px,78cqw);height:min(300px,40cqh);box-shadow:0 16px 40px var(--ui-shadow);display:block}.ui-start-foot{padding:12px 24px calc(22px + env(safe-area-inset-bottom));box-sizing:border-box;justify-content:space-between;align-items:center;width:100%;max-width:608px;margin:0 auto;display:flex}.ui-start-foot>span{gap:6px;display:flex}.ui-start-foot i{border-radius:calc(4px * var(--ui-r));background:var(--ui-text);opacity:.3;width:8px;height:8px;transition:width .3s cubic-bezier(.3,1.3,.4,1),opacity .2s}.ui-start-foot i[data-on]{opacity:1;background:var(--ui-accent-text);width:26px}.ui-sign{grid-template-columns:minmax(0,1fr);gap:14px;display:grid}.ui-sign>.ui-link{justify-self:end}.ui-sign>.ui-banner:empty{display:none}.ui-or{color:var(--ui-text-muted);align-items:center;gap:14px;font-size:13px;display:flex}.ui-or:before,.ui-or:after{content:\"\";background:var(--ui-hairline);flex:1;height:1px}.ui-root .ui-switch-mode{text-align:center;color:var(--ui-text-muted);margin:0}.ui-verify{grid-template-columns:minmax(0,1fr);gap:22px;padding-top:14px;display:grid}.ui-verify>p{text-align:center;color:var(--ui-text-muted);font-variant-numeric:tabular-nums;margin:0}.ui-verify>.ui-link{justify-self:center}.ui-settings{gap:10px;display:grid}.ui-root .ui-settings h2{letter-spacing:-.3px;margin:0;font-size:20px;font-weight:600;line-height:26px}.ui-settings>p,.ui-footnote{color:var(--ui-text-muted);margin:0;padding-inline:16px;font-size:13px;line-height:18px!important}.ui-footnote{text-align:center}.ui-row-value,.ui-pick{max-width:160px;color:var(--ui-text-muted);align-items:center;gap:6px;display:inline-flex}.ui-row-end:has(.ui-pick){position:static}.ui-root .ui-pick select{opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px;position:absolute;inset:0}.ui-pick option{background:var(--ui-glass-solid);color:var(--ui-text)}.ui-row:has(.ui-pick):hover{background:color-mix(in srgb, var(--ui-lens) 60%, transparent)}.ui-row:has(.ui-pick select:focus-visible){box-shadow:inset 0 0 0 2px var(--ui-accent-text);border-radius:calc(14px * var(--ui-r))}.ui-person{text-align:center;justify-items:center;gap:4px;display:grid}.ui-person>.ui-surface{margin-bottom:8px;padding:6px}.ui-person .ui-avatar{display:grid}.ui-person p{color:var(--ui-text-muted);margin:0}.ui-person>div:last-child:not(.ui-surface){max-width:26em;margin-top:6px}.ui-person-stats dl{margin:0;padding:14px 0;display:flex}.ui-person-stats dl>div{text-align:center;flex-direction:column-reverse;flex:1;min-width:0;display:flex}.ui-person-stats dl>div+div{border-inline-start:1px solid var(--ui-hairline)}.ui-person-stats dt{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-person-stats dd{margin:0;font-size:20px;font-weight:600;line-height:26px}.ui-person-buttons{gap:10px;display:flex}.ui-person-buttons>*{flex:1}.ui-mail .ui-avatar{flex:none;align-self:flex-start}.ui-mails{gap:10px;display:grid}.ui-root .ui-mail{text-align:start;border-radius:calc(22px * var(--ui-r));gap:12px;width:100%;padding:14px;display:flex}.ui-mail>span:last-child{flex:1;gap:1px;min-width:0;display:grid}.ui-mail>span:last-child>*{text-overflow:ellipsis;white-space:nowrap;font-size:15px;overflow:hidden}.ui-mail>span:last-child>span:first-child{align-items:center;gap:8px;display:flex}.ui-mail b{text-overflow:ellipsis;flex:1;min-width:0;font-size:16px;font-weight:600;overflow:hidden}.ui-root .ui-mail small{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-root .ui-mail>span:last-child>small{white-space:normal;-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box}.ui-mail[data-new]>span:last-child>span:nth-child(2){font-weight:600}.ui-mail i{border-radius:var(--ui-round);background:var(--ui-accent-text);flex:none;width:9px;height:9px}.ui-talk{display:grid}.ui-talk>div{padding-top:5px}.ui-talk>div[data-new]{padding-top:14px}.ui-root .ui-talk h2{text-align:center;color:var(--ui-text-muted);margin:0;padding:14px 0;font-size:13px;font-weight:400;line-height:18px}.ui-root .ui-cover{width:100%;height:100%;display:block;position:relative}.ui-cover img{object-fit:cover;width:100%;height:100%;display:block}.ui-cover:focus-visible{outline-offset:-4px!important}.ui-cover span{inset-inline-end:16px;border-radius:calc(15px * var(--ui-r));background:var(--ui-glass-solid);color:var(--ui-text);align-items:center;gap:6px;padding:5px 11px;font-size:13px;font-weight:600;display:flex;position:absolute;bottom:16px}.ui-reviews{align-items:center;gap:8px;display:flex}.ui-reviews>span:last-child{color:var(--ui-text-muted)}.ui-facts{flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none;display:flex}.ui-facts .ui-surface{align-items:center;gap:7px;padding:9px 13px;font-size:13px;font-weight:600;line-height:18px;display:flex}.ui-facts svg{width:18px;height:18px;color:var(--ui-accent-text)}.ui-buy{padding:10px;align-items:center;gap:14px;padding-inline-start:20px;display:flex}.ui-buy>div{flex:1;min-width:0;display:grid}.ui-buy>div>b{letter-spacing:-.3px;font-size:21px;font-weight:600;line-height:27px}.ui-buy small{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-cart{margin:0;padding:0;list-style:none}.ui-cart>li+li{padding-top:12px}.ui-cart>li>.ui-surface{gap:14px;padding:12px;display:flex}.ui-cart img{object-fit:cover;border-radius:calc(16px * var(--ui-r));flex:none;width:84px;height:104px}.ui-cart>li>.ui-surface>div{flex-direction:column;flex:1;gap:1px;min-width:0;display:flex}.ui-cart b{font-weight:600}.ui-cart small{color:var(--ui-text-muted);font-size:13px;line-height:18px}.ui-cart>li>.ui-surface>div>div{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 8px;margin-top:auto;padding-top:8px;display:flex}.ui-sum{gap:10px;margin:0;display:grid}.ui-sum>div{justify-content:space-between;display:flex}.ui-sum dt{color:var(--ui-text-muted)}.ui-sum dd{font-variant-numeric:tabular-nums;margin:0}.ui-sum dd[data-less]{color:var(--ui-success-text)}.ui-sum>div:last-child{border-top:1px solid var(--ui-hairline);padding-top:10px;font-weight:600}.ui-sum>div:last-child dt{color:inherit}.ui-result{max-width:560px;height:100%;padding:20px 20px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box;flex-direction:column;margin:0 auto;display:flex;overflow-y:auto}.ui-result>div:first-child{flex-direction:column;flex:1;justify-content:center;align-items:center;gap:28px;display:flex}.ui-result-mark{width:116px;height:116px;position:relative}.ui-result-mark>*{border-radius:var(--ui-round);position:absolute;inset:0}.ui-result-mark>span{background:var(--tone);color:var(--on-tone);place-items:center;animation:.6s cubic-bezier(.3,1.8,.5,1) .12s backwards ui-land;display:grid}.ui-result-mark>i{border:2px solid var(--tone);opacity:0;animation:ui-ring 1.1s calc(.26s + var(--i) * .17s) ease-out}@keyframes ui-land{0%{transform:scale(0)}}@keyframes ui-ring{0%{opacity:.7}to{opacity:0;transform:scale(2.3)}}.ui-result-words{text-align:center;animation:.5s cubic-bezier(.3,1.4,.4,1) .22s backwards ui-rise}.ui-result-words[data-late]{text-align:start;width:100%;animation-delay:.32s}.ui-result h1:focus{outline:none}.ui-result-words>p{color:var(--ui-text-muted);margin:8px 0 0}@keyframes ui-rise{0%{opacity:0;transform:translateY(24px)}}@media (prefers-reduced-motion:reduce){.ui-screen-hero>div,.ui-start-art{transform:none}.ui-result-mark>*,.ui-result-words{animation:none}}.ui-kbd{font:inherit;gap:3px;display:inline-flex}.ui-kbd kbd{border-radius:calc(6px * var(--ui-r));min-width:20px;height:20px;color:var(--ui-text-muted);background:var(--ui-lens);box-shadow:inset 0 -1px 0 var(--ui-hairline);place-items:center;padding:0 5px;font:600 12px/1 system-ui,-apple-system,Segoe UI,sans-serif;display:inline-grid}.ui-palette{width:min(580px,100% - 24px);margin:0 auto;position:absolute;top:min(16dvh,150px);left:0;right:0}.ui-palette-find{border-bottom:1px solid var(--ui-hairline);height:60px;color:var(--ui-text-muted);align-items:center;gap:12px;padding:0 18px;display:flex}.ui-root .ui-palette-find input{min-width:0;height:100%;color:var(--ui-text);background:0 0;border:0;outline:0;flex:1;font-size:18px}.ui-palette-find input::placeholder{color:var(--ui-text-muted);opacity:1}.ui-palette-list{overscroll-behavior:contain;max-height:min(400px,52dvh);padding:8px;scroll-padding:8px;overflow:auto}.ui-palette-group{color:var(--ui-text-muted);padding:12px 12px 6px;font-size:13px;line-height:18px}.ui-palette-list [role=option]{isolation:isolate;cursor:pointer;align-items:center;gap:12px;height:46px;padding:0 12px;display:flex;position:relative}.ui-palette-list [role=option]>i{z-index:-1;border-radius:calc(16px * var(--ui-r));background:var(--ui-lens);position:absolute;inset:0}.ui-palette-list [role=option]>span{text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden}.ui-palette-list b{color:var(--ui-accent-text);font-weight:700}.ui-palette-list p{text-align:center;color:var(--ui-text-muted);margin:0;padding:28px}.ui-context{outline:0;position:fixed}.ui-context-pane{min-width:210px;padding:6px}.ui-root .ui-context-pane button{border-radius:calc(12px * var(--ui-r));text-align:start;align-items:center;gap:11px;width:100%;height:38px;padding:0 10px;font-size:15px;display:flex}.ui-context-pane button>span{flex:1}.ui-root .ui-context-pane button:focus{background:var(--ui-lens);outline:0}.ui-root .ui-context-pane button[data-danger]{color:var(--ui-danger-text)}.ui-hover{display:inline}.ui-hover-card,.ui-selection{position:fixed}.ui-selection-pane{padding:4px;display:flex}.ui-root .ui-selection-pane button{border-radius:calc(18px * var(--ui-r));align-items:center;gap:7px;height:38px;padding:0 12px;font-size:14px;font-weight:600;display:flex}.ui-root .ui-selection-pane button:hover{background:var(--ui-lens)}.ui-crumbs{flex-wrap:wrap;align-items:center;row-gap:4px;margin:0;padding:0;list-style:none;display:flex}.ui-crumbs li{color:var(--ui-text-muted);align-items:center;display:flex}[dir=rtl] .ui-crumbs svg{transform:scaleX(-1)}.ui-crumbs :is(button,span){border-radius:calc(10px * var(--ui-r));padding:6px 8px}.ui-root .ui-crumbs button{padding:6px 8px;position:relative}.ui-root .ui-crumbs button:hover{background:var(--ui-lens);color:var(--ui-text)}.ui-crumbs [aria-current]{color:var(--ui-text);font-weight:600}.ui-dock{align-items:flex-end;gap:6px;max-width:100%;padding:10px;display:inline-flex}.ui-root .ui-dock button{aspect-ratio:1;border-radius:28%;flex:0 auto;min-width:0;position:relative}.ui-dock-face{border-radius:inherit;place-items:center;width:100%;height:100%;display:grid;overflow:hidden}.ui-dock-face>*{width:100%;height:100%}.ui-dock button>i{border-radius:var(--ui-round);background:currentColor;width:4px;height:4px;margin-left:-2px;position:absolute;bottom:-7px;left:50%}.ui-dock-name{border-radius:calc(10px * var(--ui-r));white-space:nowrap;background:var(--ui-glass-solid);box-shadow:0 4px 12px var(--ui-shadow);opacity:0;pointer-events:none;padding:3px 10px;font-size:13px;line-height:18px;transition:opacity .12s,translate .12s;position:absolute;bottom:calc(100% + 10px);left:50%;translate:-50% 4px}.ui-dock button:is(:hover,:focus-visible) .ui-dock-name{opacity:1;translate:-50%}.ui-spotlight>*{position:relative}.ui-spotlight>:before,.ui-spotlight>:after{content:\"\";border-radius:inherit;opacity:0;pointer-events:none;transition:opacity .35s;position:absolute;inset:0}.ui-spotlight>:before{background:radial-gradient(260px circle at var(--mx,-400px) var(--my,-400px), var(--ui-accent-soft), transparent 70%)}.ui-spotlight>:after{background:radial-gradient(260px circle at var(--mx,-400px) var(--my,-400px), var(--ui-accent-text), transparent 75%);padding:1.5px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor,source-over;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}.ui-spotlight:hover>:before,.ui-spotlight:hover>:after{opacity:1}.ui-splitter{width:100%;display:flex}.ui-splitter[data-stacked]{flex-direction:column}.ui-splitter-pane{min-width:0;min-height:0;overflow:hidden}.ui-splitter>[role=separator]{cursor:col-resize;touch-action:none;border-radius:calc(7px * var(--ui-r));flex:none;place-items:center;width:14px;display:grid}.ui-splitter[data-stacked]>[role=separator]{cursor:row-resize;width:auto;height:14px}.ui-splitter>[role=separator] i{border-radius:calc(3px * var(--ui-r));background:var(--ui-text-muted);opacity:.45;width:5px;height:40px;transition:opacity .15s,height .25s cubic-bezier(.3,1.6,.4,1),width .25s cubic-bezier(.3,1.6,.4,1)}.ui-splitter[data-stacked]>[role=separator] i{width:40px;height:5px}.ui-splitter>[role=separator]:is(:hover,:active) i{opacity:.9;height:64px}.ui-splitter[data-stacked]>[role=separator]:is(:hover,:active) i{width:64px;height:5px}.ui-window{z-index:2;position:absolute;top:0;left:0}.ui-window-pane{flex-direction:column;height:100%;display:flex;overflow:hidden}.ui-window-bar{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;border-bottom:1px solid var(--ui-hairline);flex:none;justify-content:space-between;align-items:center;height:44px;padding:0 8px 0 16px;display:flex}.ui-window-bar:active{cursor:grabbing}.ui-root .ui-window-bar:focus-visible{outline-offset:-3px;border-radius:calc(20px * var(--ui-r)) calc(20px * var(--ui-r)) 0 0}.ui-window-bar strong{font-size:15px;font-weight:600}.ui-root .ui-window-bar button{border-radius:var(--ui-round);background:var(--ui-lens);place-items:center;width:30px;height:30px;display:grid;position:relative}.ui-window-body{flex:1;min-height:0;padding:16px;overflow:auto}.ui-window-size{cursor:nwse-resize;touch-action:none;width:24px;height:24px;position:absolute;bottom:0;right:0}.ui-window-size:after{content:\"\";border:solid var(--ui-text-muted);border-radius:0 0 calc(9px * var(--ui-r)) 0;opacity:.6;border-width:0 2px 2px 0;width:9px;height:9px;position:absolute;bottom:7px;right:7px}.ui-window-ghost{z-index:1;border-radius:calc(22px * var(--ui-r));background:var(--ui-accent-soft);box-shadow:inset 0 0 0 2px var(--ui-accent-text);position:absolute;top:0;left:0}.ui-zoom{border-radius:calc(26px * var(--ui-r));cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;background:color-mix(in srgb, var(--ui-glass-solid) 55%, transparent);width:100%;box-shadow:inset 0 0 0 1px var(--ui-hairline);position:relative;overflow:hidden}.ui-zoom[data-held]{cursor:grabbing}.ui-zoom-grid{background-image:radial-gradient(circle, var(--ui-text-muted) 1px, transparent 1.4px);opacity:.35;position:absolute;inset:0}.ui-zoom-world{transform-origin:0 0;position:absolute;top:0;left:0}.ui-zoom-world>*{position:absolute}.ui-zoom-keys{cursor:default;align-items:center;display:flex;bottom:12px;right:12px;position:absolute!important}.ui-root .ui-zoom-keys>button:not(.ui-icon-button){font-variant-numeric:tabular-nums;min-width:52px;height:40px;font-size:14px;font-weight:600}.ui-data{width:100%;overflow:hidden}.ui-root .ui-data>[role=grid]{overscroll-behavior:contain;margin:var(--ui-border);border-radius:calc(24px * var(--ui-r) - var(--ui-border));outline:0;font-size:14px;overflow:auto}.ui-data-head{z-index:2;background:var(--ui-glass-solid);border-bottom:1px solid var(--ui-hairline);height:44px;display:grid;position:sticky;top:0}.ui-data [role=columnheader]{align-items:center;min-width:0;display:flex;position:relative}.ui-root .ui-data-head [role=columnheader]>button:not(.ui-tick){width:100%;height:100%;color:var(--ui-text-muted);white-space:nowrap;align-items:center;gap:4px;padding:0 14px;font-weight:600;display:flex;overflow:hidden}.ui-data [data-end]>button{justify-content:flex-end}.ui-data-sort{opacity:0;transition:opacity .15s,rotate .25s cubic-bezier(.3,1.4,.4,1);display:flex}.ui-data-head button:hover .ui-data-sort{opacity:.5}.ui-data-head .ui-data-sort[data-on]{opacity:1;color:var(--ui-accent-text)}.ui-data-sort[data-down]{rotate:180deg}.ui-data-head [role=separator]{z-index:1;cursor:col-resize;touch-action:none;width:16px;position:absolute;top:0;bottom:0;right:-8px}.ui-data-head [role=separator]:after{content:\"\";border-radius:calc(1px * var(--ui-r));background:var(--ui-hairline);width:1.5px;position:absolute;top:12px;bottom:12px;left:7px}.ui-data-head [role=separator]:is(:hover,:active):after{background:var(--ui-accent-text);width:3px;top:4px;bottom:4px}@media (pointer:coarse){.ui-data-head [role=separator]{width:28px;right:-14px}.ui-data-head [role=separator]:after{left:13px}}.ui-data-body{position:relative}.ui-data-body [role=row]{inset-inline:0;height:44px;display:grid;position:absolute;top:0}.ui-data-body [role=row][data-odd]{background:color-mix(in srgb, var(--ui-hairline) 30%, transparent)}.ui-data-body [role=row]:hover{background:var(--ui-lens)}.ui-data-body [role=row][aria-selected=true]{background:var(--ui-accent-soft)}.ui-data-body [role=gridcell]{text-overflow:ellipsis;white-space:nowrap;padding:0 14px;line-height:44px;overflow:hidden}.ui-data [role=gridcell][data-end]{text-align:end;font-variant-numeric:tabular-nums}.ui-data>[role=grid]:focus-visible [data-at]{box-shadow:inset 0 0 0 2px var(--ui-accent-text);border-radius:calc(8px * var(--ui-r))}.ui-root .ui-tick{border-radius:calc(7px * var(--ui-r));width:20px;height:20px;box-shadow:inset 0 0 0 1.5px var(--ui-text-muted);color:var(--ui-on-accent);cursor:pointer;flex:none;place-items:center;margin:12px 14px;padding:0;display:grid;position:relative}.ui-data [role=gridcell]:has(.ui-tick){padding:0;line-height:0;overflow:visible}.ui-tick path{fill:none;stroke:currentColor;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round;opacity:0}.ui-root .ui-tick:is([aria-checked=true],[aria-checked=mixed]){background:var(--ui-accent);box-shadow:none}.ui-tick[aria-checked=true] path:first-child,.ui-tick[aria-checked=mixed] path:last-child{opacity:1}.ui-root .ui-cord{touch-action:none;cursor:grab;width:72px;position:relative}.ui-root .ui-cord:active{cursor:grabbing}.ui-cord svg{width:1px;height:1px;position:absolute;top:0;left:50%;overflow:visible}.ui-cord path{fill:none;stroke:var(--ui-text-muted);stroke-width:2.5px;stroke-linecap:round;stroke-dasharray:1 4}.ui-cord-knob{border-radius:var(--ui-round);background:radial-gradient(circle at 35% 30%, #fff, var(--ui-knob) 40%, color-mix(in srgb, var(--ui-knob) 70%, var(--ui-accent)));width:30px;height:30px;box-shadow:0 4px 12px var(--ui-shadow), 0 0 0 1px var(--ui-hairline);margin:-3px 0 0 -15px;transition:background .2s,box-shadow .3s;position:absolute;top:0;left:50%}.ui-cord-knob[data-on]{background:radial-gradient(circle at 35% 30%, #fff, var(--ui-accent) 60%);box-shadow:0 0 26px 4px var(--ui-accent-soft), 0 4px 12px var(--ui-shadow)}.ui-scratch{width:100%;max-width:320px;overflow:hidden}.ui-scratch>div{text-align:center;place-items:center;min-height:170px;padding:20px;display:grid}.ui-scratch>canvas{touch-action:none;cursor:grab;width:100%;height:100%;position:absolute;inset:0}.ui-flaps{--w:min(34px, calc((100cqi - 24px) / var(--n) - 3px));grid-template-columns:repeat(var(--n), var(--w));border-radius:calc(18px * var(--ui-r));background:#14161b;gap:6px 3px;padding:14px;display:grid}.ui-flap{height:calc(var(--w) * 1.45);perspective:200px;position:relative}.ui-flap b{border-radius:calc(5px * var(--ui-r));color:#f6f3e8;font:600 calc(var(--w) * .86) / 1 ui-monospace, \"SF Mono\", Menlo, monospace;clip-path:inset(0 0 50%);background:linear-gradient(#2b2f38 49%,#22252d 51%);place-items:center;display:grid;position:absolute;inset:0}.ui-flap b[data-low]{clip-path:inset(50% 0 0)}.ui-flap:after{content:\"\";z-index:3;background:#14161b;height:1.5px;position:absolute;inset:calc(50% - .75px) 0 auto}.ui-flap-leaf{z-index:2;transform-style:preserve-3d;animation:78ms ease-in forwards ui-flap;position:absolute;inset:0}.ui-flap-leaf b{backface-visibility:hidden}.ui-flap-leaf b[data-low]{transform:rotateX(180deg)}@keyframes ui-flap{0%{transform:rotateX(0)}to{transform:rotateX(-180deg)}}.ui-turn{touch-action:none;cursor:grab;border-radius:var(--ui-round);-webkit-user-select:none;user-select:none;position:relative}.ui-turn:active{cursor:grabbing}.ui-turn>svg{width:100%;height:100%;position:absolute;inset:0}.ui-turn line{stroke:var(--ui-text-muted);stroke-width:2.4px;stroke-linecap:round;opacity:.35;transition:stroke .15s,opacity .15s}.ui-turn line[data-on]{stroke:var(--ui-accent-text);opacity:1}.ui-turn-cap{place-items:center;display:grid;inset:13%;position:absolute!important}.ui-turn-cap>i{position:absolute;inset:0}.ui-turn-cap>i:after{content:\"\";border-radius:calc(3px * var(--ui-r));background:var(--ui-accent-text);width:6px;height:22px;margin-left:-3px;position:absolute;top:9%;left:50%}.ui-turn output{letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-size:34px;font-weight:700;line-height:40px}.ui-turn output small{color:var(--ui-text-muted);font-size:17px;font-weight:600}.ui-bubbles{width:100%;position:relative;overflow:hidden}.ui-root .ui-bubbles button{border-radius:var(--ui-round);touch-action:none;-webkit-user-select:none;user-select:none;background:linear-gradient(160deg, var(--ui-sheen), transparent 70%), var(--ui-glass-dense);width:100px;height:100px;box-shadow:inset 0 0 0 1.4px var(--ui-rim-light), 0 8px 22px -8px var(--ui-shadow);transition:background-color .25s,color .2s;position:absolute;top:0;left:0}[data-feel]:not([data-feel=play]) .ui-bubbles button{background:var(--ui-glass-solid);box-shadow:inset 0 0 0 1px var(--ui-hairline)}.ui-root .ui-bubbles button[aria-pressed=true]{color:var(--ui-on-accent);background:linear-gradient(160deg, var(--ui-sheen), transparent 60%), var(--ui-accent);background-blend-mode:soft-light, normal;box-shadow:0 8px 22px -6px var(--ui-shadow)}.ui-bubbles button>span{scale:var(--k,1);justify-items:center;gap:3px;font-size:14px;font-weight:600;line-height:17px;display:grid}.ui-globe{touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none;position:relative}.ui-globe:active{cursor:grabbing}.ui-globe canvas{width:100%;height:100%;display:block}.ui-globe span{border-radius:calc(9px * var(--ui-r));white-space:nowrap;background:var(--ui-glass-solid);box-shadow:0 2px 8px var(--ui-shadow);pointer-events:none;padding:1px 8px;font-size:13px;font-weight:600;line-height:20px;position:absolute;top:0;left:0}.ui-ticket{max-width:100%;position:relative}.ui-ticket .ui-surface{height:100%}.ui-ticket-main,.ui-root .ui-ticket-stub{--hole:12px;position:absolute;top:0;bottom:0}.ui-ticket-main{left:0;right:var(--stub);border-radius:calc(22px * var(--ui-r)) 0 0 calc(22px * var(--ui-r));-webkit-mask:radial-gradient(circle var(--hole) at 100% 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 100% 100%, #0000 98%, #000) bottom / 100% 51% no-repeat;mask:radial-gradient(circle var(--hole) at 100% 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 100% 100%, #0000 98%, #000) bottom / 100% 51% no-repeat;overflow:hidden}.ui-ticket-main .ui-surface{padding:18px}.ui-root .ui-ticket-stub{width:var(--stub);border-radius:0 calc(22px * var(--ui-r)) calc(22px * var(--ui-r)) 0;touch-action:none;cursor:grab;text-align:center;-webkit-mask:radial-gradient(circle var(--hole) at 0 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 0 100%, #0000 98%, #000) bottom / 100% 51% no-repeat;mask:radial-gradient(circle var(--hole) at 0 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 0 100%, #0000 98%, #000) bottom / 100% 51% no-repeat;padding:0;right:0;overflow:hidden;transform-origin:0 100%!important}.ui-ticket-stub .ui-surface{place-items:center;display:grid}.ui-ticket-stub:before{content:\"\";z-index:1;border-left:2.5px dashed var(--ui-text-muted);opacity:.5;position:absolute;top:18px;bottom:18px;left:-1px}@font-face{font-family:UI Pixel;src:url(data:font/woff2;base64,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)format(\"woff2\");font-weight:400 599;font-display:swap}@font-face{font-family:UI Pixel;src:url(data:font/woff2;base64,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)format(\"woff2\");font-weight:600 900;font-display:swap}@font-face{font-family:UI Round;src:url(data:font/woff2;base64,d09GMgABAAAAAD1YABAAAAAAiUgAADz3AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEwG7w+HIJgBmA/U1RBVEQAhFwRCAqBuXiBkB4Lg04AATYCJAOHGAQgBYNgByAMBxuMcRXc5eA8IFA5330VZyNitwOUVOLRKMo3aSvJ/9+SkyOq+asFfC27xZno1elMdSGre0VCdkhGH9wgkyxoun6iI8GGHyUn1FLfi50j7H4I0qFDnQFHpOvhbo8usTWgjU7C75QPq07xvujPXnL1t4rHZtmQyKxiGvrNGTjOR839gbb57+4AKbEYOkBKygBtEBMVUYcxh4kBKiqo2IsqWZX/76cuMo1adAo9/u72/huayqZGRotXoqDg4Z+93H3v2zXN3SS77Z0deZeiqXRHlahCER1vgObWGcS2u9suFsnqlrANVjBqwRgjxzYyJRQRBURfBP9ffROwElT0sV6MD4wK/PKj7HytbGoH8Oas1/OakKsANUX4/+8P+K2z3wcryzKIA2+agh84xneozXK43mtofYYh0Hq0Jj/xX5/AsLCq7/Z18s1+0ZBzIBDIshpjz4TdmuznDzcOHZYOe6c6MCy89+dDPagHsUPskFoqFsSCWBC7igWxVAx2O7yHLdMYs9r6CqM/NrGwkw371xjAURS3+6nJg0Dj0GOJOQwDWf1vTO9avl8Qss60zwPRNj/V2MSOQbnp8d/Plfa/hWl292BTxlw5wpVUJQhX2Y4PHOTvHuYwKeEdZwuMRrYec0Bb2L3SMZbQVVXoulZWGPIOWSrytqp+tdfZy719aZtQuj31g6rCICPjZCtLreNrl1VonEThqkMYNBrJ/+m0Wo0VL7D3jivgMkW3WB1w0VxTjf6XPKP5psghy86CsmgvOV4iaQKKnBwxeQ+hvBabbt9W217ZXVWUx8N/e3P6JqEbNY6VCJeuFEbMbn/MmbP6Z1P0UIuqTdM9Rn6JsA7gf2m0PDhjc1vsIMMhfqNNoX7bf6/3eNPub03Eigx2OhnsIEZEzPrV1d+b6sP6ksciAxEjY9IcTh2n/j+mWS94q2sSQ8JSxvwMldcGAQSqAQANwGp0RAXSJIoWRk6MA4UYaQIABA4S8b6O6OKOawzTK08UCUVGgGQ4JDwTkMDuE9BAaOkhsjWLqKH6DMDccDN5RCAAiBg/Nek3wO3Ok0Uqh/X/0OlB+Ndc0gDCT1OTDei+KAAMDhqgOO+YNe9tsdXfDTYQ/JQmAvNf1R0K9MJkAJTC+xYQzUHrqTfeekGoCJwhyACQJhcjmYWofPlj9uUYrWNuwu+YKGhCpjQAHjTlaGONN6EsqiLHRobyRiLxcB8loTX5RLXzNdNNsXz97wTtLVjtj5NrmecarZp2VA1ZnrF8T1e9BH1pJYW4IjOZDkVuqpImiBVKkV0QJaAgVGLn9Z7uvlfxlZsRkL517MJO7cj2bcfaKPL/v7Zxq2ffws3e1C2M38jVTbaOLFvRcpc5XLfExU6VMLQ0rCsmll9jjzHayAgOfrsJy/XVey/XH0OE1kf31LQvGhPNKYp2L1TPcdUYAA8dcMZQcPx6NR8/rGyHIzxtrwPNKIDEjgCsbl77N2Jeg1cJu/XtxgOrQm/pa/K2ym5JgAu8MdaHLqYSZsuEDTaU+KVqJYLMD21LTppFWZBtzc4iGS0SaLQE2DTPoqURgkIU4kPhGBSuiwFwWo7OoJfay9bMXsDyACkIgG1hdAtvoaavpdnxxeiC0Z8rdjmgMmqyC47Z7W5uIFaggMFvoXk3332/+/cE5GBoRwJRqRIDo74jMfESUCYZBk9HJEE6/aU0KIGqgCSxJE/WoImDMcYiDIC/AMMVDsD0WI1gaBWVJABOXDOmG90RAxsNhxxCSmfw4cednM4UIgxLXMYcGom4dPT4zMpVXAndT616MmPoASZaIlBLpMYy/x8tuMVuhfbBrfcd37BZp0UJMd5g9BAFld+0kakBGCYw49qAemqDDI0obhmtZFwX0/BP341HHkjW2dfQwWZ/a1gOXhfgbypmCB2YShJ30crSsvmDvU77RwLJnLwHRrY2pgAWGk2xTnm95q1FQa1kkqlidLNUrMsJeBm40CmkjLb06T63p+Y1oF2UFraWX7q8zG4wSkuXuIqm1LAoiS5fZ22hTwr8bCiMVwPvs2bOAyGtIXnrzjvy30j6FsHKDGmtC2NQpsBUwa6p/E4xjSi6rUGrCxsF3bjUoDw41RRFpzohT3egJlr68gIwT+O96NEZRJYp9InUDvZCXSeERdGw+YO/wi3hSHcN2IhoITwIQ29ZK5sgLzuZr61yPqnn35vvw1bhhGMumx0BeN7dcbgk8LwzNLLOTvwFc6agNmSaZXi0rQI5ykgmGAvN2ISd2yzS2Eosu32/Wpt2cfbYKwGKNR8PJaOgYWCKLclghM1KJOGW7DxJTReTmKY8M1c+6jw16ee6s7LBVK04anYaMluJMtrJVWOFbIWTq1KTbLqBa6WgckQ1hjneNw9Nr4mbSTglFpJGmbYVlSMHcWekhgmmBM9dqoyrahOfJrOxRAQ57GmH40fchwNQPdWlD+m4nNOCWBHNLNoLqzr4VOqP1MPUAXgy3ABXrqXSufCFcCSkAiNBDvkv8kV0I3UUjMuM+XBnXvOzWs81lkb46P5aHHS83AsjeOBta9y4bSkPrvxI3ud8jow3/sc3fQEtkejq6NCbEvL0vIkrnKI8uA8lIF+mmukBsPLMnbh5555vmgTLXveosqtIk4VyrMqU1ULmupoVZuWnW8PnFj2WAsddvzgnO3LEM2UUPaFrbKWhuUs0W/iKTa6Uf40AEyhIcH+IGqEihUC5Qtc3M2PJrZaocw3R6JqMMbahye0VDp4j8M+5RvnT3HHSCc3pKrXMk6NE7FgumoX0zl5huqjrpRof5fqlpG8FwkzFRIRIUaLFiKUWL4GGVpJkKYZJZVCgUJFiRiYlzDekye3WRO58QKGOkv9CxdUKrraLhrm1SOxuhTbtg14pdFEmlSxCpCjRYsRSi5dAQytJshTDpDIoUKhIMSOTEuaRqiebmRbIjhXatN/AJQdVLg8qHGijr/alO4tfU7+qkwWGOAENGBw8AocHiXZjWdc29W1TZEsKDygjvP8Hyt7r+O76llhb3MhqQiQT4IqEVfLauFq5C6I+fryCErf37cmh4zkM/5CPyRwssLueIGU3xtgVVk6/0RwX+6Swi/JNGLg7+1K6xgmLsapSrabYlHn5oTxW5A/lwpoCUPqswCC2LmY7yco0TJ5sMKHRmCa+JL9TOef8lO958NW69F28Ps6Lj8NlUd+TNBP4ML3yTWElZSQdZ5maMG+CUXPGmKmMVcEYYycGzaq4kaY53g7ldxr/XdAimodlPo2VUiOyvD9XVCoxA+U5H0hdnXqeXu6mFQoB0yXo4BPwIiQiJiHl+1YH6G/SkSE6No5ov7NLA9YYmjLkThET0TpHCCGEkFMIIYQQKjQvIzVHuskwXKYR9LJaLpEX8pMBKVCoSDEjk5JWipktynUVo0LC6qpUq2FTqy7qT6LBo5FoYtF8Np/RrQWwRywzy2NFjTbTPjgiRAGFwcEjcPiWqLzGv4NlSZ0hhBBCCCGEEEJ4Cu9E6QZkmOEyjaCXlXKpPPnJABUoVKSYkUlJlGrMUZ6fMZRSSk8p3U4IIcLmIAiZp/ERvcGiXT3qx89JtVkJxliBcXZCImISUr5PyhgVEBEiW5QrookYxFKLl0BDK+koWWxcIHXr5NbIM/kMCiZ2EnAKAAAAQAAgAYKVgiAgQdqchC1hPAWI/F4efWNbu8jIT5SgBz4BL0IiYhJSvmQncsraFIyStzyS9tGGmTWqTLUatmemhSxfybNlPs2X8Yt+0AOfgBchETEJ6eSwm3UOOe1MJqm4CJGiRIsRSy1eAs1Lp2XokMqgQKEixYxMSpinQ/lVVoKqHej3fC0YGTGfc7HnPPbGqNuuziX3Zj0cT0srAt8WXttrWB+qL+jEq3WBlQ3pQvpAAwYHj8ABMZERCjo+AS9CImISUr7JnwsQKEhwUlERIkWJFiOWWrwEGlpJkqUY1nReSuX5UXg2xdlMF2IxKFAYRaaYkUlJKTX/clU5k7RxderUMS/LS9NLboOw52gL7StCIaupgYwGjZoGE0MkKAwOHoFDP1EZlYMiXBa5RIkWIzapRfESaGglTQaYKOI7o3QmA8OPMks0qHLWmI7lmfyvDU5Miu1IxCKWKInB2rVr144wRgghjFmrdVXqarXVaPc/u+soWqOeaOp3/79TvyjOm94KbdEeBTfMqmboRB0HjuQjbfgUNhtr74Q/XXi1xXCdEWlYy7RWlFpyOAC7ApIuC5i77DeQb4CKDd8XMGBmK275V00dyL24+L8O/BTgfVoqTMAECiFgQOglDyz11eSIMfFCXB3lwZWAL47xdIpOzup0OKKbWyt+BDKjEe7NcbIEbLyZw8a5WVSFOKw+1WgiHjI5xnCjkez+KJgEZrq6fc8cFjk3UXDlT5PqLmgqG00/bdAQzMO9p5qfMHsak/XC+edOhsB+2xTT4NJ9XfAAvS4XwLDtlZE5QQt1lpNhFYWU2B/YuFtmhmN439FRF48OsB8/AfABAPKbhwDw4CAQS4nuGcLPPvxT2YQAwKiVpkqEknemdkeDBmUAMF4bGLIYcFmXkyB6tcHP4DKJAmT+WWf+wk3UZhBpzteZrnfzIRgOI/K+CjlCgVAslAktwgReKkqJ0f8HATwBVDbacpT2ZgBrzv8iZAl5S0flM14UNrg/8/e3T/+7/dfntE7L18UA4O7p3fr41xPvMu7g916IAAA6PV4C5Mb5RpGrTfe/2SVW2mOD03rst9df/rbeOXatWmy0zHJXXHLZavsgSMioaNzQDcHAwuaJg4vPmy8/MnL+QoQKoxDuP5v8r8tmd6jEiaehpZMqTbos2XLkymNQyqxcBQurWnXqNWj2j2P+1WGpVU4645SzjjvotkMm2qHTYQ8dddUii93V7YC1Hllokp3mm2eBNfBQGAc4BEQUrpw4c8HkzsNQjnhEBLxICF0gFixAoCBKPipFixApVpQYagmGSZIshd5wmUZIlK9YgUImRS4ysqlSrUajMk2kSmyzXZsttmqHQGrQCgDgMQBA3gHSBeAJQPATADsD6CwAAIDr2XB0WL8AiYVAdFhELI+U4JiL7QuZEs5y2JMQJQP8mJIOC5OI6mVZqskXk2QdElWGR4hCbxcYkL0Q5z0GLpEn3msvKBS2UWTENdonK4oaI33Bep9bhZOcBzm5t3UXiUbTbL8WUkvyjsWs18xYK4e69Cqv8deYJS9qF815dSCSSuOqYMHohiNj5FSEaRNlghGVje4bNfDlGWxekUm1DFiEVU3l9SHChlM1qJ9Tf3/EtyCMaOQrGYLyTK2Hx8whi0wByIKULjPCKUX2NjqhgQloLqBQuNwhRFBzufU6FkuYRSyVN3tiIH2hVXmhSDyHK1A+tQ65fcPHRYhZKlAZhEgkq670iT2yqm/FDWjtQKWZ++dmM6mDfCVMTzqiajFP3LA1K2hilT5TP2iqFhNfnXgwZ2tIgqykC/RPhxnH/hke3IJwHDQ5WQS/o8RjL8/9SsvxpBe+0NFDbph2OxkUx/0+DHQMPGtqDTIGV3IYMzGJIGOSY3E/Ni02ATIEJOKs7gmZgcxgZBzy6iCRVpA7ooIZt2v/wxvqEb2g37tAkbOy/lLqKw7JdPw2xkLqRgSuFZHMQea8KDDJeYoLu49y+ufgrISBDEEypHMEF/plf32qRl648tyV+E9jn1vz2Vr9I6f68sCYs+j+MLExK1sx7RGrXnaDib4+RwwdPfd/AytYBzgm9cWlOFd3qVreUpQIsenQ0hoTL8EviGE5UKnBaOuEuXouZHHaGWr3xGtPrRoNk7BuuCLFRW52wTnW595xIf1RfcjEDU9XAsqvOmLu/8Fp5F1cObT4mxAdJTvPPbHzc+CnKhCeKN20O4mgekIOxowkNig7zZpekUcexZu3pBy3ozdy236zSCsFZ0qYPmvhRQkKlU3qLNuYDtYDSeJfOCKk4w62jHEv2qXsJPYtnvSFhdsDt/Y/auH3LPaPcEzrjqh2u33I+jAFFkZF6FG8LKQ4yjDCpcV4qKINQh6loqDJ/T62qKfHVOemW7zmW/7UjG2LwRw/uVqtnDU3pIkn9NDBv5R3m4IzAaEjOU01iL+ls/w6q2DNJZtuhb/ho9V2f5L9KpC013eIgToXSs4hVUw24scGHNeeH0CrzpZj130IbwGL7LI53HiV+c1wX17JEdmg2K9iO16WJaf+Z2P7L+vDzL5ys6Co1ekQW2ITAvcsgy55dP69gmDmlw3m7V9+PV0hs37oo6gudPk7ye6siZVmMISubz9m3F4dvC1ayzNkrv8BHnSd7BXoYYkS9DF669fEh3d5aP47DCD/v+XC8DFueq0cHBAcpZNvc30updr9woysyQLUNG+cQgPVN5HZ+qthn/4m7/2U8rUBLM5CNvkA1QdJygnCpgzwBxibk+zFGo4ya/Xm0ovEdM/+P/nmwsTYHkXt9v8pPMy671htlVan+E6NWpMx8HNcHggGhMRSPCrP2h09YDooyG6mLjmoe0aNc6RPqX3S5USnRGNF8D9Os6u/FXnAyaIikNQ0Nov0RGkJbJSU5evcuFoIAdxvFvJIESSnIM/fMK6kQnCrneuM7o/GgfiRFhzY5wPPf8xXstGpUl46ogHEXr1qoRAtTGFproyjBiPN8tj7YwDA6336qysU6umKCR20GjKRylJwJamW+hiDLL2HfkY3aRLwVh09Cfe6S2dN4uu8dHd2JR/fBZMz6xp9tJt5otBGB9HmDftkoDgHJtCU3oNCyHqUgrQFqQtkR9SgDY4G47QD64b9amgWdkDqwBgHFBmCs+pCJQK6N1eCzfntkyMQ5ZTHsV85TYGd4vKfnY6fkLkUW0y0eZxDQQJDNl04wqCUpUNcH3Ld1gZl/tZH9kMzHWijl2TjiNThVK78Wk8FNpdg28+ymAIww8O6wzSOemlC9zwy1JS8WbO4TVrhCdsDUj+ZiLNagcXCYk8brCR6Nq3U0gIgd5kmy61FQeeKFce6NhlOZwC0aGuSitu7L7bkc9j7cwCdFqvXylWhnY1vc/GZLkuyzUdaNp3/VfrTeC6jjV0CYzXQYO+L4epHOOkReafUh3iKJnx7qW5MiLq1PgBFCxGrKP6Mu/XqJHFyx5yby4/L77SB0CkQzckoFBUbektsryjviyEbRN1OEl+tbgi+S4NanCCS9gNiTLb9G6OS8OxV9fq7I8eQAawUhlvysVSp2/6owTN4AROccXZm1VHOHuNk/x9M5nHdinVFNkttO5bQ4u/Qjiy5pB7Mvlf7nRVX7vTi6vWhXWB3KqWFwfKdjnFA+aOXIwSWOBeHEdAtuYOi/0Qawg7l3dZO1ed6XwMKnUHN387LLoBJvRwMetfkJlMFocyjZUyi1bC390x0t2MgAyOQ45Tbtds+hd/+SGOWocvrnreuoq+VtSuipQZxQm/CXW7gR7ARHxkad6Yov9qWiwBW7Dtv0c9sMZGFCt9qIPCa48BnliTEcjuXLdfprR1FyLRx7xLoP4SuWsMxcNJrEJcqsjZWODqErzUuIT2rYIlCybB5VkUpgyLcQntyngmXVGlwsowt6cwB40+Eoaw20RZpEMRJTgD48uOhPLsK4pV2CkwTilIQHP+jLI8D8LqGi7mQC624Xd7XuEhiD9Bl5PKb0rIkyT7L5qbG7QnmRRda3AjkCE1dSMQgSS+k074w0Ep9R7yWpnnTDsyjIL2o8TlzU0lU9imYrTppl6cuTWTRiQzcVdHYKJZpT8K+bjqzT21vgg6GOFy2UOzaUXmkY0pYDVRBDestIePuyoX/vFJ+ml5BPSj03GsnJEoDgU8I+hEsvGihvT5eV/ciXzWHnPJQf+AmUR9fDmhD29QwSVEvwtmbbfDLmS2SZ2FJmTNlIBW0I95oMQ5BLeKVsvyxqq8xPR6WyR0PM6pzwQyHplYX/eXEcKi4yIk5UDmilt3Oa+jRLpqDjOK0beYaGp1ZpVx1QqJnONPwoRju/LIkD2f4ECiS8bJXKVHlSYrvKGO5BeF1E4VEorfG7S91fbkH5aUJfiEHXqyuC8FvwASfXLpQuXlQ3ujkDCW2nKiusN5CbFhzCb0ISB0tdkZ+2fXwSZl96Tcg9FPnJVxgC7cRWPZJVA/IkJXmzvWpwsLQA6hks/ROuuMxTfxmA9D0hQMSwI/KQW5zz79ODTcriJDo1UIElI/i22j0roGrI3QiyIXf40h541d6KPfRIrnuO8TMCDEbU4iGuwqHyFGcSoav8pgBMQHewGfi1XJIksJjYkFzOzKMLoAMe2fdI8lCfdZFelSZ4DPJrLhtRXbQyS5fvt4r7qXvywV+tdsOxGtJb3OO4y+oCDt62ZwY5pD87ZF96bwrtRw43ImxkMJH8KpjWfXuD5gQOeDdydekkysic/Gju3Pw2vxAKC+LekREq3od4krlP3BAL3Z65zXRHpMMo3aIbPzJJn99ecEnWlfMTZJweOue5tzBARYKQ346msAdRHT1/dJc3lC/Qmq/t08ddvSwCf60T7P2bbF3EtuIOwWMo7OG//n944k2s782roLyssejfEvR2+2XTXfwzwSUKF56RhdRv9ST39lVsnPGJ2EPzs9r49HRwjniUc0XxSfHCoyVs0UVAt8lC+4G6oefb2fdGk11qY75Hp29VVYRAtoVkjblyCYw0NSnwLLqW0y0svEMx62hsuIKmmqWF4qSAKKszexTZsUWNCdDD2GZHg0pNC3q9bWiohQba7pGu/TIPhUHyYUID6jRuT9JxaJ7TuLKiT7O5dSP3Gcnr/ZTBqknw/m+NOXbodfT/e6NHi76E6qtmB1UXYNV9U33+g+ZSZtxQLZWgs4Im/A8y3iQfdC+EXMmy+ZkwW8flvOd+qHG1Ee3a90prXXp/SsTZPl6bOxueimm7CLL5mQXFzjnhEIz9WPSoHOzJuzvK8FinNX9bzvvbZePDIIcQQ/kqvTgSyHQiqumt2C9VM1+DbA7Z7e1HBamozXEJMoMHx28zRGO/cmvR85RuiQKRtpe63tKSfwWHwKUcVH9FbOzSXV+bLseRUL4X8ctAMN7l+8ZuIhKhWYw6hyLb6FXNZ+SaB2jBYgsLnlq8+kqxal/Wt8ne4r0WxT8CXDUPByvVeu49neyTtxmtBab39k2WZhnHs3laRe9BHJukm1/nuRsR1BK3SoAK3Zx8DFZIgu6aoy6Tl8nCRAAJ5UffnjNbub0RNTGybDAoaaa5wtUQ2fPyHj9jCDW1VJWv43Hi2MYdaQR5HrlQ1XTdSvt1NkChHXocDgV89IEM5mKaUoqPnonQdysmYYUMasiuzy8ExWrTmOG2sIl+OR8DvAMtymVP82VwZOg7RL6JBpgYUadmBXAPdgkymFR3WU81ULHFGagNGY5p9blLp6Hiz0EAKflhUOi0zGaf/l0Pzt39vPx2ETt//Qt9hrt3zrn7+PKRkF2QQNEejkU9fdNUapJmAq0kiipJ0Der7GrXe6hg77OrZ8Ka3DoO9jYh2OL6GDdtRewqe5/g5H6/FY9GNjzibXbCEd0HFemJKQC5SQ0NJfqpVaHosxIf7g2ayTpykDs+izMJiXzk1vdAtWzrLvyabdV0mhGrZUai2MMugiPpU0YN1Maucd5AVhAMVWF5ETbc4kGh5UYa/PlWqoFpggXdrP51hKYM841lUwmvz/lC29U6AulToe8JCZWXproKJDoZQvtlZsoZDJ5amIpG148PO20FgWqSYh6ElQKVUSjx4Hk0bqsvLDp6ZlhndkFbeEpi/OXu2vjopoyPFET6+Lcy4DJJFzlh0s4dm4PbFyE431GeMyldzDRjaHdBuqbP2pgY8/CisQ6omn1pbdIeuVSYZ8KmEtJnxqRW6z90puum1aQNz0iAwixUva2k1soAZmuqSrS6Ki7pCNRvLQJsTETgXTIjGpttKWyzZr8IzshohNFu+nQbTz2C+ormvhTfedbQEHCOM8H+ywYrvJRK3OF6qbRD4s4hmXtZeFofx/gg3oSYpLFMdWiCvgI8sfdiBoa+J1IGqwe+McBHkFd+nwtS/T6/jvxQlpOKo5x/PBaIy9nulcC1JNwlQ8ugyqV+JS9ZzLakNk8JCbTlHAYTcQTnTPL96vQl7AvCqg936ulAi6h+lR2ojIgei+K9NAhYAIJtUHmTdEYFevPHt0WEvRZ9l4RhC0Q4ETHUXUl9OqGRbr8bwp4YrnzeuRrsEINVJGQlj24DJqQjDGYX7ViH6AyyyXdYuiLFIzmmtNGfQlNigYa6nQ/MxaXGqe5k/UzCsvazM6kI1ToUGey29BeUD7ZlJxvyJc7kmTFkaYHJSEpT6nXUxJcshKziZE2uQqg2TmJjtYABUSiiywqNZD69kKdGwg9oc+vL3mJw5WnaK/Jb11iWbxpdkFdzabIRYtnARWkBGBCkLcwdFpqauh0b3Gj3lkHGzfg+C4jXH3ttX/l1wm//HEMbOilY7sNcF3OQPCAtcxumpiSZmouswGN9uZCN+OfdB7eWZHPbBL5hj183bYz+32wPdsVB3mhqveXVNuAhifON5xI3q7OEH4gvBERhPe9J0S9LRP5Yg9vlx4pksvSjsq2Aa8z0pL/Wstxnh7nPj/JYDfjUNuTZtFzimYJ0155rS1vgPWIp1f3KBJmSYBLoXI19ku4h/et0B8poSeH2pxq9Pp5uEK1nJx25ui6/0vgr37a4DyyIPoks/EKIlHfPxi6A4AxmR1pWDK40//5Tz8abTs6XQJJmJPZIRe+L7YxOFtMP8sJqdngK9HEE7+8Ys1Bo0Y+vSIgZp1mcc6TcBb3xLs9JItT8JnIEREhS3FEZLOBlK1QQBeG9uLQpWioQoXhqgTIchXCu1GsgwCBcqqjRpPkJyY5vSZDFvuZDnVVlsUak2UOq3LlgKVR8fTzzZdINCX568IACwmtK/xQu+xY/k0rWDwsu8Uv+aOJvT+k6X1JymcAK4Aa3M44l9+6ZdYL66OMja+WPlMsZFER9rzAFW83vPZcLgsY/QvDeq6AMT+YCrM7ZKvfrH7D6CIBlfjbJs62YfNzSvw5o3L7cMUziowaT3k2PGY723kunvJ8uGqbygSktKW7j9yrvA/5VTiuqoLv3S/blZ9+N4Ez7Vz8+fj5JC/gJuMtjKBYyXh+Ily5C6X3OeGV9DoaxeOsZeTCxm4U7zNSgR+DGSI0fN1yhyBc5yXiHOKciHBxdrzNS2hDbx4PZAfYmRglizYDzuJc8yrsSlmiRqtItCsU2gSV3KUJkycmKgD0tsSGT5WU/JzGDA1P5zfdEerfSYTCwT+n8sXDD+p7OgPcrrRgqtDPjNBlsH+3QRPy+AnphYkxyh98IgvWlK24uzeQmVGnQ4ycSyudyO8jC+1fFHwMuvIOVdJ5vFUypUs0NOo1f9yPo7PfaL/naSdMw4R+wEgKz5CYbYKc0QZ+bqQ1XRKu8UhirOIcg1GcG2PzSCx+lUO+aiSbJFer7Nqo1WRzeRam8kO1VJ8Kw7g+uAkVAgKKIV+UEC/LjYp6BDri6YrUi224sHd1h8X8cwWfPdB35ymidclkiVqtzJko19Dr0IGlt8nBvNWTJd1b/tddAaiksExJjE2cazSIc2KsmZKw8HRJpJWfaxgtyDHb0iVSvxxeMjVTqRwqCfIHfkY82kR1AKk+MGpgPwcw9vc3aOoWgC6PpoY+HUjBiBybLVuq12VJbTYi32Qkcq02v0SjSxVMUdu9rPLaf/9c8u3auNqbf89eugcrKo68+k111uK3U04+MyxXOhQKl04ncztUoWGJaqVbq1O5XApAAMcUya0JojyDM76+Mc4dkS6YeEeofyMRUeBkkYzXfDuPNKEz0J0TGww/9TNvMN5jSgaPt1UWmiReBfSSUbUffqXgLrPiOiihD8MGjTBzFH8e+z1UoZpwuwSYMwI2WKjn7pg9ohKg/8lkYAD5guT/8QFELsxe8S2ZrDu+XijS50RKR6wbmcHEyHZ4rVHkve3jGy7qPOJLwiy9Xph1yCPWhbpEGnaWMSmsNivKlKl4TTg1YUSClVAqX4oTNBpJwmugNOv41lTCXDuor6cmqCOiC02mCudt2MfBMYsfvq06UKaKSrJmPSx9Yi1J58LcWqnEMY6POqeoogWMwjE0Wks+g14Asbqgewm2OG50xfCSA6TnIVMvhvYmQszNQRpiN5SpwlCVH95pCEmd4GYG+YT8RD7fzxc1xssCBh0a9bMDCtPZ379dCldwcNSSANfCPguKc/xw+cY1A0nObRiZ1rscuEkSqnK+3CR9QXU4sqL0wS/xz0YtQ8GAbgzvGQ3Ukjy24ebBmUqMIaRbGg6MOcCU1Bz4PeDicmlUaqSsOukK7FDhmNoHXwnDrRvE0nK+Lewade/kkU/fB4F4VCmqr+qAsBJz54DnQ5lKjBpYzw/kd/06+iE31C1I5mUabsMOZUPB6Y3apFYehVQ/PqmgBIZSw3MJp12eZzQQuQ5HrkzvbLDaxiea5fkOW440PFvlUqrdWq3C5ZJrQhOVKpdGp05KUgB/rkwjjHUbW+r+uSQpqquLWrHBWJccFlG2dOmiMrrrZj2LnMiKKZJZneLAbzQBvTerIHcm3Fn3qhgk8q0olyWY+uRDq3doFJ0HIhnQB2QerRVy9OJs5RkM4pxLHvHH05iqAs6AfSqMkYYUQH7VDg6RCpmridMuI5yaGJddAQSxGzV+jtEgyDHPcgpV+WBddlDnVkDhsE+1k622K+TzwHLkiMACNCHhTpSNL5wXa/VINOHp4rWaDMYpEkmm8hOhkbWRq5UJIBfvc9qKJAq4awgYVzngjPBApH8bJMBzqD4WjipKKbFjlcfnC6gbv+LtIDMOUqF9m00MKuWmhAXCPiVwB2ZFjXQvdNOmt67SPei//DOYpmniI7caf0rG+8NXr5YoV6UI9Yys0Cf3udyD87K3vA8vwNkNqSht1PZkw8mj8B8q+5gUoM4DY1fAx1264hKdKypZnhqibPqzkcHkysVMnXTO7ccy4Y5pr2aIwg4H9eyedg9jf7MkhI+pNGwhUX+5VYio4zly7MgOziWonA0ISForsoQX9gPs42CYxQsPcRZonzNpxm4U60t4MJyhbH+TQ5ND2gQxwJUHrCaa8mCnUnUEVnLYS9EBzwftSgwOaAsNsqwaSroDUCiIe+x3PZu/y4/at3RxeXdu/6ID20Qzvp2bUgD8E0gNXsBa+VX6qId/TV7ePEFbq5AvYMM00nZmjXpC6KztkxNvLzvDrNkMhuHXXVF1+np99MJXwM6r13ta7kR/cVFFnDk748tLqj/jpCrqGYJ7kHZnxowf9xOWi5fDyBnA1+fGtPUHe/vn1E6pXULOWtqaQvmr9Fh+TFH/teM6IINEr6JTSluI2KewYQOG9xngVEYWTi5JIGwobOrBsSQD60gt/qM424q/YDFRXJgq586y0bWwcReODRqpAtdHUUbHZSaia1xED7NQPBI29mHoBgK2CRvzoQolng1/qbPJIhoF3MXJh3xRIiwKiEZzkApx4SsZy6dn8s7VdXRGyhanyDGr1cNEOqif+0yMqhz+sthHktgghUtG/Cl57A7xH/uDBig2RSh2Rf1BvswLspqsSmbl5QXI2IdSm1gwfkekH4S8KkzkojsTpXkO1ahjQlkSVBUwGKnVMqY6mblBWEMUJjikZEREZKXvnjeXfD6DkVKNUKsLgO9JIaHuZbuFwEfYp8ZwlRd+h7aNXIYi5s8RWk/kBwEY2bJR9PIEtwGGEjLvHMKozIlIfkYwQCfFukIELssfHgOE6T6Pi4N9QaOhnsbf1B4uZBhMJy4lROSy/DFS1EFFaTS7p0OkEKqx95ICyv6j3XXAQsj+lobRAlIWxVEFugydNstk0voyNDr+Y8s3EQz0s9CQnxeJJIvv8yJirQbRsWjgXrjRq9X6zGaN36c1mjyaML82h/k9X8hu7TpDxGpt+PYIw0FAARu9ooNELlIfF4PUETkWq1dsMHjEUVYiB6mPiUXqiZx16SJzvva7EDhRiwX6xS3OWKMxMVbcnO0XNyfGAj5ktpRVzo5gs6TsMpbk/CFt19OnbN3hzdTBJ0/YNiAPRbahMGWIMqYmIT/eES9LUCrJNmG4dFJOFEF1KBmMMDnVEJJ9J0cc5a4zRleniGNrEuz6NMPA3wWwcQOO7TZSASlkyBHYTYSTkGiR10267fv/k2gTRVMI6Rg7X4009+FYbzOqqPmOJfpjLiEEaok3lk579+V4dxzy0Yqq9V5BMz9BJpy1NH/L4gv3GHFxZeMjgeMkXOWHvonFov1QIBkf2zqtrtJnyqwsDig/ktQyXAZXKIGfsKTuiPPe8gvkoPFz5gYHBb48992xg2LFJa5SoR6Uoq93rKjunzADfcn8CKnCOX4NOgqAiEX4MKHUfuEe//7+F2qQOlW0VZIWmhA1pjwacAWTquNMU/LTxZ/ba4qSW2ROaKiD+l5ghix2gk7nYGXCH2adiWXK4wsNEfnRVn1ZqSnRq955V0wMT1eoHr2WKm6vB06SMFMRJUbaHNNgq7LkiF1KO2xchOGddMoMLCyHGkoUxpQljImuIxos5LEmgAkn1hliiuPZd3IPHd+154clHzmRJn+pLj62SGfIisQXP0l2LNqzd13NQbZOnPaPnx+eobYKlXKF0iYMVS2jFPKo81enE8lXRKI7eYQ0745IdKUOqCOCjB4M3wLVzvJCH2d9R1fEFekjCixWwwHsSdXxprZtZzdzfOjFIKnibpdKvfM/CTG8EFh5cpJvXGXf2IvIyZMNHaq6rH59BqzibJpvaK/c0P6AtmTTNH1D9cZxD59ox1HfZFAebE7fsk+06gLxoz+p5QYFG4FZKOlvXmST33WSQPzaf3MS1O5fuSgphMPFR7Hsh5CG3keDwwi7XRoWZpekKjm6NVbdUP4g6cR0GjztBBno4WiStJNvGTRH0wawkWggJ9A6XMPWX3kgjjEfbDtHTp+ZvJiVUkgueX03e139FW/5Ft16IPhhm5knKLj9YOACZ9MCfXvVhvafaZuWzNdTvxJo5HrpeSufvPVFELpOESO7gAu6OAyNmPoBQcgw+wbGvMemVn+qk6+iwEvjykYRAunYxwJGwv3CNWwR486lLGrwVwOKUhjxw5PZEohAk12LA9+TMoKAkwcQkgf0v2eQT+n3X/J50Jg7M5BMF9O3UKwsIPE4aNkAgsxhMpJtshtcIrZzU4jo6zQ+nMnG8I8E2aTOyFCbIjOUqlQT59GHj2rdqozfKK+6UKSDTgGu7Av3EBF2ObjODDP6MjJ3dvOEJ5oZEnYojHfSqAtwSNLFCflWwqRUt5t/AUl/z9TYvDe22YW6JEJlVfI3NEZfJzO1WrdXCVjIglYefekUXDBGgC+tBRLzgMxcCm3WyBEeeuPehBYGGTIXcwVD1QQYSKbzF08Hxo3gt/DxZW34MxJE1eDFgjFUNFjLmW2A3ejJMwGZ/dHJSPZYpuBcOpQg8mj+knbq1pAxPHw5MgnJEdBq6oGJB3CFF+6tGY7gSi+8HvKxsRMhOTyktZAhdCXbliJgoj/Ovo071lhVHHqEEjvOzdmK8FxCRlErjZ8NvPoeJdmgEjxb1xhdKI38IZp35f+Z4wPily9uIKHh/ien14nj87W6rGhRwM89//1dVwZmstDjQjcPjBzPkSj4oMsDPJZhwRE879XmoRj+kSfNqdvDX/z1szA23DHi9AJxfIFGlx0tDHjw+ZuleaWQVYEcF0XyQbOHK1byIPN4IP+ZMJfHCpUIXTw2D2ju5VgxLhezcbgijMvBRMCz+XSAXlIr/Itb5vtcViVwlEz1v7vftNOabc1dw3z/LmRHfF6d4EWFr4Lysk5YhgHQBaHHzfQZDfBaBOlNhMr4+8bB22noLhNcylpi3DuZTu9PYS87z+g2Lstn0K9HslYXIp3h4ZdHUbzcfQVIE88+GABlYm3It3OZtOuRWOcZt1bxd1Od78/z9p0GWkHK2eyl3QDj5r/rXTOyl5xdDezQ3LSOaHSvPVtlyT/wvWv1z1WA7jpI9GJYLx0MBOndGNZNQIDuGkj0oHg3QVkO9YPC3djgJ5FvIYh3ImhnADgbDOhEkW4cBDgb1C6NyS9rwuampmFziUlmv0sbCjE6aEjjSzBAHp9PDEzNwecTlaYQiN6B0joIwPAHRO+ioR0EKDQRldj8nKnSgfh8RQAloBGhdcjA0CStyU9MwuampWJziSaz36UBnNeJHv/xF3EZXxn/ig5SBxlo2d4gMuNVxioc6JH8+dtjISztRtAuGUzjtrH2sqdKzrgSz8vbWcBOtFlJg/FeBO3FgbgNoLQXRXqlEKKsQvew2pk/m8y3sansvaw2NQ2SrU9fJ6LHl/+UAD34qpJXdErg3jKUMQhD9H8yVuKXib+u/g/qBszig62QLxrbDL5sxNDO0eBnLz8DR3eiSNNoEEjeQBk9AzkQFNw+1hFA6cfVPsgK+1Q48OGbhydl2YgRNqKDWk1QIFcxx9BCnxmgWdxQpKCkQc2ynHv4WkjYI6CVpQSAiJE/KORfnz7X2h4UPK31zJkBunxoyN49sGXL5s1D3XZA/EIY2swlDBjzaXHJiZVnzrdOCw5qbz19eoVZATwfIv21qUHPgiN1TKYwEmZJ2jf91dKTS9olAwj3h7yDCQ0NGv7PNm1+3cp8X3+j1zizomy2wVcwP6KsJGKW3yaqsbhT5eoom1UKqcG5e6dyufRslziIPNL068PZIYLeMykgzY1TtUJ5dEAtl3u/mp5htEtrkpMb5an5c1yp03MLrTMnJ/mpr8fD1HUMkgT7MPOZIZj+jfMcglFmPyVIHJMU+EJJKFFF+KKFfGukffrPdd9x9GFun9wSkSSV2zSMbwyOyPbNkYmnd4+/WaD2cBByaRBdl9L/YtYzNlPM4mNs3uZFv7W+t0Miv/hKGnX5uiVqx6+sKdSQX8bQs4OT9LEU0XJJyPUvucikjwD+BQLl4z8mAT6O2GlW3pMe1t5AIDd+A3PzEYSfjJ+0nMbcEIDfkdrRdfuO9VI8E46MDngsZIZaGbGSkFYbK51elPZPoUbc+t35pki73mxIKZLHqRPxMtEIxh+/XxX8OusTV+L5W8irfJtGT+VaZfVhRoN7SfN4vVbi+t/LgpteBP0gpJcsP1Ep79Ji4IuuT0BSbXK9MCFBWJ+aHtLgSKwVulPqhQ6ncFxamnCs3VkrtNYavVqN36TXeLzaiJA1HfqhnAM1v9+YKKZxxJprEvF1jQhbwfFcG73j6Pm7lavNoTE+ViIzOy6OlZ3oZcVE+1guZnZ8LCvb6WUB8Tt+xMbc90FKDoj+iSFgvUC6DpgrXRn3FvW9ybPUeouC009B4HBacAS5/iWlRlZwUs6Zs7WrJYe5jst/yAcuXqG+KaWwSsmv1lJpC/8mU8k3FtIISQmb7An+ESaVkOODyzgwHOycsG3C1iQZhUYuJ8eQx7+lwsGl5BvZ7YbXgUEnq7On3SCXkICNXXKHXG5XKOUOu1yuCtGmCvMkUzhFF0Tis2LheZHoPDD2Ko3jgHWwg42g7z4KpB6JW9nIVohAyAniKDY27cWDDwQOzIcgStxJHoAZJE068+dL7AzBSCABEvhhnIyH91KZoY3j9bE8KIXr+WHL/3KiYEAyuLGQV2fnxwvHwtINGNodQNn8Dhw9nYq0B5CnUF5Op1EXvgCb1+zZAP51U9/aofTJaRZlvjlSmZcW3ZIN2d/QaEOJwr6+waDVq0qUrnMV5LuPnlsYqk0PJbKHS1T0JODekieLy7dFmp3ffXJOzUz/3t0O9LyuLJzNuTym4xQzVRMb0Tj6UMTZGWYSx7Ur93Duny9SAkUwkRy04Zh2l2u9k6kkmn6dQC02NFhlzNR1x0btDPY1Gdgcc29BX+38p2lBJrpyce3atosbzb2Gp4OxWWpNZlRUmMentkT51KGeyEi1NzMUWHOWn7N8hSEF8t7vEoFSdid2XtvE1t5jxE997Q4h9Bu5IROtrJivzT0TCAFiZP2Z+M+O/Xr1Z0KJ/g7kE+PyFIX064GnFpzOLj+LcLTNb88sG3UKmEFimhkC8epQOSljZjIY0IWgXXRKlIM4+rPLEVssjpV6bUzfPgr+v/H78qUSg9TkUaiS9fGLwIAOFOkKgKZXxUL0g2GHplNNu+n4oJMKFLSlu3e9vaGprIEs+O6D8l11cSV7d59Xn7NdW/RlOIjvpCJrCZAF0dci1J04yGwD8fVUhpbOYdDotJcCMJcWqiyHpsBlShTjeKHJkI99eQjC+1C82whOhYgZGNaNQ0B698QOw3unM/Q6LPgwbtz3E8sHhuSygYbxDeNWmWVDA00TVxamiRgob5pEmTlUNAzI5D9s7XIHpA2AeC+K9tJBA0jvRtFuKbRykJfFFWTxedfted4jc4DCbbsxtJOgRD67yyKDhpPfZXus+9vFCFRBv0m+dofxUH/cxbgL/eulO9bLZP1jn0xcD1P6moGVQP2bL3so8PqJK7f9DNP6HdL1++IuxF/s30ns2CGXAeqXIL4ewbro4ERdziPrcWjfJEzphe7CmVEoxrFD/0IO9rlO0QVFjV3YHQkcK2QVjz5xEKaoEbR1TM+3+7pA2swOgsMZ9/fGHTRKvhCZmXB01CRyW/u47XnfAD+0I+xMyjgHiPfgeA+dMo6BMlaDmSTg0+jgW1m798xq9J4fMryZtXjJkiWtwdKh85mNrXv2ZN0CajtQbiXoo5ZHIk9lkxhWHWhSqY7CytsvYyNuec2FvGwcejE7OtiyfUh2gEsMN58FK7hAl3rTfOm0qg3tv9A2LVkQ8TQoIdjgKavy+4Pi8RRX+rPtZSTpGgyGOl34XL1x/sXFBHNpVaZrRZarUV/dk7NuX1qciQq6iio9rl2mLOxLQiP/LrwEPA5nx5pB0JjGyhdMIMUcuzWWYbO+C9wWLo2QfeGvSiaW6Y0tFVVRgI3zjOut/JJYZ/yDx9/aKAMurQ8oC68LN63o6UjZWxlREb43taNnqbk2PLwMWEkSQFcE/COQIIR3OURwhX+D+ZTJfMRmPmawfgOWr+ME7oNJ9x9V5tg2fdtrkVxZzMZk/9KoHfku5/DwmLELP5QCpdFBx6aC8NRjQdvffhWC5u4OBpq3M/bwyG1TlgYEpVHgZhpSRetIVDkB/+9jVuDci+5q5j8dT3FNB9ATkAAcGnDWkUh0zeLOFfbZX9jPHl13wq1ww4J2gZxzy3dwKkm9dgi17to4TRPs3tVp0lBLGlaSBiMYmwP1UqkwtFAYWneEobV9mqsNS6f4TGpA+GqT8NUF4aul5GM9/XGZ/lhOfxylP2ZNK3Lx77QK2y2mI00Cq+OSUZ9RQV7/THTdJLNDN/oB4sMt64NpLT9midZ3UwuraP2AZYSDA1/Tg9du5fW9pvufkJe+MTxtkMQSMfhRGtAsBptClSPWmwUrZovV99CKKrH6wemGPEyfbqC6SgemOzxPH0ukO2ds+5JaOuenZoEjtJf3SfvrxPaF7naSY3ozbRwsk/G2nsRA3K6fcXNX5/ltd2Rrd+eMqnjoxwCu4Tpu4Ka79WMxx727rd5ugLeTtVZ5yuFLARDguAUAsD8AQK037XqlPi0soI0nvqIXdIVVtYfHfe6/ttOtftWrYy0Luxq45fj1Su/53FAleX+SHievKaW1pVZHNz095r3pRM3RwgLaioSk+tuUKmhhQRnrnzIrF8X3OQLa6riJdv7Fhzc3kl7aru0mG+/2JbfiuIn2Io7t1tV6F0/42aZ7RbiX9jvb2qq8FVuj+5QbCe5tNLQV3EQ7/yqqIfA+7XEV3ES7JOVfWOezN86DnRBnShT0IKAKFMeWMfK8v8xURrgM4ZCQuxeBQ3dA7GvVrOBUz3JEbsAASFxWxEQt5hd3dO3PL8meqk1C46y6TeSRERL6SGCy1baRJmOmqk3QpRngBAGAint5Wpdc7BT5/zHsKQDombg5AABwe7A+ZfByUe5a3wkABCgAAARgH0cHuLf7/x+3FeJ8qB4nV1CHUW+TbKnErJ2yVYK2e72HOh/waDzdBqPwKV25U7JrYkBuhuqE9xntTz7vMmhSTt2EZ3SKx7BvYsq/88QD/yEnK48mh4trfDFrpEsf0pYTd0YS7PUIeSew2ieqdsxtdMXjFEcc9CYpCyZS7QNpo1gwWWAJ/OKxMgRtip6RkXdMSndFOUcJYhvqIrxK76y3dzmeiRmb6lnylMLEYoQCCILeeh70OIoslEUSbqnYuEhekphN5lmIQKizsXqPvUe8gqs3+seI6sB+6YZaO3pwWp6DDd358KCshcf2Ymwnn1LINtvlbHKnSMi30YZZgKqxlizP+9OQx5DR4ED19BIjkmCHsHcE02+ArHYLcU+E58L1CqmSwhMxWzHuPvl+JLWbyEuiPeL3eJQFgHtBwN4Ah/RDzC2L1viRrU1Yl+C1GEpm86OL/c1zMkJn+SNw/YVlHc+4nNIJsDAquU3lugyhdpO9WKLO4O8BTjJ+zSdDDl8EwZK56pWoW2Km8N1W9FaQ7JouLTO0ZuQbmygD0U4Q7nJWXiFqBLBcYu+lFqngX8AZfJw/Q8wz43wcsVYAZOAHsRAKcggETcegpZMxCrF6IlYRMxHrJdZKBEWEdKhsggGzMVzvWrGYTDE3CGoh1Wb/2NINwWTvhqKZ2Q0TIHt9HA3j0UcCQSfoAwGgYnRDgIy6HsabY4QGVABpajWoYVIth0WZJpVymMEVm7nIRA24TMVVe4KMLomzYS6ykWVBG54gcgH3+oGBFKERqYyZ1WSDTAapWfW0sQbqgDxr/C+VgzFeUU6Yl8JhBesdzCvlkDI0VGztraVZY9SaC7XWFiDzSA/s7bFOIxX/MRUsJGWzEnKlMq4ZoiuZlJcrNbHUjfsXhdPnWcy8Yc4jG1wriO2+GJzx3AU=)format(\"woff2\");font-weight:400 599;font-display:swap}@font-face{font-family:UI Round;src:url(data:font/woff2;base64,d09GMgABAAAAAD6oABAAAAAAiPwAAD5GAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEoG7wmHIJgBmA/U1RBVEAAhFwRCAqBuUCBjx4Lg04AATYCJAOHGAQgBYNwByAMBxv4cEUHYtg4AJjndidHIoSNAwhQviiK8k3aR/L/KYEbMqUa+F4vFIWyy4LgPg4JXuOKoM2bVeMG5ZUlidxykDDKllzIDfuxX/8F105D04+gcc8cBfLnMQbCTp2B43zUXCJorLDqnr27EJECAkfAClgSCxkjGFUiDOD/DM/PrbdRYyz//6v+f8UYG2MjcowcUSNTCYmBgQoixhlNmHfneWecig1Gn2I1qNgnGH0CeuqdamVTO4A3Z72e14RcBagpwtPHjd5+arIwgtACSyyjOJbobofmzKR4A34uAaYIYBQa09pNie0nxzsOf1j+sHSihqXvXaErnbFCCl2hK5QPpVAKpVAKpVBaz9dm/szrbWi/zgCB1iHEqn7s4RJpw1pqevzi53/NRnSFEAhRWRFjUwD/x8/5NoVB3hD02E4juQf5zML27J19kDb9nxPeqoboZkfPz+3xGWtrYk7GcKXY7A7Olf7lULixFRN6Qu3sdAkOAk1S2n2gcEjPhfk3Z9nOn8/oBrGB0TkFcVHnTNEp2FXIRRNav37m/xn9+f/DAMMGGBTZCFwCNqG9MIB2jcBBupA6x1iFRNi3h7QROeVchlwVrt307ipf5RgqV737MnXm4fu1V31mE1Yty6xrZIQrgULhasRL+ObN5tduUG+g7W9ZIdqyBuMAFQppWqjWRp9deNho0Go6W/wYjF5IIl0MQs2QxkDsJdoaK0Ge9Nfz3fqw/7R46rJZEQk2kxEbJIiIs552E+mqmB5WLtIc/TzHrMId+7W7ig1E+jA0Jf8+EXiVgLUAz0EQ2ESyCWaiJSeEhzNJMyAc4VIceyRrjKxN4bHq4RE5w7URLv4FUKYdsohZUWxMppvI3gpvwB0O7rlfzomDA6xCnZ4GbruD8++41QQq53D0sXE2gF5ZVmwH6LVFjTUA4QgwfxiAwOd4Q6HDNZfZa4D0w5kB3Ouq7o0A6cgBSsExA6Kv89L2UWoVLyTOaHCIgIxQTLhBAiQfcMC3w6XucwIlCCJ/S19g0/KnmGq65tbJmxITEZ5JmSSc0UskebPbwVmejWc2YZjaVy7YbTkK3by9LadtUr59bE1odNGfAmENrCmgq7ooF6IVu1BJeGc8wP1jrZxxow3Mu7zI32TuZyDX0JG8kNPPrY/lQPZkezZlfdb4t7qpUDqyJPPSlumZ5AJ1qUzpTfOTeecpiUtkQof6xzvaKN21VOqAT/P9mTFDCxHnSNjPd//66A3yn8GFihsNyIPOcKKuED/nRXm/5z63+HEHGVAgrvBZDb/zekAmRPj5lJMdhCEO8uFOyFYUPTIQMrZhKBntgQ9SmWMXxG04yy2ANKiBM0TPeN3BqyphFayCaWKHz2exwdZA1kLchgFjeTWgkZsYuSnlcwGj+HiI3r6KaTEoErdppPAcpxUAmlBzSWziZ5anWJ7ulWAXsB3Ygm00FVhD8fPNXM5Yv+uyoUrTDPBOtbp45pnbfzN5Hjdgvkrx2z7z94z5Gah4IrD9S/gL4cB8ZxxYhM/50WI5iWM5Z4lsHOUohjfOFFcVhyaya+SiyVTOkx4PJPxz4KNZ42z4IZZwBawNqhTxYDImPgqhwqAMZlLTYNEGc3kz4QlbXihCJJE4NhJlylU6nmCNWvU8NAXrtFhOrz0TodO2rdIdeuQ5oH/Re148ixscsfnWYMEHTPT/cNNTMvic/zVBbgA3Db15QAH2ch8r9S+WBC29ivntzZsgDzW/cTbFjwivofMTRMRA2sCleuLOmlWtr5vPsenrfgYia4QjEQwFlEFQqdZSTYd89ZbPS4XOYjJrx9mMtHRvQbwAqIkhZb69X7lrHtEsj/d7OVO0vTtT7bkU89V02H6syjWw1PHGeUxb660UisdTojx7FcbVXAtyt1omry5E0F8MUnWL4MFMauenFvRJQOJqAY+/egloha4bOqq2hY2C3UEZQXx+N0UkqEaqlsvvb0s/oAAh4bU28MRAqqDwh6RGkLeOTUK5KP8D61O2zBI4EE11V9FC66df0zvLBGEB97jqkMPnAyziWLlWeMMBeoYM2PIOdiSi4ESlUHh0pvJkQOPDjLHNFLGoYqkMpRQbDBiVGqbARIGmJkN1+LHNtusWptd+4fB4+/HiRG4omLhiw5nAOePLlZ/Xp21SSIcEye2JM2Uj7VOIBFgq1aCtmiSbGJyxW7nbaudQi0milcGhRiERwsg1+3PdkJCRlEF+sRil3cKx23lDKFwnXtS5eBkyEDzXlSIOivH+EqWgpgunTqKpmYDs4jtd5nD+Pg3evnbbQG99GphED6Vre2ijw30cH6QOrn1i7a1rTVmrZq1S2yEhCV+l+K6pXsN3De5qQ6tdwZBVW1dpWzmxMvfw6SuVZeEKxXk0HrZxfHI5c9m0zF6qWSpcCrt2YCflJ4uPi0uLY+Pf8WzcHxdwTmDXVNebk7gX+225ktMpzxQL4dEeU3+HADYngBBRYXEHgAj6sTfUJKUN0c1prdY1nHJzrEW76Hy4B+uPJ4QJuYYwB1I+A1un+XJzQlOH8irR5CEQG/FGkh5SJyOn+LDyIKqFZqa1CMxNs+vWZlxMwizmYWFr16CILxfmrsHxj3ON1o/XjhZt0lTuZ2uiDF+AmnC3m0Tbn1PvZOtDkc9kflL70C35oO8MycjEzMLKxsEJ4ebh5eMXlFdQVFJWUVXTXOMSX9oSaT9P8xgt/0UTy+1hPEXDtTmtzuHm7jGYQbOTttQ3BkYmZhZWNg5OCDcPLx+/oLyCopKyiqqa5khTVy67U3TGzd1jDUMchpzPDzhQgxfVi3Ld/enpw2rSyMBzE1RCw8DCwV8I5lKE821T3TFF8lLzPG3o5n+g7z19u3tvW2hbrCUdfVIBzhH1IFf+G7cpiGmm/Ycrceex88+HB3rM+ggZ3kRLq02kFLZ2c2hpAZpyWz7NJbR3QsHd8ycVME50XU/fwDCPloAbD7K1wh5knTWaQBsTHQYY7T69W1J1mVw5+9/8T4t4krRJFUKIztjjd7c2pfdi2xMixzpspfEuhf7Gg58G32jOos0ICK2uVQqrZhMZ25p3TXDOeaKFqqowK01T3HnIn8v4x+I7MIchHA45SzAjGR/OLOqrZtCqaUOtj5ly9fVht4l0u8QTaOgYmFjYOLgEd3WBvqFAWaKjyhFt7Z1m2TwtEqRdWIA5PxBCCCFkC0IIIYQy7csI1gi7iKiYuIRkkymyKVfmk4KikrKKqlpTz5oeLV17pJPohb6BoZGxSUx3YhYxJxYsLdOObk7BOePirnHrcXePwXHwTFDQMLBw8M+D2XfEb4Jw6pghhBBCCCGEEELYie0o/JWIi4qJS0iWmSorV+ajgqKSsoqqWtQ1zWjVaxSllNJOpTsTQoi8fZblxNVYYN5GqFM9fdv5t6OzBoyxhFNiYGJh4+ASDBV1+sDA2JjuY65hgZWNgxPCzbPgXYwL1Hq+TI+sy8krjOlJQCcAAACAAEACZLNkWUayun2Vd8ijW4Cw+2z1jepaG30+fYmnREPHwMTCxsElIMriQ5cx/rR9Je1FH6560Q8DQ6NrtgVj07ZbJrd5y3Hox1OioWNgYmHj4I7d7c58a2y1LVHqBwMjEzMLKxsHJ+Sm2zICCMorKCopq6iqaY4v5Vs5CSqdwPs/nwWjSozvufi7H/9yZNpWhhK/fR6ObEu3wI6Zz/ZKPYemGbXxqkliVoMC4DlQCQ0DCwcPlJ8n+eIJDR0DEwsbB5eglAxSMnKKUl8ZGJmYWVjZODgh3Dy8fPxN4A1Brl+FPTQ9qv0I8gqKUXJlFVW1XFf/RFWrq1qFY445xt3IN1QfOajXhbO7xxyO8jT1KqWZucVgF3hWKGgYWDj4D4PZnf4WhnsZjYmZhbW0LRycEG6esQWmKLi9CHcRRBdiXApV5DOmZlmXezZ/+6bYGSlYwSrF2rRp04YwRgghjKUqnUr1GPcej3j3/zbfjbqE/Dz/90wPxUnTu7nHIzNmmVXI0okJ9TfiRUU9sdbu0X29cGuHYcGAblKeb0XBnOYAM0g6VHQAilfGflJ8HP5qRsOMA0Yrz11ccsmEOqCN7pX/V4EfAOJrK8YVAS6gZByA3KcKsKysoUXITXwnbgWPDSLUTaaWDXEylhI5EiOz1xpSGSWx0gyvIpheZJh2bhonKCFrTTJlFRXrMjQl8iT22ckcJEYrI+54NkOFXEQKoT0LUiwe6vVm765QOFuI59ssKhS3Vlr1c4zLVjgOP5ppFsfym8kJ6GO2ATjJ2z5HkPN5RePRfBBwhXVi7m14y1VaBk4Qbwc5XJkIMH71H2BbgPzWI4BtOMLBaco3iIQd2t9xxfhGHADuOBvH4yhhGvV8fCigdDTxLLXEVfLBkXKAixXHRvN9JN61NJ78tNjuB66Z1J7pYO8PnIOjA0G8gZgrFoqlYrnYXxwu3i6RSqEfP7ANHX/r7diSUhTgME5fX8wW80f6hU//jrAg6vH/m38H31f+/+p//V8eLwP4+Z7H9fltj3zMfLTux/1wdICT3fIGyBMeH2QezGx/23rWKr1+1eeWg/bbZLNfnNNhg3brdepyxSWXrXEAjisiEgoYgoGJh09ASERCxZ2GBy1P3oxMfPjZ6jfb3LDRI/7CWESIEidegkRp0mXIlCVHiTLlxqlQqVadenYTbXHCn65ZYbVTzjjtrJMOe+iIFntcd9SQ465aapnHbjpknWFLzLDXIgsttpYTPAcuHDkjcAOhoqHjYmHjIBPDSMkooC6QM9DR8+JLbbxgAQKFChLCLFysaDGsbJKlSBUpW4FceYrku6hQjSrVJmhQqpFSsV12226Hnbrh4OYPawP4BSDvA1kNgC0B274PwHgQMKK2aqdDawMxoMJ64ZmuCrkwTopw+Az9iTtQyqsM9noR5QMorsEXDZbh+MaVBQu+uDNuVSoL18X3YVsQSbseHE64Q1TGeQ0AF6kjoeoTFirXkVTU4tf6QnwWt1gxJqzX6cRFuN587HFfeC1uEYnO7NdCaknesZj1mhnLXkVdepXX+GvMkhe1i+a8OhBJpXFVsGB081UYI6ciTJsoE4yobHTfMPHybMJ8COdQy4BFWO/a8voQYcOpGtTPqb8/4lsQRjTylQxBeabWw2PmkEWmAGRBSpcZ4TQjvY1O6IQSoFmiULjcIUQMzeXW61gs4RexWrzZEwPpC63KRF7iOVyBorXqkNs3fFyESJMFKocskmHVlb7U5lx9+wgBtHag0sz9m8kdXxPeyyuDQcUfJDTNL0U1RVAngWJiBasibExnvOkogrhzyWHqMAkdiOvoUI39KUQ38WuH33iritUE0hRsQWhQjFrzvO3lcf5/HHzN3hGSjFQJgqPKKPKpNoR3rXA2DqFC/gR2SoHQa/GvTIfExNK2cBghRLRFTYTN3hHQ7puEncpgHJZqeWlj43Yk6OJob/F2zgSaI55y3492xzODJVzL4YlEOEI5ENZU29OOiqnpg2za14L35lYrV9JH50ftm2SL8RzopCfKUuwNSYLaq3vgdPRFS5TUk1887eTgk5e9wzXxUZUXvXRztKUQXB2kiYEZjSTSsEGFPTanrzC/S6pUDfsH38ZFPryXOjmHlKbCxE1zTuoeK4ajZMAfcvx0MRiasLPBtaWMngiFaFlfzev2EmSmkZBDY/stna1rzmUj0ztjh49FB8f2PSisJ3R/DM4t9dX9D75rvuKB/wsjR21X7qZ9f5Y1/N/NNrWmt5L9dDMPyozq0qNLu8jX5nyZm6x98F1Z1LTKz/7KklyO6zetLgS81ezVe3lFKpH72lvlYCPNBYMksVOkeRcpOUvVsecloPatNo7voKpbnDB68ER1wn3pXNXOYdAmQqBEALK+fBuep7lEfvHoSN2mxFexCZBDSUa8NWGEDUtcTCV2rbjRjexhqnTLwFDE/hezmdPDYeFL0hhtBu6mgrtldpRMS7TEeA0OO6yDRQuMDQajfb9lXHUsFoOHhETGvmBezs8fB86lEjfsHzzbfAaav3zwbUFN0FlvsAjJbXSLUBFreHABBHPOzeThr6dFHaY5YOFp6D6XCazgRV2sGeT8c4ec6UJlytO8BtwHizyQdOSg9LadPWly9fsm8Iz8DtEbFKlsliFoMTZwM3BqxxH9noSwpVNYpcnGtKvwpgrOdo40dKbXfsCbNSHQ5g4lI6RaBmPlRI4rQKnqOpc8vaJAC9zed222GYYRO8dImdVO9cUiqrEMER0dHHvHx0ZhrdwdL+/CiJtKW1pxWJP/ydgRfPUfx+veKtdiNzF9dfzSQKUTJ87cSPqmhR2xaPRskBvOzAxsb60LXqZXe75ONbnWkVq/vrjHK1UWUq9uTi2LB4NGU6mWGj6s9JMUQhbAbmMGEyeh3nhTG9FarwzsQeFVaCWg2+XT2xBwP1Dh6ZtvLHKCBvEkNjQ4Tqszhd2OiuBcrwSnzB+YQthjlFvTr/KRDRY4Ro+CMI57X3mPioduEaZT9uhomnLz/2ZLcDlm9Cg6T1ui5eapRCoHOTtKDN5X+87binKURP8l5xzrtVZS9iAqrBfCExq7ztLAxvfPMrBefydVX92PSYSdf5teVYJX3LfwAFefv5epPZ2MnDU6BUA34J690tLseJrsJnjm3YG71n5jXM72EVKnQNUQLH6BNMW33IH1j+UmwKbkrVgzEwVWMI3qPIRAi1ir4LDR5awbBDcnRnQOySAYqtq0JtVMVTem0HPF2LeFgLZVXjCDuJmeaYjeTsXgiMVsNw/keQ0o17f/ROkMrZbjo9AQ6w1UsHG6ejwzdtsNIdciIM2zGd8c5lqZMK4SvHp0ItDBCkPKIYN6hpqLYjF4Vkftdt658ODr8OEncRko+SdGriARPdHBbtwe0jtxRiiijvbcrG+/SU4Hn9pLHlrKu9xP2KYzUNMWpJ1zpRpJPuYMR/UEMqA6Zud4PgZXx/rqdk6bqrhvVyPjjKrWcaYr0r6J8l0ndcmLYbOgVNkakadEOdewks7KqjurIDxY//mzun6j7yOaWMHeAQvgc8dxy9dkazVfZGfYkcF17iJNA2dTixSyS3D6ECgqLqQk/KveccVTxlzlwQLx8T4m4KCo2yJ5bQmdnDC8oQHAlKcERCQnJRIx0u4jipJwiaSfsk8hnKxtya2UO6uZjbAs1MkpYG4KJDnNmTM5TXR5yniqMpfgiwn15i2SHocMRElMTsKl3M2wW3E5ux3AxWx2SdFcH23mz6SjmDxUpbDnw3verJrst77fX3xFELYSyF6GtnvObW2tCR/YpQ9/iZ4dzNIwajH1J7iiNYiFmIGxaM3rwdXuQRXwzi2VU4X5FDZloSA2D2QQfojjl2oyQ5v17bhkA9Y6mJ6kvNnphyLBzmVAEGuANLImFA65IiKq/Sh3lVFSY34utYWhvQqbrXwC3E7seRUEG1Bs5sZFXkZ0+UVuxppvyKj66s/pvmSEsUHFquG+wl5eCzJW1wuVwq5WVtXuAGl4EKnwWfa7pTQ87SfjZq6YWNj98mvFJWdmxdiO4HmtKR5rDN4SZ4hxgCpL0snTGtaILgKnKgzzwLCUF17k1Y6UXtdGKK5Bd9Sa2O7ZeKotnLE4fl5lF/hK4yFLtlERFmMSZTmDNVqI93vY3gpybY91tlSDCvz4uMANEiHV7S11imoIFKEBQSO96abfR0NY8S7b1ShJPS8xjhNgdfRGoDHZgA8pBJ5QLKnmZbnUc3HpU787C8HJaWU0DT0il28EVCaCBGd1BhbaZvGHrmHXZyGCL8K0yPVKTEtTNpN4FAakHbbAWsire8AISbG7Y7xFtI1vse/GPMu/uNdsyQsaPl8+FjVSAwlv68MAHY/qwXFjOs9gseRnFprs+KhEUo5SBM+20Ppbeq2egVIJoOGIhGJNTI53YWn2BQE/3a7js05UbY9E7ZggtzU2L41DTJsYjbJg+coDh1h2ttdiTmk05FsaQhsx33lwjFOhjmOXKtnczFd1rgD52jARkErLM+vxrQd3s/urLR237mTcUQTO+8+S9NxmLT71gHmQ8spHei7q0Lj/4lGKWMRygn5h4ZXZ/ULD04M2wS9Uzna+/BhcXVIFDTEmCbYrUbTHc9ziRgmxfeGV52uyiQuRwbvycJ/oO1qeCfBXwUJ9Jxmw5ncgSzfRtgemWmHMnT3yA3iZqUL5n5xBN7pZ4ii4d1d9xbSAWrDcVE2+EJNkEjxfnVV2s81w9aYaU5pkqQZhuxFCdjx9nq6A1MgyGgDREOpNICfZvOapo0nEWeQ3sWc8pDazFrhIwZ1FS6CP+ngeRqyB5H7HfhL/YbPL47LZ7yKWu2V4v1cZUK3SOvVfYYkz9tzWbtLak8jDwjGcShY07hxLCWOXhM9JA/Ud0urExJXQGY6V3aXuxPBYMklZJIkhMGQumSbU3zCwyYphwGz2h5tFBD8D4f3YQOsU1bPGto79wdB2R8VP2IgzHjghtXFg2BgGryc6fOhMJzCuUz63dY+sp8Uy41voXBT3GlcRxeZ2U7NVbFjBaclLmLE0V+S0FQymsUm5rNEP3TfF7WiO5w1PjU5mUaF7aLf8P9FtljBjhtCwgTSITFdi8pG5PSxJRRY01ylbfVvF+1mcNyeOaW5/2WAjWdY+kR6gyFGb1r3C0S638eoeEZ8a32IM6sRY+FFCtKV3JxemnE5yT3BeXt12X1fzySiEQ6NB1qhPJDjLxKXvw4jyBsE5azL31pKDjqLEr3WT8buZIhUaitDbiVAuUhtr2t6dROgY9D326lWjp2rguaBiRDcGMcYLz2FK52PY5/ALx2eDrn9u0h/u9qmCFgduBy3B9hrzjO3rgA4JZLImZYGHG1qDXEgd+ivypmfevqwbNMvcZ1WkqO8WIyZxgIKTcptnScBHzGDsdK19n6IF1w2dpSAKekKYVKTctzqZTKnE3GfDmXDvuUvZZohO0kHWGrSVMbEdrytYazgDPqqF5emGfSoX0OxVZIrcqgDae0nV5YrQmWKddLquwEBU++aHkLJWOk20tHe32kKgfrJBsPsaWxbBK7l+b2aUIAR0PN6FeTDh+65u6+T+h//7iIRx/98BxaZpK4J7m1U6oyjPqMl199X7JOKZ1JROq+T+h9ebinJTIrcjbbIt+W9O4cTxT3KYIoipyuIUxypb08TC/G+EGpD6MnOD8aMwvd9dhAYzNWlpKqsyZMI8Z/ifMQhZsMMNe+5peJwlu2dVtmb81H0eaHR3boiErvc3sgbjIBlx4q218p/lbJmLaIJGRWzOsd7mq1VrDq3Eyca7DBMkwqhKoD16K6Mc7i8eWK9DCcVoW6tfI3HzfZ3W+K9K1m585DFLgcvhwjdjQuZJD/4m5WSsAIhrP129iTfWREMth2USnNtkooj907Pl9yi3EUoqJZZ1T1ginfjy2DCiJZ+D7sWdOYyPCxC2pf3kastbQqNGyRkmUmFj++DQNtsJo+OHwxo4ioCPlr3hmNPHUF/7ZvDZmTM6RVgiYyLk3GCNlusvBOdpIF4rjbx/t9j78/XrL3sh6kRr2mFfW4mcc5a2j2NQ11gmvH0V1Nof1AryCTBqYcyfdxyJ18I+vz1w+Fuy7RC0Hlbky2WhzpBX02mElYihiSzGqSYDRAjG0FoF/H5d/czzbaCegH4qRYRI8SfsS0COjzHP2Wm1/JFlz3MBWZx0KF6i6e3qpmuKxYy1wrR6N4H0CCp7LRUQk103IVK+eyeYQdMU8fJ84tI1jbHRmrrY1DxTCdfDEMv618b95kyau+jTaSop9kvpL0ekskj2blmcwYjG7o5kS4XbHm/aVEWi9D1ftMqN8ZXbMBjLBA0E2fAKRAbbx0L3RU8z5OUZmq2xhta8/OlGa9mqClOalz7Dz0+fleblMx40E9DRElimEWmmIswCOVogRzxnXkGGeRIRb4xxaa4OYeWPVGCGiQPamZf9Yu7wp9dN2D4E5tCszT75Jd5zEqzGloL8md6xQBTpZmG1Br5BXFct+vSUSshyn5NH5PpleXllEd0M+dk+vsis8Z+mVtE3uonF3D7aUdBTBw+y96RMP2FxBUICNtwAS5H6MQwbLmJI4eKxy9hYyeC6YfmuFMFs39nAfsQoUhQO5Ex2pLf0axo2+vqA4ZKSRn7z8N0OMrTxXWrQIZgprO5lVTMmuWBofwM81SjLCbNky8H0TW6BwsWjvSPd/Y8MVJVBSLk0/Oj5g3diXoP6Gnr78S5KDLTpSMOOzZHXEL3fXSwK7KODRu+QYTsig+u6czoPlT/2pD7xbPoyi4WO2WGPUK8OujbAZR03vK8tZDAXPopov14udw4DO0EWNIhg8AzHnnftkC2rgJeOothwMSyF7WMY/2W3qr1w1AuogaJbTPmFphnWWO+23JJpPlG2Vy6vyDQzLsa7Na94qo91pTJCFMm3atQCa3S4SKloB6OFVnd1yyiLCEyCYppNBYXGVSiGtjwaqSbzi4zE3+QTe6tIkUkwGCFSKCIBXxC8UcJFS7qTb33UNeMXec36w8GzCV8Fcgnh+InGzDzdtCirfkZm4XhLRAQi95DtsK7prLMU9bXo9FjCSNOI9ual02nx3ppMX59W7dugycy6rE0uq22C6GBNTnCQzo8OTBOqW2e5jqgon8nccF7Cb9rMbwXTCKgLGJZ+b3DbFGnCmGCPnKBAj+yYoDSRciYfLh6Tgzbk97si3oLN3Jng/iz54nbOdU5NjOeGcQp/Hd5Ha3QcVkKRO5KM6tRf1sS6+xXKCCjQCoO/Vwb/09I1VZogKsg9J0TNjtebY7Rf9syB7WOtsPVw3c5vWxmtB1xmethDFlIGJ45wBBVd/DZAgYwJnNKRTKc6nMUcZnSY/owreWTnMYklYRBp3Mq8P4dlAX455d4WjzBq/x8RB211bS5Dh+qJPNqBkF4K67X4nevd6Ye5Zl2gR1qsMYMN9HvoPWqJyL2f/tt7uGgIQ0dT4He/0wa4YjG3nwbS6DE1vnH52KRgd6R4DJOPFTPUGn6y2WjSmjWyJB8dNGMUw54VMTQh8olxeXU+oJrAL539j3KUkPxL6JZVuw7t3r/6T/kvv28d+QdrKwdCZ+7N88hh8Xl29wFJxcLp9vETVOdv8kTDB+UVddMaFlZaDg5Oxk87LGacO8Xnfb6A2BvtjY73noHJhBLee2wAPaoj2Xg/5APYMXI+n6Q9NoDJf/BsfOrRAZTxgweiN/lWJ94IPAXbh+XYWAly8mZgwc+KZcabA+u+rP/y+S8jyCeKD0lJqRGGnvdwRItMnu8Dt4m3i8m2DP0eHMJMkGIFTAY44YKp4GVZ/HSlNkUREolmeenRzNDwZIUW83Zf1OyilKPDJUgWXDJ0o4O7dTFfsO4QV3CxW8Db/gr8eC85kZQ1bn0ETe6bKp3CCxOZrOqXNP+n2bBw8tbxu6hL27JTibzZ2bCXuxXuq2JEpXJC03LiolUvM8RBtI+3NjV1sIzTxeSSSPcpD1un3RC+EVVHQao7aygvyZCfls3uHxZeY4wXbWz+w7eXLRpPJTGZwNtFb1XqIthZeD0nS2eJlus1KYqQcDRTb0CzQyKS5eZ2/qFuvmDdQT7v/CIB/+dD7R3oWDEcwqgfwtD+FHx+5BgQkTTZ4rhQj/zgYI+82JBssTu2/qd5pNWOxN6Fd2/+vbhmNV1wt1so6L7Ap//EDdufS6LcYo5aCmomzfkNfHfxSJGHRKDZBn018dBFy/UWdhbAt89FHxGtFLTzth7iL0KD5zqkjMh8OKwfw4aKkFC4eBiUDn3ZYJjuC0Vla6rp0/AWiTIj3JKJemkzZdFh6lxfH1V2pNkmU6OtWgT78PtiDnqGeNKyjuWbqPH1zu1Y9mF9hGl23i/f9H7VrE8/MuJfvwoFb46L0O/OQEyPLPUIsQpztLGWhslhCf42tJJrEfmEq95xHGA+23tVplPd47YVlRYi2ymT8afiF9orGpSdwBZ93gy6XWVjxcgtKcM8GiMywvIEDMuXw2R8ZzzxLlw/uvhNzXwHmFmASRPZSBu+6UShAt0DXAdkEfSf6XTaoSMPQyiU/Jn5AoZw3QD7F5UcRU8XwQv9VJkRgWmikEGPJHmwRZah18vSg8OS5B6aG/JQeqaPVVQd5a9cxl2zkM9f+CePt3oRn7d2K6gloKPFSChSP4piw0XIJWimIrg42H9CVA9Sf0sucyxGegS+4/hYdchZpH4ITCFgQ8VwHlI0iqHDRYxcuPgpGiAfK0EY9lGgpJCS0W21QI1DyLsWqPshZgIqTVDA5P4VDoLl9NoRGTqcDC/1V6Zb/FP4LqlE9w8e7lSN5r1G8wH0tbzSXU0n/xf28/x05H2CBBXNH5boUDGira3y8uChH7kPqorAC4LqxdmDpDD9FaRoDEWH65GzNHThCJk0RyBDRXNAPQEdS0bykcJRDONLLiA+XzZwJGF/fLs5sULqn+SvmpCwN8ei7HYSe0V3zzBZo18le5EVjjpdfwpkXWGwh8X58oq3DykaBQ0uCngzFsJ1TzHxtZ8YcIpwx7y3LJ1VajBzM429cPFTTD5kh3uEfpMEgpUVAvJThoBN88xFYy3u+f4mRW5UVK7SGN0YHjExOkiTb7VkSz272CwRJj5OFAtfnxChgAmOrp8ZpC/HTQ3dHuW5ckEb1YfuVT4jRFeCr1zcvN7B5f+sF6+KLPEIjXVtwGuSo3qD4XBctnGzOBqBZl+RHUbkfMpCtqjWUGPJK8DpHwOeeqtcF8bOwOs5mbrwyPGGZXl5oZkh5mT07W10qBD2RJKGUZHZbsPXD80tJcqFRfxDAY0+Rq4PY2UYwDYPpPNIVoS+VAPS/iKYgxTdksr66mEuXH96Xslj8DyPf2id0G1+jgygIWY085XJCglPUWj00XJdOCdTj2dn6MJi5PxF3EM/83uzh/i88/3XpvvCmVJ0tB5viwt5jqDDSYgnXDgEGgjYUIkf/++i7O8prj2w48BOvtuGcy3DNFWmgN4/Zx+NurnwHPU+XDwC7tN4r3tbZJzIOz9PNZ76SAGBMP8x1e1y5W0lMrc/JQXTe5gzpCGQQSVwfSBir2/5a8S8FKFPOUYkv1vNMvzR+r5PkzghFdRL0KEiuDfRq6jSI8WcITmicp8yNJUMc9xcKF7qmothDDXz+cROBdXhTAV4cvgSlZxzAKF9/Tb6j0yRcCyX4dqdDnECbL/CJ+HCp0BFMEQz/mdG6ruQ2lEUHStCFtPCV8NkJstdghZgo6+xZoUfLuIkWUCoONPYg9QPh0YzZJ/AOocvmFsh6LWCIRQGN9iFIyjv3nUZ4YLMSNgN2CQ2fcXecvhdSvIFdq1jLVAfbWhrA3tK2+jgpSvv1EW/RbnjQPm8gv93x5wzH/C7c4rDu/lSaT4QceTW3QLt2n8W5fjf28Ph7nodH7bfvL/oUDe40287cS0iKEP23c0SfuKxLCjz3YafBBa372hQpvf7XaWWb+8sQRne106C3hszLzp+1TkvWWo///Gbt/MMj6+vypIWysdtTd5OAAUE0VYxdduhJ/dXwfICFG07+IlXi2nbVj140NNEvVwFDARsJ8hGS2Aand+gVKwQPDHgcy+KPDlai8G08GaKD+4kE1r+wdvdNzRYgCE07yJTqAPCStDlfnWtH2B45hC25r/ihPXr3WhmGgzXj3J5jUrR0SIkB7YPY+izYjgHqX8q88WcS2CG3RGLzlfePiZI8RMcE/ntRJnbCMPZ4jA8wtRUWyZixq9hzvahs1g8FzoSFJKu1qQGrXfdtcsNlnyQ9NUmDkKsBJRz/DhCJs5VLoaThjDsVjG8LFY1Ls6I30uqWF9dpNgRlQ/bEcQ+xEt1g1jxmDSeDUPTzigWwclDWF6Ql/kp4QHJ57qhn4qRRSsVM+DiMXDfBbty5e1rOUB8EevtBjFo3giJJ3jC4wKRCp0wfd1l5dXbV59wYXLBSgfWz7uxwomdQEow21Tq1OD1dIEOpoRPSqHRrpC8C2GsdytBZgxlESS5H2YW+GqdhUaJ3cWcrnJPDV7vtPwaif7ksTtdqqCzQuoXQi0GYn/nF8XQvlFjZ/AFva4jtc+nsz3ivbRpXnrPlDgvD15NZ8Up3v7C7/AeEcygnUSETSLY8x9wS2606Q1p3iYvW5qXwZSq19l8jDpbqt5YL1ogkZZLRPPF4jVAAptz3AOs0lxyqaeGXCzJ84/L1YQGZ2v8rNI8conWk1Ji/zUmJsPdvEqypHYTRHeysHJ+iHIKKzc8jJ1DBVSiCqeWq4FajXPH1GDL9nPX1x71InXMOvB03Ta9AJS4CK8IoYK3F2Vp/jbvSO/tKEI4pOBOWLCfCxeOyLFPNlgnyTZH5qoCY+pDw+qtGl7Mm6XtXML1B4giUS5LMiGADxnzpFEByjhXUyp73kCjasY5VOr4B4vbflKIGPMwLNebwQuQ0xkJiRyeZtxivEc40v2ePjgER7MMAdnofVGMHJ2le/bMbZOIH2YZNzEQ7CNgYyVwK6nG7IVIYqTHHW2b/1mUYRXu4EIzRuXlr+uIDLGPgn9g9zD6i9OWQQWNfO+H/EImrfX0cnvJ5ZfYuOwyG5uS9tLwUxztRC+hO40qlwraX0neAYSVKJcFO0G7yKWpN2+4OHukyEJDsGRtRNCEyhBApsdPCPNvyYqXzQwbn2+dJI+APyViWL4C8Yxksf9/Tf1LcWo7J6TMJyDXLzSgbLx/5CJBsozNEntxeMtDGVw4DPxFQL83wyb+OG2+MU0X6Sz5B1YkoljwJ6gQGy5hKKWZprzgAlOhNF8LLfoOYDi6LiBsnEVk2LL6rsVG2p0qDgzMH28yh5aZAgqDmHd08nmo4cLqLbDQpE6L9E8XaZcK/yjjcMv2ioS/T+RyJu4T6thUPoK4U9ksEQ9BNCJQ7wr9G4xhCSbEM5LN+j5Iu6HYc5kTLPqKvubAsnH+lriaMP/m7HhZm6zC5FfyV0FdMoMnTeYLiiRchpcZvLJ2NMSUboi5Wq+yzhp99pVtsD5MAfO4L67CzWUbW/jJZ2+fwE8Yv6WKpFeVcPLTXA80PGtbEb0acrTYrPMUZO5mthcxvOaNlf7LXTp0ZJLrTv7i2SznGe50SFfmSh7XwuOY/YgaRXi40l0TrlBY3Hn5pp15xSVuxmEepz/CjZ88oVwhJd8Wmt/jOSTzUw6nJoIYvIQ1n00QqbS7Wnb2G0P9w6Ut4Z2kyGYutyCS7OcaUXMvhpMf4Xpg1jP7huj5kKMl1bpKQeKJtXIL6OW+uAZPL9/Ywgu9ffsEJMmHyTczuUj5IYNCC2p0Yn5XMDYVw4gzg4rJKN94DJUbM4VOXwGRnddFKX+FYD5e8LpVpVoPC4R1KzVT2WKeWXY8mlOTdjTQJHM85d37z7DaJC0WT+2vOuDkMdGGLNKnjZUb/lp3JCY6rDp/dRNFTOIvJGfuAlknGB+EDHh9NZFtUXS58103tjLYc9YR6dOvi0Rz4skmXZpNZ/KxeepsPjzqQcuS+H8Wkrq4YhGxkwyu7fdOczdEu9GcvjE4oaGKr/1s9vpeIrtRSrGd5TFvhJPYpQi0nwkH7vHNojPJFa9sLMHUc69UhkSlZ4S7IF73rb4P9vJKyHAH1a5ag0Y0EiLUyrTCp8HAMBf8vgNivdXhzrhvYJcdNtDgEqVKCx3WQwQaK0SRcBzU6DzCPOL8Ig/DriNakb+HRfMvjGER9N4NO/2OuLPdWeWH9DThKZ1EKz2so5GpTvahkHiM1eOJqcW3QsT6UU+kVAGm3EM/1kCJUO0Ihj2thZLotU+wYf2YBmlkKb2GPJBGFpiClz+pgZKg2qcYNlKrf3zXfJQNK1kNDI8hLyWrEfEYBe/vSv+aQEf5SUgBlMeVd7gj9+jWybGjqw91CMaxPpwZtbC05hIf37wgVXP21uANVQratEeyp/oxDVzGUhmGPOBSJXjjLDuZBz2cHNapYVyE/OYFOKza2ukxmfX+9mgY01ZTavLND1I2V65NWJ4tp1e+lz71YnhTsFVewxrEpgDjLmm9NRq5pxb10DDAsq3Kyl6VqrdKqaqq/77sqQIvt8vfyr0tSK/jhr0RcSHbn+87PdCVoP2J1dp/a1KA5eQnp54+9Otfvugb0E0Q9JjoDZFCa1Ksso9qgRojhTFJgT69tDCoylh/CxXdjmHM7aBVGu2nMdGAD2O+j8i9IDCjk2KiN/qI/PNzY+ZQjZQs6fERKb/PRG9YQcmUHR9JYnXQG5eDJSl9Dn4t52bTp23P1J33bXKaCnZ4LBTP7TK1fXiu03XjvZqdXoDYQ5SBQKk0doDyijoQKJFqBmggbj/1TLBUGviM2kh9FiiTejyj5wf+oQ0sMwAB61+UTlehyHUjpenrl1CxgNNJAdythmRTQL5iMjTXHEqfq2gKKEz2MdK6CHz+vxOpTlxjHLZ2ShzUKsr/g0PrJAj4hB6QuJW6kc0XEDZSOftE+fTWuCnoWmMcz4ky518+n7CJakzxCSiUN0FzzGZ4rnxyYH6SCdC2SMsr4+TgBHW5q8XNhRMsEb2OIDi5pXI2UEEfaq1Il0IDXKGQexsQJobQNonzHs9VKuc/yRWAP1wDZrvQ+9UisbofxG2hDqvFIvUwjTDb3XWjIPf6aja761qeeBMtZA7hw221UKgeoEvLK6zoGeoGVSrRmWB8LZIEswluBs4K6gl5bvYkMH6LdLgYYsJFw9JVlImvJKKvcyhJW5LXzb6Jha9PBkRsIc/5JhR/m0NO3pJE7vwqkrz15id3of1FMBMq7peBzD1gww6Y+VaP2x/4G7v8sJ4Ol7LUWvphL7or1SVRnnh5OVhxyRK8sFveZj6zkaXSSp42ReJR8AvPGw340b3eXhJ1d1/aTCZvvrhzJxi8LzPkueOmT5s2VaqpBvWGao106tThLY0LmGCQ3b9A27nz8H4yef+RHd0/7r8FzCZKrcP2GCaSfheVnU9HmDFHHGr7qLUj+WHnoyBPVq8RR8D2/8M2dU7Nr7npfzak+MwfV7rIlFaw0rui2HdhRrSqKiLahqpDE6JJTm6OkyY8Zwh8F2ZJnd0cvSWhkntidt7+vFHuLRHvFKbwcbsA02dWsCJNgVhejLlKFmGbHhJen5DuM7kqKIE9ZRWbx+pyiSZXiM8InCmN76PcyPPF+wUutFeLAdBxFRpTVpiMEypKOIS2sQN0Sbkqi1+yQhPjLdr08bizf+vBxAhfo8WGitZPcoUkEX8l/3bCVQbJNI+UvMnF3VfP3OPOpva0Hz5yfPfJ+btaQgjMhBn09Dr/iXsIjM0s5r3nECl6McA/F3bZGJ2RIFbBjTGoulVhiM+YsMvCaEcsXSLBJhujxbsVSe0ChPueVnaJtGJG7H/fbqyG/nWji3cmcZAvBaE0t8Cv8kgf7qP9nr1is8bPN61YH6oOpVbPWimtqX9xa1URl4vwFRBbvSycEs5eJQ0zqgVhf3a+V/u7J0V52dgrHesuQpSRRz93nhZyKPtqvvmCmOx4uzTWitUnJGH22Nh6WXyCHbXGoA2JiZjdGmOXmht80vX6dF8vfbJN76XMGGTkH7s4yWGkBPzN5E2azONOmsxm5PJI1/+6yrIEnfvu8y4wlSVjpQYEsVPDUpj+AalMlJUaFMROMacwQfThT1Ev7nO4UJybfwo7/B8N/d/jk31Lj6rIOnT5wy6PHHmiydctPJjFColw5dB++wlOV53UKDniDXVWA9VAhS0wOHKDWzeO9CSCmPaJy3seTvyhnLd5Pp4Rf5Mylg5yazNIgOOa1cFjJslsU5Mno/UMwaw8MkROr+Xwfikn172yjRFchiferSFnLAU90zxiNb8lHp4ecVaNh/YjE+up1cTOr0kVW8LliTgcOpcrBuWDgo4UGIGTO4SiOclvVARJlxyiEk7qEAg7zIicGIv56ZMmt7dYTqdQOCfWTY6Y20G1i3sMY/CSMLEGxVlxMbgmLC17xEIV22Hn4C9sV1VD7dle/lRlxsfgo/W+n3x/7aPXfjn3kktDPkFr31JK+zmcp43EFreJQxxWfyN56movDg00DnO7g6EkbnE8PZoY6SdP9zbJU+s/Hgg2ekIRl5eSQE/BH6pOu5uB47TPb5s1+ms3wkmPZLMjIznQ4R03T657PK+dQ+ZptjTPvR5Fj08GGx/NfVGXf+Hz/X8Y0Z7+shKHnAWbBif+9nfQt8iffSr+tzhJyVioU3elabGRr3z4JPxeb8xlsazYH6VaLkTcPtyS85/9xk0+KWpJhN86i7MGlozIKyMrWkyCz48eGsxCqk7//UdT9+N7QysKfQw23ZXFVOUyg+h59VyuPZ4e1DFce0ONbRF+vH581MLiaogwqz8SCs6a8pQuFSMK4rCJHmfncu15dO+9m82NwQGnjve5TQpahZBNr1uJjLH425vC9/4JlhIk6RKucKFC4hga70vt+sIXcnqoXBS7+yAmKqhQ4ucZjeR+NVZCqzb7+EQ27JCotw/LpVXUTlehgNBFTQiiuZDjpudgsHOCTJbnBIOEHzSsHcP2qe1WVNwz//LffbIN+6eWUfcZOZzwW1Qp9ZY3l42dpsrbY66JLRoVKcX9otAS/MeSnKqFwqEJp6R/3iz0cHrtqbO/0fo9JLKAT5AF+qSRSTR9dJCxnzoQL5PGPaM0buCTkAUO0EHi54wMyZVjdOmbN/TMn0QG9F9dXnrsIT0jIyuLfvSYVPLqNS2TNyXu1TcxdOwoHdj6KANqkTimn4JR+/1FIvUAfcVRFVWpBmrlB5Xqh7LihexOlX+oewZvYnKfRiJWnyHzKWfUEol7H41zmnL6tTegD/S+cXmnaWCGy7+vvvM08MSX0t2SXV/KHdxIlFcv2t52jBcwE3vBTpeZb3sTmYIps63Ji1cUEg8u/yLZ9f7OlxNhjduxSpCOo+zzFYl8+yhaao+fSKg8Teuq/liE6ze7KZHuFa4n9h78+Vt7w/KDoLphBVdKubkniwKJZMqQ+ePy2QfiVBTGW/k5Pq/6ZHGgG5k6pMcV4Thzn9u5Uc0zysDGekF7DiWOT+nVomjwWUoaelS8kZKzHHzGU3Ind63883m+LWK0ZV5lZUXlqpqhNFvN59VdKyfngrqbsuFiSI0Ujsqw4SJ4nyB6El/QVcnrQZJHUazfDufA9bfkrAPvkl22Z6L7AlicJd/WQ/XD4Kz47HtGc/nGZlLS1z7C9DfehG9h5Mr43NJUW05JfGJ2UVpGZlFSjcQZRfESCR7FnHYdjc8rTUnLFYYmZRZmZGQU3oV0DEM/SiUOj3BHVs8elVRCYhY0vE4YxqJlNfAVpQeJGRiGk0pGVgNSMMWnEgQudpIrxkphqOTTj9wZ+BQnhfwPDDACr9G/2r3sj2svVnp+2fPb77vARipt3IIN1+/uNIIpU9f/fR7g+lx+FzdpDhwe3Dz4rE5bq3G+2PP6wPkmDe0U2OImLXSRSlySpdI6pkzKKpREMy4zGBeZyCWEeQkcP809k0EiO6BP6i2bl53Y3BiYdfYYw3o+hcx6vmIhu75t8mzPjbfA6sPV8hmLdcPiemM19BMW65SBCBa8vC908toX7rq4vV2TELQWNWhVknA14rvjfKzOpI4D6WwXwfaiRzyA3wkOsOKOyY6F0bqryLl5QMt82/IadNCd/Z46+yAeHriLZJAOe5dtWLMDyndHhbM4BTGaQoopWGDed+a8RsXMtIuZuVTMzNYWtUbJJWGKVkmiUpL4SZKYYglN9mSCPcmwJ432pKx9arG1Px5rZ+ZfdndDUKwB3sB6+1gwD5qw3dsWACzLA3M6ip9QRZEUV5OioMoTJR7Mk9KBO29OQ+NFNfyigSdd/+1XYVb/vZ0W5nQ0PGdkjpSDoXOAbdeqhLHDK0dWeirF48L2OpgQtlMFHwGPu7tmYpZllIwsP3dn7XGKvYMXltkS7I6P3N/xO7XDvlxHv5WVC+32sx3NDxHuS+2LswDvyUz0xEErHMHb8A68CwfhPXhfePA2O2zDJ4+P+vAKfJgiCRWyCwEIsOaNAOM/gJX5qsfG3FhaIs2XVkiDzZtwZ1IrexBjfp5mu5eBG0eNpdISab5/xfx4jhAd5s7DprsizyNydPLcIeuLUap32TyaQPNtTxlOWiLNl1aoBNznu87RIS2R5qtkXOdYG5XdWfPfkvBnnXRGOum5sNEBh+A+whmRh3nvvCu+FjvpjHRSZSd5fg4WsbnfA4qemYcGtT05r8QM0Vw1/y0F34cx35erGk46I52ULqhQdIe6onvpjHQSSXp5NQBOnv6p6b0G9gBZ8xNWQ2aTA9bimTeTdrKzPHapB/RM0TNrUOc/zclrroDUzyKPyvNbT9KWjAvvBRVDxc3sOTFDz8Ge4VkSDh14EFhRtrRPzZiysu2CZoTPOHCACrtb5ycXUAN/Bw4OLwA+P+X+HQD48dh6648nyl7UDmsCPFOp/2qq6OIJQf5HoWz54wvql4p4tY/LS8dFKNBrKDoL9/pyr6XsG4wWM1ygqtlF6nZx94LSvPMjOAyOLLdj2NhN5VUjn6FVU9socb/7Qc4QbvwTvyAAdtNom00/2KCW0FeK0XlY3cUdR7pNNA6idi9uW7heD6kEcA1Y8ZFDaaXIF8J8IKxxP+NHVA6VfF46kav0VmqYjzSewBDI3rkfHHrJrngzF+VfmnhwHzLKGqiuB8gTQx4zfuKrhBaDVQHOZqpcwG0sZdaiVQe9Sr1R+wq5bjHtiQyHj2nj6NiOtxfBbOH0K5GHs2uCYT3GLZvQsx6rgdiZ0W9RM06LYqCMgUoxyqhApvEa5w1av9L3JfVwBMrokbMTnN0g/wC+92/wPCb0BN8gXp+S+UhpZIc+0UvvQVzFjMx7e4DcQVA+cs4o16xFqmw21xM0qABKNdHpSCqQFCtJMM0lSBbj+dlZ9CZ2AeQsesejtphrSkApQM5UPEexRxRmj0EqwSrcnRXYGDI4qKka4gq1Sz01BJR1aG2D5C9wW5FIUvJ1rxTFzCA4Nys9PVHdM9NpetI4dSfMR7R8wKs/5eASLBblzQF7gr3AVeAEsDc4GFyfOCRXFDlr5HyQ811OipwxuWQ53jbchD5Pmrko5Ti7fOSc1S1IYgvXdeN3HTsTh+uPM/Eous50oFNe60ijTkhxwNnjdUc4ANYgPxMHiPhnOgEaEqWwPHCqWnYTFKmWquxMVgibM9VKZURwqUbjZSij41y9lEh2WqrRqs1pD3HFZLqypTSoKK0h5kVLd9fqk+AADRqUKpsnG0hRefYmqlbETh0u5pZf8gaajCwSxlLU1KgtQFlFjmQSe6eVMy+pSplN7JTXdpASU94lG9UNc/158jROBUlTM8W0SlZyAs8zVaS8X9qo0KKo2BVNfC4qo+Lg8cHNdbwUvpcfcx7HxQA=)format(\"woff2\");font-weight:600 900;font-display:swap}:where([data-feel]:not([data-feel=play])) .ui-fill:before{content:none}:where([data-feel]:not([data-feel=play])) .ui-fill[data-tone]{background:var(--tone)}:where([data-feel]:not([data-feel=play])) .ui-glow{mix-blend-mode:normal;background:var(--ui-hairline)}:where([data-feel]:not([data-feel=play])) .ui-backdrop i{display:none}:is([data-feel=work],[data-feel=editorial]) .ui-knob{box-shadow:0 1px 2px var(--ui-shadow)}[data-feel=work]{font-size:15px;line-height:21px}[data-feel=work] .ui-fill{box-shadow:inset 0 0 0 1px var(--ui-line), 0 1px 2px var(--ui-shadow)}[data-feel=work] .ui-fill[data-dense]{box-shadow:inset 0 0 0 1px var(--ui-line), 0 8px 24px -6px var(--ui-shadow)}[data-feel=work] .ui-fill:is([data-nested],[data-tone]){box-shadow:none}[data-feel=editorial]{font-family:Iowan Old Style,New York,Palatino Linotype,Palatino,Georgia,serif}[data-feel=editorial] .ui-fill{box-shadow:inset 0 0 0 1px var(--ui-line)}[data-feel=editorial] .ui-card>.ui-fill:not([data-tone]){box-shadow:inset 0 1px 0 var(--ui-text);background:0 0}[data-feel=editorial] .ui-card:not([data-tone]){padding-inline:0}[data-feel=editorial] .ui-fill[data-nested]:not([data-tone]){box-shadow:inset 0 0 0 1px var(--ui-line);background:0 0}[data-feel=editorial] .ui-fill[data-tone]{box-shadow:none}[data-feel=editorial] .ui-field-box{padding-inline:0}[data-feel=editorial] .ui-field-box>.ui-fill{box-shadow:inset 0 -1px 0 var(--ui-text);background:0 0!important}[data-feel=editorial] .ui-field-box:focus-within{box-shadow:0 2px 0 var(--ui-accent-text)}[data-feel=editorial] :is(h1,h2,h3){letter-spacing:-.02em;font-weight:400}[data-feel=editorial] :is(.ui-button,.ui-chip,.ui-tab-label,small){letter-spacing:.01em;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}[data-feel=editorial] .ui-rail{height:2px;top:21px}[data-feel=editorial] .ui-tab[aria-current]{box-shadow:inset 0 -2px 0 var(--ui-text);color:var(--ui-text)!important}[data-feel=editorial] .ui-lens{background:0 0}[data-feel=bold]{font-weight:500}[data-feel=bold] :is(h1,h2,h3,b,.ui-button,.ui-chip){font-weight:800}[data-feel=bold] .ui-fill{box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), var(--ui-drop) var(--ui-drop) 0 var(--ui-line);transition:box-shadow 80ms}[data-feel=bold] :is(.ui-button,.ui-icon-button,.ui-chip)>.ui-fill{box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), 3px 3px 0 var(--ui-line)}[data-feel=bold] :is(button,a):active:not(:disabled)>.ui-fill{box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), 0 0 0 var(--ui-line)}[data-feel=bold] .ui-fill[data-nested]{box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=bold] .ui-backdrop{background:radial-gradient(color-mix(in srgb, var(--ui-line) 20%, transparent) 1.5px, transparent 2px) 0 0 / 22px 22px, var(--ui-canvas)}[data-feel=bold] :is(.ui-switch,.ui-rail,.ui-lens){box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=bold] .ui-knob{box-shadow:inset 0 0 0 2px var(--ui-line), 0 0 0 .5px var(--ui-line)}[data-feel=bold] .ui-lens{background:var(--ui-accent-soft)}[data-feel=pixel]{font-variant-ligatures:none;font-family:UI Pixel,ui-monospace,Menlo,monospace;font-size:17px}[data-feel=pixel] .ui-fill{inset:var(--ui-border);box-shadow:0 calc(-1 * var(--ui-border)) 0 var(--ui-line), 0 var(--ui-border) 0 var(--ui-line), calc(-1 * var(--ui-border)) 0 0 var(--ui-line), var(--ui-border) 0 0 var(--ui-line), inset calc(-1 * var(--ui-border)) calc(-1 * var(--ui-border)) 0 var(--ui-well), inset var(--ui-border) var(--ui-border) 0 #ffffff73}[data-feel=pixel] :is(button,a):active:not(:disabled)>.ui-fill{box-shadow:0 calc(-1 * var(--ui-border)) 0 var(--ui-line), 0 var(--ui-border) 0 var(--ui-line), calc(-1 * var(--ui-border)) 0 0 var(--ui-line), var(--ui-border) 0 0 var(--ui-line), inset var(--ui-border) var(--ui-border) 0 var(--ui-accent-shade)}[data-feel=pixel] .ui-fill[data-nested]:not([data-tone]){box-shadow:0 -2px 0 var(--ui-line), 0 2px 0 var(--ui-line), -2px 0 0 var(--ui-line), 2px 0 0 var(--ui-line);inset:2px}[data-feel=pixel] .ui-backdrop{background:conic-gradient(color-mix(in srgb, var(--ui-orbs-0) 34%, transparent) 25%, transparent 0 50%, color-mix(in srgb, var(--ui-orbs-0) 34%, transparent) 0 75%, transparent 0) 0 0 / 16px 16px, var(--ui-canvas)}[data-feel=pixel] :is(.ui-switch,.ui-rail){box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=pixel] .ui-knob{box-shadow:inset 0 0 0 2px var(--ui-line), inset -4px -4px 0 #00000029}[data-feel=pixel] .ui-lens{background:var(--ui-accent-soft);box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=pixel] :is(.ui-root,.ui-layer,*){transition-timing-function:steps(4,end)!important}[data-feel=pixel] img{image-rendering:pixelated}[data-feel=pixel] svg:not(.ui-chart svg){shape-rendering:crispedges}[data-feel=harvest]{--ui-wood:color-mix(in srgb, var(--ui-line) 72%, #2a1408);--ui-grain:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9 .7' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\");font-family:UI Round,ui-rounded,SF Pro Rounded,system-ui,sans-serif}[data-feel=harvest] .ui-fill:not([data-tone]):not([data-nested]){background:var(--ui-grain), var(--ui-glass-solid);box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), inset 0 0 0 calc(var(--ui-border) + 1.5px) #ffffff4d, inset 0 -3px 0 var(--ui-border) var(--ui-wood), 0 5px 12px -3px var(--ui-shadow)}[data-feel=harvest] .ui-fill[data-tone]{background:linear-gradient(#fff3, transparent 45%), var(--tone);box-shadow:inset 0 0 0 2.5px color-mix(in srgb, var(--tone) 68%, #2a1408), inset 0 -4px 0 2px color-mix(in srgb, var(--tone) 68%, #2a1408)}[data-feel=harvest] :is(button,a):active:not(:disabled)>.ui-fill[data-tone]{box-shadow:inset 0 0 0 2.5px color-mix(in srgb, var(--tone) 68%, #2a1408), inset 0 3px 0 2px color-mix(in srgb, var(--tone) 68%, #2a1408)}[data-feel=harvest] .ui-fill[data-nested]:not([data-tone]){background:color-mix(in srgb, var(--ui-line) 16%, transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb, var(--ui-line) 55%, transparent)}[data-feel=harvest] :is(.ui-switch,.ui-rail){box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=harvest] .ui-knob{background:color-mix(in srgb, #fff6df calc(100% - var(--active,0) * 40%), transparent);box-shadow:inset 0 0 0 2px var(--ui-line), 0 2px 3px var(--ui-shadow)}[data-feel=harvest] .ui-backdrop{background:linear-gradient(color-mix(in srgb, var(--ui-orbs-3) 40%, var(--ui-canvas)), var(--ui-canvas) 60%)}[data-feel=harvest] .ui-backdrop i{filter:none;opacity:.5;aspect-ratio:auto;width:90%;height:46%;display:block;top:auto;right:auto}[data-feel=harvest] .ui-backdrop i:first-child{bottom:-18%;left:-30%}[data-feel=harvest] .ui-backdrop i:nth-child(2){z-index:-1;bottom:-14%;left:45%}[data-feel=harvest] .ui-backdrop i:nth-child(3){bottom:-30%;left:15%}[data-feel=harvest] .ui-backdrop i:nth-child(4){display:none}:where([data-feel]:not([data-feel=play])) .ui-button:not([data-size=sm]){height:calc(50px * var(--ui-d))}:where([data-feel]:not([data-feel=play])) .ui-card{padding-block:calc(18px * var(--ui-d))}[data-feel=work] .ui-card{padding-inline:14px}[data-feel=work] .ui-field-box{min-height:48px}[data-feel=work] .ui-field-in :is(input,textarea){padding:20px 0 5px}[data-feel=work] .ui-field-in label{top:13px}[data-feel=work] .ui-menu-items button{height:38px}[data-feel=bold] .ui-carousel li>.ui-surface>.ui-fill{box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), 4px 4px 0 var(--ui-line)}[data-feel=bold] .ui-tilt-face{box-shadow:inset 0 0 0 var(--ui-border) var(--ui-line), 5px 5px 0 var(--ui-line)}[data-feel=pixel] .ui-tilt-face{box-shadow:0 -3px 0 var(--ui-line), 0 3px 0 var(--ui-line), -3px 0 0 var(--ui-line), 3px 0 0 var(--ui-line), inset 3px 3px 0 var(--ui-rim-light), inset -3px -3px 0 var(--ui-accent-shade);inset:3px}[data-feel=harvest] .ui-tilt-face{box-shadow:inset 0 0 0 4px var(--ui-line), inset 0 0 0 5.5px var(--ui-rim-light), 0 6px 14px -4px var(--ui-shadow)}[data-feel]:is([data-feel=bold],[data-feel=pixel],[data-feel=harvest]) .ui-bubbles button{box-shadow:inset 0 0 0 2.5px var(--ui-line)}[data-feel]:is([data-feel=bold],[data-feel=pixel],[data-feel=harvest]) :is(.ui-mark,.ui-tick):not([aria-checked=true],[aria-checked=mixed]){box-shadow:inset 0 0 0 2px var(--ui-line)}[data-feel=bold] .ui-liquid>div>svg,[data-feel=pixel] .ui-liquid>div>svg{filter:drop-shadow(0 2px 0 var(--ui-line)) drop-shadow(0 -2px 0 var(--ui-line)) drop-shadow(2px 0 0 var(--ui-line)) drop-shadow(-2px 0 0 var(--ui-line)) drop-shadow(3px 3px 0 var(--ui-line))}[data-feel=pixel] .ui-liquid>div>svg{filter:drop-shadow(0 2px 0 var(--ui-line)) drop-shadow(0 -2px 0 var(--ui-line)) drop-shadow(2px 0 0 var(--ui-line)) drop-shadow(-2px 0 0 var(--ui-line))}[data-feel=pixel] :is(.ui-chart,.ui-chart-card,.ui-rings,.ui-gauge,.ui-widget,.ui-donut) :is(circle,path,line){stroke-linecap:butt;stroke-linejoin:miter}[data-feel=pixel] .ui-chart rect{rx:0}[data-feel=editorial] .ui-carousel li>.ui-surface>.ui-fill{box-shadow:inset 0 1px 0 var(--ui-text);background:0 0}.ui-sprite{flex:none;display:block}.ui-health{align-items:center;gap:10px;width:100%;display:flex}.ui-health>div{flex:1;min-width:0}.ui-health p{justify-content:space-between;margin:0 0 4px;font-size:14px;line-height:18px;display:flex}.ui-health p span{font-variant-numeric:tabular-nums}.ui-health-track{border-radius:calc(9px * var(--ui-r));background:var(--ui-well);height:18px;position:relative;overflow:hidden}.ui-health-track i{transform-origin:0;background:var(--ui-glass-solid);scale:var(--trail) 1;transition:scale .35s;position:absolute;inset:0}.ui-health-track i+i{background:linear-gradient(#ffffff47 40%, transparent 0), var(--tone);scale:var(--part) 1;transition:scale .12s,background-color .2s}[dir=rtl] .ui-health-track i{transform-origin:100%}.ui-health-track u{background:var(--ui-line);width:2px;margin-inline-start:-1px;position:absolute;top:0;bottom:0}.ui-health-track:after{content:\"\";border-radius:inherit;box-shadow:inset 0 0 0 min(var(--ui-border), 2.5px) var(--ui-line);position:absolute;inset:0}.ui-hearts{width:100%;container-type:inline-size}.ui-hearts>div{grid-template-columns:repeat(var(--n), max-content);gap:2px;display:grid}@container (width<340px){.ui-hearts>div[data-long]{grid-template-columns:repeat(calc(var(--n) / 2), max-content)}}.ui-hearts>div>span{position:relative}.ui-hearts>div>span>.ui-sprite{filter:grayscale()brightness(1.4);opacity:.32}.ui-hearts>div>span>span{position:absolute;inset:0}.ui-bag{width:100%;max-width:360px;padding:14px}.ui-bag>div{gap:6px;display:grid}.ui-root .ui-bag button{aspect-ratio:1;border-radius:calc(14px * var(--ui-r));background:var(--ui-well);min-width:0;box-shadow:inset 0 0 0 1.5px var(--ui-hairline);touch-action:none;position:relative}.ui-root .ui-bag button[data-over]{box-shadow:inset 0 0 0 2.5px var(--ui-accent-text)}.ui-root .ui-bag button[data-held]{box-shadow:inset 0 0 0 2.5px var(--ui-accent-text);z-index:2}.ui-bag button>span{pointer-events:none;place-items:center;width:100%;height:100%;display:grid;position:relative}.ui-bag button b,.ui-belt-pane button b{border-radius:calc(6px * var(--ui-r));background:var(--ui-glass-solid);padding:0 3px;font-size:12px;line-height:16px;position:absolute;bottom:1px;right:3px}.ui-bag>p{min-height:40px;color:var(--ui-text-muted);margin:12px 4px 0;font-size:14px;line-height:20px}.ui-bag>p b{color:var(--ui-text);display:block}.ui-belt{justify-items:center;gap:8px;max-width:100%;display:grid}.ui-belt>b{border-radius:calc(12px * var(--ui-r));background:var(--ui-glass-solid);padding:2px 12px;font-size:14px;line-height:20px}.ui-belt-pane{max-width:100%;padding:8px}.ui-belt-pane>div{gap:5px;display:flex}.ui-root .ui-belt-pane button{border-radius:calc(16px * var(--ui-r));background:var(--ui-well);flex:0 54px;place-items:center;width:54px;min-width:0;height:54px;display:grid;position:relative}.ui-root .ui-belt-pane button[aria-checked=true]{background:var(--ui-accent-soft);box-shadow:inset 0 0 0 2.5px var(--ui-accent-text)}.ui-belt-pane small{color:var(--ui-text-muted);font-size:12px;line-height:14px;position:absolute;top:2px;left:6px}.ui-say{align-items:flex-start;gap:16px;width:100%;max-width:560px;padding:18px;display:flex}.ui-say-face{border-radius:calc(16px * var(--ui-r));background:var(--ui-accent-soft);flex:none;padding:6px}.ui-say>div{flex:1;min-width:0}.ui-say-name{color:var(--ui-accent-text);margin-bottom:4px;display:block}.ui-root .ui-say-text{text-align:start;align-content:start;width:100%;min-height:66px;padding-inline-end:24px;display:grid;position:relative}.ui-say-text i{visibility:hidden;font-style:normal}.ui-say-more{animation:.8s ease-in-out infinite alternate ui-nod;position:absolute;bottom:0;right:0}@keyframes ui-nod{to{transform:translateY(5px)}}.ui-say-choices{flex-wrap:wrap;gap:8px;margin-top:12px;display:flex}.ui-root .ui-say-choices button{border-radius:calc(20px * var(--ui-r));background:var(--ui-accent);min-height:40px;color:var(--ui-on-accent);padding:0 16px;font-weight:600}.ui-season{align-items:center;gap:14px;padding:12px 18px 12px 12px;display:inline-flex}.ui-season svg{border-radius:calc(12px * var(--ui-r))}.ui-season-sky{fill:#9ad4f5}.ui-season-sun{fill:#ffd34d}.ui-season-hill{fill:var(--ui-accent)}.ui-season svg[data-night] .ui-season-sky{fill:#27305e}.ui-season svg[data-night] .ui-season-sun{fill:#f4efd6}.ui-season>div{display:grid}.ui-season b{font-size:18px;line-height:24px}.ui-season>div span{color:var(--ui-text-muted);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:14px;line-height:20px}.ui-season-money{border-radius:calc(12px * var(--ui-r));background:var(--ui-well);font-variant-numeric:tabular-nums;align-items:center;gap:6px;padding:4px 10px;font-weight:600;display:inline-flex}.ui-crop{align-items:center;gap:14px;width:100%;max-width:340px;padding:12px 14px;display:flex}.ui-crop-plant{transform-origin:bottom;flex:none;width:64px;height:64px;position:relative}.ui-crop-plant>.ui-sprite+.ui-sprite{transform-origin:bottom;animation:.7s ease-in-out infinite alternate ui-ripe;position:absolute;top:6px;left:12px}@keyframes ui-ripe{0%{rotate:-7deg}to{rotate:7deg}}.ui-crop>div{flex:1;min-width:0;display:grid}.ui-crop>div>span{color:var(--ui-text-muted);font-size:14px;line-height:20px}.ui-crop-days{gap:3px;margin-top:7px;display:flex}.ui-crop-days i{border-radius:calc(4px * var(--ui-r));background:var(--ui-well);height:8px;box-shadow:inset 0 0 0 1px var(--ui-hairline);flex:1}.ui-crop-days i[data-on]{background:var(--ui-success)}.ui-root .ui-crop-do{border-radius:calc(16px * var(--ui-r));background:var(--ui-accent-soft);flex:none;place-items:center;width:48px;height:48px;display:grid;position:relative}.ui-root .ui-crop-do:disabled{background:var(--ui-well)}.ui-crop-do:disabled .ui-sprite{opacity:.45}.ui-crop-do>svg+svg{position:absolute;bottom:3px;right:3px}.ui-retro{width:100%;max-width:420px}.ui-retro header{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;border-bottom:max(1px, min(var(--ui-border), 2.5px)) solid var(--ui-line);align-items:center;gap:8px;height:46px;padding:0 6px 0 12px;display:flex}.ui-retro header:active{cursor:grabbing}.ui-retro header i{background:repeating-linear-gradient(var(--ui-line) 0 1.5px, transparent 1.5px 4px);opacity:.55;flex:1;height:13px}.ui-root .ui-retro header button{border-radius:calc(8px * var(--ui-r));background:var(--ui-well);width:34px;height:34px;box-shadow:inset 0 0 0 1.5px var(--ui-line);place-items:center;display:grid;position:relative}.ui-retro-body{padding:16px}.ui-retro footer{border-top:1px solid var(--ui-hairline);color:var(--ui-text-muted);padding:6px 16px 9px;font-size:13px;line-height:18px}.ui-press{text-align:center;align-content:center;justify-items:center;gap:26px;width:100%;min-height:240px;display:grid}.ui-press h3{letter-spacing:-.02em;color:var(--ui-text);text-shadow:3px 3px 0 var(--ui-accent-soft);text-wrap:balance;margin:0;font-size:clamp(38px,9cqi,60px);font-weight:700;line-height:1.02}.ui-root .ui-press-press{min-height:48px;padding:0 20px;font-size:20px;font-weight:600;animation:1.2s steps(2,jump-none) infinite ui-blink}@keyframes ui-blink{0%{opacity:1}to{opacity:.25}}.ui-press ul{text-align:start;margin:0;padding:0;list-style:none;display:grid}.ui-root .ui-press li button{align-items:center;gap:10px;min-width:190px;min-height:44px;font-size:20px;display:flex}.ui-root .ui-press li button:focus-visible{outline:0}.ui-press li button>span{opacity:0;color:var(--ui-accent-text)}.ui-press li button[data-at]{font-weight:700}.ui-press li button[data-at]>span{opacity:1;animation:.5s ease-in-out infinite alternate ui-point}.ui-press li button:disabled{opacity:.4}@keyframes ui-point{0%{transform:translate(-3px)}to{transform:translate(2px)}}.ui-highs{width:100%;max-width:360px;padding:18px 20px}.ui-highs h3{text-align:center;margin:0 0 10px;font-size:20px;line-height:26px}.ui-highs ol{margin:0;padding:0;list-style:none}.ui-highs li{font-variant-numeric:tabular-nums;align-items:baseline;gap:10px;min-height:34px;line-height:34px;display:flex}.ui-highs li>span:first-child{width:20px;color:var(--ui-text-muted)}.ui-highs li i{border-bottom:2px dotted var(--ui-hairline);flex:1;min-width:20px}.ui-highs li[data-you]{color:var(--ui-accent-text)}.ui-highs li[data-you] b{animation:1s steps(2,jump-none) infinite ui-blink}@media (prefers-reduced-motion:reduce){.ui-say-more,.ui-crop-plant>.ui-sprite+.ui-sprite,.ui-root .ui-press-press,.ui-press li button[data-at]>span,.ui-highs li[data-you] b{animation:none}}.ui-tree{width:100%;font-size:15px}.ui-tree [role=treeitem]{cursor:pointer;border-radius:calc(12px * var(--ui-r));outline-offset:-2px;-webkit-user-select:none;user-select:none;overflow:hidden}.ui-tree [role=treeitem]:focus-visible{outline:2px solid var(--ui-accent-text)}.ui-tree [role=treeitem]>span{height:calc(38px * var(--ui-d));align-items:center;gap:8px;padding-inline-end:12px;display:flex}.ui-tree [role=treeitem]:hover{background:var(--ui-hairline)}.ui-tree [role=treeitem][aria-selected=true]{background:var(--ui-accent-soft)}.ui-tree span>i{place-items:center;width:14px;height:14px;transition:rotate .18s;display:grid}.ui-tree span>i[data-open]{rotate:90deg}[dir=rtl] .ui-tree span>i:not([data-open]){scale:-1 1}.ui-tree b{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;font-weight:400;overflow:hidden}.ui-tree [aria-selected=true] b{font-weight:600}.ui-tree small{color:var(--ui-text-muted);font-variant-numeric:tabular-nums;font-size:13px}.ui-kanban{scroll-snap-type:x proximity;align-items:flex-start;gap:14px;width:100%;padding:4px 4px 12px;display:flex;overflow-x:auto}@property --ui-more-start{syntax:\"<length>\";inherits:false;initial-value:0}@property --ui-more-end{syntax:\"<length>\";inherits:false;initial-value:0}@keyframes ui-more{0%{--ui-more-start:0px;--ui-more-end:28px}6%,94%{--ui-more-start:28px;--ui-more-end:28px}to{--ui-more-start:28px;--ui-more-end:0px}}.ui-kanban{--to:right;-webkit-mask:linear-gradient(to var(--to), transparent, #000 var(--ui-more-start) calc(100% - var(--ui-more-end)), transparent);mask:linear-gradient(to var(--to), transparent, #000 var(--ui-more-start) calc(100% - var(--ui-more-end)), transparent);animation:linear both ui-more;animation-timeline:scroll(self inline)}.ui-kanban:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){--to:left}.ui-kanban[data-held]{scroll-snap-type:none;cursor:grabbing}.ui-kanban>section{scroll-snap-align:start;border-radius:calc(22px * var(--ui-r));background:var(--ui-glass-dense);flex:1 0 230px;max-width:340px;padding:10px}.ui-kanban>section[data-over]{box-shadow:inset 0 0 0 2px var(--ui-accent-text)}.ui-kanban header{justify-content:space-between;align-items:center;padding:4px 6px 10px;display:flex}.ui-kanban header span{color:var(--ui-text-muted);font-variant-numeric:tabular-nums;font-size:13px}.ui-kanban header span[data-full]{color:var(--ui-danger-text);font-weight:700}.ui-kanban ul{gap:8px;min-height:64px;margin:0;padding:0;list-style:none;display:grid}.ui-kanban li[data-card]{cursor:grab;touch-action:pan-x pan-y;-webkit-user-select:none;user-select:none;border-radius:calc(18px * var(--ui-r));outline-offset:2px}.ui-kanban li[data-card]:focus-visible{outline:2px solid var(--ui-accent-text)}.ui-kanban li[data-lifted]{outline:3px dashed var(--ui-accent-text)!important}.ui-kanban li .ui-surface{padding:calc(13px * var(--ui-d)) 14px;justify-items:start;gap:6px;display:grid}.ui-kanban li b{font-weight:600;line-height:21px}.ui-kanban li p{width:100%;color:var(--ui-text-muted);justify-content:space-between;align-items:center;gap:8px;margin:0;font-size:13px;line-height:18px;display:flex}.ui-kanban-gap{border-radius:calc(18px * var(--ui-r))}.ui-kanban-none{color:var(--ui-text-muted);place-items:center;font-size:14px;display:grid}.ui-inspect{width:100%;max-width:320px;padding:16px 16px 8px;font-size:14px}.ui-inspect h3{overflow-wrap:anywhere;margin:0 0 8px;font-size:17px;line-height:24px}.ui-inspect section{border-top:1px solid var(--ui-hairline);padding:6px 0 10px}.ui-root .ui-inspect-head{align-items:center;gap:8px;width:100%;height:38px;font-weight:600;display:flex}.ui-inspect-head span{transition:rotate .18s;display:grid}.ui-inspect-head span[data-open]{rotate:90deg}.ui-inspect-row{grid-template-columns:96px minmax(0,1fr);align-items:center;gap:10px;min-height:40px;display:grid}.ui-inspect-row>:first-child{color:var(--ui-text-muted)}.ui-inspect-row>.ui-switch,.ui-inspect-row>output{justify-self:end}.ui-inspect-drag{cursor:ew-resize;touch-action:none;-webkit-user-select:none;user-select:none}.ui-inspect-box{border-radius:calc(10px * var(--ui-r));background:var(--ui-well);align-items:center;gap:6px;height:38px;padding:0 10px;display:flex;position:relative}.ui-inspect-box:focus-within{outline:2px solid var(--ui-accent-text)}.ui-root .ui-inspect-box :is(input,select){appearance:none;width:100%;min-width:0;height:100%;font:inherit;color:inherit;background:0 0;border:0;outline:0;flex:1;padding:0}.ui-inspect-box option{color:#111;background:#fff}.ui-inspect-box input[type=number]{-moz-appearance:textfield}.ui-inspect-box input::-webkit-inner-spin-button{display:none}.ui-root .ui-inspect-box input[type=color]{flex:0 0 28px;height:28px}.ui-inspect-box input::-webkit-color-swatch-wrapper{padding:0}.ui-inspect-box input::-webkit-color-swatch{border-radius:calc(6px * var(--ui-r));border:0}.ui-inspect-box small{color:var(--ui-text-muted);font-size:13px}.ui-inspect footer{border-top:1px solid var(--ui-hairline);padding:12px 0 8px}.ui-filters{flex-wrap:wrap;align-items:center;gap:8px;width:100%;display:flex}.ui-filter{position:relative}.ui-root .ui-filters button{border-radius:calc(18px * var(--ui-r));background:var(--ui-well);align-items:center;gap:6px;height:36px;padding:0 12px;font-size:14px;display:inline-flex}.ui-root .ui-filters button[data-on]{background:var(--ui-accent-soft);box-shadow:inset 0 0 0 1.5px var(--ui-accent-text)}.ui-root .ui-filters .ui-filter-clear{color:var(--ui-accent-text);background:0 0;font-weight:600}.ui-filter-count{color:var(--ui-text-muted);font-variant-numeric:tabular-nums;margin-inline-start:auto;font-size:14px}.ui-filter-list{top:calc(100% + 6px);z-index:30;min-width:180px;position:absolute;inset-inline-start:0}.ui-filter-list .ui-surface{padding:6px}.ui-filter-list label{border-radius:calc(12px * var(--ui-r));cursor:pointer;white-space:nowrap;align-items:center;gap:10px;height:38px;padding:0 10px;font-size:15px;display:flex;position:relative}.ui-filter-list label:hover{background:var(--ui-hairline)}.ui-filter-list input{opacity:0;position:absolute}.ui-filter-list label i{border-radius:calc(6px * var(--ui-r));width:20px;height:20px;box-shadow:inset 0 0 0 1.5px var(--ui-text-muted);place-items:center;display:grid}.ui-filter-list input:checked+i{background:var(--ui-accent);color:var(--ui-on-accent);box-shadow:none}.ui-filter-list input:focus-visible+i{outline:2px solid var(--ui-accent-text);outline-offset:2px}.ui-bulk{justify-items:center;min-height:54px;display:grid}.ui-bulk>div{max-width:100%}.ui-bulk .ui-surface{align-items:center;gap:4px;min-height:52px;padding:0 8px;display:flex}.ui-bulk b{font-variant-numeric:tabular-nums;white-space:nowrap;padding:0 8px;font-weight:600}.ui-bulk i{background:var(--ui-hairline);width:1px;height:24px}.ui-root .ui-bulk button{border-radius:calc(19px * var(--ui-r));align-items:center;gap:7px;height:38px;padding:0 11px;font-size:14px;font-weight:600;display:flex}.ui-root .ui-bulk button:hover{background:var(--ui-hairline)}.ui-root .ui-bulk button[data-danger]{color:var(--ui-danger-text)}@media (max-width:480px){.ui-bulk button span{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}}.ui-root .ui-stubborn{box-sizing:border-box;align-content:start;justify-items:center;width:260px;height:170px;padding:24px 16px 0;display:grid;position:relative;overflow:hidden}.ui-stubborn .ui-switch{z-index:1;position:relative}.ui-stubborn p{color:var(--ui-text);order:-1;margin:0 0 20px;font-size:15px;line-height:20px;position:relative}.ui-stubborn>i{z-index:2;background:linear-gradient(90deg, #fff6, transparent 45%), var(--ui-accent);width:26px;height:150px;box-shadow:0 6px 16px var(--ui-shadow);border-radius:13px;margin-left:26px;transition:translate .24s cubic-bezier(.3,1.3,.5,1);position:absolute;top:62px;left:50%;translate:14px 134px}.ui-stubborn>i:before{content:\"\";background:#ffffffa6;border-radius:6px 6px 5px 5px;height:13px;position:absolute;top:5px;left:7px;right:7px}.ui-stubborn[data-hand=up]>i{translate:14px}.ui-stubborn[data-hand=push]>i{transition-duration:.13s;translate:-18px;rotate:-6deg}.ui-shy{width:100%;min-width:260px;position:relative}.ui-shy-place{transition:left .28s cubic-bezier(.2,1.2,.4,1),top .28s cubic-bezier(.2,1.2,.4,1),translate .28s;position:absolute}.ui-shy-place[data-tired]{animation:.5s ease-in-out 3 ui-pant}@keyframes ui-pant{50%{scale:1.06 .94}}.ui-root .ui-pet{cursor:pointer;touch-action:manipulation;border-radius:40%;display:block}.ui-pet svg{display:block;overflow:visible}.ui-pet svg>path{fill:var(--ui-accent);stroke:color-mix(in srgb, var(--ui-accent) 70%, #fff);stroke-width:2px}.ui-pet-shade{fill:var(--ui-shadow)}.ui-pet-shine{fill:#ffffff8c}.ui-pet g circle{fill:var(--ui-on-accent);transform-box:fill-box;transform-origin:50%;animation:4.6s infinite ui-wink}.ui-pet g path{fill:none;stroke:var(--ui-on-accent);stroke-width:4.5px;stroke-linecap:round}.ui-pet text{fill:var(--ui-text);font-weight:700;animation:2.4s ease-out infinite ui-snore}@keyframes ui-wink{0%,94%,to{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes ui-snore{0%{opacity:0;translate:-6px 8px}30%{opacity:1}to{opacity:0;translate:10px -22px}}.ui-root .ui-ball{cursor:pointer;background:radial-gradient(circle at 32% 24%, #ffffffb3, transparent 16%), radial-gradient(circle at 40% 32%, color-mix(in srgb, var(--ui-accent) 55%, #10131c), #0a0c12 72%);box-shadow:0 22px 40px -14px var(--ui-shadow), inset 0 -10px 26px color-mix(in srgb, var(--ui-accent) 34%, transparent);border-radius:50%;place-items:center;display:grid}.ui-ball-window{background:radial-gradient(circle at 50% 60%, color-mix(in srgb, var(--ui-accent) 42%, #090b14), #06070c);border-radius:50%;place-items:center;width:56%;height:56%;display:grid;box-shadow:inset 0 4px 14px #000c,0 1px #ffffff38}.ui-ball-window>span{color:#fff;text-align:center;padding:10px;font-size:16px;font-weight:700;line-height:19px;animation:.7s ease-out ui-surface-up}.ui-ball[data-busy]{animation:.3s linear 3 ui-shake}@keyframes ui-surface-up{0%{opacity:0;filter:blur(8px);scale:.6}}@keyframes ui-shake{25%{translate:-9px 4px;rotate:-5deg}75%{translate:9px -4px;rotate:5deg}}.ui-cradle canvas,.ui-sand canvas,.ui-kaleido canvas,.ui-harp canvas,.ui-lava canvas{width:100%;height:100%;display:block}.ui-root .ui-cradle{cursor:grab;touch-action:none;border-radius:20px;width:360px;max-width:100%;height:200px}.ui-cradle:active,.ui-kaleido:active{cursor:grabbing}.ui-sand{border-radius:calc(26px * var(--ui-r));width:100%;box-shadow:0 10px 26px -10px var(--ui-shadow), 0 0 0 1px var(--ui-hairline);cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;overflow:hidden}.ui-kaleido{cursor:grab;touch-action:none;box-shadow:0 0 0 7px var(--ui-glass-solid), 0 0 0 8px var(--ui-hairline), 0 18px 36px -8px var(--ui-shadow);border-radius:50%;overflow:hidden}.ui-harp{width:100%;max-width:360px}.ui-harp>div{touch-action:none;cursor:pointer;border-radius:inherit;height:200px;padding:8px}.ui-root .ui-lava{cursor:pointer;border-radius:60px;display:block}.ui-lava .ui-surface{height:100%;overflow:hidden}.ui-mind{justify-items:center;gap:14px;display:grid}.ui-mind p{margin:0;font-size:15px;line-height:21px}.ui-mind-fan{perspective:700px;align-items:flex-end;height:132px;margin-bottom:16px;display:flex}.ui-mind-fan b{--turn:0deg;color:#161a24;width:72px;height:104px;box-shadow:0 6px 16px -4px var(--ui-shadow), 0 0 0 1px #0000001f;transform:translateY(calc(var(--i) * var(--i) * 5px)) rotate(calc(var(--i) * 7deg)) rotateY(var(--turn));transition:transform .5s var(--d), background 0s calc(var(--d) + .2s);animation:ui-deal .45s var(--d) cubic-bezier(.2, 1.2, .4, 1) backwards;background:#fff;border-radius:11px;margin:0 -7px}.ui-mind-fan b[data-red]{color:#c3203a}.ui-mind-fan span{transition:opacity 0s calc(var(--d) + .2s);justify-items:center;padding-top:14px;font-size:32px;font-weight:700;line-height:34px;display:grid}.ui-mind-fan span i{font-size:31px;font-style:normal}.ui-mind[data-step=read] b{--turn:180deg;background:repeating-linear-gradient(45deg, #ffffff2e 0 5px, transparent 5px 10px), var(--ui-accent);box-shadow:inset 0 0 0 3px #ffffffd9, 0 6px 16px -4px var(--ui-shadow)}.ui-mind[data-step=read] span{opacity:0}@keyframes ui-deal{0%{opacity:0;translate:0 46px}}.ui-root .ui-almost{gap:10px;width:100%;max-width:340px;padding:18px;display:grid}.ui-almost-head{font-variant-numeric:tabular-nums;justify-content:space-between;gap:12px;font-size:16px;line-height:22px;display:flex}.ui-almost-bar{background:var(--ui-well);border-radius:5px;height:10px;overflow:hidden}.ui-almost-bar i{background:var(--ui-accent);border-radius:5px;height:100%;transition:width .1s linear;display:block}.ui-almost p{color:var(--ui-text-muted);margin:0;font-size:14px;line-height:20px}.ui-pointless{letter-spacing:-.02em;margin-block:auto;font-size:26px;line-height:30px}.ui-pointless-note{color:var(--ui-text);font-size:14px;line-height:18px}.ui-rock{fill:#8c939d;flex:1;width:100%;min-height:60px;animation:.5s ui-rock}.ui-rock path:nth-child(2){fill:#b3b9c1}.ui-rock path:nth-child(3){fill:none;stroke:#6a717c;stroke-width:2px;stroke-linecap:round}@keyframes ui-rock{30%{translate:0 1px}}@media (prefers-reduced-motion:reduce){.ui-ball,.ui-ball *,.ui-pet *,.ui-shy-place,.ui-mind-fan b{animation:none!important}}", 
// src/elements/define.tsx
l4 = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), u4 = (e, t = 18) => e ? /* @__PURE__ */ z.jsx(fv, {
	name: e,
	size: t
}) : void 0, d4, f4 = !1, p4 = import.meta.url, m4 = (e) => void (p4 = new URL(".", new URL(e, location.href)).href), h4 = /* @__PURE__ */ new Set(), g4 = () => h4.forEach((e) => e.draw()), _4 = typeof HTMLElement > "u" ? class {} : HTMLElement, v4 = class extends _4 {
	static definition;
	static formAssociated = !0;
	set = {};
	root;
	inner;
	waiting = !1;
	constructor() {
		super();
		let { attributes: e, properties: t = [] } = this.constructor.definition;
		for (let n of [...Object.keys(e).map(l4), ...t]) {
			if (!Object.hasOwn(this, n)) continue;
			let e = this[n];
			delete this[n], this.set[n] = e;
		}
		this.inner = this.attachInternals?.();
	}
	get definition() {
		return this.constructor.definition;
	}
	get form() {
		return this.inner?.form ?? null;
	}
	value_(e) {
		return e in this.set ? this.set[e] : function(e, t) {
			if (t === null) return;
			if (e === "flag") return t !== "false";
			if (e === "number") return t.trim() === "" || Number.isNaN(Number(t)) ? void 0 : Number(t);
			if (e === "text" || e === "icon") return t;
			let n = t.trim()[0];
			if (e === "list" && n !== "[") return t.split(",").map((e) => e.trim()).filter(Boolean);
			try {
				return JSON.parse(t);
			} catch {
				console.warn(`ui-component: this is not valid JSON: ${t.slice(0, 60)}`);
			}
		}(this.definition.attributes[y4(e)] ?? "json", this.getAttribute(y4(e)));
	}
	put(e, t) {
		this.set[e] = t, this.draw();
	}
	change(e, t, n = "change") {
		this.set[e] = t, C1.flushSync(() => this.now()), this.tell(n, t);
	}
	tell(e, t) {
		return this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0,
			cancelable: !0
		}));
	}
	connectedCallback() {
		if (h4.add(this), !this.shadowRoot) {
			let e = this.attachShadow({
				mode: "open",
				delegatesFocus: !0
			});
			d4 || (d4 = new CSSStyleSheet()).replaceSync(c4);
			let t = new CSSStyleSheet();
			t.replaceSync(`.ui-root{isolation:auto}.ui-layer{position:relative;z-index:1000}:host{display:${this.definition.display ?? "inline-block"}}:host([hidden]){display:none}${this.definition.display === "contents" ? "" : ":host{max-width:100%}"}`), e.adoptedStyleSheets = [d4, t];
		}
		this.now();
	}
	disconnectedCallback() {
		h4.delete(this), queueMicrotask(() => {
			this.isConnected || (this.root?.unmount(), this.root = void 0);
		});
	}
	attributeChangedCallback(e) {
		delete this.set[l4(e)], this.draw();
	}
	formResetCallback() {
		let { value: e } = this.definition;
		e && delete this.set[e], this.draw();
	}
	formDisabledCallback() {
		this.draw();
	}
	draw() {
		!this.waiting && this.isConnected && (this.waiting = !0, queueMicrotask(() => {
			this.waiting = !1, this.isConnected && this.now();
		}));
	}
	now() {
		let e = this.definition;
		if (!this.shadowRoot) return;
		this.root ??= s4.createRoot(this.shadowRoot);
		let t = Object.fromEntries([...Object.keys(e.attributes).map(l4), ...e.properties ?? []].map((e) => [e, this.value_(e)]));
		if (this.matches?.(":disabled") && (t.disabled = !0), e.value) {
			let n = t[e.value], r = e.attributes[y4(e.value)] === "flag";
			this.inner?.setFormValue(n == null || r && !n ? null : r ? this.getAttribute("value") ?? "on" : typeof n == "object" ? JSON.stringify(n) : String(n));
		}
		t.required && !t[e.value ?? ""] ? this.inner?.setValidity({ valueMissing: !0 }, "Fill in this field", this) : this.inner?.setValidity({});
		let n = function(e) {
			let t = e, n = {};
			for (; t;) {
				let e = t.closest("ui-theme");
				e && (n.color ??= e.getAttribute("color") ?? void 0, n.feel ??= e.getAttribute("feel") ?? void 0, n.scheme ??= e.getAttribute("scheme") ?? void 0), t = e ? e.parentElement : t.getRootNode().host ?? null;
			}
			return {
				color: /^#[0-9a-f]{6}$/i.test(n.color ?? "") ? n.color : y0,
				feel: l0.includes(n.feel ?? "") ? n.feel : "play",
				scheme: n.scheme === "light" || n.scheme === "dark" ? n.scheme : "system"
			};
		}(this);
		{
			let e = n.feel;
			if (!(f4 || e !== "pixel" && e !== "harvest")) {
				f4 = !0;
				for (let [e, t, n] of [
					[
						"UI Pixel",
						"pixelify-400",
						"400 599"
					],
					[
						"UI Pixel",
						"pixelify-700",
						"600 900"
					],
					[
						"UI Round",
						"fredoka-400",
						"400 599"
					],
					[
						"UI Round",
						"fredoka-600",
						"600 900"
					]
				]) document.fonts.add(new FontFace(e, `url(${new URL(`./fonts/${t}.woff2`, p4)})`, {
					weight: n,
					display: "swap"
				}));
			}
		}
		let r = e.render(t, this);
		this.root.render(/* @__PURE__ */ z.jsx(b4, {
			theme: n,
			raised: !!this.parentElement?.closest("ui-card, ui-sheet"),
			children: r
		}));
	}
}, y4 = (e) => e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
function b4({ theme: e, raised: t, children: n }) {
	return /* @__PURE__ */ z.jsx(ty, {
		...e,
		children: t ? /* @__PURE__ */ z.jsx(W, { children: n }) : n
	});
}
function X(e, t) {
	if (typeof customElements > "u" || customElements.get(e)) return;
	class n extends v4 {
		static definition = t;
		static observedAttributes = Object.keys(t.attributes);
	}
	for (let e of [...Object.keys(t.attributes).map(l4), ...t.properties ?? []]) Object.defineProperty(n.prototype, e, {
		configurable: !0,
		enumerable: !0,
		get() {
			return this.value_(e);
		},
		set(t) {
			this.put(e, t);
		}
	});
	customElements.define(e, n);
}
// src/elements/index.tsx
var x4 = (e) => (e ?? []).map((e) => typeof e == "string" ? {
	value: e,
	label: e
} : e), S4 = (e) => e.format ?? ((t) => `${e.prefix ?? ""}${_y(t)}${e.suffix ?? ""}`), C4 = {
	prefix: "text",
	suffix: "text"
}, Z = class extends (typeof HTMLElement > "u" ? class {} : HTMLElement) {
	static observedAttributes = [
		"color",
		"feel",
		"scheme"
	];
	connectedCallback() {
		this.style.display = "contents", g4();
	}
	attributeChangedCallback() {
		g4();
	}
	get color() {
		return this.getAttribute("color") ?? "";
	}
	set color(e) {
		this.setAttribute("color", e);
	}
	get feel() {
		return this.getAttribute("feel") ?? "play";
	}
	set feel(e) {
		this.setAttribute("feel", e);
	}
	get scheme() {
		return this.getAttribute("scheme") ?? "system";
	}
	set scheme(e) {
		this.setAttribute("scheme", e);
	}
}, w4 = (e, t) => () => {
	t === "submit" && e.form?.requestSubmit(), t === "reset" && e.form?.reset();
};
function T4() {
	if (typeof customElements > "u") return;
	customElements.get("ui-theme") || customElements.define("ui-theme", Z), X("ui-button", {
		attributes: {
			label: "text",
			icon: "icon",
			tone: "text",
			size: "text",
			status: "text",
			type: "text",
			disabled: "flag"
		},
		render: (e, t) => /* @__PURE__ */ z.jsx(ay, {
			label: e.label ?? "",
			icon: u4(e.icon),
			tone: e.tone,
			size: e.size,
			status: e.status,
			disabled: e.disabled,
			onClick: w4(t, e.type)
		})
	}), X("ui-icon-button", {
		attributes: {
			label: "text",
			icon: "icon",
			tone: "text",
			size: "number",
			disabled: "flag"
		},
		render: (e) => /* @__PURE__ */ z.jsx(t2, {
			label: e.label ?? "",
			icon: u4(e.icon ?? "more", 20),
			tone: e.tone,
			size: e.size,
			disabled: e.disabled
		})
	}), X("ui-chip", {
		attributes: {
			label: "text",
			icon: "icon",
			selected: "flag",
			disabled: "flag"
		},
		value: "selected",
		render: (e, t) => /* @__PURE__ */ z.jsx(n2, {
			label: e.label ?? "",
			icon: u4(e.icon, 16),
			selected: !!e.selected,
			disabled: e.disabled,
			onPress: () => t.change("selected", !e.selected)
		})
	}), X("ui-menu", {
		attributes: {
			label: "text",
			icon: "icon",
			items: "list"
		},
		render: (e, t) => /* @__PURE__ */ z.jsx(py, {
			label: e.label ?? "",
			icon: u4(e.icon, 20),
			items: x4(e.items).map((e) => ({
				key: e.value,
				label: e.label,
				icon: u4(e.icon),
				danger: e.danger,
				onPress: () => void t.tell("pick", e.value)
			}))
		})
	}), X("ui-switch", {
		attributes: {
			label: "text",
			checked: "flag",
			disabled: "flag"
		},
		value: "checked",
		render: (e, t) => /* @__PURE__ */ z.jsx(sy, {
			label: e.label ?? "",
			checked: !!e.checked,
			disabled: e.disabled,
			onChange: (e) => t.change("checked", e)
		})
	}), X("ui-checkbox", {
		attributes: {
			label: "text",
			detail: "text",
			checked: "flag",
			disabled: "flag"
		},
		value: "checked",
		render: (e, t) => /* @__PURE__ */ z.jsx(r2, {
			label: e.label ?? "",
			detail: e.detail,
			checked: !!e.checked,
			disabled: e.disabled,
			onChange: (e) => t.change("checked", e)
		})
	}), X("ui-radio-group", {
		attributes: {
			label: "text",
			options: "list",
			value: "text",
			disabled: "flag"
		},
		value: "value",
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(i2, {
			label: e.label ?? "",
			options: x4(e.options),
			value: e.value ?? "",
			disabled: e.disabled,
			onChange: (e) => t.change("value", e)
		})
	}), X("ui-segmented", {
		attributes: {
			label: "text",
			options: "list",
			value: "text"
		},
		value: "value",
		display: "block",
		render: (e, t) => {
			let n = x4(e.options);
			return /* @__PURE__ */ z.jsx(a2, {
				label: e.label ?? "",
				options: n.map((e) => e.label),
				index: n.findIndex((t) => t.value === e.value),
				onChange: (e) => t.change("value", n[e].value)
			});
		}
	}), X("ui-select", {
		attributes: {
			label: "text",
			options: "list",
			value: "text",
			disabled: "flag"
		},
		value: "value",
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(u2, {
			label: e.label ?? "",
			options: x4(e.options).map((e) => ({
				...e,
				icon: u4(e.icon)
			})),
			value: e.value ?? null,
			disabled: e.disabled,
			onChange: (e) => t.change("value", e)
		})
	}), X("ui-slider", {
		attributes: {
			label: "text",
			value: "number",
			min: "number",
			max: "number",
			step: "number",
			disabled: "flag",
			...C4
		},
		properties: ["format"],
		value: "value",
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(ly, {
			label: e.label ?? "",
			value: e.value ?? e.min ?? 0,
			min: e.min,
			max: e.max,
			step: e.step,
			disabled: e.disabled,
			format: e.format ?? (e.prefix || e.suffix ? (t) => `${e.prefix ?? ""}${t}${e.suffix ?? ""}` : void 0),
			onChange: (e) => t.change("value", e)
		})
	}), X("ui-stepper", {
		attributes: {
			label: "text",
			value: "number",
			min: "number",
			max: "number",
			step: "number"
		},
		value: "value",
		render: (e, t) => /* @__PURE__ */ z.jsx(o2, {
			label: e.label ?? "",
			value: e.value ?? e.min ?? 0,
			min: e.min,
			max: e.max,
			step: e.step,
			onChange: (e) => t.change("value", e)
		})
	}), X("ui-text-field", {
		attributes: {
			label: "text",
			value: "text",
			type: "text",
			icon: "icon",
			hint: "text",
			error: "text",
			rows: "number",
			autocomplete: "text",
			inputmode: "text",
			maxlength: "number",
			disabled: "flag",
			required: "flag"
		},
		value: "value",
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(hy, {
			label: e.label ?? "",
			value: e.value ?? "",
			type: e.type,
			icon: u4(e.icon),
			hint: e.hint,
			error: e.error || void 0,
			rows: e.rows,
			autoComplete: e.autocomplete,
			inputMode: e.inputmode,
			maxLength: e.maxlength,
			disabled: e.disabled,
			required: e.required,
			onChange: (e) => t.change("value", e),
			onKeyDown: (n) => {
				n.key === "Enter" && !e.rows && t.form?.requestSubmit();
			}
		})
	}), X("ui-search", {
		attributes: {
			value: "text",
			placeholder: "text",
			collapsed: "flag"
		},
		value: "value",
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(s2, {
			value: e.value ?? "",
			placeholder: e.placeholder,
			collapsed: e.collapsed ?? !1,
			onChange: (e) => t.change("value", e),
			onSubmit: (e) => void t.tell("search", e)
		})
	}), X("ui-rating", {
		attributes: {
			label: "text",
			value: "number",
			max: "number",
			size: "number",
			readonly: "flag"
		},
		value: "value",
		render: (e, t) => /* @__PURE__ */ z.jsx(C2, {
			label: e.label,
			value: e.value ?? 0,
			max: e.max,
			size: e.size,
			onChange: e.readonly ? void 0 : (e) => t.change("value", e)
		})
	}), X("ui-card", {
		attributes: {
			label: "text",
			tone: "text",
			clear: "flag",
			pressable: "flag",
			radius: "number"
		},
		display: "block",
		render: (e) => /* @__PURE__ */ z.jsx(my, {
			label: e.label,
			tone: e.tone,
			clear: e.clear,
			radius: e.radius,
			onPress: e.pressable ? () => {} : void 0,
			children: /* @__PURE__ */ z.jsx("slot", {})
		})
	}), X("ui-sheet", {
		attributes: {
			heading: "text",
			open: "flag",
			detents: "json"
		},
		display: "contents",
		render: (e, t) => /* @__PURE__ */ z.jsx(fy, {
			open: !!e.open,
			title: e.heading ?? "",
			detents: e.detents,
			onClose: () => E4(t),
			children: /* @__PURE__ */ z.jsx("slot", {})
		})
	}), X("ui-dialog", {
		attributes: {
			heading: "text",
			message: "text",
			open: "flag",
			confirm: "text",
			cancel: "text",
			tone: "text"
		},
		display: "contents",
		render: (e, t) => /* @__PURE__ */ z.jsx(p2, {
			open: !!e.open,
			title: e.heading ?? "",
			message: e.message,
			confirmLabel: e.confirm ?? "OK",
			cancelLabel: e.cancel,
			tone: e.tone,
			onConfirm: () => void t.tell("confirm"),
			onClose: () => E4(t)
		})
	}), X("ui-tooltip", {
		attributes: {
			text: "text",
			on: "text"
		},
		render: (e) => /* @__PURE__ */ z.jsx(m2, {
			text: e.text ?? "",
			on: e.on,
			children: /* @__PURE__ */ z.jsx("span", { children: /* @__PURE__ */ z.jsx("slot", {}) })
		})
	}), X("ui-tab-bar", {
		attributes: {
			label: "text",
			tabs: "list",
			value: "text",
			minimized: "flag",
			floating: "flag"
		},
		value: "value",
		display: "block",
		render: (e, t) => {
			let n = x4(e.tabs);
			return /* @__PURE__ */ z.jsx(dy, {
				label: e.label,
				minimized: e.minimized,
				floating: e.floating,
				tabs: n.map((e) => ({
					key: e.value,
					label: e.label,
					badge: e.badge,
					icon: /* @__PURE__ */ z.jsx(fv, { name: e.icon ?? "home" })
				})),
				index: Math.max(0, n.findIndex((t) => t.value === e.value)),
				onChange: (e) => t.change("value", n[e].value)
			});
		}
	}), X("ui-tag", {
		attributes: {
			label: "text",
			tone: "text",
			icon: "icon"
		},
		render: (e) => /* @__PURE__ */ z.jsx(S2, {
			label: e.label ?? "",
			tone: e.tone,
			icon: u4(e.icon, 14)
		})
	}), X("ui-avatar", {
		attributes: {
			name: "text",
			src: "text",
			size: "number",
			online: "flag",
			hue: "number"
		},
		render: (e) => /* @__PURE__ */ z.jsx(b2, {
			name: e.name ?? "",
			src: e.src,
			size: e.size,
			online: e.online,
			hue: e.hue
		})
	}), X("ui-progress", {
		attributes: {
			label: "text",
			value: "number",
			height: "number"
		},
		display: "block",
		render: (e) => /* @__PURE__ */ z.jsx(_2, {
			label: e.label ?? "",
			value: e.value,
			height: e.height
		})
	}), X("ui-banner", {
		attributes: {
			heading: "text",
			message: "text",
			tone: "text",
			action: "text",
			dismissible: "flag",
			closed: "flag"
		},
		display: "block",
		render: (e, t) => /* @__PURE__ */ z.jsx(g2, {
			title: e.heading ?? "",
			message: e.message,
			tone: e.tone,
			open: !e.closed,
			action: e.action ? {
				label: e.action,
				onPress: () => void t.tell("action")
			} : void 0,
			onDismiss: e.dismissible ? () => t.change("closed", !0, "close") : void 0
		})
	}), X("ui-stat", {
		attributes: {
			label: "text",
			value: "number",
			icon: "icon",
			delta: "number",
			versus: "text",
			trend: "json",
			...C4
		},
		properties: ["format"],
		display: "block",
		render: (e) => /* @__PURE__ */ z.jsx(wy, {
			label: e.label ?? "",
			value: e.value ?? 0,
			icon: u4(e.icon),
			trend: e.trend,
			format: S4(e),
			delta: e.delta === void 0 ? void 0 : {
				value: e.delta,
				versus: e.versus
			}
		})
	}), X("ui-toasts", {
		attributes: {},
		display: "contents",
		render: () => /* @__PURE__ */ z.jsx(r3, {})
	});
	let e = {
		label: "text",
		series: "json",
		labels: "list",
		height: "number",
		goal: "json",
		...C4
	};
	X("ui-line-chart", {
		attributes: e,
		properties: ["format"],
		display: "block",
		render: (e) => e.series ? /* @__PURE__ */ z.jsx(Cy, {
			label: e.label ?? "",
			series: e.series,
			labels: e.labels ?? [],
			height: e.height,
			goal: e.goal,
			format: S4(e)
		}) : null
	}), X("ui-bar-chart", {
		attributes: {
			...e,
			stacked: "flag"
		},
		properties: ["format"],
		display: "block",
		render: (e) => e.series ? /* @__PURE__ */ z.jsx(T2, {
			label: e.label ?? "",
			series: e.series,
			labels: e.labels ?? [],
			height: e.height,
			goal: e.goal,
			stacked: e.stacked,
			format: S4(e)
		}) : null
	}), X("ui-donut", {
		attributes: {
			parts: "json",
			total: "text",
			size: "number",
			...C4
		},
		properties: ["format"],
		display: "block",
		render: (e) => /* @__PURE__ */ z.jsx(e4, {
			parts: e.parts ?? [],
			total: e.total,
			size: e.size,
			format: S4(e)
		})
	}), X("ui-table", {
		attributes: {
			label: "text",
			rows: "json",
			columns: "list",
			height: "number",
			selectable: "flag",
			"row-key": "text"
		},
		properties: ["selected"],
		value: "selected",
		display: "block",
		render: (e, t) => {
			let n = e.rows ?? [], r = (e.columns ?? Object.keys(n[0] ?? {})).map((e) => typeof e == "string" ? { key: e } : e), i = e.rowKey ?? "id";
			return /* @__PURE__ */ z.jsx(r4, {
				label: e.label ?? "",
				rows: n,
				height: e.height,
				rowKey: (e) => String(e[i] ?? n.indexOf(e)),
				columns: r.map((e) => ({
					...e,
					label: e.label ?? e.key[0].toUpperCase() + e.key.slice(1),
					value: (t) => t[e.key] ?? ""
				})),
				selected: e.selectable ? new Set(e.selected ?? []) : void 0,
				onSelectedChange: (e) => t.change("selected", [...e]),
				onOpen: (e) => void t.tell("open", e)
			});
		}
	});
}
function E4(e) {
	e.tell("close") && (e.removeAttribute("open"), e.put("open", !1));
}
var e3;
function t3(e) {
	let t = typeof e == "string" ? { title: e } : e;
	if (e3) return e3(t);
	n3 = t, (document.querySelector("ui-theme") ?? document.body).append(document.createElement("ui-toasts"));
}
var n3;
function r3() {
	let e = function() {
		let e = g.useContext(xv);
		if (!e) throw Error("ui-component-web: useToast needs a <UIProvider> above it");
		return e;
	}();
	return g.useEffect(() => (e3 = e, n3 && e(n3), n3 = void 0, () => void (e3 = void 0)), [e]), null;
}
T4(), typeof window < "u" && Object.assign(window, { uiToast: t3 });
export { v4 as UIElement, T4 as defineElements, m4 as setFontFolder, t3 as uiToast };
