import { i as __toESM, t as __commonJSMin } from "../../_runtime.mjs";
//#region node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var ctor = payload._result;
			ctor = ctor();
			ctor.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject;
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error;
			});
			-1 === payload._status && (payload._status = 0, payload._result = ctor);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = function(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	};
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.2.8";
}));
//#endregion
//#region node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
//#endregion
//#region node_modules/posthog-js/dist/module.mjs
var t = "u" > typeof window ? window : void 0;
var i = "u" > typeof globalThis ? globalThis : t;
var e = null == i ? void 0 : i.navigator;
var s = null == i ? void 0 : i.document;
var n = null == i ? void 0 : i.location;
var r = null == i ? void 0 : i.fetch;
var o = (null == i ? void 0 : i.XMLHttpRequest) && "withCredentials" in new i.XMLHttpRequest() ? i.XMLHttpRequest : void 0;
var l = null == i ? void 0 : i.AbortController;
var a = null == i ? void 0 : i.CompressionStream;
var u = null == e ? void 0 : e.userAgent;
var h = "undefined" != typeof globalThis ? globalThis : t;
h && "undefined" == typeof self && (h.self = h), h && "undefined" == typeof File && (h.File = function() {});
var c = null != t ? t : {};
var d = {};
function v() {
	if (!h || "undefined" == typeof Symbol || !Symbol.for) return d;
	const t = Symbol.for("posthog.routing.v1");
	return h[t] || (h[t] = {});
}
var f = "0.17.1";
var p = {
	DEBUG: !1,
	LIB_VERSION: f,
	LIB_NAME: "browser-common",
	JS_SDK_VERSION: f
};
var _ = function(t) {
	return t.GZipJS = "gzip-js", t.Base64 = "base64", t;
}({});
var g = [
	"$snapshot",
	"$pageview",
	"$pageleave",
	"$set",
	"survey dismissed",
	"survey sent",
	"survey shown",
	"$identify",
	"$groupidentify",
	"$create_alias",
	"$$client_ingestion_warning",
	"$web_experiment_applied",
	"$feature_enrollment_update",
	"$feature_flag_called"
];
var m = ["token"];
function y(t, i) {
	return -1 !== t.indexOf(i);
}
var b = function(t) {
	return t.trim();
};
var w = function(t) {
	return t.replace(/^\$/, "");
};
function S(t) {
	var i;
	const e = [];
	return null !== (i = JSON.stringify(t, function(t, i) {
		if ("bigint" == typeof i) return i.toString();
		if ("function" != typeof i && "symbol" != typeof i) {
			if (i instanceof Error) return {
				name: i.name,
				message: i.message,
				stack: i.stack
			};
			if (i && "object" == typeof i) {
				for (; e.length > 0 && e[e.length - 1] !== this;) e.pop();
				if (e.includes(i)) return "[Circular]";
				e.push(i);
			}
			return i;
		}
	})) && void 0 !== i ? i : "null";
}
var E = Object.prototype;
var k = E.hasOwnProperty;
var x = E.toString;
var T = Array.isArray || function(t) {
	return "[object Array]" === x.call(t);
};
var C = (t) => "function" == typeof t;
var P = (t) => t === Object(t) && !T(t);
var O = (t) => {
	if (P(t)) {
		for (const i in t) if (k.call(t, i)) return !1;
		return !0;
	}
	return !1;
};
var R = (t) => void 0 === t;
var I = (t) => "[object String]" == x.call(t);
var F = (t) => I(t) && 0 === t.trim().length;
var A = (t) => null === t;
var M = (t) => R(t) || A(t);
var j = (t) => "[object Number]" == x.call(t) && t == t;
var D = (t) => j(t) && t > 0;
var N = (t) => "[object Boolean]" === x.call(t);
var L = (t) => y(g, t);
var B = (t) => y(m, t);
function U(t) {
	return null === t || "object" != typeof t;
}
function z(t, i) {
	return {}.toString.call(t) === `[object ${i}]`;
}
function H(t) {
	switch ({}.toString.call(t)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object DOMError]":
		case "[object WebAssembly.Exception]": return !0;
		default: return V(t, Error);
	}
}
function q(t) {
	return "u" > typeof Event && V(t, Event);
}
function V(t, i) {
	try {
		return t instanceof i;
	} catch (t) {
		return !1;
	}
}
var W = [
	!0,
	"true",
	1,
	"1",
	"yes"
];
var G = (t) => y(W, t);
var K = [
	!1,
	"false",
	0,
	"0",
	"no"
];
function J(t, i, e, s, n, r, o) {
	try {
		var l = t[r](o), a = l.value;
	} catch (t) {
		e(t);
		return;
	}
	l.done ? i(a) : Promise.resolve(a).then(s, n);
}
function Y(t) {
	return function() {
		var i = this, e = arguments;
		return new Promise(function(s, n) {
			var r = t.apply(i, e);
			function o(t) {
				J(r, s, n, o, l, "next", t);
			}
			function l(t) {
				J(r, s, n, o, l, "throw", t);
			}
			o(void 0);
		});
	};
}
var Q = [
	"amazonbot",
	"amazonproductbot",
	"app.hypefactors.com",
	"applebot",
	"archive.org_bot",
	"awariobot",
	"backlinksextendedbot",
	"baiduspider",
	"bingbot",
	"bingpreview",
	"chrome-lighthouse",
	"dataforseobot",
	"deepscan",
	"duckduckbot",
	"facebookexternal",
	"facebookcatalog",
	"http://yandex.com/bots",
	"hubspot",
	"ia_archiver",
	"leikibot",
	"linkedinbot",
	"meta-externalagent",
	"mj12bot",
	"msnbot",
	"nessus",
	"petalbot",
	"pinterestbot",
	"prerender",
	"rogerbot",
	"screaming frog",
	"sebot-wa",
	"sitebulb",
	"slackbot",
	"slurp",
	"trendictionbot",
	"turnitin",
	"twitterbot",
	"vercel-screenshot",
	"vercelbot",
	"yahoo! slurp",
	"yandexbot",
	"zoombot",
	"bot.htm",
	"bot.php",
	"(bot;",
	"bot/",
	"crawler",
	"ahrefsbot",
	"ahrefssiteaudit",
	"semrushbot",
	"siteauditbot",
	"splitsignalbot",
	"gptbot",
	"oai-searchbot",
	"chatgpt-user",
	"perplexitybot",
	"perplexity-user",
	"claudebot",
	"claude-user",
	"claude-searchbot",
	"mistralai-user",
	"mistralai-index",
	"mistralai-training",
	"better uptime bot",
	"sentryuptimebot",
	"uptimerobot",
	"headlesschrome",
	"lightpanda",
	"cypress",
	"google-hoteladsverifier",
	"adsbot-google",
	"apis-google",
	"duplexweb-google",
	"feedfetcher-google",
	"google favicon",
	"google web preview",
	"google-read-aloud",
	"googlebot",
	"googleother",
	"google-cloudvertexbot",
	"googleweblight",
	"mediapartners-google",
	"storebot-google",
	"google-inspectiontool",
	"bytespider"
];
var X = /* @__PURE__ */ new Map();
var Z = function(t, i = []) {
	if (!t) return !1;
	const e = function(t, i) {
		let e = "";
		for (let t = 0; i.length > t; t++) {
			const s = i[t];
			e += s.length + ":" + s;
		}
		return t.length + ":" + t + "|" + i.length + ":" + e;
	}(t, i), s = X.get(e);
	if (void 0 !== s) return s;
	const n = t.toLowerCase(), r = Q.concat(i).some((t) => -1 !== n.indexOf(t.toLowerCase()));
	return 256 > X.size || X.clear(), X.set(e, r), r;
};
function tt(t, i, e, s, n) {
	return i > e && (s.warn("min cannot be greater than max."), i = e), j(t) ? t > e ? (s.warn(" cannot be  greater than max: " + e + ". Using max value instead."), e) : i > t ? (s.warn(" cannot be less than min: " + i + ". Using min value instead."), i) : t : (s.warn(" must be a number. using max or fallback. max: " + e + ", fallback: " + n), tt(null != n ? n : e, i, e, s));
}
var it = class {
	constructor(t) {
		var i;
		this.C = /* @__PURE__ */ new Map(), this.I = -1 / 0, this.A = t.A, this.$ = tt(t.bucketSize, 0, 100, t.R), this.O = tt(t.refillRate, 0, this.$, t.R), this.F = tt(t.refillInterval, 0, 864e5, t.R), this.N = null !== (i = t.maxBuckets) && void 0 !== i ? i : 1 / 0;
	}
	j(t, i) {
		t.lastAccess > i && (t.lastAccess = i);
		const e = Math.floor((i - t.lastAccess) / this.F);
		e > 0 && (t.tokens = Math.min(t.tokens + e * this.O, this.$), t.lastAccess = t.lastAccess + e * this.F);
	}
	B(t) {
		if (this.I > t || t - this.I >= this.F) {
			this.I = t;
			for (const [i, e] of this.C) this.j(e, t), e.tokens === this.$ && this.C.delete(i);
		}
	}
	U(t, i) {
		let e = this.C.get(t);
		var s;
		return e || (this.N > this.C.size || this.B(i), this.N > this.C.size ? (e = {
			tokens: this.$,
			lastAccess: i
		}, this.C.set(t, e)) : (null !== (s = this.H) && void 0 !== s || (this.H = {
			tokens: this.$,
			lastAccess: i
		}), e = this.H)), this.j(e, i), e;
	}
	consumeRateLimit(t) {
		var i;
		const e = this.U(String(t), Date.now());
		return 0 === e.tokens || (e.tokens--, 0 === e.tokens && (null == (i = this.A) || i.call(this, t)), 0 === e.tokens);
	}
	stop() {
		this.C.clear(), this.H = void 0, this.I = -1 / 0;
	}
};
var et = /^(?:(4[0-9]{12}(?:[0-9]{3}){0,2})|(5[1-5][0-9]{14})|(2(?:22[1-9]|2[3-9][0-9]|[3-6][0-9]{2}|7[01][0-9]|720)[0-9]{12})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$/;
var st = /[0-9][0-9\s-]*[0-9]/g;
var nt = /([\s-]+)/;
var rt = /^(\d{3}-?\d{2}-?\d{4})$/;
function ot(t) {
	let i = 0, e = !1;
	for (let s = t.length - 1; s >= 0; s--) {
		let n = t.charCodeAt(s) - 48;
		e && (n *= 2, n > 9 && (n -= 9)), i += n, e = !e;
	}
	return i % 10 == 0;
}
function lt(t, i, e) {
	if (e - i > 36) return !1;
	const s = Math.max(0, i - 36), n = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, r = t.slice(s, e + 36);
	let o;
	for (; o = n.exec(r);) {
		const t = s + o.index;
		if (i >= t && t + 36 >= e) return !0;
		n.lastIndex = o.index + 1;
	}
	return !1;
}
function at(t) {
	return t.replace(st, (i, e) => {
		const s = e + i.length, n = i.split(nt);
		let r = -1, o = "";
		for (let i = 0; n.length > i; i++) {
			if (i % 2 == 0) {
				let o = "";
				const l = Math.min(n.length, i + 10);
				for (let a = i; l > a && 19 > o.length; a += 2) o += n[a], et.test(o) && ot(o) && !lt(t, e, s) && (r = Math.max(r, a));
			}
			i > r && (o += n[i]);
		}
		return o;
	});
}
var ut = (t) => {
	const i = t.replace(/[- ]/g, "");
	return et.test(i) && ot(i) || at(t) !== t;
};
var ht = [
	19,
	16,
	15,
	14,
	13
];
function ct(t) {
	return t >= 48 && 57 >= t;
}
function dt(t) {
	return ct(t) || t >= 65 && 90 >= t || t >= 97 && 122 >= t || 95 === t;
}
var vt = /(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))/g;
var ft = /[0-9A-Za-z_]/;
var pt = "Mobile";
var _t = "Android";
var gt = "Tablet";
var mt = "Android Tablet";
var yt = "iPad";
var bt = "Apple Watch";
var wt = "Safari";
var $t = "BlackBerry";
var St = "Samsung Internet";
var Et = "Chrome";
var kt = "Chrome iOS";
var xt = "Internet Explorer";
var Tt = "Internet Explorer Mobile";
var Ct = "Opera";
var Pt = "Microsoft Edge";
var Ot = "Firefox";
var Rt = "Firefox iOS";
var It = "Nintendo";
var Ft = "PlayStation";
var At = "Xbox";
var Mt = "Android Mobile";
var jt = "Mobile Safari";
var Dt = "Windows";
var Nt = "Windows Phone";
var Lt = "Nokia";
var Bt = "Ouya";
var Ut = "Generic tablet";
var zt = "Konqueror";
var Ht = "Oculus Browser";
var qt = "Vivaldi";
var Vt = "Yandex";
var Wt = "Whale";
var Gt = "QQ Browser";
var Kt = "DuckDuckGo";
var Jt = "Pale Moon";
var Yt = "Waterfox";
var Qt = "Brave";
var Xt = "Claude";
var Zt = "Codex";
var ti = "ChatGPT";
var ii = "Google Search App";
var ei = /* @__PURE__ */ new RegExp("Version/(\\d+(\\.\\d+)?)");
var si = /* @__PURE__ */ new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)");
var ni = new RegExp(At, "i");
var ri = /* @__PURE__ */ new RegExp("PlayStation \\w+", "i");
var oi = /* @__PURE__ */ new RegExp("Nintendo \\w+", "i");
var li = /* @__PURE__ */ new RegExp("BlackBerry|PlayBook|BB10", "i");
var ai = {
	"NT3.51": "NT 3.11",
	"NT4.0": "NT 4.0",
	"5.0": "2000",
	5.1: "XP",
	5.2: "XP",
	"6.0": "Vista",
	6.1: "7",
	6.2: "8",
	6.3: "8.1",
	6.4: "10",
	"10.0": "10"
};
var ui = function(t, i, e, s) {
	i = i || "";
	return function(t) {
		return (null == t ? void 0 : t.brave) ? Qt : null;
	}(e) || ((null == s ? void 0 : s.detectGoogleSearchApp) && y(t, "GSA/") ? ii : y(t, " OPR/") && y(t, "Mini") ? "Opera Mini" : y(t, " OPR/") ? Ct : li.test(t) ? $t : y(t, "IEMobile") || y(t, "WPDesktop") ? Tt : y(t, "OculusBrowser") ? Ht : y(t, "SamsungBrowser") ? St : y(t, "Edge") || y(t, "Edg/") || y(t, "EdgA/") || y(t, "EdgiOS/") ? Pt : y(t, "Vivaldi/") ? qt : y(t, "YaBrowser/") ? Vt : y(t, "Whale/") ? Wt : y(t, "QQBrowser/") && !/MicroMessenger/i.test(t) ? Gt : y(t, "DuckDuckGo/") || y(t, "Ddg/") ? Kt : y(t, "Claude/") ? Xt : y(t, "Codex/") ? Zt : y(t, "ChatGPT/") ? ti : y(t, "FBIOS") ? "Facebook Mobile" : y(t, "UCWEB") || y(t, "UCBrowser") ? "UC Browser" : y(t, "CriOS") ? kt : y(t, "CrMo") || y(t, Et) ? Et : y(t, _t) && y(t, wt) ? Mt : y(t, "FxiOS") ? Rt : y(t.toLowerCase(), zt.toLowerCase()) ? zt : y(t, "Brave/") ? Qt : ((t, i) => i && y(i, "Apple") || function(t) {
		return y(t, wt) && !y(t, Et) && !y(t, _t);
	}(t))(t, i) ? y(t, pt) ? jt : wt : y(t, "PaleMoon/") ? Jt : y(t, "Waterfox/") ? Yt : y(t, Ot) ? Ot : y(t, "MSIE") || y(t, "Trident/") ? xt : y(t, "Gecko") ? Ot : "");
};
var hi = {
	[Tt]: [/* @__PURE__ */ new RegExp("rv:(\\d+(\\.\\d+)?)")],
	[Pt]: [/* @__PURE__ */ new RegExp("Edg(?:e|A|iOS)?\\/(\\d+(\\.\\d+)?)")],
	[Et]: [/* @__PURE__ */ new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
	[kt]: [/* @__PURE__ */ new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
	"UC Browser": [/* @__PURE__ */ new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
	[wt]: [ei],
	[jt]: [ei],
	[Ct]: [/* @__PURE__ */ new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
	[Ot]: [/* @__PURE__ */ new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
	[Rt]: [/* @__PURE__ */ new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
	[zt]: [/* @__PURE__ */ new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
	[$t]: [/* @__PURE__ */ new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), ei],
	[Mt]: [/* @__PURE__ */ new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
	[St]: [/* @__PURE__ */ new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
	[Ht]: [/* @__PURE__ */ new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
	[qt]: [/* @__PURE__ */ new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
	[Vt]: [/* @__PURE__ */ new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
	[Wt]: [/* @__PURE__ */ new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
	[Gt]: [/* @__PURE__ */ new RegExp("M?QQBrowser\\/(\\d+(\\.\\d+)?)")],
	[Qt]: [/* @__PURE__ */ new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
	[Xt]: [si],
	[Zt]: [si],
	[ti]: [si],
	[Kt]: [/* @__PURE__ */ new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
	[Jt]: [/* @__PURE__ */ new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
	[Yt]: [/* @__PURE__ */ new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
	[ii]: [/* @__PURE__ */ new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
	[xt]: [/* @__PURE__ */ new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
	Mozilla: [/* @__PURE__ */ new RegExp("rv:(\\d+(\\.\\d+)?)")]
};
var ci = function(t, i, e, s) {
	const r = hi[ui(t, i, e, s)];
	if (R(r)) return null;
	for (let i = 0; r.length > i; i++) {
		const e = t.match(r[i]);
		if (e) return parseFloat(e[e.length - 2]);
	}
	return null;
};
var di = [
	[/* @__PURE__ */ new RegExp("Xbox; Xbox (.*?)[);]", "i"), (t) => [At, t && t[1] || ""]],
	[new RegExp(It, "i"), [It, ""]],
	[new RegExp(Ft, "i"), [Ft, ""]],
	[li, [$t, ""]],
	[new RegExp(Dt, "i"), (t, i) => {
		if (/Phone/.test(i) || /WPDesktop/.test(i)) return [Nt, ""];
		if (new RegExp(pt).test(i) && !/IEMobile\b/.test(i)) return ["Windows Mobile", ""];
		const e = /Windows NT ([0-9.]+)/i.exec(i);
		if (e && e[1]) {
			let t = ai[e[1]] || "";
			return /arm/i.test(i) && (t = "RT"), [Dt, t];
		}
		return [Dt, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (t) => t && t[3] ? ["iOS", [
		t[3],
		t[4],
		t[5] || "0"
	].join(".")] : ["iOS", ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (t) => {
		let i = "";
		return t && t.length >= 3 && (i = R(t[2]) ? t[3] : t[2]), ["watchOS", i];
	}],
	[/* @__PURE__ */ new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (t) => t && t[2] ? [_t, [
		t[2],
		t[3],
		t[4] || "0"
	].join(".")] : [_t, ""]],
	[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (t) => {
		const i = ["Mac OS X", ""];
		return t && t[1] && (i[1] = [
			t[1],
			t[2],
			t[3] || "0"
		].join(".")), i;
	}],
	[/Mac/i, ["Mac OS X", ""]],
	[/CrOS/, ["Chrome OS", ""]],
	[/Linux|debian/i, ["Linux", ""]]
];
var vi = function(t) {
	for (let i = 0; di.length > i; i++) {
		const [e, s] = di[i], n = e.exec(t), r = n && (C(s) ? s(n, t) : s);
		if (r) return r;
	}
	return ["", ""];
};
var fi = function(t) {
	return oi.test(t) ? It : ri.test(t) ? Ft : ni.test(t) ? At : new RegExp(Bt, "i").test(t) ? Bt : (/* @__PURE__ */ new RegExp("(Windows Phone|WPDesktop)", "i")).test(t) ? Nt : /iPad/.test(t) ? yt : /iPod/.test(t) ? "iPod Touch" : /iPhone/.test(t) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(t) ? bt : li.test(t) ? $t : /(kobo)\s(ereader|touch)/i.test(t) ? "Kobo" : new RegExp(Lt, "i").test(t) ? Lt : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(t) || /(kf[a-z]+)( bui|\)).+silk\//i.test(t) ? "Kindle Fire" : /(Android|ZTE)/i.test(t) ? new RegExp(pt).test(t) && !/(9138B|TB782B|Nexus [97]|pixel (c|tablet)|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(t) || /pixel[\daxl ]{1,6}/i.test(t) && !/pixel (c|tablet)/i.test(t) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(t) || /lmy47v/i.test(t) && !/QTAQZ3/i.test(t) ? _t : mt : (/* @__PURE__ */ new RegExp("(pda|Mobile)", "i")).test(t) ? "Generic mobile" : new RegExp(gt, "i").test(t) && !(/* @__PURE__ */ new RegExp("Tablet pc", "i")).test(t) ? Ut : "";
};
var pi = function(t, i) {
	var e;
	const s = fi(t);
	return s === yt || s === mt || "Kobo" === s || "Kindle Fire" === s || s === Ut ? gt : s === It || s === At || s === Ft || s === Bt ? "Console" : s === bt ? "Wearable" : s ? pt : "Android" === (null == i ? void 0 : i.userAgentDataPlatform) && (null !== (e = null == i ? void 0 : i.maxTouchPoints) && void 0 !== e ? e : 0) > 0 ? 600 > Math.min(null !== (n = null == i ? void 0 : i.screenWidth) && void 0 !== n ? n : 0, null !== (r = null == i ? void 0 : i.screenHeight) && void 0 !== r ? r : 0) / (null !== (o = null == i ? void 0 : i.devicePixelRatio) && void 0 !== o ? o : 1) ? pt : gt : "Desktop";
	var n, r, o;
};
var _i = /\bFBAV\/(\d+(?:\.\d+)*)/i;
var gi = [
	[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
	[/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
	[
		/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i,
		"Messenger",
		_i
	],
	[
		/\bFBAN\/EMA\b/i,
		"Facebook Lite",
		_i
	],
	[
		/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i,
		"Facebook",
		_i
	],
	[/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
	[/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
	[
		/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i,
		"TikTok",
		/\bapp_version\/(\d+(?:\.\d+)*)/i
	],
	[/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
	[/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
	[/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
	[/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
	[/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
	[/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
	[/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
	[
		/\bNAVER\(inapp; search;/i,
		"Naver",
		/\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i
	],
	[/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
];
var mi = "[Truncated]";
var yi = "[Unserializable]";
function bi(t) {
	let i = "";
	for (let e = 0; t.length > e; e++) {
		const s = t.charCodeAt(e);
		if (55296 > s || s > 56319) i += 56320 > s || s > 57343 ? t[e] : "�";
		else {
			const s = t.charCodeAt(e + 1);
			56320 > s || s > 57343 ? i += "�" : (i += t[e] + t[e + 1], e++);
		}
	}
	return i;
}
function wi(t, i) {
	if (!i) return t;
	let e = [];
	try {
		e = Object.keys(i);
	} catch (t) {
		e = [];
	}
	for (const s of e) {
		let e;
		try {
			e = i[s];
		} catch (t) {
			e = yi;
		}
		Object.defineProperty(t, s, {
			value: e,
			enumerable: !0,
			writable: !0,
			configurable: !0
		});
	}
	return t;
}
var $i = 3e5;
var Si = class {
	record(t) {
		if ("too-large" === t.kind) return;
		if ("retry-later" !== t.kind) return void this.reset();
		if (!t.retryAfterMs) return;
		const i = this.isOpen(), e = Date.now(), s = Math.min(t.retryAfterMs, $i);
		if (!i) return this.W = e, void (this.V = e + s);
		this.V = Math.max(this.V, Math.min(e + s, this.W + $i));
	}
	remainingMs() {
		const t = Date.now();
		if (this.W - 5e3 > t) return this.reset(), 0;
		const i = Math.min($i, Math.max(0, this.V - t));
		return 0 === i && this.reset(), i;
	}
	isOpen() {
		return this.remainingMs() > 0;
	}
	reset() {
		this.V = 0, this.W = 0;
	}
	constructor() {
		this.V = 0, this.W = 0;
	}
};
var Ei = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function ki(t, i) {
	return "string" == typeof (e = t) && Ei.test(e) ? t : i();
	var e;
}
function xi(t, i) {
	const e = new Error(i);
	try {
		Object.defineProperty(e, "name", {
			value: t,
			writable: !0,
			enumerable: !0,
			configurable: !0
		});
	} catch (t) {}
	return e;
}
function Ti(t) {
	return t ? t.split("#")[0] : t;
}
function Ci(t, i) {
	const e = setTimeout(t, i);
	return null != e && e.unref && e?.unref(), e;
}
function Pi(t, i, e) {
	return Oi.apply(this, arguments);
}
function Oi() {
	return (Oi = Y(function* (t, i, e) {
		let s;
		try {
			return yield Promise.race([t, new Promise((t, n) => {
				s = Ci(() => {
					try {
						e?.(), t();
					} catch (t) {
						n(t);
					}
				}, i);
			})]);
		} finally {
			clearTimeout(s);
		}
	})).apply(this, arguments);
}
function Ri(t) {
	return Ri = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
		return typeof t;
	} : function(t) {
		return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
	}, Ri(t);
}
function Ii(t, i, e) {
	return (i = function(t) {
		var i = function(t) {
			if ("object" != Ri(t) || !t) return t;
			var i = t[Symbol.toPrimitive];
			if (void 0 !== i) {
				var e = i.call(t, "string");
				if ("object" != Ri(e)) return e;
				throw new TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(t);
		}(t);
		return "symbol" == Ri(i) ? i : i + "";
	}(i)) in t ? Object.defineProperty(t, i, {
		value: e,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : t[i] = e, t;
}
function Fi(t, i) {
	var e = Object.keys(t);
	if (Object.getOwnPropertySymbols) {
		var s = Object.getOwnPropertySymbols(t);
		i && (s = s.filter(function(i) {
			return Object.getOwnPropertyDescriptor(t, i).enumerable;
		})), e.push.apply(e, s);
	}
	return e;
}
function Ai(t) {
	for (var i = 1; arguments.length > i; i++) {
		var e = null != arguments[i] ? arguments[i] : {};
		i % 2 ? Fi(Object(e), !0).forEach(function(i) {
			Ii(t, i, e[i]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : Fi(Object(e)).forEach(function(i) {
			Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(e, i));
		});
	}
	return t;
}
var Mi;
var ji;
var Di;
var Ni;
function Li(t) {
	var i;
	const e = globalThis._posthogChunkIds, s = globalThis._debugIds;
	if (!e && !s) return;
	const n = e ? Object.keys(e) : [], r = s ? Object.keys(s) : [];
	if (Ni && Bi(e, n, ji) && Bi(s, r, Di)) return Ni;
	ji = e ? Ai({}, e) : void 0, Di = s ? Ai({}, s) : void 0, Ni = {}, null !== (i = Mi) && void 0 !== i || (Mi = {});
	const o = (i, e) => {
		for (const n of i) {
			const i = e[n];
			if (!i) continue;
			const r = null == Mi ? void 0 : Mi[n];
			if (r) {
				Ni[r] = i;
				continue;
			}
			const o = t(n);
			for (let t = o.length - 1; t >= 0; t--) {
				var s;
				const e = null == (s = o[t]) ? void 0 : s.filename;
				if (e) {
					Ni[e] = i, Mi[n] = e;
					break;
				}
			}
		}
	};
	return s && o(r, s), e && o(n, e), Ni;
}
function Bi(t, i, e) {
	return t && e ? i.length === Object.keys(e).length && i.every((i) => t[i] === e[i]) : t === e;
}
var Ui = class {
	constructor(t, i, e = []) {
		this.coercers = t, this.stackParser = i, this.modifiers = e;
	}
	buildFromUnknown(t, i = {}) {
		const e = i && i.mechanism || {
			handled: !0,
			type: "generic"
		}, s = this.buildCoercingContext(e, i, 0).apply(t), n = this.buildParsingContext(i), r = this.parseStacktrace(s, n);
		return {
			$exception_list: this.convertToExceptionList(r, e),
			$exception_level: "error"
		};
	}
	modifyFrames(t) {
		var i = this;
		return Y(function* () {
			for (const e of t) e.stacktrace && e.stacktrace.frames && T(e.stacktrace.frames) && (e.stacktrace.frames = yield i.applyModifiers(e.stacktrace.frames));
			return t;
		})();
	}
	coerceFallback(t) {
		var i;
		return {
			type: "Error",
			value: "Unknown error",
			stack: null == (i = t.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		};
	}
	parseStacktrace(t, i) {
		var e;
		let s, n;
		if (null != t.cause && (s = this.parseStacktrace(t.cause, i)), "" != t.stack && null != t.stack) try {
			n = this.applyChunkIds(this.stackParser(function(t) {
				var i;
				const e = null !== (i = t.stack) && void 0 !== i ? i : "", s = `${t.type}: ${t.value}`;
				return !t.synthetic && t.value.includes("\n") && e.startsWith(s) ? e.slice(s.length) : e;
			}(t), t.synthetic ? i.skipFirstLines : 0), i.chunkIdMap);
		} catch (t) {}
		return Ai(Ai({}, t), {}, {
			cause: s,
			stack: n,
			errors: null == (e = t.errors) ? void 0 : e.map((t) => this.parseStacktrace(t, i))
		});
	}
	applyChunkIds(t, i) {
		return t.map((t) => (t.filename && i && (t.chunk_id = i[t.filename]), t));
	}
	applyCoercers(t, i) {
		for (const e of this.coercers) if (e.match(t)) return e.coerce(t, i);
		return this.coerceFallback(i);
	}
	applyModifiers(t) {
		var i = this;
		return Y(function* () {
			let e = t;
			for (const t of i.modifiers) e = yield t(e);
			return e;
		})();
	}
	convertToExceptionList(t, i) {
		const e = [], s = (t, n, r) => {
			var o;
			const l = e.length, a = void 0 === n ? Ai(Ai({ type: "string" == typeof i.type && i.type.length > 0 ? i.type : "generic" }, "boolean" == typeof i.handled ? { handled: i.handled } : void 0 === i.handled ? { handled: !0 } : {}), {}, {
				synthetic: "boolean" == typeof i.synthetic ? i.synthetic : t.synthetic,
				exception_id: l
			}) : {
				type: "chained",
				source: r,
				synthetic: t.synthetic,
				exception_id: l,
				parent_id: n
			}, u = {
				type: t.type,
				value: t.value,
				mechanism: a
			};
			t.stack && (u.stacktrace = {
				type: "raw",
				frames: t.stack
			}), e.push(u), t.cause && s(t.cause, l, "cause");
			for (const i of null !== (o = t.errors) && void 0 !== o ? o : []) s(i, l, "member");
		};
		return s(t), e;
	}
	buildParsingContext(t) {
		var i;
		return {
			chunkIdMap: Li(this.stackParser),
			skipFirstLines: null !== (i = t.skipFirstLines) && void 0 !== i ? i : 1
		};
	}
	getAggregateErrors(t) {
		try {
			if (H(t)) {
				let e = Object.getPrototypeOf(t);
				for (let s = 0; e && 100 > s; s++) {
					var i;
					const s = null == (i = Object.getOwnPropertyDescriptor(e, "constructor")) ? void 0 : i.value;
					if ("function" == typeof s && "AggregateError" === s.name) {
						const i = t.errors;
						return T(i) ? i : void 0;
					}
					e = Object.getPrototypeOf(e);
				}
			}
		} catch (t) {}
	}
	buildCoercingContext(t, i, e = 0) {
		let s = 0, n = 0, r = !1;
		const o = /* @__PURE__ */ new Set(), l = [], a = {}, u = (t, i, e = 0) => {
			const u = h(i, e), c = u.apply;
			if (u.apply = (i) => {
				l.push(t);
				try {
					return c(i);
				} finally {
					l.pop();
				}
			}, e > 4 || e > 0 && -1 !== l.indexOf(t)) return this.coerceFallback(u);
			const d = "object" == typeof t && null !== t || "function" == typeof t;
			if (0 === e && s >= 50 || d && o.has(t)) return;
			d && o.add(t), 0 === e && s++;
			const v = this.getAggregateErrors(t);
			let f, p;
			r || (r = !!v);
			try {
				if (f = this.applyCoercers(t, u), !f) throw a;
			} catch (t) {
				if (t === a) return void (0 === e && s--);
				if (!r) throw t;
				f = this.coerceFallback(u);
			}
			if (!v || s >= 50) return f;
			try {
				p = v.length;
			} catch (t) {
				return f;
			}
			if (!Number.isInteger(p) || 0 > p || p > 4294967295) return f;
			const _ = [];
			for (let t = 0; 50 > s && 1e3 > n && p > t; t++) {
				let e;
				n++;
				try {
					e = u.next(v[t]);
				} catch (t) {
					s++, e = this.coerceFallback(h(i + 1));
				}
				e && _.push(e);
			}
			return Ai(Ai({}, f), {}, { errors: _ });
		}, h = (e, s = 0) => Ai(Ai({}, i), {}, {
			syntheticException: 0 == e ? i.syntheticException : void 0,
			mechanism: 0 == e ? t : {},
			apply(t) {
				const i = u(t, e, s + 1);
				if (!i) throw a;
				return i;
			},
			next: (t) => u(t, e + 1)
		}), c = h(e);
		return Ai(Ai({}, c), {}, { apply: (t) => {
			var i;
			return null !== (i = u(t, e)) && void 0 !== i ? i : this.coerceFallback(c);
		} });
	}
};
var zi = /^([a-z][a-z0-9.+-]+):/i;
var Hi = [
	"http",
	"https",
	"file",
	"blob",
	"app",
	"capacitor",
	"ionic",
	"webpack",
	"webpack-internal",
	"ng"
];
function qi(t) {
	if (!t || "<anonymous>" === t) return !1;
	const i = zi.exec(t);
	return !i || Hi.includes(i[1].toLowerCase());
}
function Vi(t, i, e, s, n) {
	const r = {
		platform: t,
		filename: i,
		function: "<anonymous>" === e ? "?" : e,
		in_app: qi(i)
	};
	return R(s) || (r.lineno = s), R(n) || (r.colno = n), r;
}
var Wi = (t, i) => {
	const e = -1 !== t.indexOf("safari-extension"), s = -1 !== t.indexOf("safari-web-extension");
	return e || s ? [-1 !== t.indexOf("@") ? t.split("@")[0] : "?", e ? `safari-extension:${i}` : `safari-web-extension:${i}`] : [t, i];
};
var Gi = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
var Ki = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var Ji = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var Yi = (t, i) => {
	const e = Gi.exec(t);
	if (e) {
		const [, t, s, n] = e;
		return Vi(i, t, "?", +s, +n);
	}
	const s = Ki.exec(t);
	if (s) {
		if (s[2] && 0 === s[2].indexOf("eval")) {
			const t = Ji.exec(s[2]);
			t && (s[2] = t[1], s[3] = t[2], s[4] = t[3]);
		}
		const [t, e] = Wi(s[1] || "?", s[2]);
		return Vi(i, e, t, s[3] ? +s[3] : void 0, s[4] ? +s[4] : void 0);
	}
};
var Qi = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var Xi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var Zi = (t, i) => {
	const e = Qi.exec(t);
	if (e) {
		if (e[3] && e[3].indexOf(" > eval") > -1) {
			const t = Xi.exec(e[3]);
			t && (e[1] = e[1] || "eval", e[3] = t[1], e[4] = t[2], e[5] = "");
		}
		let t = e[3], s = e[1] || "?";
		return [s, t] = Wi(s, t), Vi(i, t, s, e[4] ? +e[4] : void 0, e[5] ? +e[5] : void 0);
	}
};
var te = /\(error: (.*)\)/;
function ie(t, i) {
	return t.filename === i.filename && t.function === i.function && t.module === i.module && t.lineno === i.lineno && t.colno === i.colno;
}
function ee(t) {
	for (let i = 1; 10 >= i; i++) {
		const e = t.length - 2 * i;
		if (0 > e) break;
		let s = !0;
		for (let n = 0; i > n; n++) if (!ie(t[e + n], t[e + i + n])) {
			s = !1;
			break;
		}
		if (s) {
			for (let s = 0; i > s; s++) t[e + s] = t[e + i + s];
			return t.length = e + i, {
				start: e,
				length: i
			};
		}
	}
}
function se(t, i) {
	const e = i.start + i.length, s = re(t, i);
	s && t.splice(e + s === t.length ? e : i.start, s);
}
function ne(t, i) {
	let e = i.start;
	for (; e > 0 && ie(t[e - 1], t[e - 1 + i.length]);) e--;
	return i.start - e;
}
function re(t, i) {
	const e = i.start + i.length;
	let s = e;
	for (; t.length > s && ie(t[s], t[s - i.length]);) s++;
	return s - e;
}
function oe(t, i) {
	const e = i[0];
	let s = t.length - (e ? ne(t, e) : 0);
	for (const e of i) s -= re(t, e);
	return s;
}
function le(t, i, e) {
	for (let s = 0; t.length > s; s++) {
		const n = t[(i + s) % t.length], r = t[(e + s) % t.length];
		if (n !== r) return r > n;
	}
	return !1;
}
var ae = class {
	match(t) {
		return this.isDOMException(t) || this.isDOMError(t);
	}
	coerce(t, i) {
		const e = I(t.stack);
		return {
			type: this.getType(t),
			value: this.getValue(t),
			stack: e ? t.stack : void 0,
			cause: t.cause ? i.next(t.cause) : void 0,
			synthetic: !1
		};
	}
	getType(t) {
		return this.isDOMError(t) ? "DOMError" : "DOMException";
	}
	getValue(t) {
		const i = t.name || (this.isDOMError(t) ? "DOMError" : "DOMException");
		return t.message ? `${i}: ${t.message}` : i;
	}
	isDOMException(t) {
		return z(t, "DOMException");
	}
	isDOMError(t) {
		return z(t, "DOMError");
	}
};
var ue = class {
	match(t) {
		return H(t);
	}
	coerce(t, i) {
		var e;
		const s = this.getStack(t), n = void 0 === s ? null == (e = i.syntheticException) ? void 0 : e.stack : void 0, r = !!n;
		return {
			type: this.getType(t),
			value: this.getMessage(t, i),
			stack: null != s ? s : n,
			cause: t.cause ? i.next(t.cause) : void 0,
			synthetic: r
		};
	}
	getType(t) {
		return t.name || t.constructor.name;
	}
	getMessage(t, i) {
		const e = t.message;
		return String(e.error && "string" == typeof e.error.message ? e.error.message : e);
	}
	getStack(t) {
		try {
			const i = t.stacktrace;
			if ("string" == typeof i && i.length > 0) return i;
			const e = t.stack;
			return "string" == typeof e && e.length > 0 ? e : void 0;
		} catch (t) {
			return;
		}
	}
};
var he = class {
	match(t) {
		return !!z(t, "ErrorEvent") && (null != t.error || this.cs(t));
	}
	coerce(t, i) {
		var e;
		if (null != t.error) return i.apply(t.error);
		const s = i.apply(t.message);
		return Ai(Ai({}, s), {}, {
			stack: null !== (e = this.hs(t)) && void 0 !== e ? e : s.stack,
			synthetic: !0
		});
	}
	cs(t) {
		return I(t.message) && t.message.length > 0;
	}
	hs(t) {
		var i, e;
		const s = t, n = null !== (i = s.lineno) && void 0 !== i ? i : 0, r = null !== (e = s.colno) && void 0 !== e ? e : 0;
		if (I(s.filename) && 0 !== s.filename.length && 0 !== n) return `Error\n    at ${s.filename}:${n}:${r}`;
	}
};
var ce = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
var de = class {
	match(t) {
		return "string" == typeof t;
	}
	coerce(t, i) {
		var e;
		const [s, n] = this.getInfos(t);
		return {
			type: null != s ? s : "Error",
			value: null != n ? n : t,
			stack: null == (e = i.syntheticException) ? void 0 : e.stack,
			synthetic: !0
		};
	}
	getInfos(t) {
		let i = "Error", e = t;
		const s = t.match(ce);
		return s && (i = s[1], e = s[2]), [i, e];
	}
};
var ve = [
	"fatal",
	"error",
	"warning",
	"log",
	"info",
	"debug"
];
function fe(t, i = 40) {
	const e = Object.keys(t);
	if (e.sort(), !e.length) return "[object has no keys]";
	let s = "";
	for (const t of e) {
		const e = s ? `${s}, ${t}` : t;
		if (e.length > i) break;
		s = e;
	}
	return s;
}
var pe = class {
	match(t) {
		return "object" == typeof t && null !== t;
	}
	coerce(t, i) {
		var e, s;
		const n = this.getErrorPropertyFromObject(t);
		return n ? i.apply(n) : {
			type: this.getType(t),
			value: this.getValue(t),
			stack: null !== (e = this.getStack(t)) && void 0 !== e ? e : null == (s = i.syntheticException) ? void 0 : s.stack,
			level: this.isSeverityLevel(t.level) ? t.level : "error",
			synthetic: !0
		};
	}
	getType(t) {
		if (q(t)) return t.constructor.name;
		const i = "name" in t ? t.name : void 0;
		return I(i) && !F(i) ? i : "Error";
	}
	getValue(t) {
		if ("name" in t && "string" == typeof t.name) {
			let i = `'${t.name}' captured as exception`;
			return "message" in t && "string" == typeof t.message && (i += ` with message: '${t.message}'`), i;
		}
		if ("message" in t && "string" == typeof t.message) return t.message;
		const i = this.getObjectClassName(t);
		return `${i && "Object" !== i ? `'${i}'` : "Object"} captured as exception with keys: ${fe(t)}`;
	}
	isSeverityLevel(t) {
		return I(t) && !F(t) && ve.indexOf(t) >= 0;
	}
	getStack(t) {
		try {
			return I(t.stacktrace) && t.stacktrace.length > 0 ? t.stacktrace : I(t.stack) && t.stack.length > 0 ? t.stack : void 0;
		} catch (t) {
			return;
		}
	}
	getErrorPropertyFromObject(t) {
		for (const i in t) if ({}.hasOwnProperty.call(t, i)) {
			const e = t[i];
			if (H(e)) return e;
		}
	}
	getObjectClassName(t) {
		try {
			const i = Object.getPrototypeOf(t);
			return i ? i.constructor.name : void 0;
		} catch (t) {
			return;
		}
	}
};
var _e = class {
	match(t) {
		return q(t);
	}
	coerce(t, i) {
		var e;
		const s = t.constructor.name;
		return {
			type: s,
			value: `${s} captured as exception with keys: ${fe(t)}`,
			stack: null == (e = i.syntheticException) ? void 0 : e.stack,
			synthetic: !0
		};
	}
};
var ge = class {
	match(t) {
		return U(t);
	}
	coerce(t, i) {
		var e;
		return {
			type: "Error",
			value: `Primitive value captured as exception: ${String(t)}`,
			stack: null == (e = i.syntheticException) ? void 0 : e.stack,
			synthetic: !0
		};
	}
};
var me = class {
	match(t) {
		return z(t, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(t);
	}
	isCustomEventWrappingRejection(t) {
		if (!q(t)) return !1;
		try {
			const i = t.detail;
			return null != i && "object" == typeof i && "reason" in i;
		} catch (t) {
			return !1;
		}
	}
	coerce(t, i) {
		var e;
		const s = this.getUnhandledRejectionReason(t);
		return U(s) ? {
			type: "UnhandledRejection",
			value: `Non-Error promise rejection captured with value: ${String(s)}`,
			stack: null == (e = i.syntheticException) ? void 0 : e.stack,
			synthetic: !0
		} : i.apply(s);
	}
	getUnhandledRejectionReason(t) {
		try {
			if ("reason" in t) return t.reason;
			if ("detail" in t && null != t.detail && "object" == typeof t.detail && "reason" in t.detail) return t.detail.reason;
		} catch (t) {}
		return t;
	}
};
var ye = "$message";
var be = "$timestamp";
var we = /* @__PURE__ */ new Set([ye, be]);
var $e = {
	enabled: !0,
	max_bytes: 32768
};
function Se(t) {
	var i;
	return t ? {
		enabled: null !== (i = t.enabled) && void 0 !== i ? i : $e.enabled,
		max_bytes: ke(t.max_bytes, $e.max_bytes)
	} : Ai({}, $e);
}
var Ee = class {
	constructor(t) {
		this.tl = [], this.el = 0, this.Y = Se(t);
	}
	setConfig(t) {
		this.Y = Se(t), this.il();
	}
	add(t) {
		const i = function(t) {
			let i;
			try {
				i = S(t);
			} catch (t) {
				return;
			}
			try {
				const t = JSON.parse(i);
				if (!P(t)) return;
				const e = t, s = e[ye], n = e[be];
				if (!I(s) || 0 === s.trim().length) return;
				if (!I(n) && !j(n)) return;
				return {
					step: e,
					json: i
				};
			} catch (t) {
				return;
			}
		}(t);
		if (!i) return;
		const e = function(t) {
			if ("u" > typeof TextEncoder) return new TextEncoder().encode(t).length;
			const i = encodeURIComponent(t);
			let e = 0;
			for (let t = 0; i.length > t; t++) "%" === i[t] ? (e += 1, t += 2) : e += 1;
			return e;
		}(i.json);
		e > this.Y.max_bytes || (this.tl.push({
			step: i.step,
			bytes: e
		}), this.el += e, this.il());
	}
	getAttachable() {
		return this.tl.map((t) => t.step);
	}
	clear() {
		this.tl = [], this.el = 0;
	}
	clearThrough(t) {
		const i = this.tl.findIndex((i) => i.step === t);
		if (-1 !== i) {
			for (let t = 0; i >= t; t++) this.el -= this.tl[t].bytes;
			this.tl.splice(0, i + 1);
		}
	}
	size() {
		return this.tl.length;
	}
	il() {
		for (; this.el > this.Y.max_bytes && this.tl.length > 0;) {
			const t = this.tl.shift();
			t && (this.el -= t.bytes);
		}
	}
};
function ke(t, i) {
	if (!j(t) || 1 / 0 === t || -1 / 0 === t) return i;
	const e = Math.floor(t);
	return 0 > e ? i : e;
}
var xe = (t) => {
	if ("string" != typeof t) return t;
	try {
		return JSON.parse(t);
	} catch (i) {
		return t;
	}
};
function Te(t) {
	return "string" == typeof t || t;
}
function Ce(t) {
	return "string" == typeof t ? t : void 0;
}
var Pe = [
	"$feature_flag",
	"$feature_flag_response",
	"$feature_flag_has_experiment",
	"$feature_flag_id",
	"$feature_flag_version",
	"$feature_flag_reason",
	"$feature_flag_request_id",
	"$feature_flag_evaluated_at",
	"$feature_flag_error",
	"locally_evaluated",
	"$groups",
	"$process_person_profile",
	"$geoip_disable",
	"$ip",
	"$cookieless_mode",
	"$raw_user_agent",
	"$host",
	"$timezone",
	"$cookieless_extra",
	"$referring_domain",
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	"gclid",
	"gclsrc",
	"dclid",
	"gbraid",
	"wbraid",
	"fbclid",
	"msclkid",
	"twclid",
	"li_fat_id",
	"igshid",
	"ttclid",
	"rdt_cid",
	"epik",
	"qclid",
	"sccid",
	"oppref",
	"bfcid",
	"irclid",
	"_kx",
	"$session_id",
	"$window_id",
	"$lib",
	"$lib_version",
	"$device_id",
	"$is_server",
	"$release_id"
];
var Oe = [
	"$current_url",
	"$browser",
	"$browser_version",
	"$os",
	"$os_name",
	"$os_version",
	"$device_type",
	"$viewport_width",
	"$viewport_height"
];
var Re = (t) => {
	if (!Array.isArray(t)) return [];
	const i = [];
	for (let e = 0; t.length > e; e++) {
		if ("string" != typeof t[e]) return [];
		i.push(t[e]);
	}
	return i;
};
var Ie = "NativeGzipValidationError";
var Fe = (t) => t.length >= 2 && 31 === t[0] && 139 === t[1];
var Ae = (t, i) => t === _.GZipJS || i === _.GZipJS || "gzip" === i;
var Me = (t) => !(!t || "object" != typeof t) && "NotReadableError" === ("name" in t ? String(t.name) : "");
var je;
var De = (t) => {
	throw xi(Ie, `Native gzip produced invalid output: ${t}`);
};
var Ne = 0;
var Le = !1;
var Be = (Ue = Y(function* (t, i) {
	18 > t.size && De("too-short");
	const e = new Uint8Array(yield t.slice(0, 10).arrayBuffer());
	Fe(e) && 8 === e[2] || De("invalid-header");
	const s = new DataView(yield t.slice(t.size - 8).arrayBuffer()), n = i.length >>> 0;
	s.getUint32(4, !0) !== n && De("invalid-size"), (Le || 3 > Ne) && (s.getUint32(0, !0) !== ((t) => {
		const i = (() => {
			if (je) return je;
			je = [];
			for (let t = 0; 256 > t; t++) {
				let i = t;
				for (let t = 0; 8 > t; t++) i = 1 & i ? 3988292384 ^ i >>> 1 : i >>> 1;
				je[t] = i >>> 0;
			}
			return je;
		})();
		let e = 4294967295;
		for (let s = 0; t.length > s; s++) e = i[255 & (e ^ t[s])] ^ e >>> 8;
		return (4294967295 ^ e) >>> 0;
	})(i) && (Le = !0, De("invalid-crc")), Ne++);
}), function(t, i) {
	return Ue.apply(this, arguments);
});
var Ue;
function ze() {
	return ze = Y(function* (t, i = !0, e) {
		try {
			const i = new TextEncoder().encode(t), e = new globalThis.CompressionStream("gzip"), r = e.writable.getWriter(), o = (n = Y(function* () {
				for (let t = 0; i.length > t; t += 65536) yield r.write(i.subarray(t, t + 65536));
				yield r.close();
			}), function() {
				return n.apply(this, arguments);
			})().catch((s = Y(function* (t) {
				try {
					yield r.abort(t);
				} catch (t) {}
				throw t;
			}), function(t) {
				return s.apply(this, arguments);
			})), l = new Response(e.readable).blob(), [a] = yield Promise.all([l, o]);
			return yield Be(a, i), a;
		} catch (t) {
			if (null == e ? void 0 : e.rethrow) throw t;
			return i && console.error("Failed to gzip compress data", t), null;
		}
		var s, n;
	}), ze.apply(this, arguments);
}
var He = {}.propertyIsEnumerable;
function qe(t, i) {
	try {
		return Ge(t, i, {
			ancestors: /* @__PURE__ */ new WeakSet(),
			remainingNodes: 1e4
		}, 0);
	} catch (t) {
		return [];
	}
}
function Ve(t, i, e, s) {
	if (0 >= e.remainingNodes) return { stringValue: mi };
	if (e.remainingNodes--, N(t)) return { boolValue: t };
	if ("bigint" == typeof t) return function(t, i) {
		const e = t.toString(), s = BigInt("9223372036854775808");
		return t >= s || -s > t ? (i?.debug(`Attribute ${e} is outside the int64 range; encoding it as a string`), { stringValue: e }) : { intValue: e };
	}(t, i);
	if ("number" == typeof t) {
		if (!Number.isFinite(t)) return { stringValue: String(t) };
		if (Number.isInteger(t)) {
			if (Number.isSafeInteger(t)) return { intValue: String(t) };
			if (typeof BigInt > "u") return { stringValue: String(t) };
			const e = BigInt(t).toString();
			return t >= 0x8000000000000000 || -0x8000000000000000 > t ? (i?.debug(`Attribute ${e} is outside the int64 range; encoding it as a string`), { stringValue: e }) : { intValue: e };
		}
		return { doubleValue: t };
	}
	if ("string" == typeof t) return { stringValue: bi(t) };
	if ("function" == typeof t) return { stringValue: "[Function]" };
	if ("symbol" == typeof t) return { stringValue: String(t) };
	if ("object" == typeof t && null !== t) {
		if (e.ancestors.has(t)) return { stringValue: "[Circular]" };
		if (s >= 20) return { stringValue: mi };
		if (t instanceof Date) {
			const i = t.getTime(), e = Number.isFinite(i) ? t.toISOString() : String(t);
			return { stringValue: "string" == typeof e ? bi(e) : String(e) };
		}
		e.ancestors.add(t);
		try {
			try {
				const n = t.toJSON;
				if ("function" == typeof n) return Ve(n.call(t), i, e, s + 1);
			} catch (t) {}
			return T(t) ? { arrayValue: { values: We(t, i, e, s + 1) } } : { kvlistValue: { values: Ge(t, i, e, s + 1) } };
		} finally {
			e.ancestors.delete(t);
		}
	}
	return { stringValue: bi(String(t)) };
}
function We(t, i, e, s) {
	const n = [], r = Math.min(t.length, 1e3);
	let o = 0;
	for (; r > o && e.remainingNodes > 0; o++) try {
		const r = o in t ? t[o] : void 0;
		if (M(r)) continue;
		n.push(Ve(r, i, e, s));
	} catch (t) {
		n.push({ stringValue: yi });
	}
	return t.length > o && n.push({ stringValue: mi }), n;
}
function Ge(t, i, e, s) {
	const n = [];
	for (const r in t) if (He.call(t, r)) {
		if (!r) {
			i?.debug("Dropping an attribute with an empty key");
			continue;
		}
		if (n.length >= 1e3 || 0 >= e.remainingNodes) {
			i?.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
			break;
		}
		try {
			const o = t[r];
			if (A(o) || R(o)) continue;
			n.push({
				key: bi(r),
				value: Ve(o, i, e, s)
			});
		} catch (t) {
			n.push({
				key: bi(r),
				value: { stringValue: yi }
			});
		}
	}
	return n;
}
var Ke = [
	"service.name",
	"deployment.environment",
	"service.version",
	"telemetry.sdk.name",
	"telemetry.sdk.version"
];
function Je(t, i) {
	const e = wi({}, t), s = {};
	for (const t of Ke) ({}).hasOwnProperty.call(e, t) && (s[t] = e[t], delete e[t]);
	return [...qe(e, i), ...qe(s, i)];
}
var Ye = {
	darwin: "macOS",
	win32: "Windows",
	cygwin: "Windows",
	linux: "Linux",
	android: "Android",
	freebsd: "FreeBSD",
	openbsd: "OpenBSD",
	netbsd: "NetBSD",
	sunos: "SunOS",
	aix: "AIX",
	haiku: "Haiku",
	"Mac OS X": "macOS"
};
var Qe = {
	text: "INFO",
	number: 9
};
var Xe = {
	trace: {
		text: "TRACE",
		number: 1
	},
	debug: {
		text: "DEBUG",
		number: 5
	},
	info: Qe,
	warn: {
		text: "WARN",
		number: 13
	},
	error: {
		text: "ERROR",
		number: 17
	},
	fatal: {
		text: "FATAL",
		number: 21
	}
};
function Ze(t) {
	try {
		return bi(String(t));
	} catch (t) {
		return yi;
	}
}
function ts(t, i, e, s) {
	const { text: r, number: o } = Xe[t.level || "info"] || Qe, l = function(t = Date.now()) {
		return String(t) + "000000";
	}(j(s) ? s : void 0), a = {};
	i.distinctId && (a.posthogDistinctId = i.distinctId), i.sessionId && (a.sessionId = i.sessionId), i.windowId && (a["window.id"] = i.windowId), M(i.sessionStartTimestamp) || (a.sessionStartTimestamp = String(i.sessionStartTimestamp)), M(i.lastActivityTimestamp) || (a.lastActivityTimestamp = String(i.lastActivityTimestamp)), i.currentUrl && (a["url.full"] = i.currentUrl), i.screenName && (a["screen.name"] = i.screenName), i.appState && (a["app.state"] = i.appState), i.activeFeatureFlags && i.activeFeatureFlags.length > 0 && (a.feature_flags = i.activeFeatureFlags);
	const u = Ai({}, a), h = t.attributes;
	if (h) {
		let t = [];
		try {
			t = Object.keys(h);
		} catch (i) {
			t = [];
		}
		for (const i of t) {
			let t;
			try {
				t = h[i];
			} catch (i) {
				t = yi;
			}
			Object.defineProperty(u, i, {
				value: t,
				enumerable: !0,
				writable: !0,
				configurable: !0
			});
		}
	}
	const c = {
		timeUnixNano: l,
		observedTimeUnixNano: l,
		severityNumber: o,
		severityText: r,
		body: { stringValue: Ze(t.body) },
		attributes: qe(u, e)
	};
	return t.trace_id && (c.traceId = t.trace_id), t.span_id && (c.spanId = t.span_id), R(t.trace_flags) || (c.flags = t.trace_flags), c;
}
function is(t, i, e) {
	return function(t, i, e) {
		return Ai(Ai(Ai(Ai({}, wi({}, t.resourceAttributes)), {}, { "service.name": t.serviceName || "unknown_service" }, t.environment && { "deployment.environment": t.environment }), t.serviceVersion && { "service.version": t.serviceVersion }), {}, {
			"telemetry.sdk.name": i,
			"telemetry.sdk.version": e
		});
	}(t, i, e);
}
function es(t, i, e, s) {
	return { resourceLogs: [{
		resource: { attributes: Je(i) },
		scopeLogs: [{
			scope: {
				name: e,
				version: s
			},
			logRecords: t
		}]
	}] };
}
var ss = class {
	constructor(t) {
		this.G = t, this.Z = 0;
	}
	get pending() {
		return !!this.J;
	}
	arm(t) {
		this.clear(), this.Z = Date.now() + t, this.J = Ci(() => {
			this.J = void 0, this.G();
		}, t);
	}
	armNoEarlierThan(t) {
		this.J && Date.now() + t <= this.Z || this.arm(t);
	}
	clear() {
		this.J && (clearTimeout(this.J), this.J = void 0);
	}
};
var ns = "logs_queue";
var rs = class {
	constructor(t, i, e, s, n, r = () => Promise.resolve(), o, l = () => !1) {
		var a;
		this._instance = t, this.Y = i, this.R = e, this.nl = s, this.sl = n, this.rl = r, this.ll = o, this.al = l, this.X = new ss(() => this.ul()), this.tt = null, this.cl = 0, this.hl = 0, this.dl = null, this.ct = new Si(), this.ht = 0, this.dt = 1, this.fl = 0, this.vl = 0, this.pl = !1, this.gl = i.maxBufferSize, this.ml = Math.max(null !== (a = i.maxQueueSize) && void 0 !== a ? a : i.maxBufferSize, i.maxBufferSize), this.yl = i.flushIntervalMs, this.bl = i.maxBatchRecordsPerPost, this._l = i.rateCapWindowMs, this.wl = i.maxLogsPerInterval;
	}
	clearQueue() {
		this.hl++, this._instance.setPersistedProperty(ns, []);
	}
	get bt() {
		var t, i;
		return null !== (t = null == (i = this._instance.getPersistedProperty(ns)) ? void 0 : i.length) && void 0 !== t ? t : 0;
	}
	get throttled() {
		return this.ct.isOpen();
	}
	reset() {
		this.X.clear(), this.fl = 0, this.vl = 0, this.pl = !1, this.ht = 0, this.dt = 1, this.ct.reset(), this.bl = this.Y.maxBatchRecordsPerPost;
	}
	onReconnect() {
		this.ht = 0, this.dt = 1, this.ct.isOpen() ? this.kl() && this.At() : this.ul();
	}
	captureLog(t, i) {
		var e;
		if (this._instance.isDisabled) return;
		if (this._instance.optedOut) return;
		if (!(null == t ? void 0 : t.body)) return;
		const s = this.xt(t);
		if (null === s) return;
		if (!s.body) return void this.R.info("Log was rejected in beforeSend function");
		if (!this.Sl()) return;
		const n = { record: ts(s, null !== (e = null == i ? void 0 : i.context) && void 0 !== e ? e : this.nl(), this.R, null == i ? void 0 : i.occurredAtMs) };
		this.sl(() => this.xl(n));
	}
	xt(t) {
		const i = this.Y.beforeSend;
		if (!i) return t;
		const e = T(i) ? i : [i];
		let s = t;
		for (const t of e) try {
			const i = t(s);
			if (!i) return this.R.info("Log was rejected in beforeSend function"), null;
			s = i;
		} catch (t) {
			return this.R.error("Error in beforeSend function for log:", t), null;
		}
		return s;
	}
	Sl() {
		if (void 0 === this.wl) return !0;
		const t = Date.now(), i = t - this.fl;
		return this._l > i && i >= 0 || (this.fl = t, this.vl = 0, this.pl = !1), this.wl > this.vl ? (this.vl++, !0) : (this.pl || (this.R.warn(`captureLog dropping logs: exceeded ${this.wl} logs per ${this._l}ms`), this.pl = !0), !1);
	}
	flush() {
		var t = this;
		return Y(function* () {
			if (!t._instance.isDisabled) return t.tt || (t.tt = t.$l().finally(() => {
				t.tt = null;
			})), t.tt;
		})();
	}
	$l() {
		var t = this;
		return Y(function* () {
			var i;
			if (t.X.clear(), t.Cl()) return;
			let e = null !== (i = t._instance.getPersistedProperty(ns)) && void 0 !== i ? i : [];
			if (0 === e.length) return;
			const s = e.length;
			let n = 0;
			for (; e.length > 0 && s > n;) {
				var r, o;
				if (t.Cl()) return;
				const i = t.hl;
				t.cl = 0;
				const s = Math.min(e.length, t.bl), l = e.slice(0, s), a = es(l.map((t) => t.record), t.Tl(), null !== (r = t.ll) && void 0 !== r ? r : t._instance.getLibraryId(), t._instance.getLibraryVersion()), u = yield t._instance.Ml(a);
				if (t.hl !== i) return;
				if ("too-large" === u.kind && l.length > 1) t.bl = Math.max(1, Math.floor(l.length / 2)), t.R.warn(`Logs batch of size ${l.length} was too large for the ingestion endpoint, reducing batch size to ${t.bl}`);
				else {
					if (t.ct.record(u), t.X.pending && t.X.arm(Math.max(t.yl, t.ct.remainingMs())), "retry-later" === u.kind) throw u.error;
					if ("too-large" === u.kind ? t.R.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : "ok" === u.kind && t.Y.maxBatchRecordsPerPost > t.bl && (t.bl = Math.min(t.Y.maxBatchRecordsPerPost, t.bl + 1)), yield t.Il(l.length), e = null !== (o = t._instance.getPersistedProperty(ns)) && void 0 !== o ? o : [], n += l.length, "fatal" === u.kind) throw u.error;
				}
			}
		})();
	}
	Cl() {
		return !!this.al() && (this.kl() && this.clearQueue(), !0);
	}
	Il(t) {
		var i = this;
		return Y(function* () {
			var e;
			const s = Math.max(0, t - i.cl), n = null !== (e = i._instance.getPersistedProperty(ns)) && void 0 !== e ? e : [];
			i._instance.setPersistedProperty(ns, n.slice(s)), yield i.rl();
		})();
	}
	Tl() {
		return is(this.Y, this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	xl(t) {
		var i;
		if (this._instance.optedOut) return;
		const e = null !== (i = this._instance.getPersistedProperty(ns)) && void 0 !== i ? i : [];
		this.ml > e.length || (e.shift(), this.cl++, this.R.info("Logs queue is full, dropping oldest record.")), e.push(t), this._instance.setPersistedProperty(ns, e), this.gl > e.length || this.ct.isOpen() ? this.At() : this.ul();
	}
	At() {
		this.X.pending || this.X.arm(Math.max(this.yl, this.ct.remainingMs()));
	}
	Rt() {
		return Math.max(function(t, i, e) {
			const s = Math.min(Math.max(0, i - 1), 6), n = t * Math.pow(2, s);
			return Math.round(Math.min(n, Math.max(3e4, t)) * e);
		}(this.yl, this.ht, this.dt), this.ct.remainingMs());
	}
	kl() {
		const t = this._instance.getPersistedProperty(ns);
		return !!t && t.length > 0;
	}
	shutdown(t) {
		var i = this;
		return Y(function* () {
			i.X.clear();
			const e = i.flush().catch(() => {});
			void 0 !== t ? yield Pi(e, t) : yield e;
		})();
	}
	flushWithTimeout(t) {
		var i = this;
		return Y(function* () {
			const e = i.flush();
			yield Pi(e, t, () => {
				e.catch(() => {});
			});
		})();
	}
	flushInBackground() {
		if (this.dl) return this.dl;
		const t = this.flush().then(() => {
			this.ht = 0, this.dt = 1;
		}, (t) => {
			this.ht++, this.dt = .75 + .5 * Math.random(), this.R.error("PostHog logs flush failed:", t);
		}).finally(() => {
			this.dl === t && (this.dl = null), !this._instance.isDisabled && this.kl() && this.X.armNoEarlierThan(this.Rt());
		});
		return this.dl = t, t;
	}
	ul() {
		this.flushInBackground();
	}
};
var os = (t, { debugEnabled: i } = {}) => {
	const e = /* @__PURE__ */ new Set(), s = {
		Dt(e, ...s) {
			let n;
			try {
				n = typeof window > "u" ? void 0 : window;
			} catch (t) {
				return;
			}
			n && (p.DEBUG || n.POSTHOG_DEBUG || i) && !R(n.console) && n.console && ("__rrweb_original__" in n.console[e] ? n.console[e].__rrweb_original__ : n.console[e])(t, ...s);
		},
		debug(...t) {
			s.Dt("debug", ...t);
		},
		info(...t) {
			s.Dt("log", ...t);
		},
		warn(...t) {
			s.Dt("warn", ...t);
		},
		error(...t) {
			s.Dt("error", ...t);
		},
		critical(...i) {
			console.error(t, ...i);
		},
		uninitializedWarning(t) {
			e.has(t) || (e.add(t), s.critical(`You must initialize PostHog before calling ${t}`));
		},
		createLogger: (i, e) => os(`${t} ${i}`, e)
	};
	return s;
};
var ls = os("[PostHog.js]");
var as = (t, i) => ls.createLogger(t, i);
var us = {
	"conversations.js": "sha384-5Kizojpd0nxpwASXa7VxL6mx/40L1d5/JgoS+fay03Gf2v6A88XBA7xazUdSUf2Q",
	"crisp-chat-integration.js": "sha384-SEBTbpYmqewEGyutBFM2A1ONyqhc3LHwawvbVgf5h40rKlHhC/PiYGwck8Oj5qkR",
	"dead-clicks-autocapture.js": "sha384-9xChmA07UUy/DL1fIy2lJlFbD+0bWUkyB6K85AW29r0vMQf76TEMDqntcS/Bk5TI",
	"exception-autocapture.js": "sha384-XGfqWGtHH3fOMjbxhkmBXOYW4AJE2igB4rSRWGPd1nxE85wFViW+b30/b/QBEyU4",
	"intercom-integration.js": "sha384-g3LjpKQdZ1cbQynLvrnHZF2C+5vPsIWF7yrvj6DyW4jjs5FAhbUAT8UX1cUC03vd",
	"lazy-recorder.js": "sha384-wt8qyVYYSibxRS4hqLUcNTVBEuiumbDOkwujLc5jyLFwI1l1gfycMBALFqJFcOz/",
	"logs.js": "sha384-0Rj1aVDc8ygEY7KeMSAkfoOXxL6jbrY5J+DSmRlbT1tp81OpuX6s/0mZcUqq2TNh",
	"metrics.js": "sha384-SOVzepSNDIG0+7Seg3TOmR4uydRYSJEN6XxblchtVVF7x8QticPrBHmlVQMGQI6e",
	"network-metrics.js": "sha384-NaURTx13yG46xk52pvTsNolndnCD0S0rAsQhyhK9L9lx5aDhNeBsgvRDmJdzONgQ",
	"recorder.js": "sha384-3OO7gVztmMg0Dvf7/UfBlk/yoBqsOkXwTCax4KGFcspK5cfYg6Ik/MBtesbOKsfB",
	"surveys.js": "sha384-7a0jTQHJInod75r56Y7p8xIliuh9hFWFgnnSKHcTfYqbVxlijA9SzUwrFe6WIKM/",
	"tracing-headers.js": "sha384-FUriKZA0zRisE/FXBSgu27rZNvr/ePBZtd3IekdGEFxniU25BYj16eTV5I2AhtCv",
	"web-vitals-soft-navs.js": "sha384-Sw/GRe8rnBYVa098RzrdwlHtWHvcUnzVR2mcKgnPynphHCTqI8KkVtNDwEOKNTzy",
	"web-vitals-with-attribution-soft-navs.js": "sha384-7d0Zr/cISrM1rHY6ps3VrBhD2aNYtoXKRCH53By4o6XVXp5mbM7AhkKs+VkeWF+h",
	"web-vitals-with-attribution.js": "sha384-1hXZqcAfSS8tMz+e5l3QC2fy5ZcEDfEd3j1EDYhe+lf2ofYGW+4O+tjV09Jqa0Lz",
	"web-vitals.js": "sha384-Fu1K1x2JfyuXBL6pIuIsBYHm4fG5udIQ/nek/pwtS7FDgx+5OZ8B211j8zb3W0Mh",
	"web-experiments.js": "sha384-AQIFEopjDxpLHNgG2N+fVdpA1w4GpC4z+9FKrFtBkpque++qVjjrk2RTPLT9DSHE",
	"webmcp.js": "sha384-AFN/BePwFyFTN4OzMfhMuikgLN9Ws24VEkQT1yVGdQRrK4XMjmrID9h2SU8Zo57i"
};
var hs = /^sha384-[A-Za-z0-9+/]{64}$/;
var cs;
var ds = (t) => {
	var i;
	return (null == t ? void 0 : t.config.require_subresource_integrity) ? t.__loadExternalDependency : null == (i = c.__PosthogExtensions__) ? void 0 : i.loadExternalDependency;
};
var vs = "$early_access_features";
var fs = "$active_feature_flags";
var ps = "$feature_flag_details";
var _s = "$feature_flag_errors";
var gs = "$feature_flag_evaluated_at";
var ms = "$feature_flag_request_id";
var ys = "$minimal_flag_called_events";
var bs = "$enabled_feature_flags";
var ws = "$stored_group_properties";
var $s = "$stored_person_properties";
var Ss = "$flag_call_reported";
var Es = "$flag_call_reported_session_id";
var ks = "$feature_flag_payloads";
var xs = "$override_feature_flags";
var Ts = "$override_feature_flag_payloads";
var Cs = "visibilitychange";
var Ps = "$web_vitals_enabled_server_side";
var Os = "$web_vitals_allowed_metrics";
var Rs = "$exception_capture_enabled_server_side";
var Is = (t) => {
	try {
		return JSON.parse(t());
	} catch (t) {
		return null;
	}
};
var Fs = (t, i, e, s) => {
	const n = s.ph_load_toolbar || s.ph_load_editor;
	"function" == typeof n ? n(t, i) : e.warn("No toolbar load function found");
};
var As = (i, e, n, r, o) => {
	var l;
	const a = t;
	if (!a || (null == s ? void 0 : s.getElementById("__POSTHOG_TOOLBAR__"))) return !1;
	a.localStorage.setItem("_postHogToolbarParams", JSON.stringify(Ai(Ai({}, i), {}, { source: void 0 })));
	const u = null !== (l = a.ph_toolbar_state) && void 0 !== l ? l : 0;
	if (2 === u) Fs(i, e, n, a);
	else if (0 === u) {
		a.ph_toolbar_state = 1, r((t) => {
			if (t) return n.error("Failed to load the toolbar", t), void (a.ph_toolbar_state = 0);
			a.ph_toolbar_state = 2, Fs(i, e, n, a);
		});
		let t = null == s ? void 0 : s.body;
		o(() => {
			(1 !== a.ph_toolbar_state || t && t !== (null == s ? void 0 : s.body)) && (t = null == s ? void 0 : s.body, a.ph_toolbar_state = 0, As(i, e, n, r, () => {}));
		});
	}
	return !0;
};
var Ms = as("[ExternalScriptsLoader]");
var js = (t) => {
	const i = null == s ? void 0 : s.querySelectorAll("script");
	if (i) {
		for (let e = 0; i.length > e; e++) if (i[e].src === t || i[e].getAttribute("src") === t) return i[e];
	}
};
var Ds = (t, i, e) => {
	e ? Ms.critical(i) : Ms.warn(i), t(i);
};
var Ns = (t, i, e, n) => {
	if (t.config.disable_external_dependency_loading) return Ms.warn(`${i} was requested but loading of external scripts is disabled.`), e("Loading of external scripts is disabled");
	const r = () => {
		if (s?.removeEventListener("DOMContentLoaded", r), t.config.disable_external_dependency_loading) return e("Loading of external scripts is disabled");
		if (!s) return e("document not found");
		let l = s.createElement("script");
		if (l.type = "text/javascript", l.crossOrigin = "anonymous", n && (l.integrity = n), l.src = i, l.onload = (t) => {
			l.__posthog_loading_callback_fired = !0, e(void 0, t);
		}, l.onerror = (t) => {
			l.__posthog_loading_error = t, e(t);
		}, t.config.prepare_external_dependency_script && (l = t.config.prepare_external_dependency_script(l)), !l) return e("prepare_external_dependency_script returned null");
		if (n && (!l.src || l.integrity !== n || "anonymous" !== l.crossOrigin)) return Ds(e, `prepare_external_dependency_script must keep src, integrity and crossOrigin 'anonymous' for ${i}`, !0);
		if (t.config.disable_external_dependency_loading) return e("Loading of external scripts is disabled");
		const a = js(l.src);
		if (a) {
			if (a.integrity !== l.integrity || a.crossOrigin !== l.crossOrigin || a.nonce !== l.nonce) return e("Existing script conflicts with prepared script policy");
			if (a.__posthog_loading_callback_fired) return e();
			const t = a.__posthog_loading_error;
			return t ? e(t) : (a.addEventListener("load", (t) => {
				a.__posthog_loading_callback_fired = !0, e(void 0, t);
			}), void a.addEventListener("error", (t) => {
				a.__posthog_loading_error = t, e(t);
			}));
		}
		if (!s.body) return o();
		if ("head" === t.config.external_scripts_inject_target) s.head.appendChild(l);
		else {
			const t = s.querySelectorAll("body > script");
			var u;
			t.length > 0 ? null == (u = t[0].parentNode) || u.insertBefore(l, t[0]) : s.body.appendChild(l);
		}
	}, o = () => {
		s?.addEventListener("DOMContentLoaded", r);
	};
	!s || s.body || js(i) ? r() : o();
};
var Ls = {};
var Bs = (t, i) => {
	let e = `/static/${i}.js?v=${t.version}`;
	return "toolbar" === i && (e = `${e}&t=${((t = Date.now()) => {
		const i = 3e5;
		return Math.floor(t / i) * i;
	})()}`), t.requestRouter.endpointFor("assets", e);
};
c.__PosthogExtensions__ = c.__PosthogExtensions__ || {};
var Us = (t, i, e) => {
	if (t.config.require_subresource_integrity) {
		if ("remote-config" === i || "toolbar" === i) return Ds(e, `${i} can't be integrity-verified, so it is not loaded with require_subresource_integrity`);
		if (!s || !("integrity" in s.createElement("script"))) return Ds(e, "This browser does not support Subresource Integrity", !0);
		const n = `${i}.js`, r = us[n];
		return I(r) && hs.test(r) ? void Ns(t, t.requestRouter.endpointFor("assets", `/static/${t.version}/${n}`), e, r) : Ds(e, `No integrity hash for ${n}`, !0);
	}
	if ("remote-config" === i) {
		Ns(t, t.requestRouter.endpointFor("assets", `/array/${t.config.token}/config.js`), e);
		return;
	}
	const n = t.config.strict_script_versioning;
	if (n) {
		const s = t.requestRouter.endpointFor("assets", `/static/${t.version}/${i}.js`), r = Ls[s];
		if ("fallback" === n && r) {
			if (js(r)) return void Ns(t, r, e);
			delete Ls[s];
		}
		Ns(t, s, "fallback" === n ? (n, r) => {
			if (n) if ("string" == typeof n) e(n);
			else {
				var o;
				const n = Bs(t, i);
				Ls[s] = n;
				const r = js(s);
				null == r || null == (o = r.parentNode) || o.removeChild(r), Ns(t, n, e);
			}
			else e(void 0, r);
		} : e);
		return;
	}
	Ns(t, Bs(t, i), e);
};
cs = Us, c.__PosthogExtensions__.loadExternalDependency = Us, c.__PosthogExtensions__.loadSiteApp = (t, i, e) => {
	if (t.config.require_subresource_integrity) return Ds(e, `Site apps can't be integrity-verified, so ${i} is not loaded with require_subresource_integrity`);
	Ns(t, t.requestRouter.endpointFor("api", i), e);
}, p.DEBUG = !1, p.LIB_VERSION = "1.469.0", p.LIB_NAME = "web";
var zs = p;
function Hs(t, i) {
	let e = `$survey_${i}/${t.id}`;
	return t.current_iteration && t.current_iteration > 0 && (e = `$survey_${i}/${t.id}/${t.current_iteration}`), e;
}
function qs(t) {
	var i;
	return !!(null == (i = t.conditions) || null == (i = i.events) || null == (i = i.values) ? void 0 : i.length);
}
var Vs = (t, i) => {
	const e = t[i];
	if ("*" === e) return {
		length: 1,
		min: 0,
		max: 1 / 0
	};
	if ("+" === e) return {
		length: 1,
		min: 1,
		max: 1 / 0
	};
	if ("?" === e) return {
		length: 1,
		min: 0,
		max: 1
	};
	if ("{" !== e) return null;
	const s = /^\{(\d+)(,(\d*))?\}/.exec(t.slice(i));
	if (!s) return null;
	const n = Number(s[1]), r = s[2] ? "" === s[3] ? 1 / 0 : Number(s[3]) : n;
	return {
		length: s[0].length,
		min: n,
		max: r
	};
};
var Ws = (t) => ({
	atoms: [],
	variable: !1,
	complex: !1,
	flags: t
});
var Gs = /^\(\?([ims]*)(?:-([ims]*))?:/;
var Ks = (t, i, e) => ["i", "s"].filter((s) => 0 > e.indexOf(s) && (t + i).indexOf(s) >= 0).join("");
var Js = {
	n: "\n",
	r: "\r",
	t: "	",
	f: "\f",
	v: "\v"
};
var Ys = (t, i) => i ? [t, t.toUpperCase()] : [t];
var Qs = (t) => {
	if (t.complex) return !1;
	const i = t.flags.indexOf("i") >= 0, e = ((t, i) => {
		const e = {
			delimiterPositions: Object.create(null),
			optionalLiterals: Object.create(null),
			literalsBySpelling: Object.create(null),
			nonLiteralSources: [],
			variableTermsBefore: [],
			variableTerms: 0
		}, s = Object.create(null);
		return t.atoms.forEach((t, n) => {
			var r;
			e.variableTermsBefore.push(e.variableTerms), t.max > t.min && e.variableTerms++;
			const o = t.literal;
			void 0 !== o ? (((t) => void 0 !== t.literal && t.min === t.max && t.min > 0)(t) ? ((r = e.delimiterPositions)[o] || (r[o] = [])).push(n) : e.optionalLiterals[o] = !0, Ys(o, i).forEach((t) => {
				const i = e.literalsBySpelling[t];
				e.literalsBySpelling[t] = void 0 === i || i === o ? o : null;
			})) : t.zeroWidth || s[t.source] || (s[t.source] = !0, e.nonLiteralSources.push(t.source));
		}), e;
	})(t, i), s = Object.keys(e.delimiterPositions);
	if (0 === s.length || e.nonLiteralSources.length * s.length > 1e4) return !1;
	const n = (r = t.flags, e.nonLiteralSources.map((t) => {
		try {
			return new RegExp(`^(?:${t})$`, r);
		} catch (t) {
			return /[^]/;
		}
	}));
	var r;
	return s.some((t) => ((t, i, e, s) => !i.optionalLiterals[t] && Ys(t, e).every((e) => i.literalsBySpelling[e] === t) && !s.some((i) => i.test(t)))(t, e, i, n) && ((t, i) => {
		const e = i.variableTermsBefore;
		for (let s = 0; t.length > s; s++) if ((t.length > s + 1 ? e[t[s + 1]] : i.variableTerms + e[t[0]]) - e[t[s]] > 1) return !1;
		return !0;
	})(e.delimiterPositions[t], e));
};
var Xs = "invalid";
var Zs = "unsafe";
var tn = /* @__PURE__ */ new Map();
var en = /* @__PURE__ */ new Set();
var sn = (t) => {
	if ("string" != typeof t) return Xs;
	const i = tn.get(t);
	if (void 0 !== i) return i;
	let e;
	try {
		e = new RegExp(t);
	} catch (t) {
		e = Xs;
	}
	return e !== Xs && ((t) => {
		const i = [Ws("")];
		let e, s, n = !1;
		for (let a = 0; t.length > a; a++) {
			const u = t[a], h = e, c = s, d = n && "?" === u;
			e = void 0, s = void 0, n = !1;
			const v = i[i.length - 1];
			if (d) continue;
			const f = h || c ? Vs(t, a) : null;
			if (f) {
				if (h && f.max > 1 && h.variable && !Qs(h)) return !0;
				c && (c.min *= f.min, c.max *= f.max), v.variable || (v.variable = f.max > f.min), a += f.length - 1, n = !0;
				continue;
			}
			let p;
			if ("\\" === u) {
				var r, o;
				const i = null !== (r = t[a + 1]) && void 0 !== r ? r : "";
				a++, /[uxckpP0-9]/.test(i) ? (v.complex = !0, p = {
					source: "[^]",
					min: 1,
					max: 1
				}) : p = "b" === i || "B" === i ? {
					source: "",
					zeroWidth: !0,
					min: 1,
					max: 1
				} : /[dDwWsS]/.test(i) ? {
					source: `\\${i}`,
					min: 1,
					max: 1
				} : {
					source: `\\${i}`,
					literal: null !== (o = Js[i]) && void 0 !== o ? o : i,
					min: 1,
					max: 1
				};
			} else if ("[" === u) {
				const i = a;
				for (a++; t.length > a && "]" !== t[a]; a++) "\\" === t[a] && a++;
				p = {
					source: t.slice(i, a + 1),
					min: 1,
					max: 1
				};
			} else if ("(" === u) {
				const e = Ws(v.flags);
				if ("?" === t[a + 1]) {
					const i = t.slice(a), s = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(i), n = s ? null : Gs.exec(i);
					if (s) a += s[0].length - 1, e.complex = /^\(\?<?[=!]/.test(s[0]);
					else if (n) {
						var l;
						a += n[0].length - 1, e.complex = !0, e.flags = Ks(v.flags, n[1], null !== (l = n[2]) && void 0 !== l ? l : "");
					} else a++, e.complex = !0;
				}
				i.push(e);
			} else if (")" === u) {
				if (i.length > 1) {
					const t = i.pop(), s = i[i.length - 1];
					s.variable || (s.variable = t.variable), s.complex = !0, e = t;
				}
			} else "|" === u ? v.complex = !0 : p = "^" === u || "$" === u ? {
				source: "",
				zeroWidth: !0,
				min: 1,
				max: 1
			} : "." === u ? {
				source: ".",
				min: 1,
				max: 1
			} : {
				source: u,
				literal: u,
				min: 1,
				max: 1
			};
			p && (v.atoms.push(p), s = p);
		}
		return !1;
	})(t) && (e = Zs, !en.has(t) && 100 > en.size && (en.add(t), ((t) => {
		try {
			let i = "u" > typeof console ? console.warn : void 0;
			for (; "function" == typeof i && "__rrweb_original__" in i;) i = i.__rrweb_original__;
			"function" == typeof i && i.call(console, "[PostHog]", `Ignoring regex "${t}": a repeated group containing repetition can stall matching, so filters using it never match.`);
		} catch (t) {}
	})(t))), 100 > tn.size || tn.clear(), tn.set(t, e), e;
};
var nn = (t) => sn(t) === Zs;
var rn = (t, i) => {
	const e = sn(i);
	if (e === Xs || e === Zs) return !1;
	try {
		return e.test(t);
	} catch (t) {
		return !1;
	}
};
var on = (t) => t.toLowerCase();
var ln = Object.setPrototypeOf({
	exact: (t, i) => i.some((i) => t.some((t) => i === t)),
	is_not: (t, i) => i.every((i) => t.every((t) => i !== t)),
	regex: (t, i) => i.some((i) => t.some((t) => rn(i, t))),
	not_regex: (t, i) => !t.some(nn) && i.every((i) => t.every((t) => !rn(i, t))),
	icontains: (t, i) => i.map(on).some((i) => t.map(on).some((t) => i.includes(t))),
	not_icontains: (t, i) => i.map(on).every((i) => t.map(on).every((t) => !i.includes(t))),
	gt: (t, i) => i.some((i) => {
		const e = parseFloat(i);
		return !isNaN(e) && t.some((t) => e > parseFloat(t));
	}),
	lt: (t, i) => i.some((i) => {
		const e = parseFloat(i);
		return !isNaN(e) && t.some((t) => e < parseFloat(t));
	})
}, null);
function an(t, i) {
	return !t || Object.entries(t).every(([t, e]) => {
		const s = null == i ? void 0 : i[t];
		if (null == s) return !1;
		const n = ln[e.operator];
		return !!n && n(e.values.map(String), [String(s)]);
	});
}
var un = "$error_tracking_suppression_rules";
var hn = "$error_tracking_capture_extension_exceptions";
var cn = "webkit-masked-url:";
var dn = [{
	value: "isolatedAPI.contexts.topHostname",
	exact: !1
}, {
	value: "No response from target",
	exact: !0
}];
var vn = [
	"chrome-extension://",
	"moz-extension://",
	"safari-extension:",
	"safari-web-extension:",
	cn
];
var fn = ["__firefox__", "__gCrWeb"];
function pn() {
	return new Ui([
		new ae(),
		new me(),
		new he(),
		new ue(),
		new _e(),
		new pe(),
		new de(),
		new ge()
	], function(t, ...i) {
		return (e, s = 0) => {
			const n = [], r = e.split("\n"), o = Math.min(r.length, s + 1e3), l = [];
			for (let e = s; o > e; e++) {
				const s = r[e];
				if (s.length > 1024) continue;
				const o = te.test(s) ? s.replace(te, "$1") : s;
				if (!o.match(/\S*Error: /)) {
					for (const e of i) {
						const i = e(o, t);
						if (i) {
							n.push(i);
							const t = ee(n);
							if (t) {
								for (let i = l.length - 1; i >= 0; i--) {
									const e = l[i];
									if (t.start >= e.start + e.length) break;
									l.pop();
								}
								l.push(t);
							}
							break;
						}
					}
					if (oe(n, l) >= 50) break;
				}
			}
			const a = [...l].sort((t, i) => i.start - t.start), u = a[a.length - 1];
			if (u) {
				const t = ne(n, u);
				n.splice(u.start - t, t);
				for (const i of a) i.start -= t;
			}
			for (const t of a) se(n, t);
			return l.some((t) => 0 === t.start && n.length === t.length) && function(t) {
				const i = t.map((t) => `${t.function}|${t.filename}|${t.lineno}|${t.colno}|${t.module}`);
				let e = 0;
				for (let t = 1; i.length > t; t++) le(i, t, e) && (e = t);
				t.push(...t.splice(0, e));
			}(n), function(t) {
				if (!t.length) return [];
				const i = Array.from(t);
				return i.reverse(), i.slice(0, 50).map((t) => {
					return Ai(Ai({}, t), {}, {
						filename: t.filename || (e = i, e[e.length - 1] || {}).filename,
						function: t.function || "?"
					});
					var e;
				});
			}(n);
		};
	}("web:javascript", Yi, Zi));
}
var _n = (t) => H(t) && ("RangeError" === t.name && 0 === t.message.indexOf("Maximum call stack size exceeded") || "InternalError" === t.name && "too much recursion" === t.message);
function gn(t, i, e, s) {
	try {
		if (!I(i) || 0 === i.trim().length) return void s.warn("Ignoring exception step because message must be a non-empty string");
		const { sanitizedProperties: n, droppedKeys: r } = function(t) {
			if (!t) return {
				sanitizedProperties: {},
				droppedKeys: []
			};
			const i = [];
			return {
				sanitizedProperties: Object.keys(t).reduce((e, s) => we.has(s) ? (i.push(s), e) : (e[s] = t[s], e), {}),
				droppedKeys: i
			};
		}(P(e) ? Ai({}, e) : {});
		r.length > 0 && s.warn("Ignoring reserved exception step fields", { droppedKeys: r }), t.add(Ai({
			[ye]: i,
			[be]: (/* @__PURE__ */ new Date()).toISOString()
		}, n));
	} catch (t) {
		s.error("Failed to add exception step. Ignoring breadcrumb.", t);
	}
}
function mn(t, i, e, s) {
	let n = t;
	if (i && M(t.$exception_steps)) try {
		const e = i.getAttachable();
		e.length > 0 && (n = Ai(Ai({}, t), {}, { $exception_steps: e }));
	} catch (t) {
		e.error("Failed to read buffered exception steps. Capturing exception without steps.", t);
	}
	if (!(null == s ? void 0 : s.hasExplicitRelease)) {
		if (null == s ? void 0 : s.configuredRelease) return Ai(Ai({}, n), s.configuredRelease);
		const t = function() {
			if ("u" > typeof process) {
				var t;
				const i = null == (t = process.env.POSTHOG_RELEASE_ID) ? void 0 : t.trim();
				if (i) return i;
			}
			const i = globalThis._posthogReleaseId;
			return "string" == typeof i && i.length > 0 ? i : void 0;
		}();
		if (t) return Ai(Ai({}, n), {}, { $release_id: t });
	}
	return n;
}
var yn = "$session_recording_remote_config";
var bn = "$replay_sample_rate";
var wn = "$session_is_sampled";
var $n = "$sdk_debug_replay_event_trigger_status";
var Sn = "$sdk_debug_replay_linked_flag_trigger_status";
var En = "$sdk_debug_replay_matched_recording_trigger_groups";
var kn = "$sdk_debug_replay_pending_trigger_conditions";
var xn = "$sdk_debug_replay_remote_trigger_matching_config";
var Tn = "$sdk_debug_replay_trigger_groups_count";
var Cn = "$sdk_debug_replay_url_trigger_status";
function Pn(t) {
	return "ph_replay_pending_buffer_" + JSON.stringify([t.persistence_name || t.token, t.token]);
}
var On = "disabled";
var Rn = "lazy_loading";
var In = "$surveys";
var Fn = "$surveys_loaded_at";
var An = "PostHog loadExternalDependency extension not found.";
var Mn = "$surveys_activated";
var jn = "$surveys_activated_session";
var Dn = "$surveys_activated_timestamps";
var Nn = "distinct_id";
var Ln = "$device_id";
var Bn = "$device_model";
var Un = "__alias";
var zn = "$fbc_persistence";
var Hn = "$fbp_persistence";
var qn = "__timers";
var Vn = "$heatmaps_enabled_server_side";
var Wn = "$heatmaps_url_allowlist";
var Gn = "$dead_clicks_enabled_server_side";
var Kn = "$product_tours_enabled_server_side";
var Jn = "$logs_capture_enabled_server_side";
var Yn = "$sesid";
var Qn = "$sess_rec_flush_size";
var Xn = "$groups";
var Zn = "ph_product_tours";
var tr = "$product_tours_activated";
var ir = "$product_tours_activated_session";
var er = "$user_state";
var sr = "$client_session_props";
var nr = "$capture_rate_limit";
var rr = "$initial_campaign_params";
var or = "$initial_referrer_info";
var lr = "$initial_person_info";
var ar = "$epp";
var ur = "$posthog_cookieless";
var hr = "$cookieless_mode";
var cr = "$sdk_debug_extensions_init_method";
var dr = "$sdk_debug_extensions_init_time_ms";
var vr = "$sdk_debug_recording_script_not_loaded";
var fr = "$sdk_debug_replay_stale_config";
var pr = "anonymous";
var _r = "identified";
var gr = "identified_only";
var mr = "beforeunload";
var yr = "$pageview";
var br = "$pageleave";
var wr = "$identify";
var $r = "$groupidentify";
function Sr(t, i) {
	T(t) && t.forEach(i);
}
function Er(t, i) {
	if (!M(t)) if (T(t)) t.forEach(i);
	else if (((t) => t instanceof FormData)(t)) t.forEach((t, e) => i(t, e));
	else for (const e in t) k.call(t, e) && i(t[e], e);
}
var kr = function(t, ...i) {
	for (const e of i) for (const i in e) void 0 !== e[i] && (t[i] = e[i]);
	return t;
};
function xr(t) {
	const i = Object.keys(t);
	let e = i.length;
	const s = new Array(e);
	for (; e--;) s[e] = [i[e], t[i[e]]];
	return s;
}
var Tr = function(t) {
	return function(...i) {
		try {
			return t.apply(this, i);
		} catch (t) {
			ls.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ls.critical(t);
		}
	};
};
var Cr = function(t) {
	const i = {};
	return Er(t, function(t, e) {
		(I(t) && t.length > 0 || j(t)) && (i[e] = t);
	}), i;
};
function Pr(t) {
	const i = Ai({}, t);
	for (const e of [
		"name",
		"message",
		"stack",
		"cause",
		"errors"
	]) try {
		e in t && (i[e] = t[e]);
	} catch (t) {}
	return i;
}
var Or = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function Rr(t) {
	const i = null == t ? void 0 : t.hostname;
	if (!I(i)) return !1;
	const e = i.split(".").slice(-2).join(".");
	for (const t of Or) if (e === t) return !1;
	return !0;
}
function Ir(t, i, e, s) {
	const { capture: n = !1, passive: r = !0 } = null != s ? s : {};
	t?.addEventListener(i, e, {
		capture: n,
		passive: r
	});
}
function Fr(t) {
	return "ph_toolbar_internal" === t.name;
}
var Ar = (t, i) => {
	if (R(t)) return;
	if (!t) return null;
	const e = i + "=";
	if (-1 === t.indexOf(e)) return null;
	const s = t.split(";");
	for (let t = 0; s.length > t; t++) {
		let i = s[t];
		for (; " " === i.charAt(0);) i = i.substring(1, i.length);
		if (0 === i.indexOf(e)) try {
			return decodeURIComponent(i.substring(e.length, i.length));
		} catch (t) {
			break;
		}
	}
	return null;
};
var Mr = class t {
	constructor(t) {
		if (this.bytes = t, 16 !== t.length) throw new TypeError("not 128-bit length");
	}
	static fromFieldsV7(i, e, s, n) {
		if (!Number.isInteger(i) || !Number.isInteger(e) || !Number.isInteger(s) || !Number.isInteger(n) || 0 > i || 0 > e || 0 > s || 0 > n || i > 0xffffffffffff || e > 4095 || s > 1073741823 || n > 4294967295) throw new RangeError("invalid field value");
		const r = /* @__PURE__ */ new Uint8Array(16);
		return r[0] = i / Math.pow(2, 40), r[1] = i / Math.pow(2, 32), r[2] = i / Math.pow(2, 24), r[3] = i / Math.pow(2, 16), r[4] = i / 256, r[5] = i, r[6] = 112 | e >>> 8, r[7] = e, r[8] = 128 | s >>> 24, r[9] = s >>> 16, r[10] = s >>> 8, r[11] = s, r[12] = n >>> 24, r[13] = n >>> 16, r[14] = n >>> 8, r[15] = n, new t(r);
	}
	toString() {
		let t = "";
		for (let i = 0; this.bytes.length > i; i++) t = t + (this.bytes[i] >>> 4).toString(16) + (15 & this.bytes[i]).toString(16), 3 !== i && 5 !== i && 7 !== i && 9 !== i || (t += "-");
		if (36 !== t.length) throw new Error("Invalid UUIDv7 was generated");
		return t;
	}
	clone() {
		return new t(this.bytes.slice(0));
	}
	equals(t) {
		return 0 === this.compareTo(t);
	}
	compareTo(t) {
		for (let i = 0; 16 > i; i++) {
			const e = this.bytes[i] - t.bytes[i];
			if (0 !== e) return Math.sign(e);
		}
		return 0;
	}
};
var jr = class {
	generate() {
		const t = this.generateOrAbort();
		if (!R(t)) return t;
		{
			this.we = 0;
			const t = this.generateOrAbort();
			if (R(t)) throw new Error("Could not generate UUID after timestamp reset");
			return t;
		}
	}
	generateOrAbort() {
		const t = (() => {
			const t = Date.now();
			return j(t) && isFinite(t) ? Math.min(Math.max(Math.floor(t), 0), 0xffffffffffff) : 0;
		})();
		if (t > this.we) this.we = t, this.ke();
		else {
			if (this.we >= t + 1e4) return;
			this.Se++, this.Se > 4398046511103 && (this.we++, this.ke());
		}
		return Mr.fromFieldsV7(this.we, Math.trunc(this.Se / Math.pow(2, 30)), this.Se & Math.pow(2, 30) - 1, this._e.nextUint32());
	}
	ke() {
		this.Se = 1024 * this._e.nextUint32() + (1023 & this._e.nextUint32());
	}
	constructor() {
		this.we = 0, this.Se = 0, this._e = new Lr();
	}
};
var Dr = (t) => {
	if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
	for (let i = 0; t.length > i; i++) t[i] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return t;
};
var Nr;
var Lr = class {
	nextUint32() {
		var t;
		return this.xe.length > this.Me || ((null !== (t = Nr) && void 0 !== t ? t : Nr = "u" > typeof window && !R(window.crypto) && crypto.getRandomValues ? (t) => {
			try {
				return crypto.getRandomValues(t);
			} catch (i) {
				return Dr(t);
			}
		} : Dr)(this.xe), this.Me = 0), this.xe[this.Me++];
	}
	constructor() {
		this.xe = /* @__PURE__ */ new Uint32Array(8), this.Me = 1 / 0;
	}
};
var Br;
var Ur = () => zr().toString();
var zr = () => (Br || (Br = new jr())).generate();
var Hr;
var qr = 0;
var Vr = () => {
	const t = Hr;
	return Hr = void 0, t;
};
var Wr = (t) => {
	qr++, Hr = t;
};
var Gr = (t) => {
	const i = Vr();
	try {
		return t();
	} finally {
		Wr(i);
	}
};
var Kr = (t = !1) => {
	if (!s) return;
	if (!t && Hr && Hr.hasValue && Hr.epoch === qr) return Hr.value;
	let i;
	try {
		i = s.cookie;
	} catch (t) {
		i = null;
	}
	return Hr && (Hr.hasValue = !0, Hr.value = i, Hr.epoch = qr), i;
};
var Jr = (t) => Ar(Kr(), t);
var Yr;
var Qr = (t, i) => {
	Yr && Yr.name === t && (Yr.rawValue = I(i) || A(i) ? i : void 0, Yr.hasValue = !0);
};
var Xr;
var Zr = (t) => Xr && Xr.value === t && !R(Xr.serialized) ? Xr.serialized : JSON.stringify(t);
var to = (t, i) => {
	const e = Xr;
	Xr = t;
	try {
		return i();
	} finally {
		Xr = e;
	}
};
var io = "";
var eo = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
var so = null;
var no = {
	Ce() {
		if (!A(so)) return so;
		if (so = !1, s) try {
			const t = `__ph_cookie_support_${Ur()}`;
			no.Te(t, "xyz"), so = "\"xyz\"" === Jr(t), no.Ae(t);
		} catch (t) {
			so = !1;
		}
		return so;
	},
	$e(t) {
		ls.error("cookieStore error: " + t);
	},
	Ie: Jr,
	Re(t) {
		let i;
		try {
			const e = no.Ie(t);
			Qr(t, e), i = JSON.parse(e) || {};
		} catch (t) {}
		return i;
	},
	Te(t, i, e, n, r) {
		if (!s) return !1;
		try {
			let o = "", l = "";
			const a = function(t, i) {
				if (i) {
					let i = function(t, i = s) {
						if (io) return io;
						if (!i) return "";
						if (["localhost", "127.0.0.1"].includes(t)) return "";
						const e = t.split(".");
						let n = Math.min(e.length, 8);
						const r = "dmn_chk_" + Ur();
						for (; !io && n--;) {
							const t = e.slice(n).join("."), s = r + "=1;domain=." + t + ";path=/";
							i.cookie = s + ";max-age=3", qr++, i.cookie.includes(r) && (i.cookie = s + ";max-age=0", qr++, io = t);
						}
						return io;
					}(t);
					if (!i) {
						const e = ((t) => {
							const i = t.match(eo);
							return i ? i[0] : "";
						})(t);
						e !== i && ls.info("Warning: cookie subdomain discovery mismatch", e, i), i = e;
					}
					return i ? "; domain=." + i : "";
				}
				return "";
			}(s.location.hostname, n);
			if (e) {
				const t = /* @__PURE__ */ new Date();
				t.setTime(t.getTime() + 864e5 * e), o = "; expires=" + t.toUTCString();
			}
			r && (l = "; secure");
			const u = t + "=" + encodeURIComponent(Zr(i)) + o + "; SameSite=Lax; path=/" + a + l;
			return u.length > 3686.4 && ls.warn("cookieStore warning: large cookie, len=" + u.length), s.cookie = u, qr++, !0;
		} catch (t) {
			return !1;
		}
	},
	Ae(t, i) {
		const e = Kr();
		if (e && (!i || !A(Ar(e, t)))) try {
			no.Te(t, "", -1, i);
		} catch (t) {
			return;
		}
	}
};
var ro = null;
var oo = {
	Ce() {
		if (!A(ro)) return ro;
		let i = !0;
		if (R(t)) i = !1;
		else try {
			const t = "__mplssupport__";
			oo.Te(t, "xyz"), "\"xyz\"" !== oo.Ie(t) && (i = !1), oo.Ae(t);
		} catch (t) {
			i = !1;
		}
		return i || ls.error("localStorage unsupported; falling back to cookie store"), ro = i, i;
	},
	$e(t) {
		ls.error("localStorage error: " + t);
	},
	Ie(i) {
		try {
			return null == t ? void 0 : t.localStorage.getItem(i);
		} catch (t) {
			oo.$e(t);
		}
		return null;
	},
	Re(t) {
		try {
			return JSON.parse(oo.Ie(t)) || {};
		} catch (t) {}
		return null;
	},
	Te(i, e) {
		try {
			const s = Zr(e);
			return null != t && t.localStorage && (t.localStorage.setItem(i, s), Xr && Xr.value === e && (Xr.writtenValue = s)), !0;
		} catch (t) {
			oo.$e(t);
		}
		return !1;
	},
	Ae(i) {
		try {
			t?.localStorage.removeItem(i);
		} catch (t) {
			oo.$e(t);
		}
	}
};
var lo = [
	$s,
	fs,
	bs,
	ps,
	ks,
	ms,
	gs,
	_s,
	Ss
];
var ao = [
	Ln,
	Nn,
	Yn,
	wn,
	ar,
	lr,
	zn,
	er
];
var uo = (t) => t + "_cpm";
var ho = [
	"__proto__",
	"constructor",
	"prototype"
];
var co = (t) => {
	if (!P(t)) return {};
	const i = {};
	return Object.keys(t).forEach((e) => {
		-1 === ho.indexOf(e) && (i[e] = t[e]);
	}), i;
};
var vo = (t, i = []) => {
	const e = {};
	return [...ao, ...i].forEach((i) => {
		const s = t[i];
		R(s) || A(s) || "" === s || (e[i] = s);
	}), e;
};
var fo = (t) => {
	let i = 5381, e = 2166136261;
	for (let s = 0; t.length > s; s++) {
		const n = t.charCodeAt(s);
		i = 33 * i ^ n, e = Math.imul(e ^ n, 16777619);
	}
	return t.length.toString(36) + "." + (i >>> 0).toString(36) + "." + (e >>> 0).toString(36);
};
var po = (t, i) => ({
	p: i,
	f: fo(JSON.stringify(t))
});
var _o = (t, i) => {
	if (!i) return {
		properties: [],
		isValid: !1
	};
	try {
		const e = no.Re(uo(t)), s = (null == e ? void 0 : e.f) === fo(i) && T(e.p);
		return {
			properties: s ? e.p : [],
			isValid: s
		};
	} catch (t) {
		return {
			properties: [],
			isValid: !1
		};
	}
};
var go = (t, i) => i + "|" + (no.Ie(uo(t)) || "");
var mo = {};
var yo = {
	Ce: () => !0,
	$e(t) {
		ls.error("memoryStorage error: " + t);
	},
	Ie: (t) => t in mo ? mo[t] : null,
	Re(t) {
		const i = t in mo ? mo[t] : null;
		return Qr(t, i), i;
	},
	Te: (t, i) => (mo[t] = i, !0),
	Ae(t) {
		delete mo[t];
	}
};
var bo = null;
function wo(i, e, s) {
	try {
		const n = Zr(e);
		return !(!t || !R(s) && n.length > s || (t.sessionStorage.setItem(i, n), Xr && Xr.value === e && (Xr.writtenValue = n), 0));
	} catch (t) {
		return $o.$e(t), !1;
	}
}
var $o = {
	Ce() {
		if (!A(bo)) return bo;
		if (bo = !0, R(t)) bo = !1;
		else try {
			const t = "__support__";
			$o.Te(t, "xyz"), "\"xyz\"" !== $o.Ie(t) && (bo = !1), $o.Ae(t);
		} catch (t) {
			bo = !1;
		}
		return bo;
	},
	$e(t) {
		ls.error("sessionStorage error: ", t);
	},
	Ie(i) {
		try {
			return null == t ? void 0 : t.sessionStorage.getItem(i);
		} catch (t) {
			$o.$e(t);
		}
		return null;
	},
	Re(t) {
		try {
			const i = $o.Ie(t);
			return Qr(t, i), JSON.parse(i) || null;
		} catch (t) {}
		return null;
	},
	Te: (t, i) => wo(t, i),
	Ae(i) {
		try {
			t?.sessionStorage.removeItem(i);
		} catch (t) {
			$o.$e(t);
		}
	}
};
var So = "_out_at";
var Eo = (t, i) => t === no ? Ar(Kr(!0), i) : t.Ie(i);
var ko = (t, i) => "always" === t.cookieless_mode || "on_reject" === t.cookieless_mode && i.isRejected();
var xo = class {
	constructor(t) {
		this._instance = t;
	}
	get Y() {
		return this._instance.config;
	}
	get consent() {
		return this.Yu() ? 0 : this.Xu;
	}
	isOptedOut() {
		if ("always" === this.Y.cookieless_mode) return !0;
		const t = this.consent;
		return 0 === t || -1 === t && (this.Y.opt_out_capturing_by_default || "on_reject" === this.Y.cookieless_mode);
	}
	isOptedIn() {
		return !this.isOptedOut();
	}
	isExplicitlyOptedOut() {
		return 0 === this.consent;
	}
	isRejected() {
		const t = this.consent;
		return 0 === t || -1 === t && this.Y.opt_out_capturing_by_default;
	}
	optInOut(t) {
		const i = this.tc(this.ec, t ? 1 : 0);
		!t && i && this.tc(this.ec + So, Date.now());
	}
	optedOutAt() {
		const t = Number(Eo(this.nc, this.ec + So));
		return t > 0 ? t : void 0;
	}
	reset() {
		this.nc.Ae(this.ec, this.Y.cross_subdomain_cookie);
	}
	tc(t, i) {
		return this.nc.Te(t, i, this.Y.cookie_expiration, this.Y.cross_subdomain_cookie, this.Y.secure_cookie);
	}
	get ec() {
		const { token: t, opt_out_capturing_cookie_prefix: i, consent_persistence_name: e } = this._instance.config;
		return e || (i ? i + t : "__ph_opt_in_out_" + t);
	}
	get Xu() {
		const t = Eo(this.nc, this.ec);
		return G(t) ? 1 : y(K, t) ? 0 : -1;
	}
	get nc() {
		const t = this.Y.opt_out_capturing_persistence_type, i = "localStorage" === t ? oo : no, e = i.Ce() ? i : yo;
		if (!this.sc || this.sc !== e) {
			this.sc = e;
			const i = "localStorage" === t ? no : oo, s = Eo(i, this.ec);
			s && (Eo(this.sc, this.ec) || this.optInOut(G(s)), i.Ae(this.ec, this.Y.cross_subdomain_cookie));
		}
		return this.sc;
	}
	Yu() {
		return !!this.Y.respect_dnt && [
			null == e ? void 0 : e.doNotTrack,
			null == e ? void 0 : e.msDoNotTrack,
			c.doNotTrack,
			null == e ? void 0 : e.globalPrivacyControl
		].some((t) => G(t));
	}
};
function To(t, i) {
	var e;
	const s = null == t || null == (e = t.config) ? void 0 : e.get_current_url;
	if (!C(s)) return i;
	try {
		const t = s(i);
		return I(t) && t ? t : i;
	} catch (t) {
		return ls.error("Error in get_current_url, falling back to window.location.href", t), i;
	}
}
function Co(t) {
	var i;
	return t instanceof Element && ("__POSTHOG_TOOLBAR__" === t.id || !!(null == (i = t.closest) ? void 0 : i.call(t, ".toolbar-global-fade-container")));
}
function Po(t) {
	return !!t && 1 === t.nodeType;
}
function Oo(t, i) {
	return !!t && !!t.tagName && t.tagName.toLowerCase() === i.toLowerCase();
}
function Ro(t) {
	return !!t && 3 === t.nodeType;
}
function Io(t) {
	return !!t && 11 === t.nodeType && Po(t.host);
}
function Fo(t) {
	return t ? b(t).split(/\s+/) : [];
}
function Ao(t, i) {
	const e = function(t) {
		var i;
		const e = typeof window > "u" ? void 0 : window, s = null == e || null == (i = e.location) ? void 0 : i.href;
		return R(s) ? void 0 : To(t, s);
	}(i);
	return !!(e && t && t.some((t) => e.match(t)));
}
function Mo(t) {
	let i = "";
	switch (typeof t.className) {
		case "string":
			i = t.className;
			break;
		case "object":
			i = (t.className && "baseVal" in t.className ? t.className.baseVal : null) || t.getAttribute("class") || "";
			break;
		default: i = "";
	}
	return Fo(i);
}
function jo(t) {
	if (t.length > 1e5) return "";
	const i = at(b(t).split(/(\s+)/).filter((t) => Nl(t)).join(""));
	return Dl(i) ? "" : i.replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function Do(t) {
	return No(t, xl());
}
function No(t, i) {
	return b(Ol(t, Lo(t, ml), i));
}
function Lo(t, i) {
	const e = [];
	gl(t) && !i(t) && t.childNodes && t.childNodes.length && Er(t.childNodes, function(t) {
		const s = t.assignedSlot;
		!Ro(t) || !t.textContent || s && i(s) || e.push(jo(t.textContent));
	});
	const s = e.join(" ");
	if (s.length > 1e5) return "";
	const n = at(s);
	return Dl(n) ? "" : n === s ? e.join("") : n;
}
function Bo(t) {
	var i;
	return R(t.target) ? t.srcElement || null : (null == (i = t.target) ? void 0 : i.shadowRoot) ? t.composedPath()[0] || null : t.target || null;
}
var Uo = [
	"a",
	"button",
	"form",
	"input",
	"select",
	"textarea",
	"label"
];
function zo(t, i) {
	const e = t.matches || t.matchesSelector || t.msMatchesSelector || t.mozMatchesSelector || t.webkitMatchesSelector || t.oMatchesSelector;
	try {
		return !!e && e.call(t, i);
	} catch (t) {
		return !1;
	}
}
function Ho(t, i) {
	if (R(i)) return !0;
	for (const e of t) if (i.some((t) => zo(e, t))) return !0;
	return !1;
}
function qo(t) {
	const i = t.parentNode;
	return !(!i || !Po(i)) && i;
}
var Vo = [".ph-no-autocapture", "[data-ph-no-autocapture]"];
var Wo = [
	"next",
	"previous",
	"prev",
	">",
	"<",
	"→",
	"←",
	"›",
	"‹",
	"»",
	"«",
	"▶",
	"◀",
	"❯",
	"❮"
];
var Go = (() => [
	...Wo,
	"+",
	"-",
	"−",
	"–"
])();
var Ko = (() => Go.length + 10)();
var Jo = [
	"button",
	"a",
	"input",
	"select",
	"textarea",
	"label"
];
var Yo = [
	"button",
	"link",
	"tab",
	"menuitem",
	"option"
];
var Qo = (t, i) => /[a-z0-9]/i.test(i) ? y(Go, i) ? new RegExp(`\\b${i}\\b`).test(t) : t.includes(i) : t === i;
var Xo = (t) => y(Jo, t.tagName.toLowerCase()) || y(Yo, (t.getAttribute("role") || "").toLowerCase());
function Zo(t) {
	return yl(t) || !0 === sl(t);
}
function tl(t) {
	let i = "", e = "";
	const s = (t) => {
		Po(t) && gl(t) && !Zo(t) && (i += ` ${Lo(t, Zo)}`, e = e || t.getAttribute("aria-label") || "", Er(t.childNodes, s));
	};
	s(t), i = i.replace(/\s+/g, " "), i = b(Ol(t, i, xl())) || b(i.replace(/[0-9][0-9\s-]*/g, " ").replace(/\s+/g, " "));
	const n = (Nl(i) ? i : "").toLowerCase();
	return {
		safeText: n,
		ariaLabel: b(t.getAttribute("aria-label") || (n ? "" : e)).toLowerCase()
	};
}
var il = [".ph-no-rageclick", ".ph-no-capture"];
var el = [
	"",
	"text",
	"search",
	"email",
	"password",
	"url",
	"tel",
	"number"
];
function sl(t) {
	var i;
	const e = null == (i = t.getAttribute) || null == (i = i.call(t, "contenteditable")) ? void 0 : i.toLowerCase();
	return "true" === e || "" === e || "plaintext-only" === e || "false" !== e && void 0;
}
function nl(t, i = !1) {
	if (t.isContentEditable) return !0;
	const e = /* @__PURE__ */ new Set();
	let s = t;
	for (; s;) {
		if (e.size >= 1e3 || e.has(s)) return !0;
		e.add(s);
		const t = sl(s);
		if (t || !1 === t && i) return t;
		const n = s.assignedSlot || s.parentNode;
		s = Io(n) ? n.host : n && Po(n) ? n : null;
	}
	return !1;
}
function rl(t, i) {
	if (!(typeof window > "u" ? void 0 : window) || ol(t)) return !1;
	let e, s, n;
	var r, o;
	if (N(i) ? (e = !!i && il, s = void 0, n = !1) : (e = null !== (r = null == i ? void 0 : i.css_selector_ignorelist) && void 0 !== r ? r : il, s = null == i ? void 0 : i.content_ignorelist, n = null !== (o = null == i ? void 0 : i.ignore_text_selection) && void 0 !== o && o), !1 === e) return !1;
	if (n && function(t) {
		if (!t || !Po(t)) return !1;
		if (Oo(t, "textarea")) return !0;
		if (Oo(t, "input")) return y(el, (t.getAttribute("type") || "").toLowerCase());
		const i = t.isContentEditable;
		return N(i) ? i : nl(t, !0);
	}(t)) return !1;
	const { targetElementList: l, isComplete: a } = ll(t, !1);
	return !(!a || s && function(t, { safeText: i, ariaLabel: e }) {
		let s;
		if (!0 === t) s = Wo;
		else {
			if (!T(t)) return !1;
			if (t.length > Ko) return ls.error(`[PostHog] content_ignorelist array cannot exceed ${Ko} items. Use css_selector_ignorelist for more complex matching.`), !1;
			s = t.map((t) => t.toLowerCase());
		}
		return s.some((t) => Qo(i, t) || Qo(e, t));
	}(s, function(t, i) {
		for (const t of i) if (Xo(t)) return tl(t);
		for (const t of i) {
			try {
				var e;
				if ("pointer" !== (null == (e = window) ? void 0 : e.getComputedStyle(t).getPropertyValue("cursor"))) break;
			} catch (t) {
				break;
			}
			const i = tl(t);
			if (i.safeText || i.ariaLabel) return i;
		}
		return tl(t);
	}(t, l)) || Ho(l, e));
}
var ol = (t) => !t || Oo(t, "html") || !Po(t);
var ll = (t, i) => {
	const e = typeof window > "u" ? void 0 : window;
	if (!e || ol(t)) return {
		parentIsUsefulElement: !1,
		targetElementList: [],
		isComplete: !1
	};
	let s = !1;
	const n = [t];
	let r = t;
	const o = /* @__PURE__ */ new Set([t]);
	for (; !Oo(r, "body");) {
		const t = r.assignedSlot || r.parentNode, l = Io(t) ? t.host : t && Po(t) ? t : null;
		if (!l) break;
		if (o.has(l) || o.size >= 1e3) return {
			parentIsUsefulElement: s,
			targetElementList: n,
			isComplete: !1
		};
		if (o.add(l), Io(t)) n.push(l), r = l;
		else {
			if (i || Uo.indexOf(l.tagName.toLowerCase()) > -1) s = !0;
			else try {
				const t = e.getComputedStyle(l);
				t && "pointer" === t.getPropertyValue("cursor") && (s = !0);
			} catch (t) {}
			n.push(l), r = l;
		}
	}
	return {
		parentIsUsefulElement: s,
		targetElementList: n,
		isComplete: !0
	};
};
function al(t) {
	const i = /* @__PURE__ */ new Set();
	let e = 0, s = t;
	for (; s;) {
		if (e++ >= 1e3 || i.has(s)) return !0;
		if (i.add(s), ul(s)) return !0;
		const t = s.assignedSlot || s.parentNode;
		s = Io(t) ? t.host : t && Po(t) ? t : null;
	}
	return !1;
}
function ul(t) {
	const i = Mo(t);
	return y(i, "ph-sensitive") || y(i, "ph-no-capture");
}
function hl(t, i) {
	var e;
	const s = t.assignedSlot;
	if (s && al(s)) return !0;
	if (!Po(t)) return !1;
	if (ul(t)) return !0;
	if (t.shadowRoot && cl(t.shadowRoot, i)) return !0;
	const n = Oo(t, "slot") && (null == (e = t.assignedNodes) ? void 0 : e.call(t)) || [];
	for (let t = 0; n.length > t; t++) {
		const e = n[t];
		if (e && cl(e, i)) return !0;
	}
	return !1;
}
function cl(t, i) {
	if (i.has(t)) return !1;
	for (let e = t; e;) {
		const s = i.has(e);
		if (!s && hl(e, i)) return !0;
		e = dl(e, t, s || i.has(e));
	}
	return i.add(t), !1;
}
function dl(t, i, e) {
	if (t.firstChild && !e) return t.firstChild;
	for (let e = t; e && e !== i; e = e.parentNode) if (e.nextSibling) return e.nextSibling;
	return null;
}
function vl(t) {
	if (Po(t)) return t;
	if (Io(t)) return t.host;
	const i = t.parentNode;
	return Io(i) ? i.host : Po(i) ? i : null;
}
function fl(t, i, e = !1) {
	return pl(t) ? e ? t : _l(t) : t.childNodes[i] || _l(t);
}
function pl(t) {
	const i = t.nodeType;
	return 3 === i || 4 === i || 7 === i || 8 === i;
}
function _l(t) {
	let i = t;
	for (; i && !i.nextSibling;) i = i.parentNode;
	return i ? i.nextSibling : null;
}
function gl(t) {
	if (al(t)) return !1;
	if (y(Mo(t), "ph-include")) return !0;
	const i = t.type || "";
	if (I(i)) switch (i.toLowerCase()) {
		case "hidden":
		case "password": return !1;
	}
	const e = t.name || t.id || "";
	return !I(e) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(e.replace(/[^a-zA-Z0-9]/g, ""));
}
function ml(t) {
	return yl(t) || nl(t);
}
function yl(t) {
	return Oo(t, "input") && ![
		"button",
		"checkbox",
		"submit",
		"reset"
	].includes(t.type) || Oo(t, "select") || Oo(t, "textarea");
}
var bl = 1e5;
var wl = 1e4;
var $l = 4;
var Sl = 4096;
var El = 3;
var kl = 2;
var xl = () => ({
	nodes: wl * El,
	length: bl * El,
	extraReadingsGranted: !1
});
function Tl(t, i, e) {
	const s = [], n = [t];
	let r = 0, o = 0;
	for (; n.length;) {
		if (++o > wl || 0 > --i.nodes || 0 > i.length) return;
		const t = n.pop();
		if (Ro(t)) {
			s.push(t.textContent || "");
			const e = s[s.length - 1].length;
			if (r += e, i.length -= e, r > bl || 0 > i.length) return;
		} else {
			const s = Cl(t, e);
			if (n.length + s.length > Math.min(wl - o, i.nodes)) return;
			for (let t = s.length - 1; t >= 0; t--) n.push(s[t]);
		}
	}
	return s;
}
function Cl(t, i) {
	var e;
	const s = t.shadowRoot;
	if (s && (i.hasShadowHost = !0, "light" !== i.mode)) return s.childNodes;
	if ("light" === i.mode) return t.childNodes || [];
	const n = Oo(t, "slot") ? null == (e = t.assignedNodes) ? void 0 : e.call(t) : void 0;
	return n && n.length && (i.hasAssignedSlot = !0, "assigned" === i.mode) ? n : t.childNodes || [];
}
function Pl(t) {
	for (let i = 0; t.length > i; i++) {
		let e = "";
		for (let s = i; t.length > s && 19 >= e.length + t[s].length; s++) if (e += t[s], et.test(e) && ot(e)) return !0;
	}
	return !1;
}
function Ol(t, i, e) {
	const s = at(i).replace(/[ ]+/g, " ");
	if (!/[0-9]/.test(s)) return s;
	const n = {
		mode: "assigned",
		hasAssignedSlot: !1,
		hasShadowHost: !1
	};
	return Rl(Tl(t, e, n)) ? "" : ((n.hasAssignedSlot || n.hasShadowHost) && function(t) {
		t.extraReadingsGranted || (t.extraReadingsGranted = !0, t.nodes += wl * El * kl, t.length += bl * El * kl);
	}(e), n.hasAssignedSlot && (n.mode = "fallback", Rl(Tl(t, e, n))) || n.hasShadowHost && (n.mode = "light", Rl(Tl(t, e, n))) ? "" : s);
}
var Rl = (t) => !t || jl(t.join(" ")) || jl(t.join("")) || function(t) {
	const i = [];
	for (let e = 0; t.length >= e; e++) {
		const s = t[e];
		if (!R(s) && /^\s*[0-9]+\s*$/.test(s)) i.push(s.trim());
		else if (R(s) || /\S/.test(s)) {
			if (Pl(i)) return !0;
			i.length = 0;
		}
	}
	return !1;
}(t);
function Il(t) {
	return /[%+]/.test(t) ? Ml(t.replace(/\+/g, " ")) : t;
}
var Fl = "(?:%[89ab][0-9a-f])";
var Al = new RegExp([
	"%[0-7][0-9a-f]",
	`%c[2-9a-f]${Fl}`,
	`%d[0-9a-f]${Fl}`,
	`%e0%[ab][0-9a-f]${Fl}`,
	`%e[1-9a-cef]${Fl}{2}`,
	`%ed%[89][0-9a-f]${Fl}`,
	`%f0%[9ab][0-9a-f]${Fl}{2}`,
	`%f[1-3]${Fl}{3}`,
	`%f4%8[0-9a-f]${Fl}{2}`
].join("|"), "gi");
function Ml(t) {
	return t.replace(Al, decodeURIComponent);
}
function jl(t) {
	return ((t) => at(t) !== t)(t) || Dl(t);
}
function Dl(t) {
	let i = t;
	for (let e = 0;; e++) {
		const s = Il(i);
		if (s === i) return !1;
		if (e > 0 && Ml(i) !== i && (e >= $l || t.length > Sl)) return !0;
		if (ut(s)) return !0;
		i = s;
	}
}
function Nl(t, i = !0) {
	if (M(t)) return !1;
	if (I(t)) {
		if (i && t.length > 1e5) return !1;
		let e;
		if (t = b(t), e = i ? ut(t) || Dl(t) : function(t) {
			const i = t.length;
			let e = 0;
			for (; i > e;) {
				if (!ct(t.charCodeAt(e)) || e > 0 && dt(t.charCodeAt(e - 1))) {
					e++;
					continue;
				}
				let s = e, n = -1;
				for (; i > s;) {
					const e = t.charCodeAt(s);
					if (ct(e)) s + 1 !== i && dt(t.charCodeAt(s + 1)) || (n = s);
					else if (32 !== e && 45 !== e) break;
					s++;
				}
				if (n > e) {
					const i = t.slice(e, n + 1).replace(/[- ]/g, "");
					for (let t = 0; i.length > t; t++) for (const e of ht) {
						const s = t + e;
						if (i.length >= s) {
							const e = i.slice(t, s);
							if (et.test(e) && ot(e)) return !0;
						}
					}
				}
				e = s;
			}
			return !1;
		}(t), e) return !1;
		if (i ? rt.test(t) : function(t) {
			let i;
			for (vt.lastIndex = 0; i = vt.exec(t);) {
				const t = i[1], e = i[3];
				if (!(t && e && ft.test(t) && ft.test(e))) return !0;
			}
			return !1;
		}(t)) return !1;
	}
	return !0;
}
function Ll(t) {
	const i = xl();
	let e = No(t, i);
	return e = Ol(t, `${e} ${Bl(t, i)}`, i).trim(), Nl(e) ? e : "";
}
function Bl(t, i) {
	let e = "";
	return t && t.childNodes && t.childNodes.length && Er(t.childNodes, function(t) {
		var s;
		if (t && "span" === (null == (s = t.tagName) ? void 0 : s.toLowerCase())) try {
			const s = No(t, i);
			e = `${e} ${s}`.trim(), t.childNodes && t.childNodes.length && (e = `${e} ${Bl(t, i)}`.trim());
		} catch (t) {
			ls.error("[AutoCapture]", t);
		}
	}), e;
}
function Ul(t) {
	return t.replace(/"|\\"/g, "\\\"");
}
function zl(t) {
	const i = t.attr__class;
	if (i) return T(i) ? i : Fo(i);
}
var Hl = as("[Dead Clicks]");
var ql = () => !0;
var Vl = (t) => {
	var i;
	const e = !!(null == (i = t.instance.persistence) ? void 0 : i.get_property(Gn)), s = t.instance.config.capture_dead_clicks;
	return N(s) ? s : !!P(s) || e;
};
var Wl = class {
	get lazyLoadedDeadClicksAutocapture() {
		return this.rc;
	}
	constructor(t, i, e) {
		this.instance = t, this.isEnabled = i, this.onCapture = e, this.startIfEnabledOrStop();
	}
	onRemoteConfig(t) {
		if (!t.ok) return;
		const i = t.config;
		"captureDeadClicks" in i && (this.instance.persistence && this.instance.persistence.register({ [Gn]: i.captureDeadClicks }), this.startIfEnabledOrStop());
	}
	startIfEnabledOrStop() {
		this.isEnabled(this) ? this.oc(() => {
			this.lc();
		}) : this.stop();
	}
	oc(t) {
		var i, e;
		(null == (i = c.__PosthogExtensions__) ? void 0 : i.initDeadClicksAutocapture) ? t() : null == (e = ds(this.instance)) || e(this.instance, "dead-clicks-autocapture", (i) => {
			i ? Hl.error("failed to load script", i) : t();
		});
	}
	lc() {
		var t;
		if (s) {
			if (!this.rc && (null == (t = c.__PosthogExtensions__) ? void 0 : t.initDeadClicksAutocapture)) {
				const t = P(this.instance.config.capture_dead_clicks) ? Ai({}, this.instance.config.capture_dead_clicks) : {};
				t.__onCapture = this.onCapture, this.onCapture && (t.capture_dead_swipes = !1), this.rc = c.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t), this.rc.start(s), Hl.info("starting...");
			}
		} else Hl.error("`document` not found. Cannot start.");
	}
	stop() {
		this.rc && (this.rc.stop(), this.rc = void 0, Hl.info("stopping..."));
	}
	discardPending() {
		var t, i;
		null == (t = this.rc) || null == (i = t.discardPending) || i.call(t);
	}
};
var Gl = as("[SegmentIntegration]");
function Kl(t, i, e = !0) {
	const s = t.config.segment;
	if (!s) return i();
	const { analytics: n, filterProperties: r } = ((t) => C(t.register))(o = s) ? { analytics: o } : o;
	var o;
	(function(t, i, e, s) {
		const n = (i) => {
			const n = () => i.anonymousId() || Ur();
			t.config.get_device_id = n, s && i.id() && (t.register({
				distinct_id: i.id(),
				$device_id: n()
			}), t.persistence.set_property(er, _r)), e(s ? void 0 : i.anonymousId() || void 0);
		}, r = i.user();
		"then" in r && C(r.then) ? r.then(n) : n(r);
	})(t, n, (e) => {
		n.register(((t, i, { filterProperties: e } = {}) => {
			"undefined" != typeof Promise && Promise.resolve || Gl.warn("This browser does not have Promise support, and can not use the segment integration");
			const s = (s, n) => {
				if (!n) return s;
				const r = !!i && s.event.anonymousId === i && !s.event.userId;
				r || s.event.userId || s.event.anonymousId === t.get_distinct_id() || (Gl.info("No userId set, resetting PostHog"), t.reset()), r || (i = void 0), s.event.userId && s.event.userId !== t.get_distinct_id() && (Gl.info("UserId set, identifying with PostHog"), t.identify(s.event.userId));
				let o = t.calculateEventProperties(n, s.event.properties);
				if (!M(e)) {
					const t = s.event.properties || {}, i = {};
					for (const e of Object.keys(o)) k.call(t, e) || (i[e] = o[e]);
					const n = ((t, i) => {
						const e = T(t) ? t : [t];
						let s = Ai({}, i);
						for (const t of e) try {
							if (s = t(s), M(s)) return null;
						} catch (t) {
							return Gl.error("Error in Segment filterProperties:", t), null;
						}
						return s;
					})(e, i);
					if (M(n)) return s;
					o = n;
				}
				return s.event.properties = Object.assign({}, o, s.event.properties), s;
			};
			return {
				name: "PostHog JS",
				type: "enrichment",
				version: "1.0.0",
				isLoaded() {
					return !0;
				},
				load() {
					return Promise.resolve();
				},
				track(t) {
					return s(t, t.event.event);
				},
				page(t) {
					return s(t, yr);
				},
				identify(t) {
					return s(t, wr);
				},
				screen(t) {
					return s(t, "$screen");
				}
			};
		})(t, e, { filterProperties: r })).then(() => {
			i();
		}, (t) => {
			Gl.error("Failed to register the Segment integration", t), i();
		});
	}, e);
}
var Jl = "posthog-js";
function Yl(t, { organization: i, projectId: e, prefix: s, severityAllowList: n = ["error"], sendExceptionsToPostHog: r = !0 } = {}) {
	return (o) => {
		var l, a, u, h, c;
		if ("*" !== n && !n.includes(o.level) || !t.__loaded) return o;
		o.tags || (o.tags = {});
		const d = t.requestRouter.endpointFor("ui", `/project/${t.config.token}/person/${t.get_distinct_id()}`);
		o.tags["PostHog Person URL"] = d, function(t) {
			const i = t.get_property(Qn);
			return P(i) && i.sessionId === t.get_session_id() && j(i.size) && i.size > 0;
		}(t) && (o.tags["PostHog Recording URL"] = t.get_session_replay_url({ withTimestamp: !0 }));
		const v = (null == (l = o.exception) ? void 0 : l.values) || [], f = v.map((t) => Ai(Ai({}, t), {}, { stacktrace: t.stacktrace ? Ai(Ai({}, t.stacktrace), {}, {
			type: "raw",
			frames: (t.stacktrace.frames || []).map((t) => Ai(Ai({}, t), {}, { platform: "web:javascript" }))
		}) : void 0 })), p = {
			$exception_message: (null == (a = v[0]) ? void 0 : a.value) || o.message,
			$exception_type: null == (u = v[0]) ? void 0 : u.type,
			$exception_level: o.level,
			$exception_list: f,
			$sentry_event_id: o.event_id,
			$sentry_exception: o.exception,
			$sentry_exception_message: (null == (h = v[0]) ? void 0 : h.value) || o.message,
			$sentry_exception_type: null == (c = v[0]) ? void 0 : c.type,
			$sentry_tags: o.tags
		};
		var _;
		return i && e && (p.$sentry_url = (s || "https://sentry.io/organizations/") + i + "/issues/?project=" + e + "&query=" + o.event_id), r && (null == (_ = t.exceptions) || _.sendExceptionEvent(p)), o;
	};
}
var Ql = class {
	constructor(t, i, e, s, n, r) {
		this.name = Jl, this.setupOnce = function(o) {
			o(Yl(t, {
				organization: i,
				projectId: e,
				prefix: s,
				severityAllowList: n,
				sendExceptionsToPostHog: null == r || r
			}));
		};
	}
};
var Xl = class {
	constructor(t) {
		this.ac = (t, i, e) => {
			e && (e.noSessionId || e.activityTimeout || e.sessionPastMaximumLength || e.crossTabAdoption) && (ls.info("[PageViewManager] Session rotated, clearing pageview state", {
				sessionId: t,
				changeReason: e
			}), this.uc = void 0, this._instance.scrollManager.resetContext());
		}, this._instance = t, this.cc();
	}
	cc() {
		var t;
		this.hc = null == (t = this._instance.sessionManager) ? void 0 : t.onSessionId(this.ac);
	}
	destroy() {
		var t;
		null == (t = this.hc) || t.call(this), this.hc = void 0;
	}
	doPageView(i, e) {
		var s;
		const n = this.dc(i, e);
		return this.uc = {
			pathname: null !== (s = null == t ? void 0 : t.location.pathname) && void 0 !== s ? s : "",
			pageViewId: e,
			timestamp: i
		}, this._instance.scrollManager.resetContext(), n;
	}
	doPageLeave(t) {
		var i;
		return this.dc(t, null == (i = this.uc) ? void 0 : i.pageViewId);
	}
	doEvent() {
		var t;
		return { $pageview_id: null == (t = this.uc) ? void 0 : t.pageViewId };
	}
	dc(t, i) {
		const e = this.uc;
		if (!e) return { $pageview_id: i };
		let s = {
			$pageview_id: i,
			$prev_pageview_id: e.pageViewId
		};
		const n = this._instance.scrollManager.getContext();
		if (n && !this._instance.config.disable_scroll_properties) {
			let { maxScrollHeight: t, lastScrollY: i, maxScrollY: e, maxContentHeight: r, lastContentY: o, maxContentY: l } = n;
			if (!(R(t) || R(i) || R(e) || R(r) || R(o) || R(l))) {
				t = Math.ceil(t), i = Math.ceil(i), e = Math.ceil(e), r = Math.ceil(r), o = Math.ceil(o), l = Math.ceil(l);
				const n = t > 1 ? tt(i / t, 0, 1, ls) : 1, a = t > 1 ? tt(e / t, 0, 1, ls) : 1, u = r > 1 ? tt(o / r, 0, 1, ls) : 1, h = r > 1 ? tt(l / r, 0, 1, ls) : 1;
				s = kr(s, {
					$prev_pageview_last_scroll: i,
					$prev_pageview_last_scroll_percentage: n,
					$prev_pageview_max_scroll: e,
					$prev_pageview_max_scroll_percentage: a,
					$prev_pageview_last_content: o,
					$prev_pageview_last_content_percentage: u,
					$prev_pageview_max_content: l,
					$prev_pageview_max_content_percentage: h
				});
			}
		}
		return e.pathname && (s.$prev_pageview_pathname = e.pathname), e.timestamp && (s.$prev_pageview_duration = (t.getTime() - e.timestamp.getTime()) / 1e3), s;
	}
};
var Zl = ["flags", "surveys"];
var ta = { exposure: "hidden" };
var ia = ((t, i) => {
	const e = {};
	return Object.keys(i).forEach((t) => {
		e[t] = i[t];
	}), t.forEach(([t, i]) => {
		i.forEach((i) => {
			e[i] = t;
		});
	}), e;
})([
	[ta, [
		"$people_distinct_id",
		Un,
		"__cmpns",
		qn,
		zn,
		Hn,
		Vn,
		Wn,
		Jn,
		un,
		Kn,
		yn,
		"$session_recording_enabled_server_side",
		Yn,
		Qn,
		vs,
		xs,
		Ts,
		$s,
		ws,
		jn,
		Dn,
		Zn,
		tr,
		ir,
		Ss,
		Es,
		_s,
		er,
		sr,
		nr,
		rr,
		or,
		lr,
		ar,
		vr,
		fr,
		$n,
		Sn,
		En,
		kn,
		xn,
		Tn,
		Cn
	]],
	[{
		exposure: "hidden",
		storageGroup: "flags"
	}, [
		bs,
		fs,
		ps,
		ks,
		ys
	]],
	[{
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	}, [ms, gs]]
], {
	[bn]: {
		exposure: "event",
		shouldSkipFromEventProperties: A
	},
	[In]: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[Fn]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	}
});
var ea = [
	"$posthog_sr_group_event_trigger_",
	"$posthog_sr_group_url_trigger_",
	"$posthog_sr_group_sampling_"
];
var sa = (t) => ((t, i) => ia[i] || (ea.some((t) => 0 === i.indexOf(t)) ? ta : void 0))(0, t);
var na;
var ra;
var oa;
var la = !1;
function aa() {
	try {
		var t;
		if (typeof Intl > "u" || !Intl) return;
		const i = Intl.DateTimeFormat, e = null == i || null == (t = i.prototype) ? void 0 : t.resolvedOptions;
		if (la && i === na && e === ra) return oa;
		const s = Intl.DateTimeFormat().resolvedOptions().timeZone;
		return na = i, ra = e, oa = s, la = !0, s;
	} catch (t) {
		return;
	}
}
var ua = (t) => {
	const i = typeof document > "u" ? void 0 : document, e = null == i ? void 0 : i.createElement("a");
	return R(e) ? null : (e.href = t, e);
};
var ha = "<masked>";
var ca = [
	"gclid",
	"gclsrc",
	"dclid",
	"gbraid",
	"wbraid",
	"fbclid",
	"msclkid",
	"twclid",
	"li_fat_id",
	"igshid",
	"ttclid",
	"rdt_cid",
	"epik",
	"qclid",
	"sccid",
	"oppref",
	"bfcid",
	"irclid",
	"_kx"
];
var da = ["ScCid", "SsCid"];
var va = (() => [
	...ca,
	...da,
	"sscid"
])();
var fa = function(t, i, e) {
	if (!(t && i && i.length && t.includes("?"))) return t;
	const s = t.split(/#(.*)/), n = s[1], r = (s[0] || "").split(/\?(.*)/), o = r[1];
	if (null == o) return t;
	const l = new Set(i), a = (t) => !!l.has(t) || (t.includes("%") || t.includes("+")) && l.has(((t) => {
		const i = t.replace(/\+/g, " ");
		try {
			return decodeURIComponent(i);
		} catch (t) {
			return i.replace(/(?:%[0-9a-fA-F]{2})+/g, (t) => {
				try {
					return decodeURIComponent(t);
				} catch (i) {
					return t.replace(/%[0-7][0-9a-fA-F]/g, (t) => decodeURIComponent(t));
				}
			});
		}
	})(t)), u = r[0], h = o.split("&"), c = [];
	for (let t = 0; h.length > t; t++) {
		const i = h[t].split("?");
		let s = 0;
		for (; i.length > s && !a(i[s].split("=")[0]);) s++;
		c.push(i.length > s ? i.slice(0, s).concat(i[s].split("=")[0] + "=" + e).join("?") : h[t]);
	}
	let d = u + "?" + c.join("&");
	return null != n && (d += "#" + n), d;
};
var pa = () => {
	try {
		return "u" > typeof window && !1 !== window.navigator.onLine;
	} catch (t) {
		return !1;
	}
};
var _a$1 = (t, i) => t >= i && pa();
var ga = (t, i, e, s) => {
	if (0 === t) {
		if (pa()) {
			const t = i + 1;
			return t === e && s(), t;
		}
		return i;
	}
	return 0;
};
var ma = (t, i) => {
	try {
		let e;
		return JSON.stringify(t, (t, i) => {
			var s;
			return H(i) ? (null !== (s = e) && void 0 !== s || (e = /* @__PURE__ */ new WeakMap()), e.has(i) || e.set(i, Pr(i)), e.get(i)) : "bigint" == typeof i ? i.toString() : i;
		}, i);
	} catch (i) {
		return S(t);
	}
};
var ya = function(t, i) {
	const e = ((t.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
	let s;
	for (let t = 0; e.length > t; t++) {
		const n = e[t].split(/=(.*)/);
		if (n[0] === i) {
			s = n;
			break;
		}
	}
	if (!T(s) || 2 > s.length) return "";
	{
		let t = s[1].replace(/\+/g, " ");
		try {
			t = decodeURIComponent(t);
		} catch (i) {
			ls.error("Skipping decoding for malformed query param: " + t);
		}
		return t;
	}
};
var ba = function(t, i) {
	const e = t.match(new RegExp(i + "=([^&]*)"));
	return e ? e[1] : null;
};
var wa = { sccid: da };
var $a = (() => [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...ca
])();
var Sa = ["li_fat_id"];
function Ea(t, i, e) {
	if (!s) return {};
	const n = i ? [...va, ...e || []] : [], r = ka(fa(s.URL, n, ha), t);
	return kr(function() {
		const t = {};
		return Er(Sa, function(i) {
			const e = ((t) => {
				if (!s) return;
				let i;
				try {
					i = s.cookie;
				} catch (t) {
					return null;
				}
				return Ar(i, t);
			})(i);
			t[i] = e || null;
		}), t;
	}(), r);
}
function ka(t, i) {
	const e = $a.concat(i || []), s = {};
	return Er(e, function(i) {
		let e = ya(t, i);
		!e && k.call(wa, i) && Sr(wa[i], function(i) {
			e = e || ya(t, i);
		}), s[i] = e || null;
	}), s;
}
var xa = [
	["google", /^https?:\/\/([^/?#]*\.)?google\.([a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})([/?#:]|$)/i],
	["bing", /^https?:\/\/([^/?#]*\.)?bing\.com([/?#:]|$)/i],
	["yahoo", /^https?:\/\/([^/?#]*\.)?yahoo\.com([/?#:]|$)/i],
	["duckduckgo", /^https?:\/\/([^/?#]*\.)?duckduckgo\.com([/?#:]|$)/i]
];
function Ta(t) {
	const i = function(t) {
		if (!t) return null;
		for (const [i, e] of xa) if (e.test(t)) return i;
		return null;
	}(t), e = "yahoo" != i ? "q" : "p", s = {};
	if (!A(i)) {
		s.$search_engine = i;
		const n = ya(t, e);
		n.length && (s.ph_keyword = n);
	}
	return s;
}
function Ca() {
	return navigator.language || navigator.userLanguage;
}
function Pa() {
	const t = Ca();
	return "string" == typeof t ? t.split("-")[0] : void 0;
}
var Oa = "$direct";
function Ra() {
	return (null == s ? void 0 : s.referrer) || Oa;
}
function Ia(t, i, e = !1) {
	const s = t ? [...va, ...i || []] : [], r = e ? Ti(null == n ? void 0 : n.href) : null == n ? void 0 : n.href, o = null == r ? void 0 : r.substring(0, 1e3);
	return {
		r: Ra().substring(0, 1e3),
		u: o ? fa(o, s, ha) : void 0
	};
}
function Fa(t, i = !1, e, s) {
	var n;
	const { r, u: o } = t, l = i ? Ti(o) : o, a = l && e ? fa(l, [...va, ...s || []], ha) : l, u = {
		$referrer: r,
		$referring_domain: null == r ? void 0 : r == Oa ? Oa : null == (n = ua(r)) ? void 0 : n.host
	};
	if (a) {
		u.$current_url = a;
		const t = ua(a);
		u.$host = null == t ? void 0 : t.host, u.$pathname = null == t ? void 0 : t.pathname, kr(u, ka(a));
	}
	if (r) kr(u, Ta(r));
	return u;
}
var Aa;
function Ma(i, e, s, r = !1) {
	var o, l, a;
	if (!u) return {};
	const h = i ? [...va, ...e || []] : [], c = "u" > typeof navigator ? navigator : void 0, d = null == c ? void 0 : c.vendor, v = !!function() {
		const t = "u" > typeof navigator ? navigator : void 0;
		return (null == t ? void 0 : t.brave) ? { brave: !0 } : {};
	}().brave, f = null == c || null == (o = c.userAgentData) ? void 0 : o.platform, _ = null == t || null == (l = t.screen) ? void 0 : l.width, g = null == t || null == (a = t.screen) ? void 0 : a.height, m = function(t, i, e, s, n, r, o, l, a) {
		if (Aa && Aa.userAgent === t && Aa.vendor === i && Aa.brave === e && Aa.detectGoogleSearchApp === s && Aa.userAgentDataPlatform === n && Aa.maxTouchPoints === r && Aa.screenWidth === o && Aa.screenHeight === l && Aa.devicePixelRatio === a) return Aa.properties;
		const [u, h] = vi(t), [c, d] = function(t) {
			for (let i = 0; gi.length > i; i++) {
				const [e, s, n] = gi[i], r = t.match(e);
				if (r) {
					const i = n && t.match(n) || r;
					return [s, (null == i ? void 0 : i[1]) || ""];
				}
			}
			return ["", ""];
		}(t), v = e ? { brave: !0 } : {}, f = {};
		R(s) || (f.detectGoogleSearchApp = s);
		const p = {};
		R(n) || (p.userAgentDataPlatform = n), R(r) || (p.maxTouchPoints = r), R(o) || (p.screenWidth = o), R(l) || (p.screenHeight = l), R(a) || (p.devicePixelRatio = a);
		const _ = kr(Cr({
			$os: u,
			$os_version: h,
			$browser: ui(t, i, v, f),
			$webview_app: c,
			$webview_app_version: d,
			$device: fi(t),
			$device_type: pi(t, p)
		}), {
			$raw_user_agent: t.length > 1e3 ? t.substring(0, 997) + "..." : t,
			$browser_version: ci(t, i, v, f)
		});
		return Aa = {
			userAgent: t,
			vendor: i,
			brave: e,
			detectGoogleSearchApp: s,
			userAgentDataPlatform: n,
			maxTouchPoints: r,
			screenWidth: o,
			screenHeight: l,
			devicePixelRatio: a,
			properties: _
		}, _;
	}(u, d, v, s, f, null == c ? void 0 : c.maxTouchPoints, _, g, null == t ? void 0 : t.devicePixelRatio), y = aa(), b = function() {
		try {
			return (/* @__PURE__ */ new Date()).getTimezoneOffset();
		} catch (t) {
			return;
		}
	}(), w = kr({}, m, {
		$timezone: I(y) && y.length > 0 ? y : void 0,
		$timezone_offset: j(b) ? b : void 0,
		$current_url: fa(r ? Ti(null == n ? void 0 : n.href) : null == n ? void 0 : n.href, h, ha),
		$host: null == n ? void 0 : n.host,
		$pathname: null == n ? void 0 : n.pathname,
		$browser_language: Ca(),
		$browser_language_prefix: Pa(),
		$screen_height: g,
		$screen_width: _,
		$viewport_height: null == t ? void 0 : t.innerHeight,
		$viewport_width: null == t ? void 0 : t.innerWidth,
		$lib: p.LIB_NAME,
		$lib_version: p.LIB_VERSION,
		$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
		$time: Date.now() / 1e3
	});
	return p.SDK_DIST_CHANNEL && (w.$sdk_dist_channel = p.SDK_DIST_CHANNEL), w;
}
var ja = {
	flags: gs,
	surveys: Fn
};
var Da = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
];
var Na = (t) => `${t}_cookie_identity_change_pending`;
var La = 1e3;
var Ba = (t) => {
	if (La >= t.length && encodeURIComponent(JSON.stringify(t).slice(1, -1)).length <= La) return t;
	let i = "", e = 0;
	for (const s of t) {
		const t = encodeURIComponent(JSON.stringify(s).slice(1, -1)).length;
		if (e + t > La) break;
		i += s, e += t;
	}
	return i;
};
var Ua = "main";
var za = [
	bs,
	fs,
	ps,
	ks,
	ms,
	gs,
	ys,
	$s
];
var Ha = (t) => -1 !== za.indexOf(t);
var qa = [zn, Hn];
var Va = (t) => -1 !== qa.indexOf(t);
var Wa = (t, i) => {
	try {
		return JSON.stringify(t) === JSON.stringify(i);
	} catch (e) {
		return t === i;
	}
};
var Ga = (t) => {
	if (!t) return {};
	const i = JSON.parse(t);
	return P(i) ? i : {};
};
var Ka = [
	"config_version",
	"rule_type",
	"rule_id",
	"variant_key",
	"forced_variant"
];
var Ja = (t) => {
	const i = t[ps];
	if (!P(i)) return t;
	let e = !1;
	for (const t in i) if ({}.hasOwnProperty.call(i, t)) {
		var s;
		const n = i[t];
		if (P(n) && "value" in n && 1 === (null == (s = n.metadata) ? void 0 : s.config_version)) {
			e = !0;
			break;
		}
	}
	if (!e) return t;
	const n = {};
	for (const t in i) {
		var r;
		if (!{}.hasOwnProperty.call(i, t)) continue;
		const e = i[t];
		let s = e;
		if (P(e) && "value" in e && 1 === (null == (r = e.metadata) ? void 0 : r.config_version)) {
			const t = Ai(Ai({}, e), {}, { metadata: Ai({}, e.metadata) });
			delete t.value;
			for (let i = 0; Ka.length > i; i++) delete t.metadata[Ka[i]];
			s = t;
		}
		"__proto__" === t ? Object.defineProperty(n, t, {
			value: s,
			writable: !0,
			enumerable: !0,
			configurable: !0
		}) : n[t] = s;
	}
	return Ai(Ai({}, t), {}, { [ps]: n });
};
var Ya = (t, i) => {
	Er(t, (e, s) => {
		const n = sa(s);
		n && "event" !== n.exposure || {}.hasOwnProperty.call(i, s) || delete t[s];
	});
};
var Qa = class {
	constructor(i, e, s = !0, n = !i.cookieless_mode) {
		if (this.fc = {}, this.vc = !1, this.gc = !1, this.mc = !1, this.yc = !1, this.bc = !1, this._c = /* @__PURE__ */ new Map(), this.wc = !1, this.kc = !1, this.Sc = !1, this.xc = /* @__PURE__ */ new Set(), this.$c = /* @__PURE__ */ new Set(), this.Y = i, this.Cc = s, this.props = {}, this.Tc = void 0, this.Mc = ((t) => {
			let i = "";
			return t.token && (i = t.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), t.persistence_name ? "ph_" + t.persistence_name : "ph_" + i + "_posthog";
		})(i), this.ao = i.disable_persistence || !!e, this.nc = this.Ic(i), this.mc = this.Ec(i), this.load(n), this.Ac(), i.debug && ls.info("Persistence loaded", i.persistence, Ai({}, this.props)), this.update_config(i, i, e), this.save(), t) {
			const i = () => this.flush();
			Ir(t, "beforeunload", i, { capture: !1 }), Ir(t, "pagehide", i, { capture: !1 }), this.ki = (i) => {
				if (this.vc && (!i.storageArea || i.storageArea === (null == t ? void 0 : t.localStorage)) && i.key) if (i.key !== this.Mc) {
					if (this.mc) {
						const t = Zl.find((t) => i.key === this.Rc(t));
						t && this.Oc(i.key, t);
					}
				} else this.Oc(i.key, Ua);
			}, Ir(t, "storage", this.ki);
		}
	}
	reconcileFeatureFlagsBeforeMerge() {
		return !(this.ao || this.bc || this.wc) && this.Pc();
	}
	markCrossTabFeatureFlagChanges(t) {
		Object.entries(t).forEach(([t, i]) => {
			const e = this._c.get(t);
			if (!Ha(t) || !0 === e) return;
			if (!0 === i) return void this.Fc(t, !0);
			const s = new Set(e || []);
			i.forEach((t) => s.add(t)), s.size && this.Fc(t, s);
		});
	}
	onCrossTabFeatureFlagChange(t) {
		return this.$c.add(t), () => this.$c.delete(t);
	}
	destroy() {
		this.ki && t && (t.removeEventListener("storage", this.ki), this.ki = void 0), this.$c.clear();
	}
	Oc(t, i, e = !0) {
		if (this.ao) return !1;
		let s, n;
		try {
			if (n = oo.Ie(t), A(n)) {
				const t = this.Dc(i);
				return t.storageValue = null, i !== Ua ? t.persisted = !1 : (this.Lc({}), this.Nc(null)), !1;
			}
			s = Ga(n);
		} catch (t) {
			return !1;
		}
		i === Ua && (this.Lc(s), this.Nc(n));
		const r = i === Ua ? s : oo.Re(this.Mc);
		if (r && this.jc(r)) return !1;
		const o = this.qc(s, i, e);
		return i === Ua && this.mc && !Wa(this.Bc().main, s) || this.zc(s, i, !0, n), o;
	}
	jc(t) {
		const i = this.props[Nn], e = t[Nn];
		return !R(i) && !R(e) && i !== e;
	}
	zc(t, i, e, s) {
		const n = this.Dc(i);
		n.storageValue = s, i !== Ua && (n.persisted = e);
		try {
			n.fingerprint = this.Hc(t, i);
		} catch (t) {
			n.fingerprint = void 0;
		}
	}
	qc(t, i, e) {
		let s = !1;
		return za.forEach((e) => {
			var n;
			const r = null == (n = sa(e)) ? void 0 : n.storageGroup;
			if (i === Ua && this.mc && r || i !== Ua && r !== i) return;
			const o = e in t, l = this.Uc(e, o ? t[e] : void 0), a = this._c.has(e) ? e in this.props : o;
			a === e in this.props && Wa(l, this.props[e]) || (a ? this.Wc(e, l, !1) : this.Vc(e, !1), s = !0);
		}), s && e && this.$c.forEach((t) => t()), s;
	}
	Lc(t) {
		const i = this.gc && this.Y.cookieWinsOnConflict ? [...ao, ...this.Y.cookie_persisted_properties || []] : [];
		qa.forEach((e) => {
			this.xc.has(e) || -1 !== i.indexOf(e) || (e in t ? Wa(t[e], this.props[e]) || this.Wc(e, t[e], !1) : e in this.props && this.Vc(e, !1));
		});
	}
	Gc() {
		return this.gc && this.vc && !this.Y.cookieWinsOnConflict;
	}
	Qc() {
		if (!this.Gc()) return { observed: !1 };
		let t, i;
		try {
			t = no.Ie(this.Mc) || void 0;
		} catch (t) {
			return { observed: !1 };
		}
		if (!t || t === this.Jc) return {
			observed: !0,
			value: t
		};
		this.Jc = t;
		try {
			i = co(JSON.parse(t));
		} catch (i) {
			return {
				observed: !0,
				value: t
			};
		}
		return qa.forEach((t) => {
			!(t in i) || t in this.props || this.xc.has(t) || this.Wc(t, i[t], !1);
		}), {
			observed: !0,
			value: t
		};
	}
	Zc(t, i) {
		if (this.Gc() && "" !== i) try {
			let e;
			if (R(i)) {
				const i = vo(t, this.Y.cookie_persisted_properties || []);
				if (O(i)) return;
				e = JSON.stringify(i);
			} else e = i;
			if (e === this.Jc) return;
			const s = no.Ie(this.Mc) || void 0;
			s === e && (this.Jc = s);
		} catch (t) {}
	}
	Pc() {
		if (!this.vc) return !1;
		try {
			this.Sc = !1;
			const t = oo.Ie(this.Mc), i = this.Dc(Ua);
			let e, s = !1, n = !1;
			if (t !== i.storageValue) if (A(t)) I(i.storageValue) && this.Lc({}), i.storageValue = null;
			else {
				if (e = Ga(t), this.Lc(e), this.Sc = !this.kc && this.jc(e), this.Sc) return !1;
				n = this.qc(e, Ua, !1), !this.mc || Wa(this.Bc().main, e) ? this.zc(e, Ua, !0, t) : i.storageValue = t, s = !0;
			}
			return this.mc && Zl.forEach((t) => {
				const i = oo.Ie(this.Rc(t)), r = this.Dc(t), o = e || {}, l = s && za.some((i) => {
					var e;
					return (null == (e = sa(i)) ? void 0 : e.storageGroup) === t && i in o;
				});
				if (i === r.storageValue && !l) return;
				if (A(i)) return r.storageValue = null, r.persisted = !1, void (l && (n = this.qc(o, t, !1) || n));
				const a = Ga(i);
				n = this.qc(a, t, !1) || n, this.zc(a, t, !0, i);
			}), n;
		} catch (t) {
			return !1;
		}
	}
	Fc(t, i) {
		this._c.set(t, i);
		const e = sa(t);
		null != e && e.volatile || (this.Dc((this.mc ? null == e ? void 0 : e.storageGroup : void 0) || Ua).fingerprint = void 0, this.Kc(t));
	}
	Yc() {
		za.forEach((t) => this._c.set(t, !0));
	}
	Ac() {
		if (this.vc) try {
			const t = oo.Ie(this.Mc), i = Ga(t);
			this.Dc(Ua).storageValue = t, this.ao || this.Nc(t), za.forEach((t) => {
				var e;
				const s = this.mc ? null == (e = sa(t)) ? void 0 : e.storageGroup : void 0, n = s ? oo.Ie(this.Rc(s)) : null;
				if (s) {
					const t = this.Dc(s);
					t.storageValue = n, t.persisted = !A(n);
				}
				const r = s && !A(n) ? Ga(n) : i;
				t in this.props ? this.Xc(t, r[t], this.props[t]) : t in r && this.Fc(t, !0);
			});
		} catch (t) {}
	}
	Uc(t, i) {
		const e = this._c.get(t);
		if (!e) return i;
		if (!0 === e) return this.props[t];
		if ("$active_feature_flags" === t) {
			const s = new Set(T(i) ? i : []), n = new Set(T(this.props[t]) ? this.props[t] : []);
			return e.forEach((t) => n.has(t) ? s.add(t) : s.delete(t)), Array.from(s);
		}
		const s = P(i) ? Ai({}, i) : {}, n = P(this.props[t]) ? this.props[t] : {};
		return e.forEach((t) => {
			t in n ? s[t] = n[t] : delete s[t];
		}), s;
	}
	Xc(t, i, e) {
		if (!Ha(t)) return;
		const s = this._c.get(t);
		if (!0 === s) return;
		let n = i;
		if (this.vc) try {
			var r;
			const i = this.mc ? null == (r = sa(t)) ? void 0 : r.storageGroup : void 0, e = i ? this.Rc(i) : this.Mc;
			n = Ga(oo.Ie(e))[t];
		} catch (t) {}
		const o = new Set(s || []);
		if ("$active_feature_flags" === t) {
			if (!R(i) && !T(i) || !R(n) && !T(n) || !T(e)) return void this.Fc(t, !0);
			const s = new Set(i || []), r = new Set(n || []), l = new Set(e);
			(/* @__PURE__ */ new Set([...s, ...l])).forEach((t) => {
				s.has(t) !== l.has(t) && o.add(t);
			}), o.forEach((t) => {
				r.has(t) === l.has(t) && o.delete(t);
			});
		} else {
			if (!P(e)) return void (Wa(n, e) ? this._c.delete(t) : this.Fc(t, !0));
			{
				if (!R(i) && !P(i) || R(i) && O(e) && R(n)) return void this.Fc(t, !0);
				const s = P(i) ? i : {}, r = P(n) ? n : {};
				(/* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)])).forEach((t) => {
					t in s == t in e && Wa(s[t], e[t]) || o.add(t);
				}), o.forEach((t) => {
					t in r == t in e && Wa(r[t], e[t]) && o.delete(t);
				});
			}
		}
		o.size ? this.Fc(t, o) : this._c.delete(t);
	}
	eh() {
		var t;
		const i = null == (t = this.Y) ? void 0 : t.persistence_save_debounce_ms;
		return j(i) && i > 0 ? i : 0;
	}
	ih(t) {
		if (this.Y.cookieWinsOnConflict && "localstorage+cookie" === this.Y.persistence.toLowerCase()) if (t) try {
			const i = vo(t, this.Y.cookie_persisted_properties || []), e = po(i, this.Y.cookie_persisted_properties || []), s = JSON.stringify(i) + "|" + JSON.stringify(e);
			if (s === this.nh) return;
			const n = no.Ie(this.Mc) || void 0;
			n && go(this.Mc, n) === s && (this.nh = s, this.sh = n);
		} catch (t) {}
		else try {
			const t = no.Ie(this.Mc) || void 0;
			this.nh = t ? go(this.Mc, t) : void 0, this.sh = t;
		} catch (t) {}
	}
	syncCookieProperties() {
		return this.rh(this.Y).changed;
	}
	rh(t, i = !1) {
		if (this.ao && !i || this.bc || !t.cookieWinsOnConflict || "localstorage+cookie" !== t.persistence.toLowerCase()) return {
			changed: !1,
			observed: !1
		};
		let e, s, n = !1;
		try {
			const t = Kr();
			A(t) || R(t) || (e = Ar(t, this.Mc) || void 0, s = Ar(t, uo(this.Mc)) || void 0, n = !0);
		} catch (t) {}
		if (!e || e === this.sh) return {
			changed: !1,
			observed: n,
			cookieValue: e,
			metadataValue: s
		};
		const r = go(this.Mc, e);
		let o;
		try {
			o = co(JSON.parse(e));
		} catch (t) {
			return {
				changed: !1,
				observed: !1
			};
		}
		if ((Ar(Kr(!0), this.Mc) || void 0) !== e) return {
			changed: !1,
			observed: !1
		};
		this.nh = r, this.sh = e;
		const l = _o(this.Mc, e), a = [...ao, ...l.properties], u = {};
		if (Object.keys(o).forEach((t) => {
			const i = o[t];
			(R(i) || A(i) || "" === i || "$user_state" === t && "anonymous" !== i && "identified" !== i) && (u[t] = !0, delete o[t]);
		}), O(o)) return {
			changed: !1,
			observed: !1
		};
		const h = "distinct_id" in o || "anonymous" === o.$user_state || "identified" === o.$user_state, c = this.props, d = c[Nn], v = c[er], f = kr({}, c);
		[...ao, ...t.cookie_persisted_properties || []].forEach((t) => {
			if (-1 !== a.indexOf(t) && !(t in o) && !u[t] && (h || "distinct_id" !== t && "$user_state" !== t)) {
				const i = f[t];
				(l.isValid || -1 === ao.indexOf(t) || !1 !== i && 0 !== i) && delete f[t];
			}
		}), this.props = kr(f, o), za.forEach((t) => {
			const i = t in this.props;
			t in c === i && Wa(c[t], this.props[t]) || (i ? this.Xc(t, c[t], this.props[t]) : this.Fc(t, !0));
		}), !h || "$user_state" in o || "$user_state" in this.props || this.Wc(er, pr);
		const p = this.props[Nn], _ = this.props[er];
		return !h || p === d && _ === v || (this.kc = !0, this.yc = !0, $o.Te(Na(this.Mc), !0), this.Vc($s), this.Vc(fs), this.Vc(bs), this.Vc(ps), this.Vc(ks), this.Vc(ms), this.Vc(gs), this.Vc(_s), this.Vc(Ss), "anonymous" !== _ || "identified" !== v && "anonymous" !== o.$user_state && (R(d) || p === d) || (Ya(this.props, o), this.Vc(ws)), "identified" === _ ? this.props.$user_id = p : delete this.props.$user_id, this.Vc(Un)), {
			changed: !0,
			observed: !1
		};
	}
	consumeCookieIdentityChange() {
		if (!this.yc && !this.Y.cookieWinsOnConflict) return !1;
		const t = Na(this.Mc), i = this.yc || !!$o.Ie(t);
		return this.yc = !1, i && $o.Ae(t), i;
	}
	oh(t = !1) {
		return !(this.bc || this.ao && !t || !this.Y.cookieWinsOnConflict || "localstorage+cookie" !== this.Y.persistence.toLowerCase() || (this.bc = !0, 0));
	}
	ah() {
		this.bc && (R(this.uh) || (clearTimeout(this.uh), this.uh = void 0), delete this.fc[Ua], this.hh(!0));
	}
	dh(t = !0) {
		if (this.bc) try {
			t ? this.ah() : R(this.uh) || (clearTimeout(this.uh), this.uh = void 0);
		} finally {
			this.bc = !1;
		}
	}
	isDisabled() {
		return !!this.ao;
	}
	Ic(i) {
		-1 === Da.indexOf(i.persistence.toLowerCase()) && (ls.critical("Unknown persistence type " + i.persistence + "; falling back to localStorage+cookie"), i.persistence = "localStorage+cookie");
		const e = ((i = [], e = !1, s = () => !1) => {
			const n = [...ao, ...i];
			let r;
			return Ai(Ai({}, oo), {}, {
				Re(t) {
					try {
						let r, o = {};
						try {
							r = no.Ie(t) || void 0, o = r ? co(JSON.parse(r)) : {};
						} catch (t) {}
						const l = JSON.parse(oo.Ie(t) || "{}");
						let a;
						if (e) {
							const e = _o(t, r), s = [...ao, ...e.properties], u = {};
							Object.keys(o).forEach((t) => {
								const i = o[t];
								A(i) || "" === i || "$user_state" === t && "anonymous" !== i && "identified" !== i || (u[t] = i);
							});
							const h = "distinct_id" in u || "anonymous" === u.$user_state || "identified" === u.$user_state;
							if (Object.keys(u).length > 0) {
								var i;
								const t = l[Nn], r = null !== (i = l.$user_state) && void 0 !== i ? i : pr;
								n.forEach((t) => {
									if (-1 !== s.indexOf(t) && !(t in o) && (h || "distinct_id" !== t && "$user_state" !== t)) {
										const i = l[t];
										(e.isValid || -1 === ao.indexOf(t) || !1 !== i && 0 !== i) && delete l[t];
									}
								}), !h || "$user_state" in o || "$user_state" in l || (l[er] = pr), !h || ("distinct_id" in u ? u[Nn] : l[Nn]) === t && ("$user_state" in u ? u[er] : l[er]) === r || (lo.forEach((t) => delete l[t]), "identified" === u.$user_state && "distinct_id" in u ? l.$user_id = u[Nn] : delete l.$user_id, "identified" !== u.$user_state && (delete l[Xn], delete l[ws]), delete l.__alias);
							}
							a = kr(l, u);
						} else a = kr(o, l);
						return s() || oo.Te(t, a), a;
					} catch (t) {}
					return null;
				},
				Te(t, s, n, o, l, a) {
					const u = oo.Te(t, s, void 0, void 0, void 0, a);
					try {
						const h = vo(s, i);
						if (Object.keys(h).length) {
							const c = JSON.stringify(h);
							if (r && r.name === t && r.serialized === c && r.days === n && r.cross_subdomain === o && r.is_secure === l && (null == Xr ? void 0 : Xr.hasObservedCookie) && Xr.observedCookieName === t && Xr.observedCookieValue === c && (!e || Xr.observedCookieMetadataValue === (null == r ? void 0 : r.serializedMetadata))) return Xr && Xr.value === s && (Xr.serializedCookie = c), u;
							let d;
							if (e) {
								const e = uo(t), c = po(h, i);
								if (d = JSON.stringify(c), to({
									value: c,
									serialized: d,
									writtenValue: void 0
								}, () => no.Te(e, c, n, o, l, a)), no.Ie(e) !== d) {
									r = void 0, no.Ae(e, o);
									const i = vo(s);
									return no.Te(t, i, n, o, l, a), u;
								}
							}
							to({
								value: h,
								serialized: c,
								writtenValue: void 0
							}, () => no.Te(t, h, n, o, l, a)) ? (Xr && Xr.value === s && (Xr.serializedCookie = c), r = {
								name: t,
								serialized: c,
								serializedMetadata: d,
								days: n,
								cross_subdomain: o,
								is_secure: l
							}) : r = void 0;
						} else Xr && Xr.value === s && (Xr.serializedCookie = "");
					} catch (t) {
						r = void 0, oo.$e(t);
					}
					return u;
				},
				Ae(i, e) {
					(null == r ? void 0 : r.name) === i && (r = void 0);
					try {
						t?.localStorage.removeItem(i), no.Ae(i, e), no.Ae(uo(i), e);
					} catch (t) {
						oo.$e(t);
					}
				}
			});
		})(i.cookie_persisted_properties || [], i.cookieWinsOnConflict, () => !!this.ao);
		let s, n = !1, r = !1;
		const o = i.persistence.toLowerCase();
		return "localstorage" === o && oo.Ce() ? (s = oo, r = !0) : "localstorage+cookie" === o && e.Ce() ? (s = e, r = !0, n = !0) : "sessionstorage" === o && $o.Ce() ? s = $o : "memory" === o ? s = yo : "cookie" === o && no.Ce() ? (s = no, n = !0) : e.Ce() ? (s = e, r = !0, n = !0) : no.Ce() ? (s = no, n = !0) : s = yo, this.vc = r, this.gc = n, s;
	}
	Rc(t) {
		return `${this.Mc}__${t}`;
	}
	Ec(t) {
		return this.vc && !!t.split_storage;
	}
	fh() {
		return this.nc === no;
	}
	properties() {
		const t = {};
		return Er(this.props, (i, e) => {
			const s = sa(e);
			if (!s || "event" === s.exposure) {
				var n;
				if (null == s || null == (n = s.shouldSkipFromEventProperties) ? void 0 : n.call(s, i)) return;
				t[e] = i;
			}
		}), t;
	}
	load(t = !1) {
		if (this.ao && !t) return;
		const i = this.Y.cookieWinsOnConflict && "localstorage+cookie" === this.Y.persistence.toLowerCase(), e = i ? oo.Re(this.Mc) : null;
		let s = {};
		if (i) try {
			s = co(no.Re(this.Mc)), Er(s, (t, i) => {
				(R(t) || A(t) || "" === t) && delete s[i];
			});
		} catch (t) {}
		const n = this.ao || this.vc ? void 0 : {
			name: this.Mc,
			rawValue: void 0,
			hasValue: !1
		}, r = n ? ((t, i) => {
			const e = Yr;
			Yr = t;
			try {
				return i();
			} finally {
				Yr = e;
			}
		})(n, () => this.nc.Re(this.Mc)) : this.nc.Re(this.Mc);
		if (r && (this.props = kr({}, r)), this.mc && this.ph(), i && r) {
			var o, l;
			const t = null == e ? void 0 : e[Nn], i = null !== (o = null == e ? void 0 : e.$user_state) && void 0 !== o ? o : pr, n = r[Nn], a = null !== (l = r.$user_state) && void 0 !== l ? l : pr, u = $o.Re(this.Mc), h = !R(t) || !R(null == e ? void 0 : e.$user_state) || !!u && !O(u);
			if (n !== t || a !== i) {
				h && (this.yc = !0, this.ao || $o.Te(Na(this.Mc), !0));
				const e = kr({}, this.props);
				lo.forEach((t) => delete e[t]), h && "anonymous" === a && ("identified" === i || "anonymous" === s.$user_state || !R(t) && n !== t) && (Ya(e, s), delete e[ws]), this.props = e;
				const r = /* @__PURE__ */ new Set();
				lo.forEach((t) => {
					var i;
					const e = null == (i = sa(t)) ? void 0 : i.storageGroup;
					e && r.add(e);
				}), r.forEach((t) => {
					if (this.ao) return;
					const i = {};
					Er(this.props, (e, s) => {
						var n;
						(null == (n = sa(s)) ? void 0 : n.storageGroup) === t && (i[s] = e);
					});
					const e = Ja(i);
					O(i) ? (oo.Ae(this.Rc(t)), this.fc[t] = {}) : oo.Te(this.Rc(t), e) && (this.fc[t] = {
						persisted: !0,
						fingerprint: this.Hc(e, t)
					});
				});
			}
		}
		this.Cc && $o.Ie(Na(this.Mc)) && (this.yc = !0), n && ((r || qa.every((t) => !(t in this.props))) && n.hasValue && !R(n.rawValue) ? this.Nc(n.rawValue) : this.gh = void 0);
	}
	ph() {
		for (const t of Zl) {
			const i = oo.Re(this.Rc(t));
			if (i && !O(i)) {
				const e = this.Dc(t);
				e.persisted = !0, this.mh(t) || (e.fingerprint = this.Hc(i, t)), this.yh(t, i) || kr(this.props, i);
			}
		}
	}
	mh(t) {
		return Object.keys(this.props).some((i) => {
			var e;
			return (null == (e = sa(i)) ? void 0 : e.storageGroup) === t;
		});
	}
	yh(t, i) {
		const e = ja[t];
		if (!e) return !1;
		const s = i[e], n = this.props[e];
		return j(s) && j(n) && n > s;
	}
	refreshKey(t) {
		this.bh([t]);
	}
	bh(t) {
		if (this.ao) return;
		let i, e = !1;
		const s = () => (e || (i = this.nc.Re(this.Mc), e = !0), i);
		t.forEach((t) => {
			var i;
			if (this.xc.has(t)) return;
			const e = this.mc ? null == (i = sa(t)) ? void 0 : i.storageGroup : void 0, n = e ? oo.Re(this.Rc(e)) : s();
			if (n && t in n) this.Wc(t, n[t], !1);
			else {
				if (e) {
					const i = s();
					if (i && t in i) return void this.Wc(t, i[t], !1);
				}
				this.Vc(t, !1);
			}
		});
	}
	refreshMetaIdentifiers() {
		this.ao || (this._h() ? this.wh() : this.bh(qa));
	}
	wh() {
		const t = this.kh();
		(R(t) || t !== this.gh) && (this.bh(qa), this.Nc(t));
	}
	Nc(t = this.kh()) {
		this.gh = 0 === this.xc.size ? t : void 0;
	}
	Sh(t) {
		if (I(t)) this.Nc(t);
		else {
			if (this.vc) {
				var i;
				const t = null == (i = this.fc[Ua]) ? void 0 : i.storageValue;
				if (I(t) || A(t)) return void this.Nc(t);
			}
			this.Nc();
		}
	}
	refreshMetaIdentifiersBeforeCapture() {
		this.ao || this.bc || (this._h() || this.Qc(), this.wh());
	}
	_h() {
		return this.Cc && (this.nc === no || this.nc === $o || this.nc === yo);
	}
	kh() {
		const t = this.nc.Ie(this.Mc);
		return I(t) || A(t) ? t : void 0;
	}
	save() {
		if (this.ao) return;
		const t = this.eh();
		t > 0 ? R(this.uh) && (this.uh = setTimeout(() => {
			this.uh = void 0, this.hh();
		}, t)) : this.hh();
	}
	flush() {
		R(this.uh) || (clearTimeout(this.uh), this.uh = void 0, this.hh());
	}
	hh(t = !1) {
		if (this.ao || this.bc && !t) return;
		let i = { observed: !1 };
		if (!t) {
			const t = this.rh(this.Y);
			t.observed && (i = {
				observed: !0,
				value: t.cookieValue,
				metadataValue: t.metadataValue
			}), this._h() && this.refreshMetaIdentifiers();
		}
		const e = !t && !this.wc;
		e || (this.Sc = !1);
		const s = !!e && this.Pc();
		if (this.Sc) return void (this.Y.debug && ls.warn("skipping persistence write because storage belongs to a different distinct ID"));
		if (!t) {
			const t = this.Qc();
			t.observed && (i = t);
		}
		if (this.mc) return this.xh(i), void (s && this.$c.forEach((t) => t()));
		const n = this.$h(this.nc, this.Mc, this.props, Ua, i);
		"written" === n.result && (this.ih(this.props), this.Zc(this.props, n.serializedCookie)), "failed" !== n.result && (this._c.clear(), this.kc = !1, this.xc.clear()), "written" === n.result && this.Sh(n.writtenValue), s && this.$c.forEach((t) => t());
	}
	xh(t) {
		const { main: i, groups: e } = this.Bc(), s = this.$h(this.nc, this.Mc, i, Ua, t);
		"written" === s.result && (this.ih(i), this.Zc(i, s.serializedCookie)), "failed" !== s.result && (this.kc = !1, this.xc.clear(), za.forEach((t) => {
			var i;
			null != (i = sa(t)) && i.storageGroup || this._c.delete(t);
		})), "written" === s.result && this.Sh(s.writtenValue);
		for (const t of Zl) {
			var n;
			const i = e[t];
			if (O(i) && !(null == (n = this.fc[t]) ? void 0 : n.persisted)) {
				za.forEach((i) => {
					var e;
					(null == (e = sa(i)) ? void 0 : e.storageGroup) === t && this._c.delete(i);
				});
				continue;
			}
			const s = this.$h(oo, this.Rc(t), i, t);
			"failed" !== s.result && za.forEach((i) => {
				const e = sa(i);
				(null == e ? void 0 : e.storageGroup) !== t || "written" !== s.result && e.volatile || this._c.delete(i);
			});
		}
	}
	Bc() {
		const t = {}, i = {
			flags: {},
			surveys: {}
		};
		return Er(this.props, (e, s) => {
			var n;
			const r = null == (n = sa(s)) ? void 0 : n.storageGroup;
			r ? i[r][s] = e : t[s] = e;
		}), {
			main: t,
			groups: i
		};
	}
	Ch(t, i) {
		if (i === Ua) {
			const i = JSON.stringify(t);
			return {
				fingerprint: i + "|" + this.Th + "|" + this.Mh + "|" + this.Ih,
				serialized: i
			};
		}
		let e = !1;
		const s = {};
		Er(t, (t, i) => {
			var n;
			(null == (n = sa(i)) ? void 0 : n.volatile) ? (e = !0, s[i] = "__volatile__") : s[i] = t;
		});
		const n = JSON.stringify(s);
		return {
			fingerprint: n,
			serialized: e ? void 0 : n
		};
	}
	Hc(t, i) {
		return this.Ch(t, i).fingerprint;
	}
	$h(t, i, e, s, n) {
		const r = this.Dc(s);
		if (s !== Ua && !r.dirty && !R(r.fingerprint)) return { result: "skipped" };
		let o, l, a = e;
		try {
			a = Ja(e);
			const t = this.Ch(a, s);
			if (o = t.fingerprint, l = t.serialized, o === r.fingerprint) return r.dirty = !1, { result: "skipped" };
		} catch (t) {
			o = void 0, l = void 0;
		}
		const u = {
			value: a,
			serialized: l,
			writtenValue: void 0,
			observedCookieName: s === Ua ? i : void 0,
			observedCookieValue: s === Ua ? null == n ? void 0 : n.value : void 0,
			observedCookieMetadataValue: s === Ua ? null == n ? void 0 : n.metadataValue : void 0,
			hasObservedCookie: s === Ua && !!(null == n ? void 0 : n.observed)
		};
		return to(u, () => t.Te(i, a, this.Th, this.Mh, this.Ih, this.Y.debug)) ? (r.dirty = !1, s !== Ua && (r.persisted = !0), R(o) || (r.fingerprint = o), this.vc && (r.storageValue = R(u.writtenValue) ? oo.Ie(i) : u.writtenValue), {
			result: "written",
			serializedCookie: u.serializedCookie,
			writtenValue: u.writtenValue
		}) : (this.Y.debug && ls.warn(`failed to persist storage entry "${i}"; will retry on next save`), { result: "failed" });
	}
	remove({ keepGroupEntries: t = !1 } = {}) {
		if (this.Yc(), R(this.uh) || (clearTimeout(this.uh), this.uh = void 0), this.nc.Ae(this.Mc, !1), this.nc.Ae(this.Mc, !0), !t && this.Cc) for (const t of Zl) oo.Ae(this.Rc(t));
		t ? delete this.fc[Ua] : this.fc = {}, this.nh = void 0, this.sh = void 0, this.Jc = void 0, this.ao ? this.gh = void 0 : this.Nc(null);
	}
	clear() {
		this.remove(), this.props = {}, this.Tc = void 0;
	}
	register_once(t, i, e) {
		if (P(t)) {
			this.syncCookieProperties(), R(i) && (i = "None"), this.Th = R(e) ? this.Eh : e;
			let s = !1;
			if (Er(t, (t, e) => {
				this.props.hasOwnProperty(e) && this.props[e] !== i || (this.Wc(e, t), s = !0);
			}), s) return this.save(), !0;
		}
		return !1;
	}
	register(t, i) {
		if (P(t)) {
			this.syncCookieProperties(), this.Th = R(i) ? this.Eh : i;
			let e = !1;
			if (Er(t, (i, s) => {
				t.hasOwnProperty(s) && (this.props[s] !== i || P(i) || T(i)) && (this.Wc(s, i), e = !0);
			}), e) return this.save(), !0;
		}
		return !1;
	}
	unregister(t) {
		this.syncCookieProperties();
		const i = "string" == typeof t ? [t] : t;
		let e = !1;
		for (const t of i) t in this.props && (this.Vc(t), e = !0);
		e && this.save();
	}
	update_campaign_params() {
		const t = null == s ? void 0 : s.URL;
		if (t === this.Tc) return;
		const i = Ea(this.Y.custom_campaign_params, this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties), e = !O(Cr(i));
		return e && this.register(i), this.Tc = t, e ? i : void 0;
	}
	update_search_keyword() {
		this.register(function() {
			const t = null == s ? void 0 : s.referrer;
			return t ? Ta(t) : {};
		}());
	}
	update_referrer_info() {
		var t;
		this.register_once({
			$referrer: Ra(),
			$referring_domain: (null == s ? void 0 : s.referrer) && (null == (t = ua(s.referrer)) ? void 0 : t.host) || Oa
		}, void 0);
	}
	set_initial_person_info() {
		if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
		if (this.syncCookieProperties(), {}.hasOwnProperty.call(this.props, "$initial_person_info") && "None" !== this.props.$initial_person_info) return;
		const t = Ia(this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties, this.Y.disable_capture_url_hashes);
		this.register_once({ [lr]: this.gc ? {
			r: Ba(t.r),
			u: t.u ? Ba(t.u) : void 0
		} : t }, void 0);
	}
	get_initial_props() {
		const t = {};
		Er([or, rr], (i) => {
			const e = this.props[i];
			e && Er(e, function(i, e) {
				t["$initial_" + w(e)] = i;
			});
		});
		const i = this.props[lr];
		if (i) kr(t, function(t, i = !1, e, s) {
			const n = Fa(t, i, e, s), r = {};
			return Er(n, function(t, i) {
				r[`$initial_${w(i)}`] = t;
			}), r;
		}(i, this.Y.disable_capture_url_hashes, this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties));
		return t;
	}
	safe_merge(t) {
		return Er(this.props, function(i, e) {
			e in t || (t[e] = i);
		}), t;
	}
	update_config(t, i, e) {
		const s = t.persistence !== i.persistence, n = !((t, i) => {
			if (t.length !== i.length) return !1;
			const e = [...t].sort(), s = [...i].sort();
			return e.every((t, i) => t === s[i]);
		})(t.cookie_persisted_properties || [], i.cookie_persisted_properties || []), r = s || n, o = t.cookieWinsOnConflict !== i.cookieWinsOnConflict, l = t.disable_persistence || !!e, a = !!this.ao && !l;
		l || this.rh(i, a), this.Y = t, !l && (s || n || o) && (this.nh = void 0, this.sh = void 0, this.Jc = void 0, this.rh(Ai(Ai({}, t), {}, { cookie_persisted_properties: i.cookie_persisted_properties }), a));
		const u = r || o ? this.Ic(t) : this.nc;
		this.Ah();
		const h = this.Ec(t), c = r || h !== this.mc, d = !l && (c || t.cross_subdomain_cookie !== this.Mh || t.secure_cookie !== this.Ih) && this.oh(a);
		this.wc = c;
		try {
			if (this.Eh = this.Th = t.cookie_expiration, this.set_disabled(l), this.set_cross_subdomain(t.cross_subdomain_cookie), this.set_secure(t.secure_cookie), c) {
				const t = this.props;
				this.clear(), this.nc = u, this.mc = h, this.props = t, this.save();
			} else o && (this.nc = u, l || (delete this.fc[Ua], this.hh()));
		} finally {
			this.wc = !1, d && this.dh();
		}
	}
	Ah() {
		const t = this.props[lr];
		if (!this.gc || !P(t) || "string" != typeof t.r) return;
		const i = Ba(t.r), e = "string" == typeof t.u ? Ba(t.u) : t.u;
		i === t.r && e === t.u || this.Wc(lr, Ai(Ai({}, t), {}, {
			r: i,
			u: e
		}));
	}
	set_disabled(t) {
		this.ao = t, this.ao ? this.remove() : this.save();
	}
	set_cross_subdomain(t) {
		t !== this.Mh && (this.Mh = t, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_secure(t) {
		t !== this.Ih && (this.Ih = t, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_event_timer(t, i) {
		const e = this.props.__timers || {};
		e[t] = i, this.Wc(qn, e), this.save();
	}
	remove_event_timer(t) {
		const i = this.props.__timers || {}, e = i[t];
		return R(e) || (delete i[t], this.Wc(qn, i), this.save()), e;
	}
	get_property(t) {
		return this.props[t];
	}
	set_property(t, i) {
		this.Wc(t, i), this.save();
	}
	Wc(t, i, e = !0) {
		var s;
		const n = this.props[t];
		this.props[t] = i, e && ("distinct_id" !== t && "$user_state" !== t || n === i || (this.kc = !0), Va(t) && !Wa(n, i) && this.xc.add(t), this.Xc(t, n, i), null != (s = sa(t)) && s.volatile || this.Kc(t));
	}
	Vc(t, i = !0) {
		delete this.props[t], i && (Ha(t) && this.Fc(t, !0), Va(t) && this.xc.add(t), this.Kc(t));
	}
	Kc(t) {
		var i;
		const e = null == (i = sa(t)) ? void 0 : i.storageGroup;
		e && (this.Dc(e).dirty = !0);
	}
	Dc(t) {
		return this.fc[t] || (this.fc[t] = {});
	}
};
var Za = {
	Activation: "events",
	Cancellation: "cancelEvents"
};
var su = {
	Popover: "popover",
	API: "api",
	Widget: "widget",
	ExternalSurvey: "external_survey"
};
var lu = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
};
var au = {
	SURVEY_ID: "$survey_id",
	SURVEY_NAME: "$survey_name",
	SURVEY_RESPONSE: "$survey_response",
	SURVEY_ITERATION: "$survey_iteration",
	SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date",
	SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed",
	SURVEY_SUBMISSION_ID: "$survey_submission_id",
	SURVEY_QUESTIONS: "$survey_questions",
	SURVEY_COMPLETED: "$survey_completed",
	PRODUCT_TOUR_ID: "$product_tour_id",
	SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date",
	SURVEY_LANGUAGE: "$survey_language"
};
var uu = {
	Popover: "popover",
	Inline: "inline"
};
function hu(t) {
	let i = !0;
	return { dispose() {
		if (i) {
			i = !1;
			const e = t();
			e && C(e.then) && e.then(void 0, () => {});
		}
	} };
}
var cu = as("[RateLimiter]");
var du = class {
	constructor(t) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (t) => {
			const i = t.text;
			if (i && i.length) try {
				(JSON.parse(i).quota_limited || []).forEach((t) => {
					cu.info(`${t || "events"} is quota limited.`), this.serverLimits[t] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				});
			} catch (t) {
				cu.warn(`could not rate limit - continuing. Error: "${null == t ? void 0 : t.message}"`, { text: i });
				return;
			}
		}, this.instance = t, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited;
	}
	get captureEventsPerSecond() {
		var t;
		return (null == (t = this.instance.config.rate_limiting) ? void 0 : t.events_per_second) || 10;
	}
	get captureEventsBurstLimit() {
		var t;
		return Math.max((null == (t = this.instance.config.rate_limiting) ? void 0 : t.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
	}
	get isClientRateLimited() {
		return 1 > this.Rh().tokens;
	}
	clientRateLimitContext(t = !1) {
		var i;
		const e = this.Rh(), s = 1 > e.tokens;
		if (s || t || (e.tokens = Math.max(0, e.tokens - 1)), s && !t) {
			const t = (j(e.dropped) ? e.dropped : 0) + 1;
			e.dropped = t, !this.lastEventRateLimited && this.Oh(t) && (e.dropped = 0);
		}
		return this.lastEventRateLimited = s, null == (i = this.instance.persistence) || i.set_property("$capture_rate_limit", e), {
			isRateLimited: s,
			remainingTokens: e.tokens
		};
	}
	Rh() {
		var t;
		const { captureEventsBurstLimit: i, captureEventsPerSecond: e } = this, s = (/* @__PURE__ */ new Date()).getTime(), n = null == (t = this.instance.persistence) ? void 0 : t.get_property(nr), r = n ? Ai({}, n) : {
			tokens: i,
			last: s
		};
		return r.tokens += Math.max(0, s - r.last) / 1e3 * e, r.last = Math.max(r.last, s), r.tokens > i && (r.tokens = i), r;
	}
	Ph(t) {
		const i = this.instance.config.property_denylist;
		return !T(i) || !i.includes(t);
	}
	Fh() {
		var t;
		if (this.Ph("$current_url") && this.Ph("$pathname") && (null == n ? void 0 : n.pathname)) return `${null !== (t = n.origin) && void 0 !== t ? t : ""}${n.pathname}`;
	}
	Oh(t) {
		var i, e;
		const { captureEventsBurstLimit: s, captureEventsPerSecond: n } = this, r = this.Fh(), o = this.Ph("$session_id") ? null == (i = (e = this.instance).get_session_id) ? void 0 : i.call(e) : void 0, l = [
			`${t} event(s) dropped since the last warning`,
			r ? `triggered on ${r}` : void 0,
			o ? `session ${o}` : void 0
		].filter(Boolean).join(", ");
		return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: `posthog-js client rate limited: ${l}. Config is set to ${n} events per second and ${s} events burst limit.` }, { skip_client_rate_limiting: !0 });
	}
	isServerRateLimited(t) {
		const i = this.serverLimits[t || "events"] || !1;
		return !1 !== i && (/* @__PURE__ */ new Date()).getTime() < i;
	}
};
var vu = as("[RemoteConfig]");
var fu = class {
	constructor(t) {
		this._instance = t;
	}
	get remoteConfig() {
		var t;
		return null == (t = c._POSTHOG_REMOTE_CONFIG) || null == (t = t[this._instance.config.token]) ? void 0 : t.config;
	}
	Dh(t) {
		const i = ds(this._instance);
		i ? i(this._instance, "remote-config", () => t(this.remoteConfig)) : t();
	}
	Lh(t) {
		const i = this._instance.__pending_remote_config_callbacks;
		if (i) return void i.push(t);
		const e = [t];
		this._instance.__pending_remote_config_callbacks = e;
		try {
			this._instance._send_request({
				method: "GET",
				url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
				batchKey: "remote_config",
				fireCallbackOnDrop: !0,
				callback: (t) => {
					this._instance.__pending_remote_config_callbacks = void 0, e.forEach((i) => i(t));
				}
			});
		} catch (t) {
			throw this._instance.__pending_remote_config_callbacks = void 0, t;
		}
	}
	load() {
		try {
			if (this.remoteConfig) return vu.info("Using preloaded remote config", this.remoteConfig), void this.Nh(this.remoteConfig);
			if (this._instance.jh()) return void vu.warn("Remote config is disabled. Falling back to local config.");
			if (!this._instance.config.opt_in_site_apps) return void this.Lh((t) => {
				this.Nh(t.json, t);
			});
			this.Dh((t) => {
				if (!t) return vu.info("No config found after loading remote JS config. Falling back to JSON."), void this.Lh((t) => {
					this.Nh(t.json, t);
				});
				this.Nh(t);
			});
		} catch (t) {
			vu.error("Error loading remote config", t), this.Nh();
		}
	}
	Nh(t, i) {
		!t && i && (0 === i.statusCode ? i.error || vu.warn("Failed to fetch remote config from PostHog.") : vu.error("Failed to fetch remote config from PostHog."));
		try {
			this._instance.Nh(t ? {
				ok: !0,
				config: t
			} : { ok: !1 });
		} catch (t) {
			vu.error("Error applying remote config", t);
		}
		if (!1 !== (null == t ? void 0 : t.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
			var e;
			null == (e = this._instance.featureFlags) || e.ensureFlagsLoaded();
		} catch (t) {
			vu.error("Error loading feature flags", t);
		}
	}
};
var pu = Uint8Array;
var _u = Uint16Array;
var gu = Uint32Array;
var mu = new pu([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]);
var yu = new pu([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]);
var bu = new pu([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]);
var wu = function(t, i) {
	for (var e = new _u(31), s = 0; 31 > s; ++s) e[s] = i += 1 << t[s - 1];
	var n = new gu(e[30]);
	for (s = 1; 30 > s; ++s) for (var r = e[s]; e[s + 1] > r; ++r) n[r] = r - e[s] << 5 | s;
	return [e, n];
};
var $u = wu(mu, 2);
var Su = $u[1];
$u[0][28] = 258, Su[258] = 28;
for (var Eu = wu(yu, 0)[1], ku = new _u(32768), xu = 0; 32768 > xu; ++xu) {
	var Tu = (43690 & xu) >>> 1 | (21845 & xu) << 1;
	ku[xu] = ((65280 & (Tu = (61680 & (Tu = (52428 & Tu) >>> 2 | (13107 & Tu) << 2)) >>> 4 | (3855 & Tu) << 4)) >>> 8 | (255 & Tu) << 8) >>> 1;
}
var Cu = function(t, i, e) {
	for (var s = t.length, n = 0, r = new _u(i); s > n; ++n) ++r[t[n] - 1];
	var o, l = new _u(i);
	for (n = 0; i > n; ++n) l[n] = l[n - 1] + r[n - 1] << 1;
	if (e) {
		o = new _u(1 << i);
		var a = 15 - i;
		for (n = 0; s > n; ++n) if (t[n]) for (var u = n << 4 | t[n], h = i - t[n], c = l[t[n] - 1]++ << h, d = c | (1 << h) - 1; d >= c; ++c) o[ku[c] >>> a] = u;
	} else for (o = new _u(s), n = 0; s > n; ++n) o[n] = ku[l[t[n] - 1]++] >>> 15 - t[n];
	return o;
};
var Pu = new pu(288);
for (xu = 0; 144 > xu; ++xu) Pu[xu] = 8;
for (xu = 144; 256 > xu; ++xu) Pu[xu] = 9;
for (xu = 256; 280 > xu; ++xu) Pu[xu] = 7;
for (xu = 280; 288 > xu; ++xu) Pu[xu] = 8;
var Ou = new pu(32);
for (xu = 0; 32 > xu; ++xu) Ou[xu] = 5;
var Ru = Cu(Pu, 9, 0);
var Iu = Cu(Ou, 5, 0);
var Fu = function(t) {
	return (t / 8 | 0) + (7 & t && 1);
};
var Au = function(t, i, e) {
	(null == i || 0 > i) && (i = 0), (null == e || e > t.length) && (e = t.length);
	var s = new (t instanceof _u ? _u : t instanceof gu ? gu : pu)(e - i);
	return s.set(t.subarray(i, e)), s;
};
var Mu = function(t, i, e) {
	var s = i / 8 | 0;
	t[s] |= e <<= 7 & i, t[s + 1] |= e >>> 8;
};
var ju = function(t, i, e) {
	var s = i / 8 | 0;
	t[s] |= e <<= 7 & i, t[s + 1] |= e >>> 8, t[s + 2] |= e >>> 16;
};
var Du = function(t, i) {
	for (var e = [], s = 0; t.length > s; ++s) t[s] && e.push({
		s,
		f: t[s]
	});
	var n = e.length, r = e.slice();
	if (!n) return [new pu(0), 0];
	if (1 == n) {
		var o = new pu(e[0].s + 1);
		return o[e[0].s] = 1, [o, 1];
	}
	e.sort(function(t, i) {
		return t.f - i.f;
	}), e.push({
		s: -1,
		f: 25001
	});
	var l = e[0], a = e[1], u = 0, h = 1, c = 2;
	for (e[0] = {
		s: -1,
		f: l.f + a.f,
		l,
		r: a
	}; h != n - 1;) l = e[e[c].f > e[u].f ? u++ : c++], a = e[u != h && e[c].f > e[u].f ? u++ : c++], e[h++] = {
		s: -1,
		f: l.f + a.f,
		l,
		r: a
	};
	var d = r[0].s;
	for (s = 1; n > s; ++s) r[s].s > d && (d = r[s].s);
	var v = new _u(d + 1), f = Nu(e[h - 1], v, 0);
	if (f > i) {
		s = 0;
		var p = 0, _ = f - i, g = 1 << _;
		for (r.sort(function(t, i) {
			return v[i.s] - v[t.s] || t.f - i.f;
		}); n > s; ++s) {
			var m = r[s].s;
			if (i >= v[m]) break;
			p += g - (1 << f - v[m]), v[m] = i;
		}
		for (p >>>= _; p > 0;) {
			var y = r[s].s;
			i > v[y] ? p -= 1 << i - v[y]++ - 1 : ++s;
		}
		for (; s >= 0 && p; --s) {
			var b = r[s].s;
			v[b] == i && (--v[b], ++p);
		}
		f = i;
	}
	return [new pu(v), f];
};
var Nu = function(t, i, e) {
	return -1 == t.s ? Math.max(Nu(t.l, i, e + 1), Nu(t.r, i, e + 1)) : i[t.s] = e;
};
var Lu = function(t) {
	for (var i = t.length; i && !t[--i];);
	for (var e = new _u(++i), s = 0, n = t[0], r = 1, o = function(t) {
		e[s++] = t;
	}, l = 1; i >= l; ++l) if (t[l] == n && l != i) ++r;
	else {
		if (!n && r > 2) {
			for (; r > 138; r -= 138) o(32754);
			r > 2 && (o(r > 10 ? r - 11 << 5 | 28690 : r - 3 << 5 | 12305), r = 0);
		} else if (r > 3) {
			for (o(n), --r; r > 6; r -= 6) o(8304);
			r > 2 && (o(r - 3 << 5 | 8208), r = 0);
		}
		for (; r--;) o(n);
		r = 1, n = t[l];
	}
	return [e.subarray(0, s), i];
};
var Bu = function(t, i) {
	for (var e = 0, s = 0; i.length > s; ++s) e += t[s] * i[s];
	return e;
};
var Uu = function(t, i, e) {
	var s = e.length, n = Fu(i + 2);
	t[n] = 255 & s, t[n + 1] = s >>> 8, t[n + 2] = 255 ^ t[n], t[n + 3] = 255 ^ t[n + 1];
	for (var r = 0; s > r; ++r) t[n + r + 4] = e[r];
	return 8 * (n + 4 + s);
};
var zu = function(t, i, e, s, n, r, o, l, a, u, h) {
	Mu(i, h++, e), ++n[256];
	for (var c = Du(n, 15), d = c[0], v = c[1], f = Du(r, 15), p = f[0], _ = f[1], g = Lu(d), m = g[0], y = g[1], b = Lu(p), w = b[0], S = b[1], E = new _u(19), k = 0; m.length > k; ++k) E[31 & m[k]]++;
	for (k = 0; w.length > k; ++k) E[31 & w[k]]++;
	for (var x = Du(E, 7), T = x[0], C = x[1], P = 19; P > 4 && !T[bu[P - 1]]; --P);
	var O, R, I, F, A = u + 5 << 3, M = Bu(n, Pu) + Bu(r, Ou) + o, j = Bu(n, d) + Bu(r, p) + o + 14 + 3 * P + Bu(E, T) + (2 * E[16] + 3 * E[17] + 7 * E[18]);
	if (M >= A && j >= A) return Uu(i, h, t.subarray(a, a + u));
	if (Mu(i, h, 1 + (M > j)), h += 2, M > j) {
		O = Cu(d, v, 0), R = d, I = Cu(p, _, 0), F = p;
		var D = Cu(T, C, 0);
		for (Mu(i, h, y - 257), Mu(i, h + 5, S - 1), Mu(i, h + 10, P - 4), h += 14, k = 0; P > k; ++k) Mu(i, h + 3 * k, T[bu[k]]);
		h += 3 * P;
		for (var N = [m, w], L = 0; 2 > L; ++L) {
			var B = N[L];
			for (k = 0; B.length > k; ++k) Mu(i, h, D[U = 31 & B[k]]), h += T[U], U > 15 && (Mu(i, h, B[k] >>> 5 & 127), h += B[k] >>> 12);
		}
	} else O = Ru, R = Pu, I = Iu, F = Ou;
	for (k = 0; l > k; ++k) if (s[k] > 255) {
		var U;
		ju(i, h, O[257 + (U = s[k] >>> 18 & 31)]), h += R[U + 257], U > 7 && (Mu(i, h, s[k] >>> 23 & 31), h += mu[U]);
		var z = 31 & s[k];
		ju(i, h, I[z]), h += F[z], z > 3 && (ju(i, h, s[k] >>> 5 & 8191), h += yu[z]);
	} else ju(i, h, O[s[k]]), h += R[s[k]];
	return ju(i, h, O[256]), h + R[256];
};
var Hu = new gu([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]);
var qu = new pu(0);
var Vu = function() {
	for (var t = new gu(256), i = 0; 256 > i; ++i) {
		for (var e = i, s = 9; --s;) e = (1 & e && 3988292384) ^ e >>> 1;
		t[i] = e;
	}
	return t;
}();
var Wu = function(t, i, e) {
	for (; e; ++i) t[i] = e, e >>>= 8;
};
function Gu(t, i) {
	void 0 === i && (i = {});
	var e = function() {
		var t = 4294967295;
		return {
			p(i) {
				for (var e = t, s = 0; i.length > s; ++s) e = Vu[255 & e ^ i[s]] ^ e >>> 8;
				t = e;
			},
			d() {
				return 4294967295 ^ t;
			}
		};
	}(), s = t.length;
	e.p(t);
	var n, r, o, l, a, u, h = (l = 10 + ((n = i).filename && n.filename.length + 1 || 0), a = 8, function(t, i, e, s, n, r) {
		var o = t.length, l = new pu(s + o + 5 * (1 + Math.floor(o / 7e3)) + n), a = l.subarray(s, l.length - n), u = 0;
		if (!i || 8 > o) for (var h = 0; o >= h; h += 65535) {
			var c = h + 65535;
			o > c ? u = Uu(a, u, t.subarray(h, c)) : (a[h] = r, u = Uu(a, u, t.subarray(h, o)));
		}
		else {
			for (var d = Hu[i - 1], v = d >>> 13, f = 8191 & d, p = (1 << e) - 1, _ = new _u(32768), g = new _u(p + 1), m = Math.ceil(e / 3), y = 2 * m, b = function(i) {
				return (t[i] ^ t[i + 1] << m ^ t[i + 2] << y) & p;
			}, w = new gu(25e3), S = new _u(288), E = new _u(32), k = 0, x = 0, T = (h = 0, 0), C = 0, P = 0; o > h; ++h) {
				var O = b(h), R = 32767 & h, I = g[O];
				if (_[R] = I, g[O] = R, h >= C) {
					var F = o - h;
					if ((k > 7e3 || T > 24576) && F > 423) {
						u = zu(t, a, 0, w, S, E, x, T, P, h - P, u), T = k = x = 0, P = h;
						for (var A = 0; 286 > A; ++A) S[A] = 0;
						for (A = 0; 30 > A; ++A) E[A] = 0;
					}
					var M = 2, j = 0, D = f, N = R - I & 32767;
					if (F > 2 && O == b(h - N)) for (var L = Math.min(v, F) - 1, B = Math.min(32767, h), U = Math.min(258, F); B >= N && --D && R != I;) {
						if (t[h + M] == t[h + M - N]) {
							for (var z = 0; U > z && t[h + z] == t[h + z - N]; ++z);
							if (z > M) {
								if (M = z, j = N, z > L) break;
								var H = Math.min(N, z - 2), q = 0;
								for (A = 0; H > A; ++A) {
									var V = h - N + A + 32768 & 32767, W = V - _[V] + 32768 & 32767;
									W > q && (q = W, I = V);
								}
							}
						}
						N += (R = I) - (I = _[R]) + 32768 & 32767;
					}
					if (j) {
						w[T++] = 268435456 | Su[M] << 18 | Eu[j];
						var G = 31 & Su[M], K = 31 & Eu[j];
						x += mu[G] + yu[K], ++S[257 + G], ++E[K], C = h + M, ++k;
					} else w[T++] = t[h], ++S[t[h]];
				}
			}
			u = zu(t, a, r, w, S, E, x, T, P, h - P, u), r || (u = Uu(a, u, qu));
		}
		return Au(l, 0, s + Fu(u) + n);
	}(r = t, null == (o = i).level ? 6 : o.level, null == o.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(r.length)))) : 12 + o.mem, l, a, !u)), c = h.length;
	return function(t, i) {
		var e = i.filename;
		if (t[0] = 31, t[1] = 139, t[2] = 8, t[8] = 2 > i.level ? 4 : 9 == i.level ? 2 : 0, t[9] = 3, 0 != i.mtime && Wu(t, 4, Math.floor(new Date(i.mtime || Date.now()) / 1e3)), e) {
			t[3] = 8;
			for (var s = 0; e.length >= s; ++s) t[s + 10] = e.charCodeAt(s);
		}
	}(h, i), Wu(h, c - 8, e.d()), Wu(h, c - 4, s), h;
}
var Ku = !!o || !!r;
var Ju = /* @__PURE__ */ new WeakMap();
var Yu = (t) => Ju.has(t);
var Qu = "text/plain";
var Xu = 0;
var Zu = !1;
var th = (t, i) => {
	const [e, s] = t.split("#"), [n, r] = e.split("?");
	if (!r) return t;
	const o = r.split("&").filter((t) => t.split("=")[0] !== i).join("&");
	return `${n}${o ? `?${o}` : ""}${s ? `#${s}` : ""}`;
};
var ih = (t, i, e = !0) => {
	const s = t.indexOf("#"), n = -1 === s ? "" : t.slice(s), r = -1 === s ? t : t.slice(0, s), o = r.indexOf("?"), l = -1 === o ? r : r.slice(0, o), a = -1 === o ? "" : r.slice(o + 1), u = Ai({}, i), h = a.split("&").filter((t) => "" !== t).map((t) => {
		const i = t.indexOf("="), s = -1 === i ? t : t.slice(0, i), n = e ? u[s] : void 0;
		return delete u[s], M(n) ? t : `${s}=${n}`;
	}), c = function(t, i = "&") {
		let e, s;
		const n = [];
		return Er(t, function(t, i) {
			R(t) || R(i) || "undefined" === i || (e = encodeURIComponent(((t) => t instanceof File)(t) ? t.name : t.toString()), s = encodeURIComponent(i), n[n.length] = s + "=" + e);
		}), n.join(i);
	}(u);
	return c && h.push(c), `${h.length > 0 ? `${l}?${h.join("&")}` : l}${n}`;
};
var eh = (t) => {
	if (t.Xo) return t.Xo;
	const { data: i, compression: e } = t;
	if (!i) return;
	if (e === _.GZipJS) {
		const t = Gu(function(t) {
			var i = t.length;
			if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(t);
			for (var e = new pu(t.length + (t.length >>> 1)), s = 0, n = function(t) {
				e[s++] = t;
			}, r = 0; i > r; ++r) {
				if (s + 5 > e.length) {
					var o = new pu(s + 8 + (i - r << 1));
					o.set(e), e = o;
				}
				var l = t.charCodeAt(r);
				128 > l ? n(l) : 2048 > l ? (n(192 | l >>> 6), n(128 | 63 & l)) : l > 55295 && 57344 > l ? (n(240 | (l = 65536 + (1047552 & l) | 1023 & t.charCodeAt(++r)) >>> 18), n(128 | l >>> 12 & 63), n(128 | l >>> 6 & 63), n(128 | 63 & l)) : (n(224 | l >>> 12), n(128 | l >>> 6 & 63), n(128 | 63 & l));
			}
			return Au(e, 0, s);
		}(ma(i)), { mtime: 0 });
		return {
			contentType: Qu,
			body: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
			estimatedSize: t.byteLength
		};
	}
	if (e === _.Base64) {
		const e = function(t) {
			return t ? btoa(encodeURIComponent(t).replace(/%([0-9A-F]{2})/g, (t, i) => String.fromCharCode(parseInt(i, 16)))) : t;
		}(ma(i)), s = "sendBeacon" === t.transport, n = s ? e : ((t) => "data=" + encodeURIComponent("string" == typeof t ? t : ma(t)))(e);
		return {
			contentType: s ? Qu : "application/x-www-form-urlencoded",
			body: n,
			estimatedSize: new Blob([n]).size
		};
	}
	const s = ma(i);
	return {
		contentType: "application/json",
		body: s,
		estimatedSize: new Blob([s]).size
	};
};
var sh = (t) => {
	const i = () => "sendBeacon" === t.transport ? {
		url: ih(t.url, { compression: _.Base64 }),
		encodedBody: eh(Ai(Ai({}, t), {}, {
			compression: _.Base64,
			Xo: void 0
		}))
	} : {
		url: th(t.url, "compression"),
		encodedBody: eh(Ai(Ai({}, t), {}, {
			compression: void 0,
			Xo: void 0
		}))
	};
	let e;
	try {
		e = eh(t);
	} catch (e) {
		if (Ae(t.compression, ya(t.url, "compression"))) return ls.error("Failed to gzip request body, sending uncompressed payload", e), i();
		throw e;
	}
	return e && Ae(t.compression, ya(t.url, "compression")) && !((s = e.body) instanceof ArrayBuffer ? Fe(new Uint8Array(s)) : ArrayBuffer.isView(s) && Fe(new Uint8Array(s.buffer, s.byteOffset, s.byteLength))) ? (Zu = !0, i()) : {
		url: t.url,
		encodedBody: e
	};
	var s;
};
var nh = (t) => {
	try {
		return sh(t);
	} catch (e) {
		var i;
		ls.error(e), null == (i = t.callback) || i.call(t, {
			statusCode: 0,
			error: e
		});
		return;
	}
};
var rh = function() {
	var t = Y(function* (t) {
		const i = yield function(t) {
			return ze.apply(this, arguments);
		}(ma(t.data), zs.DEBUG, { rethrow: !0 });
		if (!i) return t;
		const e = yield i.arrayBuffer();
		return Ai(Ai({}, t), {}, { Xo: {
			contentType: Qu,
			body: e,
			estimatedSize: e.byteLength
		} });
	});
	return function(i) {
		return t.apply(this, arguments);
	};
}();
var oh = (t) => xi("AbortError", "PostHog request timed out" + (t ? ` after ${t}ms` : ""));
var lh = /Failed to fetch|NetworkError|Load failed/i;
var ah = (t) => "TypeError" === (null == t ? void 0 : t.name) && lh.test((null == t ? void 0 : t.message) || "");
var uh = (t) => {
	try {
		const i = function(t, i = Date.now(), e = 3e5) {
			if ("string" != typeof t || !t) return;
			const s = t.trim(), n = /^\d+\s*,/.test(s) ? s.slice(0, s.indexOf(",")).trim() : s;
			if (/^\d+$/.test(n)) {
				const t = 1e3 * Math.min(Number(n), e / 1e3);
				return t > 0 ? t : void 0;
			}
			if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(n)) return;
			const r = /^\w{3} \w{3} /.test(n) ? n + " GMT" : n, o = Date.parse(r) - i;
			return Number.isFinite(o) && o > 0 ? Math.min(o, e) : void 0;
		}(t());
		return R(i) ? void 0 : Math.min(i, 3e4);
	} catch (t) {
		return;
	}
};
var hh = (t) => {
	var i;
	const e = nh(t);
	if (!e) return;
	const s = new o();
	Ju.set(s, !0);
	const { url: n, encodedBody: r } = e;
	s.open(t.method || "GET", n, !0);
	const { contentType: l, body: a } = null != r ? r : {};
	Er(t.headers, function(t, i) {
		s.setRequestHeader(i, t);
	}), l && s.setRequestHeader("Content-Type", l), t.timeout && (s.timeout = t.timeout);
	let u = !1;
	s.ontimeout = () => {
		u = !0;
	}, s.onloadend = () => {
		var i;
		if (u) {
			var e;
			const i = oh(t.timeout);
			ls.warn(i), null == (e = t.callback) || e.call(t, {
				statusCode: 0,
				error: i
			});
			return;
		}
		const n = {
			statusCode: s.status,
			text: s.responseText
		};
		if (200 === s.status) try {
			n.json = JSON.parse(s.responseText);
		} catch (t) {}
		null == (i = t.callback) || i.call(t, n, uh(() => s.getResponseHeader("Retry-After")));
	}, null == (i = t.onSend) || i.call(t, n), s.send(a);
};
var ch = (i) => {
	const e = nh(i);
	if (!e) return;
	const { url: s, encodedBody: o } = e, { contentType: a, body: u, estimatedSize: h } = null != o ? o : {}, c = new Headers();
	Er(i.headers, function(t, i) {
		c.append(i, t);
	}), a && c.append("Content-Type", a);
	let d = null, v = !1;
	if (l) {
		const t = new l();
		d = {
			signal: t.signal,
			timeout: setTimeout(() => {
				v = !0;
				try {
					t.abort(oh(i.timeout));
				} catch (t) {
					p(t);
				}
			}, i.timeout)
		};
	}
	let f = !1;
	const p = (t) => {
		var e;
		f || (f = !0, v && "AbortError" === (null == t ? void 0 : t.name) || ah(t) ? ls.warn(t) : ls.error(t), null == (e = i.callback) || e.call(i, {
			statusCode: 0,
			error: t
		}));
	};
	let _ = 0;
	const g = () => {
		Xu -= _, _ = 0, d && clearTimeout(d.timeout);
	};
	try {
		var m;
		const e = Ai(Ai({
			method: (null == i ? void 0 : i.method) || "GET",
			headers: c
		}, (() => {
			const i = null == n ? void 0 : n.origin;
			return i && "null" !== i && i === (null == t ? void 0 : t.origin) ? { referrer: `${i}/` } : { referrerPolicy: "strict-origin" };
		})()), {}, {
			body: u,
			signal: null == d ? void 0 : d.signal
		}, i.fetchOptions);
		null == (m = i.onSend) || m.call(i, s);
		const o = null != h ? h : R(u) ? 0 : void 0;
		e.keepalive = "POST" === e.method && !i.Ku && !1 !== e.keepalive && e.body === u && !R(o) && o >= 0 && 52428.8 > Xu + o, e.keepalive && (_ = o, Xu += _), r(s, e).then((t) => t.text().then((e) => {
			var s;
			if (f) return;
			const n = {
				statusCode: t.status,
				text: e
			};
			if (200 === t.status) try {
				n.json = JSON.parse(e);
			} catch (t) {
				ls.error(t);
			}
			f = !0, g(), null == (s = i.callback) || s.call(i, n, uh(() => t.headers.get("Retry-After")));
		})).catch((t) => {
			g(), p(t);
		}).finally(g);
	} catch (t) {
		g(), p(t);
	}
};
var dh = (t) => {
	try {
		var i;
		const { url: s, encodedBody: n } = sh(t), { contentType: o, body: l, estimatedSize: a } = null != n ? n : {};
		if (!l) return;
		const u = l instanceof Blob ? l : new Blob([l], { type: o });
		if (e.sendBeacon(s, u)) return;
		const h = T(t.data) ? t.data : null == (i = t.data) ? void 0 : i.batch;
		if (T(h) && h.length > 1 && (null != a ? a : 0) > 16384) {
			const i = Math.ceil(h.length / 2), e = (i) => T(t.data) ? i : Ai(Ai({}, t.data), {}, { batch: i });
			dh(Ai(Ai({}, t), {}, { data: e(h.slice(0, i)) })), dh(Ai(Ai({}, t), {}, { data: e(h.slice(i)) }));
			return;
		}
		ls.warn(`Beacon of ~${null != a ? a : 0} bytes was rejected by the browser, falling back to ${r ? "fetch" : "XHR"}`), r ? ch(Ai(Ai({}, t), {}, { Ku: !0 })) : hh(t);
	} catch (t) {
		ls.warn("Beacon send failed", t);
	}
};
var vh = (t, i, e, s) => {
	const n = "query" === s ? "POST" === i ? "sent_at" : "_" : void 0;
	return ih(e === _.GZipJS ? th(t, "compression") : t, Ai(Ai({}, n ? { [n]: Date.now().toString() } : {}), e === _.GZipJS ? {} : { compression: e }));
};
var fh = (() => {
	const t = [];
	return r && t.push({
		transport: "fetch",
		method: ch
	}), o && t.push({
		transport: "XHR",
		method: hh
	}), null != e && e.sendBeacon && t.push({
		transport: "sendBeacon",
		method: dh
	}), t;
})();
var ph = !Ku && -1 === (null == u ? void 0 : u.indexOf("MSIE")) && -1 === (null == u ? void 0 : u.indexOf("Mozilla"));
function _h(t, i, e) {
	var s, n, r, o;
	e && (i = Ai(Ai({}, i), {}, { callback: (t) => e(t) })), t.__loaded ? ph ? t.__request_queue.push(i) : t.rateLimiter.isServerRateLimited(i.batchKey) ? i.fireCallbackOnDrop && (null == (r = i.callback) || r.call(i, { statusCode: 429 })) : (i.transport = i.transport || t.config.api_transport, i.headers = Ai(Ai({}, t.config.request_headers), i.headers), i.compression = "best-available" === i.compression ? null !== (s = t.compression) && void 0 !== s ? s : i.compressionFallback : i.compression, (R(t.config.disable_beacon) ? t.config.__preview_disable_beacon : t.config.disable_beacon) && (i.disableTransport = ["sendBeacon"]), i.fetchOptions = i.fetchOptions || t.config.fetch_options, null == (n = i.onDispatch) || n.call(i), ((t, i) => {
		var e, s, n;
		const r = Ai(Ai({}, t), {}, { callback: null != i ? i : (i) => {
			var e;
			return null == (e = t.callback) ? void 0 : e.call(t, i);
		} });
		r.timeout = r.timeout || 6e4;
		const o = null !== (e = r.transport) && void 0 !== e ? e : "fetch";
		"sendBeacon" === o && R(r.compression) && r.data && (r.compression = _.Base64), "POST" === r.method && r.data && ("capture-body" === r.timestampMode ? r.data = ((t) => {
			var i, e;
			const s = (T(t) ? t : [t]).map((t) => Ai(Ai({}, t), t.timestamp instanceof Date && !isNaN(t.timestamp.getTime()) ? { timestamp: t.timestamp.toISOString() } : {})), n = s[0];
			return {
				api_key: null !== (i = null == n || null == (e = n.properties) ? void 0 : e.token) && void 0 !== i ? i : null == n ? void 0 : n.token,
				batch: s,
				sent_at: (/* @__PURE__ */ new Date()).toISOString()
			};
		})(r.data) : "body" === r.timestampMode && (r.data = ((t, i = (/* @__PURE__ */ new Date()).toISOString()) => T(t) ? t.map((t) => Ai(Ai({}, t), {}, { sent_at: i })) : Ai(Ai({}, t), {}, { sent_at: i }))(r.data))), r.url = vh(r.url, r.method, r.compression, r.timestampMode);
		const l = fh.filter((t) => !r.disableTransport || !t.transport || !r.disableTransport.includes(t.transport)), u = null !== (s = null == (n = function(t, i) {
			for (let e = 0; t.length > e; e++) if (i(t[e])) return t[e];
		}(l, (t) => t.transport === o)) ? void 0 : n.method) && void 0 !== s ? s : l[0].method;
		if (!u) throw new Error("No available transport method");
		const h = (t) => {
			try {
				u(t);
			} catch (t) {
				var i;
				ah(t) ? ls.warn(t) : ls.error(t), null == (i = r.callback) || i.call(r, {
					statusCode: 0,
					error: t
				});
			}
		};
		"sendBeacon" !== o && !r.preferSyncCompression && r.data && r.compression === _.GZipJS && a && "undefined" != typeof Promise && !Zu ? rh(r).then((t) => {
			h(t);
		}).catch((i) => {
			if (Me(i)) return Zu = !0, void h(Ai(Ai({}, r), {}, {
				compression: void 0,
				url: vh(t.url, t.method, void 0, t.timestampMode)
			}));
			((t) => {
				if (!t || "object" != typeof t) return !1;
				const i = "name" in t ? String(t.name) : "";
				return Me(t) || i === Ie;
			})(i) && (Zu = !0), h(r);
		}) : h(r);
	})(i, (s, n) => {
		var r, o, l;
		t.rateLimiter.checkForLimiting(s), 400 > s.statusCode && 0 !== s.statusCode || null == (r = (o = t.config).on_request_error) || r.call(o, s), e ? e(s, n) : null == (l = i.callback) || l.call(i, s);
	})) : i.fireCallbackOnDrop && (null == (o = i.callback) || o.call(i, { statusCode: 0 }));
}
var gh = class {
	constructor(t, i) {
		this.qh = !0, this.Bh = [], this.zh = tt((null == i ? void 0 : i.flush_interval_ms) || 3e3, 250, 5e3, ls.createLogger("flush interval"), 3e3), this.Hh = t;
	}
	enqueue(t) {
		this.Bh.push(t), this.Uh || this.Wh();
	}
	unload() {
		this.Vh(), this.Gh().forEach((t) => {
			this.Qh(Ai(Ai({}, t), {}, { callback: void 0 }), "sendBeacon");
		});
	}
	flush() {
		this.qh || (this.Vh(), this.Gh().forEach((t) => {
			this.Qh("capture-body" === t.timestampMode ? Ai(Ai({}, t), {}, { preferSyncCompression: !0 }) : t);
		}));
	}
	enable() {
		this.qh = !1, this.Wh();
	}
	Wh() {
		this.qh || (this.Uh = setTimeout(() => {
			this.Vh(), this.Jh();
		}, this.zh));
	}
	Jh() {
		if (this.Bh.length > 0) {
			const t = this.Zh();
			for (const i in t) this.Qh(t[i]);
		}
	}
	Gh() {
		const t = Object.values(this.Zh());
		return [...t.filter((t) => "capture-body" === t.timestampMode), ...t.filter((t) => "capture-body" !== t.timestampMode)];
	}
	Qh(t, i) {
		try {
			this.Hh(t, i);
		} catch (t) {
			ls.error(t);
		}
	}
	Vh() {
		clearTimeout(this.Uh), this.Uh = void 0;
	}
	Zh() {
		const t = {}, i = {};
		Er(this.Bh, (e) => {
			var s;
			const n = e, r = ((n ? n.batchKey : null) || n.url) + (n.batchGroup ? `:${n.batchGroup}` : "");
			R(t[r]) && (t[r] = Ai(Ai({}, n), {}, {
				data: [],
				callback: void 0,
				fireCallbackOnDrop: void 0
			}), i[r] = []), null == (s = t[r].data) || s.push(n.data), n.callback && i[r].push(n.callback);
		});
		for (const e in i) {
			const s = i[e];
			s.length && (t[e].callback = (t) => {
				for (const i of s) i(t);
			});
		}
		return this.Bh = [], t;
	}
};
var mh = (t, i, e) => {
	try {
		i(...e);
	} catch (i) {
		ls.critical(`Error in "${t}" event listener`, i);
	}
};
var yh = class {
	on(t, i) {
		return this.El[t] || (this.El[t] = []), this.El[t].push(i), () => {
			this.El[t] = this.El[t].filter((t) => t !== i);
		};
	}
	emit(t, i) {
		for (const e of this.El[t] || []) mh(t, e, [i]);
		for (const e of this.El["*"] || []) mh(t, e, [t, i]);
	}
	constructor() {
		this.El = {};
	}
};
var bh = as("[SessionId]");
var wh = 864e5;
function $h(t) {
	var i;
	return "reload" === (null == (i = t.activation) ? void 0 : i.navigationType);
}
var Sh = class {
	on(t, i) {
		return this.Kh.on(t, i);
	}
	constructor(t, i, e) {
		var s;
		if (this.Yh = null, this.Xh = null, this.ed = [], this.nd = void 0, this.sd = !1, this.Kh = new yh(), this.rd = (t, i) => !(!D(t) || !D(i)) && Math.abs(t - i) > this.sessionTimeoutMs, !t.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
		if ("always" === t.config.cookieless_mode) throw new Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this.Y = t.config, this.od = t.persistence, this.ri = void 0, this.Ge = void 0, this._sessionStartTimestamp = null, this.ld = void 0, this._sessionActivityTimestamp = null, this.ad = i || Ur, this.ud = e || Ur;
		const n = this.Y.persistence_name || this.Y.token;
		if (this._sessionTimeoutMs = 1e3 * tt(this.Y.session_idle_timeout_seconds || 1800, 60, 36e3, bh.createLogger("session_idle_timeout_seconds"), 1800), t.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.hd(), this.dd = "ph_" + n + "_window_id", this.fd = "ph_" + n + "_primary_window_exists", this.vd()) {
			const t = $o.Re(this.dd), i = $o.Re(this.fd);
			t && !i ? this.ri = t : $o.Ae(this.dd), $o.Te(this.fd, !0);
		}
		null != (s = this.Y.bootstrap) && s.sessionID && this.setBootstrapSessionId(this.Y.bootstrap.sessionID), this.pd();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(t) {
		return R(this.ed) && (this.ed = []), this.ed.push(t), this.Ge && t(this.Ge, this.ri), () => {
			this.ed = this.ed.filter((i) => i !== t);
		};
	}
	vd() {
		return "memory" !== this.Y.persistence && !this.od.ao && $o.Ce();
	}
	gd(t) {
		t !== this.ri && (this.ri = t, this.vd() && $o.Te(this.dd, t));
	}
	md() {
		return this.ri ? this.ri : this.vd() ? $o.Re(this.dd) : null;
	}
	yd(t) {
		const i = this.Yh;
		return !A(i) && !A(t) && 5e3 > Math.abs(t - i);
	}
	bd(t, i, e) {
		const s = i !== this._sessionActivityTimestamp, n = !(t !== this.Ge || e !== this._sessionStartTimestamp);
		this._sessionStartTimestamp = e, this._sessionActivityTimestamp = i, this.Ge = t, n && !s || n && this.yd(i) || (this.Yh = i, this.od.register({ [Yn]: [
			i,
			t,
			e
		] }));
	}
	_d() {
		var t;
		const i = null == (t = this.Y) ? void 0 : t.persistence_save_debounce_ms;
		return D(i) && i > 0;
	}
	wd() {
		this._d() ? this.od.refreshKey(Yn) : (this.od.flush(), this.od.load());
	}
	kd() {
		var t;
		if (A(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this.Yh) return;
		this.wd();
		const [, i, e] = this.Sd();
		i === this.Ge && e === this._sessionStartTimestamp && (this.Yh = this._sessionActivityTimestamp, this.od.register({ [Yn]: [
			this._sessionActivityTimestamp,
			null !== (t = this.Ge) && void 0 !== t ? t : null,
			this._sessionStartTimestamp
		] }), this.od.flush());
	}
	xd(t = this.Sd()[0]) {
		const i = D(t) ? t : 0, e = D(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(i, e);
	}
	$d(t) {
		return this.wd(), this.rd(t, this.xd());
	}
	Sd() {
		const t = this.od.props[Yn];
		return T(t) && 2 === t.length && t.push(t[0]), t || [
			0,
			null,
			0
		];
	}
	peekSessionAndWindowId() {
		var t;
		const i = this.od.props[Yn], e = Date.now();
		if ("always" !== this.Y.cookieless_mode && !this.ld && this.ri && this.Ge && T(i) && i[1] === this.Ge && D(this._sessionStartTimestamp) && Math.abs(e - this._sessionStartTimestamp) <= wh && !this.rd(e, this.xd(null !== (t = i[0]) && void 0 !== t ? t : 0))) return {
			sessionId: this.Ge,
			windowId: this.ri
		};
	}
	resetSessionId() {
		this.Yh = null, this.ld = void 0, clearTimeout(this.Cd), this.Cd = void 0, this.bd(null, null, null);
	}
	setBootstrapSessionId(t, i = !1) {
		const e = ((t, i = (/* @__PURE__ */ new Date()).getTime()) => {
			try {
				const e = ((t) => {
					const i = t.replace(/-/g, "");
					if (32 !== i.length) throw new Error("Not a valid UUID");
					if ("7" !== i[12]) throw new Error("Not a UUIDv7");
					return parseInt(i.substring(0, 12), 16);
				})(t);
				return e > i + 6e4 ? void bh.error("Bootstrap sessionID cannot be in the future") : e;
			} catch (t) {
				bh.error("Invalid sessionID in bootstrap", t);
				return;
			}
		})(t);
		return !R(e) && (i ? this.ld = {
			sessionId: t,
			sessionStartTimestamp: e
		} : this.bd(t, (/* @__PURE__ */ new Date()).getTime(), e), !0);
	}
	destroy() {
		this.sd = !0, this.kd(), clearTimeout(this.Cd), this.Cd = void 0, this.nd && t && (t.removeEventListener(mr, this.nd, { capture: !1 }), t.removeEventListener("pageswap", this.nd), this.nd = void 0), this.ed = [];
	}
	pd() {
		this.nd = (t) => {
			("pageswap" !== t.type || $h(t)) && (this.kd(), this.vd() && $o.Ae(this.fd));
		}, Ir(t, "pageswap", this.nd), Ir(t, mr, this.nd, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(t = !1, i = null, e = !1) {
		if ("always" === this.Y.cookieless_mode) throw new Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		const s = i || (/* @__PURE__ */ new Date()).getTime(), n = this.Ge;
		if (e) this.Xh = s;
		else if (A(this.Xh) || this.Xh > s || s - this.Xh >= 1e3) {
			var r, o;
			null == (r = (o = this.od).syncCookieProperties) || r.call(o), this.Xh = s;
		}
		let [, l, a] = this.Sd();
		const u = !R(n) && l !== n, h = this.xd();
		let c = this.md();
		const d = this.ld, v = !!d && (d.sessionStartTimestamp > s + 6e4 || s - d.sessionStartTimestamp > wh), f = d ? v : D(a) && Math.abs(s - a) > wh;
		let p = !1, _ = u, g = !l || !!d;
		const m = l;
		let y = !g && !t && this.rd(s, h);
		if (y && (y = this.$d(s), y || bh.info("cross-tab refresh kept the session alive", { sessionId: l }), [, l, a] = this.Sd(), y || (g = !l || !!d)), g || y || f) {
			_ = !1;
			const t = d && !v;
			l = t ? d.sessionId : this.ad(), c = this.ud(), bh.info("new session ID assigned", {
				sessionId: l,
				windowId: c,
				bootstrapped: !!t,
				changeReason: {
					noSessionId: g,
					activityTimeout: y,
					sessionPastMaximumLength: f
				}
			}), a = t ? d.sessionStartTimestamp : s, this.ld = void 0, p = !0;
		} else c || (c = this.ud(), p = !0), _ = _ || l !== m, _ && (bh.info("adopted cross-tab session id", {
			sessionId: l,
			windowId: c
		}), p = !0);
		const b = D(h) && t && !f ? h : s, w = D(a) ? a : (/* @__PURE__ */ new Date()).getTime();
		this.gd(c), this.bd(l, b, w), t || this.hd();
		const S = {
			noSessionId: g,
			activityTimeout: y,
			sessionPastMaximumLength: f,
			crossTabAdoption: _
		};
		if (p && this.ed.length > 0) {
			const t = Vr();
			try {
				this.ed.forEach((t) => t(l, c, S));
			} finally {
				Wr(t);
			}
		}
		return {
			sessionId: l,
			windowId: c,
			sessionStartTimestamp: w,
			changeReason: p ? S : void 0,
			lastActivityTimestamp: h
		};
	}
	hd() {
		this.sd || (clearTimeout(this.Cd), this.Cd = setTimeout(() => {
			if (!this.sd) if (this.$d((/* @__PURE__ */ new Date()).getTime())) {
				const t = this.Ge;
				this.resetSessionId(), this.Kh.emit("forcedIdleReset", { idleSessionId: t });
			} else this.hd();
		}, 1.1 * this.sessionTimeoutMs));
	}
};
var Eh = 18e5;
function kh(t, i) {
	const e = i - t;
	return e >= 0 && Eh >= e;
}
var xh = class {
	get Td() {
		const { token: t, persistence_name: i } = this._instance.config;
		return "ph_replay_retry_" + JSON.stringify([t, i || t]);
	}
	Md(t = !1) {
		var i;
		const { config: e, consent: s, persistence: n } = this._instance;
		return "always" !== e.cookieless_mode && !e.disable_persistence && (t || "memory" !== e.persistence && !e.disable_session_recording) && !1 === (null == n ? void 0 : n.ao) && !s.isOptedOut() && !e.before_send && !(null == (i = e.session_recording) ? void 0 : i.selectMaskingFn);
	}
	clearReplayRetries() {
		this.Id++, this.Bh = this.Bh.filter(({ requestOptions: t }) => "recordings" !== t.batchKey), this.clearStoredReplayHandoff();
	}
	Ed() {
		clearTimeout(this.Ad), this.Ad = void 0, this.Rd = void 0;
	}
	clearStoredReplayHandoff() {
		this.Ed(), $o.Ae(this.Td);
	}
	Od(t) {
		var i, e;
		return null !== (i = null == (e = this._instance.requestRouter) ? void 0 : e.replayHandoffUrl(t)) && void 0 !== i ? i : t;
	}
	Pd(t) {
		var i, e;
		if (this.Fd = !0, !this.Md()) return void this.clearStoredReplayHandoff();
		const s = null !== (i = this.Rd) && void 0 !== i ? i : $o.Re(this.Td);
		if (this.clearStoredReplayHandoff(), !(s && t.batchGroup && s.batchGroup === t.batchGroup && s.url === this.Od(t.url) && j(s.savedAt) && kh(s.savedAt, Date.now()) && j(s.retryAt) && j(s.retriesPerformedSoFar) && s.retriesPerformedSoFar >= 1 && 10 >= s.retriesPerformedSoFar && T(t.data) && T(s.data) && s.data.length)) return;
		const n = null == (e = t.data[0]) ? void 0 : e.properties;
		n && s.data.every((t) => {
			var i, e, s, r;
			return P(t) && "$snapshot" === t.event && I(t.uuid) && (null == (i = t.properties) ? void 0 : i.token) === n.token && (null == (e = t.properties) ? void 0 : e.distinct_id) === n.distinct_id && (null == (s = t.properties) ? void 0 : s.$session_id) === n.$session_id && (null == (r = t.properties) ? void 0 : r.$window_id) === n.$window_id;
		}) && (this.Bh.push({
			retryAt: s.retryAt,
			savedAt: s.savedAt,
			requestOptions: Ai(Ai({}, t), {}, {
				callback: void 0,
				data: s.data,
				retriesPerformedSoFar: s.retriesPerformedSoFar
			})
		}), this.Dd());
	}
	constructor(t) {
		if (this._instance = t, this.Ld = !1, this.Nd = 3e3, this.Bh = [], this.Fd = !1, this.Id = 0, this.jd = (t) => {
			var i;
			if (!$h(t) || !this.Bh.length || !this.Md()) return;
			const e = null == (i = this._instance.sessionManager) ? void 0 : i.peekSessionAndWindowId();
			if (!e) return;
			const s = this._instance.get_distinct_id(), n = Date.now();
			for (const { retryAt: t, requestOptions: i, savedAt: r } of this.Bh) {
				if (!R(r) && !kh(r, n)) continue;
				const { batchKey: o, batchGroup: l, url: a, data: u, retriesPerformedSoFar: h, callback: c } = i;
				if ("recordings" === o && l && T(u) && u.length && !c && u.every((t) => {
					var i, n, r;
					return "$snapshot" === t.event && (null == (i = t.properties) ? void 0 : i.distinct_id) === s && (null == (n = t.properties) ? void 0 : n.$session_id) === e.sessionId && (null == (r = t.properties) ? void 0 : r.$window_id) === e.windowId;
				}) && u.some(({ properties: t }) => {
					const i = t.$snapshot_data;
					return T(i) && i.some((t) => 2 === (null == t ? void 0 : t.type));
				})) return void wo(this.Td, {
					batchGroup: l,
					url: this.Od(th(a, "retry_count")),
					data: u,
					retriesPerformedSoFar: h,
					retryAt: t,
					savedAt: null != r ? r : n
				}, 262144);
			}
		}, this.Bh = [], this.qd = !0, this.Md(!0)) {
			const t = $o.Re(this.Td), i = Date.now(), e = this.Md(), s = j(null == t ? void 0 : t.savedAt) && kh(t.savedAt, i);
			(!e || t && !s) && this.clearStoredReplayHandoff(), !e && s && (this.Rd = t, this.Ad = setTimeout(() => this.Ed(), t.savedAt + Eh - i));
		} else this.clearStoredReplayHandoff();
		this.resume();
	}
	resume() {
		if (!R(t) && "onLine" in t.navigator) {
			if (this.qd = t.navigator.onLine, this.Bd) return;
			this.Bd = () => {
				this.qd = !0, this.Jh();
			}, this.zd = () => {
				this.qd = !1;
			}, Ir(t, "pageswap", this.jd), Ir(t, "online", this.Bd), Ir(t, "offline", this.zd);
		}
	}
	get length() {
		return this.Bh.length;
	}
	retriableRequest(t, i, e) {
		const s = t.retriesPerformedSoFar, n = Ai({}, t);
		delete n.retriesPerformedSoFar, this.Fd || "recordings" !== n.batchKey || i || this.Pd(n), D(s) && (n.url = ih(n.url, { retry_count: s }));
		const r = this.Id;
		_h(this._instance, i ? Ai(Ai({}, n), {}, { transport: i }) : n, (t, i) => {
			var o;
			if ("recordings" !== n.batchKey || r === this.Id) {
				if (200 !== t.statusCode && (400 > t.statusCode || t.statusCode >= 500)) {
					if ((0 === t.statusCode ? 3 : 10) > (null != s ? s : 0)) return void this.xl(Ai({ retriesPerformedSoFar: s }, n), i, e);
					0 === t.statusCode && ls.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null != s ? s : 0} retries.`);
				}
				null == (o = n.callback) || o.call(n, t);
			}
		});
	}
	xl(t, i, e) {
		const s = t.retriesPerformedSoFar || 0;
		t.retriesPerformedSoFar = s + 1;
		const n = Math.max(function(t) {
			const i = 3e3 * Math.pow(2, t), e = i / 2, s = Math.min(Eh, i), n = (Math.random() - .5) * (s - e);
			return Math.ceil(s + n);
		}(s), null != i ? i : 0), r = Date.now() + n;
		this.Bh.push({
			retryAt: r,
			requestOptions: t,
			savedAt: e
		});
		let o = `Enqueued failed request for retry in ${n}`;
		navigator.onLine || (o += " (Browser is offline)"), ls.warn(o), this.Dd();
	}
	Dd() {
		this.Ld || (this.Ld = !0, this.Hd());
	}
	Hd() {
		if (this.Ud && clearTimeout(this.Ud), 0 === this.Bh.length) return this.Ld = !1, void (this.Ud = void 0);
		this.Ud = setTimeout(() => {
			this.qd && this.Bh.length > 0 && this.Jh(), this.Hd();
		}, this.Nd);
	}
	Jh() {
		const t = Date.now(), i = [], e = this.Bh.filter((e) => t > e.retryAt || (i.push(e), !1));
		if (this.Bh = i, e.length > 0) for (const { requestOptions: t, savedAt: i } of e) this.retriableRequest(t, void 0, i);
	}
	unload() {
		this.Ed(), this.Ud && (clearTimeout(this.Ud), this.Ud = void 0), this.Ld = !1, R(t) || (t.removeEventListener("pageswap", this.jd), this.Bd && (t.removeEventListener("online", this.Bd), this.Bd = void 0), this.zd && (t.removeEventListener("offline", this.zd), this.zd = void 0));
		for (const { requestOptions: t } of this.Bh) try {
			this._instance._send_request(Ai(Ai({}, t), {}, {
				callback: T(t.data) ? void 0 : t.callback,
				transport: "sendBeacon"
			}));
		} catch (t) {
			ls.error(t);
		}
		this.Bh = [];
	}
};
var Th = class {
	constructor(i) {
		this._instance = i, this.Wd = !1, this.Vd = () => {
			if (this.Wd) {
				var t;
				const i = this.scrollElement();
				if (!i) return;
				this.Wd = !1, i.scrollHeight !== (null == (t = this.Gd) ? void 0 : t.maxContentHeight) && (this.Gd = void 0);
			}
			this.Qd();
		}, this.Jd = () => {
			if ((null == s ? void 0 : s.hidden) || !(null == t ? void 0 : t.innerHeight)) return;
			const i = this.scrollElement();
			i && this.Gd && i.scrollHeight !== this.Gd.maxContentHeight && this._instance.is_capturing() && this.Vd();
		}, this.Qd = () => {
			var t, i, e, s;
			this.Gd || (this.Gd = {});
			const n = this.scrollElement(), r = this.scrollY(), o = n ? Math.max(0, n.scrollHeight - n.clientHeight) : 0, l = r + ((null == n ? void 0 : n.clientHeight) || 0), a = (null == n ? void 0 : n.scrollHeight) || 0;
			this.Gd.lastScrollY = Math.ceil(r), this.Gd.maxScrollY = Math.max(r, null !== (t = this.Gd.maxScrollY) && void 0 !== t ? t : 0), this.Gd.maxScrollHeight = Math.max(o, null !== (i = this.Gd.maxScrollHeight) && void 0 !== i ? i : 0), this.Gd.lastContentY = l, this.Gd.maxContentY = Math.max(l, null !== (e = this.Gd.maxContentY) && void 0 !== e ? e : 0), this.Gd.maxContentHeight = Math.max(a, null !== (s = this.Gd.maxContentHeight) && void 0 !== s ? s : 0);
		};
	}
	get Zd() {
		return this._instance.config.scroll_root_selector;
	}
	getContext() {
		return this.Gd;
	}
	resetContext() {
		const t = this.Gd;
		return this.Gd = void 0, this.Wd = !0, setTimeout(this.Qd, 0), t;
	}
	startMeasuringScrollPosition() {
		if (Ir(t, "scroll", this.Vd, { capture: !0 }), Ir(t, "scrollend", this.Vd, { capture: !0 }), Ir(t, "resize", this.Vd), t) {
			const i = t.__zone_symbol__setInterval || setInterval;
			this.Kd = i(() => function(t) {
				try {
					return t();
				} catch (t) {
					return;
				}
			}(this.Jd), 250);
		}
	}
	dispose() {
		clearInterval(this.Kd);
	}
	scrollElement() {
		if (this.Zd) {
			const e = T(this.Zd) ? this.Zd : [this.Zd];
			for (const s of e) {
				var i;
				const e = null == t || null == (i = t.document) ? void 0 : i.querySelector(s);
				if (e) return e;
			}
			return;
		}
		var e;
		return null == t || null == (e = t.document) ? void 0 : e.documentElement;
	}
	Yd(i) {
		var e, s;
		const n = "y" === i ? "scrollTop" : "scrollLeft";
		if (this.Zd) {
			const t = this.scrollElement();
			return t && t[n] || 0;
		}
		return t ? "y" === i ? t.scrollY || t.pageYOffset || (null == (e = t.document) || null == (e = e.documentElement) ? void 0 : e.scrollTop) || 0 : t.scrollX || t.pageXOffset || (null == (s = t.document) || null == (s = s.documentElement) ? void 0 : s.scrollLeft) || 0 : 0;
	}
	scrollY() {
		return this.Yd("y");
	}
	scrollX() {
		return this.Yd("x");
	}
};
var Ch = (t) => Ia(null == t ? void 0 : t.config.mask_personal_data_properties, null == t ? void 0 : t.config.custom_personal_data_properties, null == t ? void 0 : t.config.disable_capture_url_hashes);
var Ph = class {
	constructor(t, i, e, s) {
		this.ii = (t) => {
			const i = this.Xd();
			if (i && i.sessionId === t) return;
			const e = {
				sessionId: t,
				props: this.tf(this._instance)
			};
			this.od.register({ [sr]: e });
		}, this._instance = t, this.ef = i, this.od = e, this.tf = s || Ch, this.ef.onSessionId(this.ii);
	}
	Xd() {
		return this.od.props[sr];
	}
	getSetOnceProps() {
		var t;
		const i = null == (t = this.Xd()) ? void 0 : t.props;
		return i ? "r" in i ? Fa(i, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
			$referring_domain: i.referringDomain,
			$pathname: i.initialPathName,
			utm_source: i.utm_source,
			utm_campaign: i.utm_campaign,
			utm_medium: i.utm_medium,
			utm_content: i.utm_content,
			utm_term: i.utm_term
		} : {};
	}
	getSessionProps() {
		const t = {};
		return Er(Cr(this.getSetOnceProps()), (i, e) => {
			"$current_url" === e && (e = "url"), t[`$session_entry_${w(e)}`] = i;
		}), t;
	}
};
var Oh = Object.freeze([
	"2026-08-30",
	"2026-08-29",
	"2026-06-25",
	"2026-05-30",
	"2026-01-30",
	"2025-11-30",
	"2025-05-24"
]);
var Rh = function(t, i) {
	if (!t) return !1;
	const e = t.userAgent;
	if (e && Z(e, i)) return !0;
	try {
		const e = null == t ? void 0 : t.userAgentData;
		if ((null == e ? void 0 : e.brands) && e.brands.some((t) => Z(null == t ? void 0 : t.brand, i))) return !0;
	} catch (t) {}
	return !!t.webdriver;
};
function Ih() {
	return (Ih = Y(function* () {
		const t = null == e ? void 0 : e.userAgentData;
		if (null == t ? void 0 : t.getHighEntropyValues) try {
			const i = yield t.getHighEntropyValues(["model"]), e = null == i ? void 0 : i.model;
			return I(e) && e.length > 0 ? e : void 0;
		} catch (t) {
			ls.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", t);
			return;
		}
	})).apply(this, arguments);
}
function Fh(t, i, e) {
	return ma({
		distinct_id: t,
		userPropertiesToSet: i,
		userPropertiesToSetOnce: e
	});
}
var Ah = "custom";
var Mh = "i.posthog.com";
var jh = /^\/static\//;
var Dh = "/api/conversations/v1/widget/";
var Nh = [
	"/s/",
	"/e/",
	"/i/",
	Dh
];
var Lh = class {
	constructor(t) {
		this.if = {}, this.instance = t;
	}
	get apiHost() {
		const t = this.instance.config.api_host.trim().replace(/\/$/, "");
		return "https://app.posthog.com" === t ? "https://us.i.posthog.com" : t;
	}
	get flagsApiHost() {
		const t = this.instance.config.flags_api_host;
		return t ? t.trim().replace(/\/$/, "") : this.apiHost;
	}
	get uiHost() {
		var t;
		let i = null == (t = this.instance.config.ui_host) ? void 0 : t.replace(/\/$/, "");
		return i || (i = this.apiHost.replace(`.${Mh}`, ".posthog.com")), "https://app.posthog.com" === i ? "https://us.posthog.com" : i;
	}
	get region() {
		return this.if[this.apiHost] || (this.if[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ah), this.if[this.apiHost];
	}
	nf(t) {
		if (!jh.test(t)) return;
		const i = this.instance.config.asset_host;
		return "string" == typeof i && i.trim().replace(/\/$/, "") || void 0;
	}
	sf(t) {
		const i = ua(t);
		return i ? i.protocol + "//" + i.host + i.pathname : void 0;
	}
	replayHandoffUrl(t) {
		var i;
		const e = t.split(/[?#]/, 1)[0], s = null == (i = this.rf) ? void 0 : i.get(e);
		return s ? s + t.slice(e.length) : t;
	}
	lf(t, i, e) {
		if ("ui" === t) return e;
		let s = e, n = !1;
		const r = this.instance.config.rewriteRequestPath;
		if (r) {
			var o;
			const l = (null == (o = ua(e)) ? void 0 : o.href) || e, a = new URL(l), u = e.slice(0, e.length - i.length), h = u ? new URL(u, a.origin).pathname.replace(/\/$/, "") : "", c = v(), d = c.active, f = {
				prefix: h,
				widget: 0 === i.indexOf(Dh),
				shareExclusion: !1
			};
			c.active = f;
			try {
				s = r(a).toString();
			} finally {
				c.active = d;
			}
			n = f.shareExclusion, "api" === t && f.original && f.encoded && f.encoded === s.split(/[?#]/, 1)[0] && (this.rf || (this.rf = /* @__PURE__ */ new Map()), this.rf.set(f.encoded, f.original));
		}
		if (r && "api" === t && Nh.some((t) => 0 === i.indexOf(t))) {
			const t = this.sf(s);
			if (t && n) {
				const i = v();
				i.exclusions || (i.exclusions = /* @__PURE__ */ new Set()), i.exclusions.add(t);
			} else if (t) {
				const i = this.apiHost;
				let e = this.af;
				(null == e ? void 0 : e.apiHost) === i && e.rewriteRequestPath === r || (e = {
					apiHost: i,
					rewriteRequestPath: r,
					urls: /* @__PURE__ */ new Set()
				}, this.af = e), e.urls.add(t);
			}
		}
		return s;
	}
	isIngestionEndpoint(t) {
		var i;
		const e = this.af, s = this.sf(t);
		return !(!s || !(null == (i = v().exclusions) ? void 0 : i.has(s))) || (null == e ? void 0 : e.apiHost) === this.apiHost && e.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!s && e.urls.has(s);
	}
	endpointFor(t, i = "") {
		if (i && (i = "/" === i[0] ? i : `/${i}`), "ui" === t) return this.lf(t, i, this.uiHost + i);
		if ("flags" === t) return this.lf(t, i, this.flagsApiHost + i);
		if ("assets" === t) {
			const e = this.nf(i);
			if (e) return this.lf(t, i, `${e}${i}`);
		}
		if (this.region === Ah) return this.lf(t, i, this.apiHost + i);
		const e = Mh + i;
		switch (t) {
			case "assets": return this.lf(t, i, `https://${this.region}-assets.${e}`);
			case "api": return this.lf(t, i, `https://${this.region}.${e}`);
		}
	}
};
var Bh = as("[Surveys]");
var Uh = (t) => {
	try {
		const i = ((t) => ((t, i) => `seenSurvey_${function(t) {
			return t.current_iteration && t.current_iteration > 0 ? `${t.id}_${t.current_iteration}` : t.id;
		}(i)}`)(0, t))(t);
		if (localStorage.getItem(i)) return;
		localStorage.setItem(i, "true");
	} catch (t) {
		Bh.error("Failed to persist survey seen state", t);
	}
};
var zh = [
	su.Popover,
	su.Widget,
	su.API
];
var Hh = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: uu.Popover
};
var qh = as("[PostHog ExternalIntegrations]");
var Vh = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
};
var Wh = class {
	constructor(t) {
		this._instance = t;
	}
	oc(t, i) {
		var e;
		null == (e = ds(this._instance)) || e(this._instance, t, (t) => {
			if (t) return qh.error("failed to load script", t);
			i();
		});
	}
	startIfEnabledOrStop() {
		var t;
		for (const [n, r] of Object.entries(null !== (t = this._instance.config.integrations) && void 0 !== t ? t : {})) {
			var i, e, s;
			r && !(null != (i = c.__PosthogExtensions__) && null != (i = i.integrations) && i[n]) && this.oc(Vh[n], () => {
				var t;
				null == (t = c.__PosthogExtensions__) || null == (t = t.integrations) || null == (t = t[n]) || t.start(this._instance);
			}), !r && null != (e = c.__PosthogExtensions__) && null != (e = e.integrations) && e[n] && (null == (s = c.__PosthogExtensions__) || null == (s = s.integrations) || null == (s = s[n]) || s.stop());
		}
	}
};
var Gh = class {
	constructor(t) {
		this.disabled = !1 === t;
		const i = P(t) ? t : {};
		this.thresholdPx = i.threshold_px || 30, this.timeoutMs = i.timeout_ms || 1e3, this.clickCount = i.click_count || 3, this.clicks = [], this.lastTarget = null, this.lastTimestamp = 0;
	}
	isRageClick(t, i, e, s) {
		if (this.disabled) return !1;
		const n = function(t) {
			var i;
			if (typeof Node > "u" || !(t instanceof Element)) return null;
			const e = null == (i = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode")) ? void 0 : i.get;
			if (!e) return null;
			let s = t;
			for (; s && 1 === s.nodeType;) {
				if ("label" === s.localName) return s;
				s = e.call(s);
			}
			return null;
		}(this.lastTarget), r = !!n && !!s && n.control === s && 50 > e - this.lastTimestamp;
		if (this.lastTarget = null != s ? s : null, this.lastTimestamp = e, r) return !1;
		const o = this.clicks[this.clicks.length - 1];
		if (o && Math.abs(t - o.x) + Math.abs(i - o.y) < this.thresholdPx && this.timeoutMs > e - o.timestamp) {
			if (this.clicks.push({
				x: t,
				y: i,
				timestamp: e
			}), this.clicks.length === this.clickCount) return !0;
		} else this.clicks = [{
			x: t,
			y: i,
			timestamp: e
		}];
		return !1;
	}
};
var Kh = () => typeof window > "u" ? void 0 : window;
var Jh = () => typeof document > "u" ? void 0 : document;
var Yh = "$copy_autocapture";
var Qh = [
	"password",
	"hidden",
	"file",
	"checkbox",
	"button",
	"submit",
	"reset",
	"image"
];
var Xh = as("[AutoCapture]");
function Zh(t, i) {
	return i.length > t ? i.slice(0, t) + "..." : i;
}
function tc(t) {
	if (t.previousElementSibling) return t.previousElementSibling;
	let i = t;
	do
		i = i.previousSibling;
	while (i && !Po(i));
	return i;
}
function ic(t, { e: i, maskAllElementAttributes: e, maskAllText: s, elementAttributeIgnoreList: n, elementsChainAsString: r, disableCaptureUrlHashes: o }) {
	var l, a;
	if (!Po(t)) return { props: {} };
	const u = [t], h = /* @__PURE__ */ new Set([t]);
	let c = t;
	for (; !Oo(c, "body") && 1e3 > u.length;) {
		const t = c.assignedSlot || c.parentNode, i = Io(t) ? t.host : t && Po(t) ? t : null;
		if (!i || h.has(i)) break;
		h.add(i), u.push(i), c = i;
	}
	const d = "click" === i.type && "http://www.w3.org/2000/svg" === t.namespaceURI ? u.findIndex((t) => Oo(t, "button") || Oo(t, "a")) : -1;
	d > 0 && (s = s || u.slice(0, d + 1).some((t) => !gl(t) || ml(t)));
	const v = [], f = {};
	let p, _ = !1, g = !1;
	if (Er(u, (t) => {
		const i = gl(t);
		if (i && Oo(t, "a") && !ml(t) && !e && !(null == n ? void 0 : n.includes("href"))) {
			const e = t.getAttribute("href");
			_ = !!(i && e && Nl(e)) && (o ? Ti(e) : e);
		}
		y(Mo(t), "ph-no-capture") && (g = !0), v.push(function(t, i, e, s, n = !1) {
			var r;
			const o = t.tagName.toLowerCase(), l = { tag_name: o };
			Uo.indexOf(o) > -1 && !e && (l.$el_text = "a" === o.toLowerCase() || "button" === o.toLowerCase() ? Zh(1024, Ll(t)) : Zh(1024, Do(t)));
			const a = Mo(t);
			!i && !(null != s && s.includes("class")) && a.length > 0 && Nl(null !== (r = t.getAttribute("class")) && void 0 !== r ? r : "") && (l.classes = a.filter(function(t) {
				return "" !== t;
			}));
			const u = ml(t);
			Er(al(t) ? [] : t.attributes, function(t) {
				var e;
				if ((!u || -1 !== [
					"name",
					"id",
					"class",
					"aria-label"
				].indexOf(t.name)) && !(null == s ? void 0 : s.includes(t.name)) && !i && Nl(t.value) && (!I(e = t.name) || "_ngcontent" !== e.substring(0, 10) && "_nghost" !== e.substring(0, 7))) {
					let i = t.value;
					"class" === t.name && (i = Fo(i).join(" ")), l["attr__" + t.name] = Zh(1024, "href" === t.name && n ? Ti(i) : i);
				}
			});
			let h = 1, c = 1, d = t;
			for (; d = tc(d);) h++, d.tagName === t.tagName && c++;
			return l.nth_child = h, l.nth_of_type = c, l;
		}(t, e, s, n, o)), Er(function(t) {
			if (!gl(t)) return {};
			const i = {};
			return Er(t.attributes, function(t) {
				if (t.name && 0 === t.name.indexOf("data-ph-capture-attribute")) {
					const e = t.name.replace("data-ph-capture-attribute-", ""), s = t.value;
					e && s && Nl(s) && (i[e] = s);
				}
			}), i;
		}(t), (t, i) => {
			({}).hasOwnProperty.call(f, i) || (f[i] = t);
		});
	}), g) return {
		props: {},
		explicitNoCapture: g
	};
	if (d > 0 && (t = u[d], v.splice(0, d)), s || (v[0].$el_text = Oo(t, "a") || Oo(t, "button") ? Ll(t) : Do(t)), _) {
		var m, b;
		v[0].attr__href = _;
		const t = null == (m = ua(_)) ? void 0 : m.host, i = null == (b = Kh()) || null == (b = b.location) ? void 0 : b.host;
		t && i && t !== i && (p = _);
	}
	return {
		props: kr((S = i.type, {
			$event_type: S,
			$ce_version: 1
		}), r ? {} : { $elements: v }, { $elements_chain: (w = v, T(w) ? function(t) {
			return t.map((t) => {
				var i, e;
				let s = "";
				if (t.tag_name && (s += t.tag_name), t.attr_class) {
					t.attr_class.sort();
					for (const i of t.attr_class) s += `.${i.replace(/"/g, "")}`;
				}
				const n = Ai(Ai(Ai(Ai({}, t.text ? { text: t.text } : {}), {}, {
					"nth-child": null !== (i = t.nth_child) && void 0 !== i ? i : 0,
					"nth-of-type": null !== (e = t.nth_of_type) && void 0 !== e ? e : 0
				}, t.href ? { href: t.href } : {}), t.attr_id ? { attr_id: t.attr_id } : {}), t.attributes), r = {};
				return xr(n).sort(([t], [i]) => function(t, i) {
					return i > t ? -1 : t > i ? 1 : 0;
				}(t, i)).forEach(([t, i]) => r[Ul(t.toString())] = Ul(i.toString())), s += ":", s += xr(r).map(([t, i]) => `${t}="${i}"`).join(""), s;
			}).join(";");
		}(function(t) {
			return t.map((t) => {
				var i, e;
				const s = {
					text: null == (i = t.$el_text) ? void 0 : i.slice(0, 400),
					tag_name: t.tag_name,
					href: null == (e = t.attr__href) ? void 0 : e.slice(0, 2048),
					attr_class: zl(t),
					attr_id: t.attr__id,
					nth_child: t.nth_child,
					nth_of_type: t.nth_of_type,
					attributes: {}
				};
				return xr(t).filter(([t]) => 0 === t.indexOf("attr__")).forEach(([t, i]) => s.attributes[t] = i), s;
			});
		}(w)) : "") }, (null == (l = v[0]) ? void 0 : l.$el_text) ? { $el_text: null == (a = v[0]) ? void 0 : a.$el_text } : {}, p && "click" === i.type ? { $external_click_url: p } : {}, f),
		target: t
	};
	var w, S;
}
var ec = "autocapture";
var sc = class {
	Eu() {
		this.Au = void 0, clearTimeout(this.Ru), this.Ru = void 0;
	}
	Ou(t) {
		var i;
		if (!gl(t)) return !0;
		const e = null !== (i = this.Pu().css_selector_ignorelist) && void 0 !== i ? i : Vo, s = /* @__PURE__ */ new Set();
		let n = t;
		for (; n;) {
			if (s.size >= 1e3 || s.has(n)) return !0;
			s.add(n);
			const t = n, i = Mo(t);
			if (y(i, "ph-no-capture") || y(i, "ph-sensitive") || ml(t) || e.some((i) => zo(t, i))) return !0;
			const r = n.assignedSlot || n.parentNode;
			n = Io(r) ? r.host : r && Po(r) ? r : null;
		}
		return !1;
	}
	Fu(t) {
		if (!this.isEnabled || "pointercancel" === t.type) return void this.Eu();
		if ("pointerdown" === t.type) {
			var i;
			this.Eu();
			const e = Bo(t);
			t.isPrimary && 0 === t.button && !t.ctrlKey && e && Po(e) && (this.Au = {
				target: e,
				excluded: this.Ou(e),
				id: t.pointerId,
				x: t.clientX,
				y: t.clientY,
				released: !1,
				distinctId: null == (i = this.Xa) ? void 0 : i.distinctId
			});
			return;
		}
		const e = this.Au;
		e && (t.pointerId !== e.id || Math.abs(t.clientX - e.x) > 5 || Math.abs(t.clientY - e.y) > 5 ? this.Eu() : "pointerup" === t.type && (e.released = !0, this.Ru = setTimeout(() => this.Eu(), 0)));
	}
	Du(t) {
		var i;
		const e = this.Au;
		this.Eu();
		const s = Bo(t);
		if ((null == e ? void 0 : e.released) && e.target.isConnected && e.distinctId === (null == (i = this.Xa) ? void 0 : i.distinctId) && t.pointerId === e.id && (t.detail > 0 || "touch" === t.pointerType || "pen" === t.pointerType) && 0 === t.button && 5 >= Math.abs(t.clientX - e.x) && 5 >= Math.abs(t.clientY - e.y) && s && (Oo(s, "html") || Oo(s, "body"))) {
			var n, r, o;
			if (e.excluded) return null;
			const t = null !== (n = this.Pu().css_selector_ignorelist) && void 0 !== n ? n : Vo;
			return [
				s,
				null == (r = Jh()) ? void 0 : r.documentElement,
				null == (o = Jh()) ? void 0 : o.body
			].some((i) => {
				if (!i) return !1;
				const e = Mo(i);
				return y(e, "ph-no-capture") || y(e, "ph-sensitive") || !gl(i) || ml(i) || t.some((t) => zo(i, t));
			}) ? null : e.target;
		}
	}
	constructor(t) {
		this.iu = t, this.name = ec, this.Lu = !1, this.Nu = null, this.ju = !1, this.qu = /* @__PURE__ */ new Map(), this.Bu = !1, this.Y = {
			enabled: !1,
			rageclick: !1,
			maskAllElementAttributes: !1,
			maskAllText: !1,
			disableCaptureUrlHashes: !1,
			remoteRequestsDisabled: !1
		}, this.mo = !1, this.iu.refresh(this.Y), this.rageclicks = new Gh(this.Y.rageclick), this.zu = null;
	}
	setup(t) {
		this.Hu(), this.Xa = t;
		const i = t.onRemoteConfig(this.onRemoteConfig.bind(this));
		this.mo ? i.dispose() : (this.vu = i, this.startIfEnabled());
	}
	dispose() {
		var t;
		this.mo || (this.mo = !0, this.Xa = void 0, null == (t = this.vu) || t.dispose(), this.vu = void 0, this.qu.clear(), this.zu = null, this.Uu());
	}
	Pu() {
		return this.iu.refresh(this.Y), this.Y;
	}
	Hu() {
		var t, i;
		return this.Pu(), this.Y.url_allowlist = null == (t = this.Y.url_allowlist) ? void 0 : t.map((t) => new RegExp(t)), this.Y.url_ignorelist = null == (i = this.Y.url_ignorelist) ? void 0 : i.map((t) => new RegExp(t)), this.Y;
	}
	Wu() {
		const t = Kh(), i = Jh();
		if (!this.isBrowserSupported()) return void Xh.info("Disabling Automatic Event Collection because this browser is not supported");
		if (!t || !i) return;
		this.Vu = t, this.Gu = i;
		const e = this.Qu = (i) => {
			i = i || (null == t ? void 0 : t.event);
			try {
				if ("blur" === i.type) return void this.Eu();
				if (0 === i.type.indexOf("pointer")) return void this.Fu(i);
				const t = "click" === i.type ? this.Du(i) : void 0;
				if (A(t)) return;
				this.Ju(i, "$autocapture", t);
			} catch (t) {
				Xh.error("Failed to capture event", t);
			}
		};
		if (Ir(t, "blur", e), Ir(i, "submit", e, { capture: !0 }), Ir(i, "change", e, { capture: !0 }), Ir(i, "click", e, { capture: !0 }), Er([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (t) => {
			Ir(i, t, e, { capture: !0 });
		}), this.Pu().capture_copied_text) {
			const e = this.Zu = (i) => {
				i = i || (null == t ? void 0 : t.event);
				try {
					this.Ju(i, Yh);
				} catch (t) {
					Xh.error("Failed to capture clipboard event", t);
				}
			};
			Ir(i, "copy", e, { capture: !0 }), Ir(i, "cut", e, { capture: !0 }), Ir(i, "paste", e, { capture: !0 });
		}
	}
	Uu() {
		const t = this.Vu, i = this.Gu;
		this.Eu(), this.Qu && (t?.removeEventListener("blur", this.Qu), Er([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (t) => {
			i?.removeEventListener(t, this.Qu, !0);
		}), i?.removeEventListener("submit", this.Qu, !0), i?.removeEventListener("change", this.Qu, !0), i?.removeEventListener("click", this.Qu, !0), this.Qu = void 0), this.Zu && (i?.removeEventListener("copy", this.Zu, !0), i?.removeEventListener("cut", this.Zu, !0), i?.removeEventListener("paste", this.Zu, !0), this.Zu = void 0), this.Vu = void 0, this.Gu = void 0, this.Lu = !1;
	}
	startIfEnabled() {
		this.isEnabled || this.Eu(), !this.mo && this.Xa && this.isEnabled && !this.Lu && (this.Wu(), this.Lu = !0);
	}
	onRemoteConfig(t) {
		if (this.mo) return;
		if (this.ju = !0, !t.ok) return void this.startIfEnabled();
		const i = t.config;
		i.elementsChainAsString && (this.Bu = i.elementsChainAsString);
		const e = i.autocapture_opt_out;
		var s;
		N(e) && (null == (s = this.Xa) || s.kv.set("$autocapture_disabled_server_side", e), this.Nu = e), this.startIfEnabled();
	}
	setElementSelectors(t, i = this) {
		if (this.mo) return;
		t.size ? this.qu.set(i, new Set(t)) : this.qu.delete(i);
		const e = /* @__PURE__ */ new Set();
		this.qu.forEach((t) => {
			t.forEach((t) => e.add(t));
		}), this.zu = e;
	}
	getElementSelectors(t, i) {
		var e;
		const s = [];
		return null == (e = this.zu) || e.forEach((e) => {
			var n;
			(null == (n = Jh()) ? void 0 : n.querySelectorAll(e))?.forEach((n) => {
				t !== n && i !== n || y(s, e) || s.push(e);
			});
		}), s;
	}
	get isEnabled() {
		var t, i;
		if (this.mo) return !1;
		const e = null == (t = this.Xa) ? void 0 : t.kv.get("$autocapture_disabled_server_side"), s = this.Nu, n = this.Pu();
		if (!n.remoteRequestsDisabled && !this.ju) return !1;
		const r = n.remoteRequestsDisabled && !this.ju;
		if (A(s) && !N(e) && !r) return !1;
		const o = null !== (i = this.Nu) && void 0 !== i ? i : !!e;
		return !!n.enabled && !o;
	}
	Ju(t, i = "$autocapture", e) {
		if (!this.isEnabled) return void this.Eu();
		let s = e || Bo(t);
		Ro(s) && (s = s.parentNode || null);
		const n = this.Hu();
		var r;
		"$autocapture" === i && "click" === t.type && t instanceof MouseEvent && n.rageclick && null != (r = this.rageclicks) && r.isRageClick(t.clientX, t.clientY, t.timeStamp || (/* @__PURE__ */ new Date()).getTime(), s) && rl(s, n.rageclick) && this.Ju(t, "$rageclick", e);
		const o = i === Yh, l = o ? Ai(Ai({}, n), {}, { dom_event_allowlist: void 0 }) : n;
		if (s && function(t, i, e, s, n, r) {
			var o;
			const l = typeof window > "u" ? void 0 : window;
			if (!l || ol(t)) return !1;
			if ((null == e ? void 0 : e.url_allowlist) && !Ao(e.url_allowlist, r)) return !1;
			if ((null == e ? void 0 : e.url_ignorelist) && Ao(e.url_ignorelist, r)) return !1;
			if (null == e ? void 0 : e.dom_event_allowlist) {
				const t = e.dom_event_allowlist;
				if (t && !t.some((t) => i.type === t)) return !1;
			}
			const { parentIsUsefulElement: a, targetElementList: u, isComplete: h } = ll(t, s);
			if (!h) return !1;
			if (!function(t, i) {
				const e = null == i ? void 0 : i.element_allowlist;
				if (R(e)) return !0;
				for (const i of t) if (e.some((t) => i.tagName.toLowerCase() === t)) return !0;
				return !1;
			}(u, e)) return !1;
			if (!Ho(u, null == e ? void 0 : e.css_selector_allowlist)) return !1;
			if (Ho(u, null !== (o = null == e ? void 0 : e.css_selector_ignorelist) && void 0 !== o ? o : Vo)) return !1;
			try {
				const e = l.getComputedStyle(t);
				if (e && "pointer" === e.getPropertyValue("cursor") && "click" === i.type) return !0;
			} catch (t) {}
			const c = t.tagName.toLowerCase();
			switch (c) {
				case "html": return !1;
				case "form": return (n || ["submit"]).indexOf(i.type) >= 0;
				case "input":
				case "select":
				case "textarea": return (n || ["change", "click"]).indexOf(i.type) >= 0;
				default: return a ? (n || ["click"]).indexOf(i.type) >= 0 : (n || ["click"]).indexOf(i.type) >= 0 && (Uo.indexOf(c) > -1 || "true" === t.getAttribute("contenteditable"));
			}
		}(s, t, l, o, o ? [
			"copy",
			"cut",
			"paste"
		] : void 0, { config: { get_current_url: n.getCurrentUrl } })) {
			var a;
			const { props: e, explicitNoCapture: r, target: o } = ic(s, {
				e: t,
				maskAllElementAttributes: n.maskAllElementAttributes,
				maskAllText: n.maskAllText,
				elementAttributeIgnoreList: n.element_attribute_ignorelist,
				elementsChainAsString: this.Bu,
				disableCaptureUrlHashes: n.disableCaptureUrlHashes
			});
			if (r) return !1;
			const l = this.getElementSelectors(s, o);
			if (l && l.length > 0 && (e.$element_selectors = l), i === Yh) {
				const i = t.type || "clipboard";
				if ("paste" !== i) {
					var u, h;
					if (al(s)) return !1;
					const t = null == (u = Kh()) ? void 0 : u.getSelection(), i = null == t ? void 0 : t.toString(), n = M(d = i) ? null : jo(d).trim();
					if (!n || t && function(t) {
						const i = /* @__PURE__ */ new Set();
						for (let e = 0; (t.rangeCount || 0) > e; e++) {
							const s = t.getRangeAt(e), n = vl(s.startContainer);
							if (n && al(n)) return !0;
							if (s.collapsed) {
								const { startContainer: t, startOffset: e } = s;
								if (hl(pl(t) ? t : t.childNodes[e] || t, i)) return !0;
								continue;
							}
							const r = fl(s.endContainer, s.endOffset);
							for (let t = fl(s.startContainer, s.startOffset, !0); t && t !== r; t = t.firstChild || _l(t)) if (hl(t, i)) return !0;
						}
						return !1;
					}(t)) return !1;
					e.$selected_content = n, e.$clipboard_text_length = null !== (h = null == i ? void 0 : i.length) && void 0 !== h ? h : 0;
				}
				e.$copy_type = i;
			}
			if ("$autocapture" === i && "change" === t.type && n.capture_value_css_selector_allowlist && !n.maskAllText && (Oo(c = s, "input") ? !y(Qh, c.type) : Oo(c, "textarea") || Oo(c, "select") && !c.multiple) && function(t, i) {
				var e;
				if (!gl(t)) return !1;
				const s = null !== (e = i.css_selector_ignorelist) && void 0 !== e ? e : Vo, n = /* @__PURE__ */ new Set();
				let r = t;
				for (Oo(t, "select") && (r = t.options[t.selectedIndex] || t); r;) {
					const t = r, i = Mo(t);
					if (n.size >= 1e3 || n.has(r) || y(i, "ph-sensitive") || y(i, "ph-no-capture") || s.some((i) => zo(t, i))) return !1;
					n.add(r);
					const e = r.assignedSlot || r.parentNode;
					r = Io(e) ? e.host : e && Po(e) ? e : null;
				}
				return !0;
			}(s, n) && !s.querySelector(".ph-no-capture, .ph-sensitive")) {
				const t = n.capture_value_css_selector_allowlist;
				let i = !1;
				try {
					i = C(t) ? !!t(s) : T(t) && t.some((t) => zo(s, t));
				} catch (t) {
					Xh.error("capture_value_css_selector_allowlist threw", t);
				}
				i && (e.$input_value = s.value);
			}
			return null == (a = this.Xa) || a.capture(i, e), !0;
		}
		var c, d;
	}
	isBrowserSupported() {
		var t;
		return C(null == (t = Jh()) ? void 0 : t.querySelectorAll);
	}
};
var nc = "featureFlags";
var rc = "logs";
var oc = () => {
	var i;
	return (null == t || null == (i = t.performance) ? void 0 : i.now) ? t.performance.now() : Date.now();
};
var lc = [];
var ac = [
	50,
	75,
	100,
	150,
	200,
	300,
	400,
	500,
	750,
	1e3,
	1500,
	2e3,
	3e3,
	5e3,
	1e4
];
var uc = [
	5,
	10,
	25,
	...ac
];
var hc = (t) => t.every((i, e) => i && (0 === e || i >= t[e - 1]));
var cc = class {
	constructor(t) {
		this._instance = t;
	}
	initialize() {}
	get(t) {
		const i = this._instance.persistence;
		if ("string" == typeof t) return null == i ? void 0 : i.get_property(t);
		const e = {};
		for (const s of t) {
			const t = null == i ? void 0 : i.get_property(s);
			R(t) || (e[s] = t);
		}
		return e;
	}
	set(t, i) {
		var e;
		null == (e = this._instance.persistence) || e.register("string" == typeof t ? { [t]: i } : t);
	}
	remove(t) {
		var i;
		null == (i = this._instance.persistence) || i.unregister(t);
	}
};
var dc = class {
	constructor(t) {
		this.instance = t, this.R = ls, this.kv = new cc(t), this.onSession = (t) => hu(this.instance.onSessionId((i) => {
			try {
				t(i);
			} catch (t) {
				this.R.error("Browser extension session listener failed", t);
			}
		})), this.onEvent = (t) => hu(this.instance._addCaptureHook((i, e) => {
			if (e) try {
				t({
					event: i,
					properties: e.properties
				});
			} catch (t) {
				this.R.error("Browser extension event listener failed", t);
			}
		})), this.onRemoteConfig = (t) => {
			const i = (i) => {
				try {
					t(i);
				} catch (t) {
					this.R.error("Browser extension remote config listener failed", t);
				}
			}, e = this.instance.ts.on("extensionsRemoteConfig", i);
			return this.instance.es && i(this.instance.es), hu(e);
		};
	}
	get logger() {
		return this.R;
	}
	get distinctId() {
		return this.instance.get_distinct_id();
	}
	get anonymousId() {
		var t;
		return null !== (t = this.instance.get_property("$device_id")) && void 0 !== t ? t : this.distinctId;
	}
	get deviceId() {
		const t = this.instance.get_property(Ln);
		return "string" == typeof t ? t : void 0;
	}
	get library() {
		return {
			name: zs.LIB_NAME,
			version: zs.LIB_VERSION
		};
	}
	get initialPersonProperties() {
		var t, i;
		return null !== (t = null == (i = this.instance.persistence) ? void 0 : i.get_initial_props()) && void 0 !== t ? t : {};
	}
	get groups() {
		return this.instance.getGroups();
	}
	get session() {
		try {
			var t, i, e, s, n;
			const r = null == (t = this.instance.sessionManager) ? void 0 : t.checkAndGetSessionAndWindowId(!0);
			return {
				sessionId: null !== (i = null == r ? void 0 : r.sessionId) && void 0 !== i ? i : "",
				windowId: null !== (e = null == r ? void 0 : r.windowId) && void 0 !== e ? e : "",
				sessionStartTimestamp: null !== (s = null == r ? void 0 : r.sessionStartTimestamp) && void 0 !== s ? s : 0,
				lastActivityTimestamp: null !== (n = null == r ? void 0 : r.lastActivityTimestamp) && void 0 !== n ? n : 0
			};
		} catch (t) {
			return {
				sessionId: "",
				windowId: "",
				sessionStartTimestamp: 0,
				lastActivityTimestamp: 0
			};
		}
	}
	get isOptedOut() {
		return this.instance.has_opted_out_capturing();
	}
	get canCapture() {
		return C(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
	}
	get isRateLimited() {
		var t;
		return !!(null == (t = this.instance.rateLimiter) ? void 0 : t.isClientRateLimited);
	}
	get projectToken() {
		return this.instance.config.token;
	}
	getExtension(t) {
		let i;
		switch (t) {
			case nc:
			case "featureFlagsCommon":
				i = this.instance.featureFlags;
				break;
			case rc:
				i = this.instance.logs;
				break;
			case "surveys":
				i = this.instance.surveys;
				break;
			case ec: i = this.instance.autocapture;
		}
		return i;
	}
	capture(t, i, e) {
		if (!e) return this.ns(this.instance.capture(t, i));
		const s = Ai(Ai({
			timestamp: e.timestamp,
			uuid: e.uuid,
			$set: e.set,
			$set_once: e.setOnce
		}, "unload" === e.delivery ? {
			transport: "sendBeacon",
			send_instantly: !0
		} : {}), "immediate" === e.delivery ? { send_instantly: !0 } : {});
		return this.ns(this.instance.capture(t, i, s));
	}
	ns(t) {
		var i;
		return !R(t) || !(null == (i = this.instance.rateLimiter) ? void 0 : i.lastEventRateLimited);
	}
	registerDynamicEventProperties(t) {
		return hu(this.instance.rs(t));
	}
	sendRequest(i) {
		var e = this;
		return Y(function* (i, s = {}) {
			var n;
			const r = null !== (n = s.target) && void 0 !== n ? n : "api", o = s.query ? ih(i, s.query) : i, l = e.instance.requestRouter.endpointFor(r, o), a = {
				method: s.method,
				url: l,
				data: s.body,
				headers: s.headers,
				timeout: s.timeoutMs,
				fireCallbackOnDrop: !0,
				transport: s.transport,
				compression: s.compression,
				compressionFallback: "flags" === s.target && "best-available" === s.compression ? _.Base64 : void 0,
				timestampMode: s.sentAt
			};
			return "api" === r && "/i/v1/logs" === i && (a.batchKey = "logs"), "sendBeacon" === s.transport ? (e.instance._send_request(a), { statusCode: 202 }) : new Promise((i) => {
				var s;
				if (a.callback = i, "flags" === r && (null == (s = e.instance.config.metrics) ? void 0 : s.flags)) {
					let s, n;
					a.onDispatch = () => {
						s = oc();
					}, a.onSend = (i) => {
						n = ((i) => {
							try {
								return ((i) => {
									var e;
									const s = null == t ? void 0 : t.PerformanceObserver, n = null == (e = ua(i)) ? void 0 : e.href;
									if (!s || !n) return;
									const r = oc(), o = {
										name: n,
										before: 1 / 0,
										inFlight: !0
									};
									let l, a, u, h = 1 / 0, c = !1;
									const d = () => {
										c || (c = !0, clearTimeout(u), p.disconnect(), lc.splice(lc.indexOf(o), 1));
									};
									let v = !1;
									const f = (t) => {
										for (const i of t) {
											const t = i.startTime;
											i.name !== n || (v ? r >= t : r > t) || t >= o.before || l && t >= l.startTime || (l = i);
										}
										if (l && a && h >= l.startTime) {
											const t = a;
											d(), t(l);
										}
									}, p = new s((t) => f(t.getEntriesByName(n, "resource")));
									p.observe({ entryTypes: ["resource"] });
									for (const t of lc) t.name === n && (t.before = Math.min(t.before, r), v = v || t.inFlight);
									return lc.push(o), {
										take(t, i) {
											c || (h = t, o.inFlight = !1, a = i, u = setTimeout(d, 5e3), C(p.takeRecords) && f(p.takeRecords()));
										},
										stop: d
									};
								})(i);
							} catch (t) {
								return;
							}
						})(i);
					}, a.callback = (t) => {
						if (i(t), R(s)) return;
						const r = s, o = oc();
						try {
							const i = ((t, i) => {
								var e, s;
								const n = i.statusCode || void 0, r = { "server.address": (null !== (e = null == (s = ua(t)) ? void 0 : s.hostname) && void 0 !== e ? e : t).replace(/^\[(.*)\]$/, "$1") };
								n && (r["http.response.status_code"] = n);
								const o = ((t, i) => t ? 400 > t ? void 0 : String(t) : "AbortError" === (null == i ? void 0 : i.name) ? "timeout" : "_OTHER")(n, i.error);
								o && (r["error.type"] = o);
								const l = aa();
								return l && (r["client.timezone"] = l), r;
							})(l, t);
							if (e.ss("posthog.flags.request.duration", o - r, ac, i), t.statusCode && n) return void n.take(o, (t) => e.ls(t, r, o, i));
						} catch (t) {
							ls.error("Failed to record the /flags request timing", t);
						}
						n?.stop();
					};
				}
				e.instance._send_request(a);
			});
		}).apply(this, arguments);
	}
	ls(t, i, e, s) {
		if (t.responseEnd >= t.startTime) try {
			const n = Math.min(t.responseEnd, e);
			this.ss("posthog.flags.request.pre_send_duration", t.startTime - i, uc, s), this.ss("posthog.flags.request.network_duration", n - t.startTime, ac, s), this.ss("posthog.flags.request.main_thread_duration", e - n, uc, s), this.us(t, n, s);
		} catch (t) {
			ls.error("Failed to record the /flags request timing split", t);
		}
	}
	us(t, i, e) {
		const { startTime: s, fetchStart: n, domainLookupStart: r, domainLookupEnd: o, connectStart: l, connectEnd: a, secureConnectionStart: u, requestStart: h, responseStart: c, nextHopProtocol: d } = t;
		if (t.workerStart > 0 || !hc([
			s,
			n,
			r,
			o,
			l,
			a,
			h,
			c,
			i
		]) || u && !hc([
			l,
			u,
			a
		])) return;
		const v = o - r, f = a - l, p = Ai(Ai({}, e), {}, { "posthog.connection.reused": a === n });
		d && (p["posthog.connection.protocol"] = d);
		const _ = (t, i) => this.ss(t, i, uc, p);
		_("posthog.flags.request.queue_duration", h - s - v - f), _("posthog.flags.request.dns_duration", v), _("posthog.flags.request.connect_duration", f), u && _("posthog.flags.request.tls_duration", a - u), _("posthog.flags.request.response_wait_duration", c - h), _("posthog.flags.request.download_duration", i - c);
	}
	ss(t, i, e, s) {
		var n;
		null == (n = this.instance.metrics) || n.histogram(t, i, {
			unit: "ms",
			attributes: Ai({}, s),
			bounds: e
		});
	}
};
var vc = {};
var fc = 0;
var pc = () => {};
var _c = (t) => y(["distinct_id", "distinctid"], t.toLowerCase()) || y(["undefined", "null"], t.toLowerCase());
var gc = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored";
var mc = "Surveys module not available";
var yc = [
	"$user_id",
	Xn,
	ws,
	ar,
	Un
];
var bc = "sanitize_properties is deprecated. Use before_send instead";
var wc = "Invalid value for property_denylist config: ";
var $c = [
	"$recording_status",
	"$sdk_debug_recording_script_not_loaded",
	"$sdk_debug_replay_url_trigger_status",
	"$sdk_debug_replay_event_trigger_status",
	"$sdk_debug_replay_linked_flag_trigger_status",
	"$sdk_debug_replay_rrweb_error",
	"$sdk_debug_replay_internal_buffer_length",
	"$sdk_debug_replay_flushed_size"
];
var Sc = [
	"$feature_flag_called",
	"$$heatmap",
	"$snapshot"
];
var Ec = /^[\w.-]{1,64}$/;
var kc = (t) => "$" === t.charAt(0) && !y(Sc, t);
var xc = /^[A-Za-z0-9_-]{1,400}$/;
var Tc = [{
	property: "$fbc",
	cookieName: "_fbc",
	pattern: /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
	isClick: !0
}, {
	property: "$fbp",
	cookieName: "_fbp",
	pattern: /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
	isClick: !1
}];
var Cc = (t, i) => {
	const e = t.get_property(i.isClick ? zn : Hn);
	return I(e) && i.pattern.test(e) ? {
		value: e,
		delivered: !1
	} : P(e) && I(e.value) && i.pattern.test(e.value) ? {
		value: e.value,
		delivered: !0 === e.delivered
	} : void 0;
};
var Pc = (t, i, e, s) => {
	t.register({ [i.isClick ? zn : Hn]: {
		value: e,
		delivered: s
	} });
};
var Oc = (t, i, e, s) => e === (null == s ? void 0 : s.value) ? {
	value: e,
	pending: !s.delivered
} : (Pc(t, i, e, !1), {
	value: e,
	pending: !0
});
var Rc = [
	"token",
	"distinct_id",
	hr
];
var Ic = "posthog";
var Fc = [...Oh].sort()[Oh.length - 1];
var Ac = (t) => {
	const i = {};
	return t && "unset" !== t ? ("2025-11-30" > t || (i.strictMinimumDuration = !0), "2026-05-30" > t || (i.canvasCapture = { resolutionScale: .6 }), "2026-06-25" > t || (i.streamNetworkBody = !0), "2026-08-30" > t || (i.captureJsonLd = !0), i) : i;
};
var Mc = (i) => {
	var e;
	return Ai({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: Rr(null == s ? void 0 : s.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: pc,
		save_campaign_params: !0,
		custom_campaign_params: [],
		custom_blocked_useragents: [],
		save_referrer: !0,
		capture_pageleave: "if_capture_pageview",
		defaults: null != i ? i : "unset",
		__preview_deferred_init_extensions: !1,
		__preview_replay_sync_fetch: !0,
		__preview_external_dependency_versioned_paths: !1,
		__preview_cookie_wins_on_conflict: !1,
		debug: n && I(null == n ? void 0 : n.search) && -1 !== n.search.indexOf("__posthog_debug=true") || !1,
		cookie_expiration: 365,
		upgrade: !1,
		disable_session_recording: !1,
		disable_persistence: !1,
		disable_web_experiments: !0,
		disable_surveys: !1,
		disable_surveys_automatic_display: !1,
		disable_conversations: !1,
		disable_product_tours: !1,
		disableDeviceModel: !1,
		reuseAnonymousId: !1,
		disable_external_dependency_loading: !1,
		strict_script_versioning: "fallback",
		enable_recording_console_log: void 0,
		secure_cookie: "https:" === (null == t || null == (e = t.location) ? void 0 : e.protocol),
		ip: !1,
		opt_out_capturing_by_default: !1,
		opt_out_persistence_by_default: !1,
		opt_out_useragent_filter: !1,
		opt_out_capturing_persistence_type: "localStorage",
		consent_persistence_name: null,
		opt_out_capturing_cookie_prefix: null,
		opt_in_site_apps: !1,
		property_denylist: [],
		respect_dnt: !1,
		sanitize_properties: null,
		request_headers: {},
		request_batching: !0,
		properties_string_max_length: 65535,
		mask_all_element_attributes: !1,
		mask_all_text: !1,
		mask_personal_data_properties: !1,
		custom_personal_data_properties: [],
		advanced_disable_flags: !1,
		advanced_disable_decide: !1,
		advanced_disable_feature_flags: !1,
		advanced_disable_feature_flags_on_first_load: !1,
		advanced_only_evaluate_survey_feature_flags: !1,
		advanced_feature_flags_dedup_per_session: !1,
		advanced_enable_surveys: !1,
		advanced_disable_toolbar_metrics: !1,
		feature_flag_request_timeout_ms: 3e3,
		feature_flag_request_max_retries: 1,
		surveys_request_timeout_ms: 1e4,
		on_request_error(t) {
			0 !== t.statusCode && ls.error("Bad HTTP status: " + t.statusCode + " " + t.text);
		},
		get_device_id: (t) => t,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: gr,
		before_send: void 0,
		get_current_url: void 0,
		request_queue_config: { flush_interval_ms: 3e3 },
		error_tracking: {},
		_onCapture: pc
	}, ((t) => ({
		rageclick: t && t >= "2026-05-30" ? {
			content_ignorelist: Go,
			ignore_text_selection: !0
		} : !t || "2025-11-30" > t || { content_ignorelist: !0 },
		capture_pageview: !t || "2025-05-24" > t || "history_change",
		session_recording: Ac(t),
		external_scripts_inject_target: t && t >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: t && t >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: t && t >= "2026-05-30" ? 250 : 0,
		split_storage: !(!t || "2026-05-30" > t),
		detect_google_search_app: !(!t || "2026-05-30" > t),
		disable_capture_url_hashes: !(!t || "2026-06-25" > t),
		cookieWinsOnConflict: !(!t || "unset" === t || "2026-08-29" > t)
	}))(i));
};
var jc = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"],
	["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"],
	["__extensionClasses", "extensionClasses"]
];
var Dc = (t) => {
	var i;
	return null !== (i = t.extensionClasses) && void 0 !== i ? i : t.__extensionClasses;
};
var Nc = (t) => Ai(Ai({}, Uc.__defaultExtensionClasses), Dc(t));
var Lc = (t) => {
	const i = {};
	for (const [e, s] of jc) R(t[e]) || (i[s] = t[e]);
	const e = kr({}, i, t), s = t.__preview_external_dependency_versioned_paths;
	return R(s) || (R(t.strict_script_versioning) && (e.strict_script_versioning = !!s), I(s) && R(t.asset_host) && (e.asset_host = s)), T(t.property_blacklist) && (R(t.property_denylist) ? e.property_denylist = t.property_blacklist : T(t.property_denylist) ? e.property_denylist = [...t.property_blacklist, ...t.property_denylist] : ls.error(wc + t.property_denylist)), e;
};
var Bc = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get uf() {
		return this.__forceAllowLocalhost;
	}
	set uf(t) {
		ls.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = t;
	}
};
var Uc = class i {
	cf(t) {
		if (!t) return;
		const i = this.hf.indexOf(t);
		-1 !== i && this.hf.splice(i, 1);
	}
	df(t, i) {
		var e;
		return this.cf(t), this.hf.push(i), null == (e = i.initialize) || e.call(i), i;
	}
	ff() {
		return ko(this.config, this.consent);
	}
	vf() {
		if (this.pf) return;
		if (!this.gf || !("capture_pageview" in this.gf)) return;
		if (Nc(this.config).historyAutocapture) return;
		const t = this.config.capture_pageview;
		("history_change" === t || P(t) && (t.path || t.search || t.hash && !this.config.disable_capture_url_hashes)) && (this.pf = !0, ls.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
	}
	mf(t = {}) {
		var e;
		!this.yf && this.gf && (this.yf = !0, null == (e = i.__warnIfExtensionsMissing) || e.call(i, this.gf, t));
	}
	bf() {
		if (this._f) return;
		if (this.config.reuseAnonymousId) return;
		if (this.config.segment) return;
		if (this.ff()) return;
		const t = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
		if (!t && !this.config.disable_persistence) return;
		if (this.wf) return;
		let i, e, s;
		t ? (i = `persistence is set to '${this.config.persistence}'`, e = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", s = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (i = "persistence is disabled (disable_persistence is true)", e = "on every page load", s = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._f = !0, console.warn("[PostHog.js]", `${i} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${e}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${s}`);
	}
	kf() {
		const t = this.persistence;
		if (!t || this.Sf) return;
		if (this.ff()) return void ("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this.xf(), this.$f()));
		if ("$posthog_cookieless" !== this.get_distinct_id()) return;
		this.Cf() || t.load(!0);
		const i = this.get_distinct_id();
		if (!i || "$posthog_cookieless" === i) {
			const i = this.config.get_device_id(Ur());
			this.register({
				distinct_id: i,
				$device_id: i
			}), t.set_property(er, pr);
		}
		this.xf();
	}
	get decideEndpointWasHit() {
		var t, i;
		return null !== (t = null == (i = this.featureFlags) ? void 0 : i.hasLoadedFlags) && void 0 !== t && t;
	}
	get flagsEndpointWasHit() {
		var t, i;
		return null !== (t = null == (i = this.featureFlags) ? void 0 : i.hasLoadedFlags) && void 0 !== t && t;
	}
	constructor() {
		var t;
		this.Tf = !1, this.Mf = !1, this.If = !1, this.webPerformance = new Bc(), this.Ef = !1, this.version = zs.LIB_VERSION, this.__loadExternalDependency = cs, this.Af = /* @__PURE__ */ new Set(), this.Rf = !1, this.Of = "", this.ts = new yh(), this.hf = [], this.Pf = [], this.Ff = !1, this.Df = 0, this.wf = !1, this._f = !1, this.pf = !1, this.yf = !1, this.Sf = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Mc(), this.SentryIntegration = Ql, this.sentryIntegration = (t) => function(t, i) {
			const e = Yl(t, i);
			return {
				name: Jl,
				processEvent: (t) => e(t)
			};
		}(this, t), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this.Lf = !1, this.Nf = null, this.jf = null, this.qf = null, this.scrollManager = new Th(this), this.pageViewManager = new Xl(this), this.rateLimiter = new du(this), this.requestRouter = new Lh(this), this.consent = new xo(this), this.externalIntegrations = new Wh(this);
		const e = null !== (t = i.__defaultExtensionClasses) && void 0 !== t ? t : {};
		this.featureFlags = e.featureFlags && new e.featureFlags(this), this.toolbar = e.toolbar && new e.toolbar(this), this.surveys = e.surveys && new e.surveys(this), this.conversations = e.conversations && new e.conversations(this), this.logs = e.logs && new e.logs(this), this.metrics = e.metrics && new e.metrics(this), this.experiments = e.experiments && new e.experiments(this), this.exceptions = e.exceptions && new e.exceptions(this), this.people = {
			set: (t, i, e) => {
				const s = I(t) ? { [t]: i } : t;
				this.setPersonProperties(s), e?.({});
			},
			set_once: (t, i, e) => {
				const s = I(t) ? { [t]: i } : t;
				this.setPersonProperties(void 0, s), e?.({});
			}
		}, this.on("eventCaptured", (t) => ls.info(`send "${null == t ? void 0 : t.event}"`, t));
	}
	init(t, e, s) {
		if (s && s !== Ic) {
			var n;
			const r = null !== (n = vc[s]) && void 0 !== n ? n : new i();
			return r._init(t, e, s), vc[s] = r, vc[Ic][s] = r, r;
		}
		return this._init(t, e, s);
	}
	_init(i, e = {}, n) {
		var r, o, l;
		const a = I(i) ? i.trim() : "";
		if (!a) return ls.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		var u;
		if (this.__loaded) return a !== (null == (u = this.config) ? void 0 : u.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${a}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
		this.__loaded = !0, this.config = Mc(e.defaults), e.debug = this.Bf(e.debug), this.gf = e, this.zf = [], e.person_profiles ? this.jf = e.person_profiles : e.process_person && (this.jf = e.process_person);
		const h = Mc(e.defaults), c = Lc(e), d = kr({}, h, c, {
			name: n,
			token: a
		});
		P(h.rageclick) && P(c.rageclick) && (d.rageclick = kr({}, h.rageclick, c.rageclick)), P(h.session_recording) && P(c.session_recording) && (d.session_recording = kr({}, h.session_recording, c.session_recording)), this.set_config(d), this.config.on_xhr_error && ls.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = e.disable_compression ? void 0 : _.GZipJS;
		const v = this.Cf(), f = !this.ff();
		if (this.persistence = new Qa(this.config, v, !0, f), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Qa(Ai(Ai({}, this.config), {}, { persistence: "sessionStorage" }), v, !1, f), this.Of = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !v && $o.Ce()) {
			const t = $o.Re(this.Of);
			T(t) && t.forEach((t) => {
				I(t) && this.Af.add(t);
			});
		} else $o.Ae(this.Of);
		const p = Ai({}, this.persistence.props), g = Ai({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this.Hf = new gh((t, i) => this.Uf(t, i), this.config.request_queue_config), this.Wf = new xh(this), this.__request_queue = [];
		const m = this.ff();
		m || (this.sessionManager = new Sh(this), this.sessionPropsManager = new Ph(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((t, i, e) => {
			(null != e && e.activityTimeout || null != e && e.sessionPastMaximumLength || null != e && e.crossTabAdoption) && this.Vf();
		})), R(this.get_distinct_id()) || this.Gf() || (this.persistence.syncCookieProperties(), this.Gf() || (this.persistence.unregister(lo), this.persistence.unregister(yc))), this.Qf(), this.config.__preview_deferred_init_extensions ? (ls.info("Deferring extension initialization to improve startup performance"), this.Jf = setTimeout(() => {
			this.Jf = void 0, this.Zf(m);
		}, 0)) : (ls.info("Initializing extensions synchronously"), this.Zf(m)), zs.DEBUG = zs.DEBUG || this.config.debug, zs.DEBUG && ls.info("Starting in debug mode", {
			this: this,
			config: e,
			thisC: Ai({}, this.config),
			p,
			s: g
		}), this.config.identity_distinct_id && !(null != (r = e.bootstrap) && r.distinctID) && (e.bootstrap = Ai(Ai({}, e.bootstrap), {}, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		}));
		const y = null == (o = e.bootstrap) ? void 0 : o.distinctID;
		if (this.wf = !!y && !F(y), null == (l = e.bootstrap) ? void 0 : l.distinctID) {
			const t = e.bootstrap.distinctID, i = !R(this.get_distinct_id()) && !this.Gf(), s = i ? void 0 : this.get_distinct_id(), n = this.persistence.get_property(er);
			if (e.bootstrap.isIdentifiedID && null != s && s !== t && "anonymous" === n) this.identify(t);
			else if (e.bootstrap.isIdentifiedID && null != s && s !== t && "identified" === n) ls.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				const s = this.config.get_device_id(Ur()), n = i ? this.Kf() : void 0, r = e.bootstrap.isIdentifiedID ? null != n ? n : s : t;
				this.persistence.set_property(er, e.bootstrap.isIdentifiedID ? _r : pr), this.register({
					distinct_id: t,
					$device_id: r
				});
			}
		}
		if (m) this.register_once({
			distinct_id: ur,
			$device_id: null
		}, "");
		else if (!this.Gf()) {
			const t = this.get_distinct_id();
			R(t) || F(t) || ls.warn(`Replacing invalid persisted distinct_id of type ${typeof t} with a new anonymous ID`);
			const i = this.config.get_device_id(Ur());
			var b;
			this.persistence.syncCookieProperties(), this.Gf() || this.register({
				distinct_id: i,
				$device_id: null !== (b = this.Kf()) && void 0 !== b ? b : i,
				[er]: pr
			});
		}
		const w = Nc(this.config);
		var S, E, k;
		return w.exceptions && (this.exceptions = null !== (S = this.exceptions) && void 0 !== S ? S : new w.exceptions(this), null == (E = (k = this.exceptions).Yf) || E.call(k), this.hf.push(this.exceptions)), w.exceptionObserver && this.hf.push(this.exceptionObserver = new w.exceptionObserver(this)), Ir(t, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), Ir(t, "pageshow", (t) => {
			if (this.Mf = !1, !this.If) {
				var i;
				if (t.persisted && this.persistence) {
					const t = this.persistence.get_property(Nn), i = this.persistence.get_property(er);
					this.persistence.load(), this.Xf() || t === this.persistence.get_property("distinct_id") && i === this.persistence.get_property("$user_state") || this.tv();
				}
				null == (i = this.Wf) || i.resume();
			}
		}), null != s && s.addEventListener && Ir(s, Cs, this.ev.bind(this)), e.segment ? Kl(this, () => this.iv()) : this.iv(), C(this.config._onCapture) && this.config._onCapture !== pc && (ls.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (t) => this.config._onCapture(t.event, t))), this.config.ip && ls.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), R(e.__extensionClasses) || ls.warn("`__extensionClasses` is deprecated. Use `extensionClasses` instead."), this.config.disableDeviceModel || function() {
			return Ih.apply(this, arguments);
		}().then((t) => {
			t && this.register({ [Bn]: t });
		}).catch(pc), this;
	}
	nv(t) {
		const i = t;
		return I(i.name) && C(i.setup);
	}
	sv(t, i) {
		var e = this;
		this.nv(t) ? i.push(Y(function* () {
			try {
				yield t.setup(e.rv());
			} catch (e) {
				ls.error(`Failed to set up extension "${t.name}"`, e);
				try {
					var i;
					yield null == (i = t.dispose) ? void 0 : i.call(t);
				} catch (i) {
					ls.error(`Failed to dispose extension "${t.name}"`, i);
				}
			}
		})) : this.hf.push(t);
	}
	Qf() {
		var t, e, s, n = this;
		const r = null !== (t = null == (e = Dc(this.config)) ? void 0 : e.featureFlags) && void 0 !== t ? t : null == (s = i.__defaultExtensionClasses) ? void 0 : s.featureFlags;
		var o, l, a;
		if (r) if (this.featureFlags && this.featureFlags instanceof r || (null == (o = this.ov) || o.call(this), this.ov = void 0, this.featureFlags = new r(this)), C(this.featureFlags.onReloading) && C(this.featureFlags.setup)) {
			if (!this.ov) {
				this.ov = this.featureFlags.onReloading(() => {
					Gr(() => {
						this.ts.emit("featureFlagsReloading", !0);
					});
				});
				const t = this.featureFlags;
				Y(function* () {
					try {
						yield t.setup(n.rv());
					} catch (i) {
						ls.error("Failed to set up feature flags", i);
						const e = n.ov;
						n.ov = void 0;
						try {
							e?.();
						} catch (t) {
							ls.error("Failed to unsubscribe feature flag reloading", t);
						}
						try {
							yield t.dispose();
						} catch (t) {
							ls.error("Failed to dispose feature flags", t);
						}
					}
				})();
			}
		} else null == (l = (a = this.featureFlags).initialize) || l.call(a);
	}
	Zf(t) {
		const i = performance.now(), e = Nc(this.config), s = [];
		var n, r, o, l, a, u, h;
		e.historyAutocapture && this.hf.push(this.historyAutocapture = new e.historyAutocapture(this)), this.vf(), this.mf(e), e.tracingHeaders && this.hf.push(this.tracingHeaders = new e.tracingHeaders(this)), e.siteApps && this.hf.push(this.siteApps = new e.siteApps(this)), e.sessionRecording && !t && this.hf.push(this.sessionRecording = new e.sessionRecording(this)), e.autocapture && this.sv(this.autocapture = new e.autocapture(this), s), e.surveys && this.sv(this.surveys = null !== (n = this.surveys) && void 0 !== n ? n : new e.surveys(this), s), e.logs && this.sv(this.logs = null !== (r = this.logs) && void 0 !== r ? r : new e.logs(this), s), e.metrics && this.hf.push(this.metrics = null !== (o = this.metrics) && void 0 !== o ? o : new e.metrics(this)), e.conversations && this.hf.push(this.conversations = null !== (l = this.conversations) && void 0 !== l ? l : new e.conversations(this)), e.productTours && this.hf.push(this.productTours = new e.productTours(this)), e.heatmaps && this.hf.push(this.heatmaps = new e.heatmaps(this)), e.webVitalsAutocapture && this.sv(this.webVitalsAutocapture = new e.webVitalsAutocapture(this), s), e.deadClicksAutocapture && this.hf.push(this.deadClicksAutocapture = new e.deadClicksAutocapture(this, Vl)), e.toolbar && this.hf.push(this.toolbar = null !== (a = this.toolbar) && void 0 !== a ? a : new e.toolbar(this)), e.experiments && this.hf.push(this.experiments = null !== (u = this.experiments) && void 0 !== u ? u : new e.experiments(this)), e.webMCP && this.hf.push(this.webMCP = null !== (h = this.webMCP) && void 0 !== h ? h : new e.webMCP(this));
		const c = this.hf.length > 0 || s.length > 0;
		this.config.disable_scroll_properties || s.unshift(() => {
			this.scrollManager.startMeasuringScrollPosition();
		}), this.hf.forEach((t) => {
			t.initialize && s.push(() => {
				var i;
				null == (i = t.initialize) || i.call(t);
			});
		}), s.push(() => {
			if (this.lv) {
				const t = this.lv;
				this.lv = void 0, this.hf.forEach((i) => {
					var e;
					return null == (e = i.onRemoteConfig) ? void 0 : e.call(i, t);
				});
			}
		}), this.av(s, i, c);
	}
	av(t, i, e) {
		for (var s, n; t.length > 0;) {
			if (this.config.__preview_deferred_init_extensions && performance.now() - i >= 30 && t.length > 0) return void (this.Jf = setTimeout(() => {
				this.Jf = void 0, this.av(t, i, e);
			}, 0));
			const s = t.shift();
			if (s) try {
				s();
			} catch (t) {
				ls.error("Error initializing extension:", t);
			}
		}
		const r = Math.round(performance.now() - i);
		e && r > 0 ? this.register_for_session({
			[cr]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[dr]: r
		}) : R(null == (s = this.sessionPersistence) ? void 0 : s.props.$sdk_debug_extensions_init_method) && R(null == (n = this.sessionPersistence) ? void 0 : n.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(cr), this.unregister_for_session(dr)), this.config.__preview_deferred_init_extensions && ls.info(`PostHog extensions initialized (${r}ms)`);
	}
	Nh(t) {
		if (!s || !s.body) return ls.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
			this.Nh(t);
		}, 500);
		if (this.config.__preview_deferred_init_extensions && (this.lv = t), this.es = t, this.compression = void 0, t.ok) {
			var i;
			const e = t.config;
			e.supportedCompression && !this.config.disable_compression && (this.compression = y(e.supportedCompression, _.GZipJS) ? _.GZipJS : y(e.supportedCompression, _.Base64) ? _.Base64 : void 0), null != (i = e.analytics) && i.endpoint && (this.analyticsDefaultEndpoint = e.analytics.endpoint);
		}
		this.set_config({ person_profiles: this.jf ? this.jf : gr }), this.ts.emit("extensionsRemoteConfig", t), this.hf.forEach((i) => {
			var e;
			return null == (e = i.onRemoteConfig) ? void 0 : e.call(i, t);
		});
	}
	iv() {
		try {
			this.config.loaded(this);
		} catch (t) {
			ls.critical("`loaded` function failed", t);
		}
		if (this.uv(), this.config.internal_or_test_user_hostname && (null == n ? void 0 : n.hostname)) {
			const t = n.hostname, i = this.config.internal_or_test_user_hostname;
			("string" == typeof i ? t === i : i.test(t)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout(() => {
			(this.consent.isOptedIn() || this.ff()) && this.hv();
		}, 1), this.dv = new fu(this), this.dv.load();
	}
	uv() {
		var t;
		this.is_capturing() && this.config.request_batching && (null == (t = this.Hf) || t.enable());
	}
	_dom_loaded() {
		this.is_capturing() && Sr(this.__request_queue, (t) => this.Uf(t)), this.__request_queue = [], this.uv();
	}
	_handle_unload() {
		var t, i, e, s, n, r;
		this.Mf = !0, null == (t = this.surveys) || null == (i = t.handlePageUnload) || i.call(t), null == (e = this.metrics) || e.flush("sendBeacon"), this.config.request_batching ? (this.fv() && this.capture(br), null == (s = this.logs) || s.flushLogs("sendBeacon"), null == (n = this.Hf) || n.unload(), null == (r = this.Wf) || r.unload()) : this.fv() && this.capture(br, null, { transport: "sendBeacon" });
	}
	ev() {
		var t;
		"hidden" === (null == s ? void 0 : s.visibilityState) && (null == (t = this.Hf) || t.flush());
	}
	_send_request(t) {
		_h(this, t);
	}
	Uf(t, i) {
		this.Wf ? this.Wf.retriableRequest(t, i) : this._send_request(i ? Ai(Ai({}, t), {}, { transport: i }) : t);
	}
	_execute_array(t) {
		fc++;
		try {
			let i;
			const e = [], s = [], n = [];
			Sr(t, (t) => {
				if (t) if (i = t[0], T(i)) n.push(t);
				else if (C(t)) try {
					t.call(this);
				} catch (i) {
					ls.error("Error executing queued PostHog call", t, i);
				}
				else T(t) && "alias" === i ? e.push(t) : T(t) && -1 !== i.indexOf("capture") && C(this[i]) ? n.push(t) : s.push(t);
			});
			const r = function(t, i) {
				Sr(t, function(t) {
					try {
						if (T(t[0])) {
							let e = i;
							Er(t, function(t) {
								e = e[t[0]].apply(e, t.slice(1));
							});
						} else i[t[0]].apply(i, t.slice(1));
					} catch (i) {
						ls.error("Error executing queued PostHog call", t, i);
					}
				});
			};
			r(e, this), r(s, this), r(n, this);
		} finally {
			fc--;
		}
	}
	push(t) {
		if (fc > 0 && T(t) && I(t[0])) {
			const e = i.prototype[t[0]];
			C(e) && e.apply(this, t.slice(1));
			return;
		}
		this._execute_array([t]);
	}
	capture(t, i, e) {
		return this.Ju(t, i, e);
	}
	Ju(t, i, e, s) {
		var n, r, o, l;
		if (!(this.__loaded && this.persistence && this.sessionPersistence && this.Hf)) return void ls.uninitializedWarning("posthog.capture");
		if (!this.is_capturing()) return void ls.info(`Event "${t}" was not captured because capturing is disabled (opted out or consent pending).`);
		if (R(t) || !I(t)) return void ls.error("No event name provided to posthog.capture");
		if (this.kf(), "$snapshot" === t && this.ff()) return;
		const a = !this.config.opt_out_useragent_filter && this._is_bot();
		if (a && !this.config.__preview_capture_bot_pageviews) return this.Tf || (this.Tf = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void ls.info(`Event "${t}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
		const u = (null == e ? void 0 : e.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
		if (null == u ? void 0 : u.isRateLimited) return void ls.critical("This capture call is ignored due to client rate limiting.");
		null != i && i.$current_url && !I(null == i ? void 0 : i.$current_url) && (ls.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == i || delete i.$current_url), "$exception" !== t || null != e && e.vv || ls.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically.");
		const h = this.persistence, c = this.sessionPersistence, d = ((t) => {
			const i = Hr;
			Hr = {
				hasValue: !1,
				value: void 0,
				epoch: qr
			};
			try {
				return t();
			} finally {
				Hr = i;
			}
		})(() => {
			var n, r;
			h.syncCookieProperties();
			const o = this.Xf();
			if (s && o && "anonymous" === h.get_property("$user_state")) return;
			let l;
			c.update_search_keyword(), this.config.save_campaign_params && (l = c.update_campaign_params()), this.config.save_referrer && c.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && h.set_initial_person_info();
			const d = /* @__PURE__ */ new Date(), v = (null == e ? void 0 : e.timestamp) || d, f = ki(null == e ? void 0 : e.uuid, Ur);
			s && !0 === s.$process_person_profile && this.pv() && this.gv("_calculate_event_properties");
			const p = {
				uuid: f,
				event: t,
				properties: null != s ? s : this.mv(t, i || {}, v, f, !1, !0)
			}, _ = null == (n = this.featureFlags) || null == (r = n.flagEventCapture) ? void 0 : r.call(n, i);
			var g;
			if (_ && (Er(_.omit, (t) => {
				delete p.properties[t];
			}), !1 === (null == (g = _.resolved) ? void 0 : g.call(_, p.properties)))) return;
			"$pageview" === t && this.config.__preview_capture_bot_pageviews && a && (p.event = "$bot_pageview", p.properties.$browser_type = "bot"), u && (p.properties.$lib_rate_limit_remaining_tokens = u.remainingTokens);
			const m = "$feature_flag_called" === t && this.get_property(ys), y = Re(m), b = !1 === p.properties.$feature_flag_has_experiment && (!0 === m || y.length > 0);
			null != e && e.$set && !b && (p.$set = null == e ? void 0 : e.$set);
			const w = P(null == i ? void 0 : i.$set) ? i.$set : void 0, S = T(null == i ? void 0 : i.$unset) ? i.$unset : [], E = (null == e ? void 0 : e.$unset) || [], k = !(!this.config.save_campaign_params || this.ff());
			return h.refreshMetaIdentifiersBeforeCapture(), {
				data: p,
				systemTime: d,
				timestamp: v,
				flagEventCapture: _,
				minimalFlagCalledEventsKeep: y,
				shouldSendMinimalFlagCalledEvent: b,
				metaIdentifiers: Tc.map((t) => {
					var i;
					const s = t.property, n = !!(null == e ? void 0 : e.$set) && s in e.$set, r = n || !!w && s in w, o = ((t, i, e, s, n, r, o) => {
						const l = Cc(t, i);
						if (n || s && (!I(e) || !i.pattern.test(e))) return void t.unregister(i.isClick ? zn : Hn);
						if (s) return Oc(t, i, e, l);
						const a = i.isClick && I(o) && xc.test(o) ? o : void 0, u = r ? Ar(Kr(), i.cookieName) : void 0, h = I(u) && i.pattern.test(u) ? u : void 0;
						return !h || i.isClick && !((t, i, e) => {
							const s = t.split(".");
							if (i) return s[3] === i;
							if (!e) return !0;
							const n = e.value.split(".");
							return s[3] === n[3] || Number(s[2]) > Number(n[2]);
						})(h, a, l) ? a ? (null == l ? void 0 : l.value.split(".")[3]) === a ? {
							value: l.value,
							pending: !l.delivered
						} : Oc(t, i, `fb.1.${Date.now()}.${a}`, l) : l ? {
							value: l.value,
							pending: !l.delivered
						} : void 0 : Oc(t, i, h, l);
					})(h, t, n ? null == e || null == (i = e.$set) ? void 0 : i[s] : null == w ? void 0 : w[s], r, -1 !== S.indexOf(s) || -1 !== E.indexOf(s), k, null == l ? void 0 : l.fbclid);
					return o && !0 === p.properties.$process_person_profile && o.pending && !r && !b && (p.$set = Ai({ [s]: o.value }, p.$set)), {
						channel: t,
						update: o
					};
				})
			};
		});
		if (!d) return;
		let { data: v } = d;
		const { systemTime: f, timestamp: p, flagEventCapture: _, minimalFlagCalledEventsKeep: g, shouldSendMinimalFlagCalledEvent: m, metaIdentifiers: y } = d, b = null == e ? void 0 : e.$unset;
		b && (v.$unset = b);
		const w = m || s && !1 === v.properties.$process_person_profile ? void 0 : this.yv(null == e ? void 0 : e.$set_once, t !== $r, t === wr);
		if (w && (v.$set_once = w), null != e && e._noTruncate || (S = this.config.properties_string_max_length, v = function(t, i) {
			const e = /* @__PURE__ */ new Set();
			return function t(s, n) {
				if (s !== Object(s)) return i ? i(s) : s;
				if (e.has(s)) return;
				let r;
				if (e.add(s), T(s)) r = [], Sr(s, (i) => {
					r.push(t(i));
				});
				else {
					const i = {};
					Er(H(s) ? Pr(s) : s, (s, n) => {
						e.has(s) || (i[n] = t(s, n));
					}), r = i;
				}
				return r;
			}(t);
		}(v, (t) => I(t) ? t.slice(0, S) : t)), v.timestamp = p, R(null == e ? void 0 : e.timestamp) || (v.properties.$event_time_override_provided = !0, v.properties.$event_time_override_system_time = f), m) {
			const t = Rc.concat(g);
			v.properties = ((t, i = []) => {
				const e = {}, s = (i) => {
					k.call(t, i) && void 0 !== t[i] && Object.defineProperty(e, i, {
						value: t[i],
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
				};
				return Pe.forEach(s), !0 !== t.$is_server && Oe.forEach(s), i.forEach(s), e;
			})(v.properties, _ ? t.concat(_.keep) : t);
		}
		var S;
		if (t === lu.DISMISSED || t === lu.SENT) {
			const e = null == i ? void 0 : i[au.SURVEY_ID], s = null == i ? void 0 : i[au.SURVEY_ITERATION];
			Uh({
				id: e,
				current_iteration: s
			}), v.$set = Ai(Ai({}, v.$set), {}, { [Hs({
				id: e,
				current_iteration: s
			}, t === lu.SENT ? "responded" : "dismissed")]: !0 });
		} else t === lu.SHOWN && (v.$set = Ai(Ai({}, v.$set), {}, { [au.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
		const E = Ai(Ai({}, v.properties.$set), v.$set), x = this.persistence.get_property("$stored_person_properties") || {};
		if (Object.keys(E).some((t) => x[t] !== E[t]) && this.setPersonPropertiesForFlags(E), !M(this.config.before_send)) {
			const t = this.xt(v, null == _ ? void 0 : _.failed);
			if (!t) return;
			v = t, v.uuid = ki(v.uuid, Ur);
		}
		if ("$$heatmap" === t && (null == (n = this.heatmaps) ? void 0 : n.filterHeatmapEvent)) {
			const t = this.heatmaps.filterHeatmapEvent(v);
			if (!t) return;
			v = t;
		}
		this.sessionRecording && !this.sessionRecording.isReplayOff && !this.Ff && kc(t) && (this.Ff = !0, setTimeout(() => this.Ff = !1, 3e4));
		const C = [];
		y.forEach(({ channel: t, update: i }) => {
			var e, s, n;
			const r = null !== (e = null == (s = v.$set) ? void 0 : s[t.property]) && void 0 !== e ? e : P(null == (n = v.properties) ? void 0 : n.$set) ? v.properties.$set[t.property] : void 0;
			null != i && i.pending && r === i.value && C.push({
				channel: t,
				value: i.value
			});
		}), this.ts.emit("eventCaptured", v);
		const F = null !== (r = null == e ? void 0 : e._url) && void 0 !== r ? r : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), A = "recordings" === (null == e ? void 0 : e._batchKey) || /\/s\/(?:\?|$)/.test(F), j = Ai(Ai(Ai({
			method: "POST",
			url: F,
			data: v,
			compression: "best-available",
			preferSyncCompression: null == e ? void 0 : e.send_instantly,
			timestampMode: A ? "body" : "capture-body",
			batchKey: null == e ? void 0 : e._batchKey
		}, A && (null == (o = v.properties) ? void 0 : o.$session_id) ? { batchGroup: v.properties.$session_id + (v.properties.$window_id ? `-${v.properties.$window_id}` : "") } : {}), (null == e ? void 0 : e.transport) ? { transport: e.transport } : {}), C.length ? {
			fireCallbackOnDrop: !0,
			callback: (t) => {
				t.statusCode >= 200 && 300 > t.statusCode && ((t, i) => {
					if (!t) return;
					const e = ({ channel: i, value: e }) => {
						const s = Cc(t, i);
						return (null == s ? void 0 : s.value) === e && !s.delivered;
					}, s = i.filter(e);
					s.length && (t.refreshMetaIdentifiers(), s.filter(e).forEach(({ channel: i, value: e }) => Pc(t, i, e, !0)));
				})(this.persistence, C);
			}
		} : {});
		if (!this.config.request_batching || e && !(null == e ? void 0 : e._batchKey) || (null == e ? void 0 : e.send_instantly)) {
			var D;
			let t;
			!j.transport && !j.callback && O(null !== (D = this.config.request_headers) && void 0 !== D ? D : {}) && this.Mf && (t = "sendBeacon"), this.Uf(j, t);
		} else this.Hf.enqueue(j);
		return null == (l = this.featureFlags) || l.sendFlagCallsPendingCapture(), v;
	}
	_addCaptureHook(t) {
		return this.on("eventCaptured", (i) => t(i.event, i));
	}
	getExtension(t) {
		var i;
		return null == (i = this.bv) ? void 0 : i.getExtension(t);
	}
	rv() {
		var t;
		return null !== (t = this.bv) && void 0 !== t ? t : this.bv = new dc(this);
	}
	rs(t) {
		this.Pf.push(t);
		let i = !0;
		return () => {
			if (!i) return;
			i = !1;
			const e = this.Pf.indexOf(t);
			-1 !== e && this.Pf.splice(e, 1);
		};
	}
	Xf(t = !0) {
		var i;
		return !!(null == (i = this.persistence) ? void 0 : i.consumeCookieIdentityChange()) && (this.tv(t), !0);
	}
	tv(t = !0) {
		var i, e, s, n;
		this.qf = null, "anonymous" === (null == (i = this.persistence) ? void 0 : i.get_property("$user_state")) && (null == (s = this.sessionPersistence) || s.clear(), null == (n = this.exceptionObserver) || n.reset(), this.Af.clear(), this._v()), null == (e = this.featureFlags) || e.reset(), t && this.reloadFeatureFlags();
	}
	calculateEventProperties(t, i, e, s, n) {
		return this.mv(t, i, e, s, n, !1);
	}
	mv(t, i, e, n, r, o = !1) {
		if (e = e || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return i;
		this.kf(), o || (this.persistence.syncCookieProperties(), this.Xf());
		const l = r ? void 0 : this.persistence.remove_event_timer(t);
		let a = Ai({}, i);
		if (a.token = this.config.token, a.$config_defaults = "latest" === this.config.defaults ? Fc : this.config.defaults, this.ff() && (a[hr] = !0), "$snapshot" === t) {
			const t = Ai(Ai({}, this.persistence.properties()), this.sessionPersistence.properties());
			return a.distinct_id = t.distinct_id, (!I(a.distinct_id) && !j(a.distinct_id) || F(a.distinct_id)) && ls.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), a;
		}
		const h = Ma(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			const { sessionId: t, windowId: i } = this.sessionManager.checkAndGetSessionAndWindowId(r, e.getTime(), !0);
			a.$session_id = t, a.$window_id = i;
		}
		let c, d;
		this.sessionPropsManager && kr(a, this.sessionPropsManager.getSessionProps());
		try {
			var v;
			if (this.sessionRecording) {
				const i = this.sessionRecording.sdkDebugProperties, e = !this.Ff && kc(t);
				for (const t in i) (e || y($c, t)) && (a[t] = i[t]);
			}
			c = null == (v = this.Wf) ? void 0 : v.length;
		} catch (t) {
			a.$sdk_debug_error_capturing_properties = String(t);
		}
		if (this.requestRouter.region === Ah && (a.$lib_custom_api_host = this.config.api_host), d = "$pageview" !== t || r ? "$pageleave" !== t || r ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(e) : this.pageViewManager.doPageView(e, n), a = kr(a, d), "$pageview" === t && s && (a.title = s.title), !R(l)) {
			const t = e.getTime() - l;
			a.$duration = parseFloat((t / 1e3).toFixed(3));
		}
		u && this.config.opt_out_useragent_filter && (a.$browser_type = this._is_bot() ? "bot" : "browser");
		const f = this.persistence.properties(), p = this.sessionPersistence.properties(), _ = a.$groups, g = f.$groups;
		P(_) && !O(_) && (a.$groups = Ai(Ai({}, P(g) ? g : {}), _)), Er(["$referrer", "$referring_domain"], (t) => {
			t in f && delete p[t];
		});
		const m = {};
		if (this.Pf.length > 0) for (const t of this.Pf.slice()) try {
			kr(m, t());
		} catch (t) {
			ls.error("Failed to produce browser extension event properties", t);
		}
		a = kr({}, h, f, p, Ai(Ai({}, m), a)), c ? a.$sdk_debug_retry_queue_size = c : delete a.$sdk_debug_retry_queue_size, a.$is_identified = this._isIdentified(), T(this.config.property_denylist) ? Er(this.config.property_denylist, function(t) {
			delete a[t];
		}) : ls.error(wc + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		const b = this.config.sanitize_properties;
		b && (ls.error(bc), a = Gr(() => b(a, t)));
		const w = this.pv();
		return a.$process_person_profile = w, w && !r && this.gv("_calculate_event_properties"), a;
	}
	yv(t, i = !0, e = !1) {
		var s;
		if (!this.persistence || !this.pv()) return t;
		if (this.Ef && !e) return t;
		let o = kr({}, this.persistence.get_initial_props(), (null == (s = this.sessionPropsManager) ? void 0 : s.getSetOnceProps()) || {}, t || {});
		const l = this.config.sanitize_properties;
		return l && (ls.error(bc), o = l(o, "$set_once")), i && (this.Ef = !0), O(o) ? void 0 : o;
	}
	register(t, i) {
		var e;
		null == (e = this.persistence) || e.register(t, i);
	}
	register_once(t, i, e) {
		var s;
		null == (s = this.persistence) || s.register_once(t, i, e);
	}
	register_for_session(t) {
		var i, e;
		null == (i = this.persistence) || i.syncCookieProperties(), this.Xf();
		const s = null == (e = this.sessionPersistence) ? void 0 : e.register(t), n = this.Af.size;
		Object.keys(t).forEach((t) => this.Af.add(t)), (s || this.Rf || this.Af.size !== n) && this._v();
	}
	unregister(t) {
		var i;
		null == (i = this.persistence) || i.unregister(t);
	}
	unregister_for_session(t) {
		var i;
		null == (i = this.sessionPersistence) || i.unregister(t), this.Af.delete(t), this._v();
	}
	wv(t, i) {
		this.register({ [t]: i });
	}
	Vf() {
		this.Af.forEach((t) => {
			var i;
			null == (i = this.sessionPersistence) || i.unregister(t);
		}), this.Af.clear(), this._v();
	}
	_v() {
		var t;
		if (this.Rf = !1, !this.Of) return;
		if ("memory" === this.config.persistence || (null == (t = this.sessionPersistence) ? void 0 : t.ao) || !$o.Ce()) return void $o.Ae(this.Of);
		const i = [];
		this.Af.forEach((t) => i.push(t)), i.length > 0 ? this.Rf = !$o.Te(this.Of, i) : $o.Ae(this.Of);
	}
	getFeatureFlag(t, i) {
		var e;
		return null == (e = this.featureFlags) ? void 0 : e.getFeatureFlag(t, i);
	}
	getFeatureFlagPayload(t) {
		var i;
		return null == (i = this.featureFlags) ? void 0 : i.getFeatureFlagPayload(t);
	}
	getFeatureFlagResult(t, i) {
		var e;
		return null == (e = this.featureFlags) ? void 0 : e.getFeatureFlagResult(t, i);
	}
	getAllFeatureFlags() {
		var t, i;
		return null !== (t = null == (i = this.featureFlags) ? void 0 : i.getAllFeatureFlags()) && void 0 !== t ? t : [];
	}
	isFeatureEnabled(t, i) {
		var e, s;
		return null !== (e = null == (s = this.featureFlags) ? void 0 : s.isFeatureEnabled(t, i)) && void 0 !== e ? e : null == i ? void 0 : i.defaultValue;
	}
	reloadFeatureFlags() {
		var t;
		null == (t = this.featureFlags) || t.reloadFeatureFlags();
	}
	updateFlags(t, i, e) {
		var s;
		null == (s = this.featureFlags) || s.updateFlags(t, i, e);
	}
	updateEarlyAccessFeatureEnrollment(t, i, e) {
		var s;
		null == (s = this.featureFlags) || s.updateEarlyAccessFeatureEnrollment(t, i, e);
	}
	getEarlyAccessFeatures(t, i = !1, e) {
		var s;
		return null == (s = this.featureFlags) ? void 0 : s.getEarlyAccessFeatures(t, i, e);
	}
	on(t, i) {
		return this.ts.on(t, i);
	}
	onFeatureFlags(t) {
		return this.featureFlags ? this.featureFlags.onFeatureFlags(t) : (t([], {}, { errorsLoading: !0 }), () => {});
	}
	onSurveysLoaded(t) {
		return this.surveys ? this.surveys.onSurveysLoaded(t) : (t([], {
			isLoaded: !1,
			error: mc
		}), () => {});
	}
	onSessionId(t) {
		var i, e;
		return null !== (i = null == (e = this.sessionManager) ? void 0 : e.onSessionId(t)) && void 0 !== i ? i : () => {};
	}
	getSurveys(t, i = !1) {
		this.surveys ? this.surveys.getSurveys(t, i) : t([], {
			isLoaded: !1,
			error: mc
		});
	}
	getActiveMatchingSurveys(t, i = !1) {
		this.surveys ? this.surveys.getActiveMatchingSurveys(t, i) : t([], {
			isLoaded: !1,
			error: mc
		});
	}
	onActiveMatchingSurveysChanged(t) {
		return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(t) : (t([], {
			isLoaded: !1,
			error: mc
		}), () => {});
	}
	renderSurvey(t, i) {
		var e;
		null == (e = this.surveys) || e.renderSurvey(t, i);
	}
	displaySurvey(t, i = Hh) {
		var e;
		null == (e = this.surveys) || e.displaySurvey(t, i);
	}
	cancelPendingSurvey(t) {
		var i;
		null == (i = this.surveys) || i.cancelPendingSurvey(t);
	}
	canRenderSurvey(t) {
		var i, e;
		return null !== (i = null == (e = this.surveys) ? void 0 : e.canRenderSurvey(t)) && void 0 !== i ? i : {
			visible: !1,
			disabledReason: mc
		};
	}
	canRenderSurveyAsync(t, i = !1) {
		var e, s;
		return null !== (e = null == (s = this.surveys) ? void 0 : s.canRenderSurveyAsync(t, i)) && void 0 !== e ? e : Promise.resolve({
			visible: !1,
			disabledReason: mc
		});
	}
	Gf() {
		const t = this.get_distinct_id();
		return j(t) ? isFinite(t) : !(!I(t) || F(t)) && ("$posthog_cookieless" === t ? this.ff() : !_c(t));
	}
	Kf() {
		const t = this.get_property("$device_id");
		return I(t) && !F(t) ? t : void 0;
	}
	Sv(t) {
		return !t || F(t) ? (ls.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === t ? (ls.critical(`The string "${t}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !_c(t) || (ls.critical(`The string "${t}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1);
	}
	identify(t, i, e) {
		if (!this.__loaded || !this.persistence) return ls.uninitializedWarning("posthog.identify");
		if (j(t) && (t = t.toString(), ls.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this.Sv(t)) return;
		if (!this.gv("posthog.identify")) return;
		this.kf();
		const s = this.get_distinct_id(), n = this.persistence.syncCookieProperties() && this.get_distinct_id() !== s, r = this.Xf(!1), o = this.persistence.oh();
		let l = !1;
		try {
			const s = this.get_distinct_id();
			this.register({ $user_id: t }), this.get_property("$device_id") || this.register_once({
				$had_persisted_distinct_id: !0,
				$device_id: s
			}, ""), t !== s && t !== this.get_property("__alias") && (this.unregister(Un), this.register({ distinct_id: t }));
			const o = (this.persistence.get_property("$user_state") || "anonymous") === pr, h = t !== s, c = !h && o;
			var a;
			if (h && !o && (null == (a = this.sessionRecording) || a.discardHeldDataOnStop()), h && o) {
				var u;
				const n = this.config.reuseAnonymousId ? { distinct_id: t } : {
					distinct_id: t,
					$anon_distinct_id: s
				};
				this.persistence.set_property(er, _r), this.setPersonPropertiesForFlags({
					$set: i || {},
					$set_once: e || {}
				}, !1), this.config.cookieWinsOnConflict && this.persistence.ah(), this.capture("$identify", n, {
					$set: i || {},
					$set_once: e || {}
				}) && (this.qf = Fh(t, i, e)), null == (u = this.featureFlags) || u.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : s);
			} else if (c) {
				this.persistence.set_property(er, _r);
				const s = i || {}, n = e || {};
				this.setPersonPropertiesForFlags({
					$set: s,
					$set_once: n
				}, !1), this.config.cookieWinsOnConflict && this.persistence.ah(), this.capture("$set", {
					$set: s,
					$set_once: n
				}) && (this.qf = Fh(t, i, e));
			} else (i || e) && this.setPersonProperties(i, e);
			h || n || r ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ss)) : c && (i || e) && this.reloadFeatureFlags(), l = !0;
		} finally {
			o && this.persistence.dh(l);
		}
	}
	setPersonProperties(t, i) {
		if (!t && !i) return;
		if (!this.gv("posthog.setPersonProperties")) return;
		const e = Fh(this.get_distinct_id(), t, i);
		this.qf !== e ? (this.setPersonPropertiesForFlags({
			$set: t || {},
			$set_once: i || {}
		}, !0), this.capture("$set", {
			$set: t || {},
			$set_once: i || {}
		}) && (this.qf = e)) : ls.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.");
	}
	unsetPersonProperties(t) {
		var i;
		const e = (T(t) ? t : [t]).filter((t) => I(t) && t.length > 0);
		0 !== e.length && this.gv("posthog.unsetPersonProperties") && (null == (i = this.featureFlags) || i.unsetPersonPropertiesForFlags(e, !0), this.capture("$set", { $unset: e }), this.qf = null);
	}
	group(t, i, e) {
		var s;
		if (!t || !i) return void ls.error("posthog.group requires a group type and group key");
		null == (s = this.persistence) || s.syncCookieProperties(), this.Xf();
		const n = this.getGroups(), r = n[t] !== i;
		if (r && this.resetGroupPropertiesForFlags(t), this.register({ $groups: Ai(Ai({}, n), {}, { [t]: i }) }), (r || e) && this.pv()) {
			const s = {
				$group_type: t,
				$group_key: i
			};
			e && (s.$group_set = e), this.capture($r, s);
		}
		e && this.setGroupPropertiesForFlags({ [t]: e }), r && !e && this.reloadFeatureFlags();
	}
	resetGroups() {
		this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
	}
	setPersonPropertiesForFlags(t, i = !0) {
		var e;
		null == (e = this.featureFlags) || e.setPersonPropertiesForFlags(t, i);
	}
	resetPersonPropertiesForFlags(t = !0) {
		var i;
		null == (i = this.featureFlags) || i.resetPersonPropertiesForFlags(t);
	}
	setGroupPropertiesForFlags(t, i = !0) {
		var e;
		this.gv("posthog.setGroupPropertiesForFlags") && (null == (e = this.featureFlags) || e.setGroupPropertiesForFlags(t, i));
	}
	resetGroupPropertiesForFlags(t) {
		var i;
		null == (i = this.featureFlags) || i.resetGroupPropertiesForFlags(t);
	}
	reset(t) {
		const i = N(t) ? t : null == t ? void 0 : t.resetDeviceID, e = N(t) || null == t ? void 0 : t.bootstrap;
		this.xv(i, !1, e);
	}
	xv(t, i = !1, e) {
		var s, n, r, o, l, a, u, h;
		if (ls.info("reset"), !this.__loaded) return ls.uninitializedWarning("posthog.reset");
		null == (s = this.Wf) || s.clearStoredReplayHandoff();
		const c = null == e ? void 0 : e.sessionID;
		this.config.bootstrap = e || (null == (n = this.gf) ? void 0 : n.bootstrap) || {}, null == (r = this.featureFlags) || null == (o = r.updateConfig) || o.call(r, this.config, this.jh());
		const d = this.get_property(Ln), v = this.get_property(Bn), f = this.get_property(yn);
		null == (l = this.sessionRecording) || l.flushBeforeIdentityReset();
		const p = this.is_capturing(), _ = this.has_opted_out_capturing();
		var g;
		null == (a = this.exceptionObserver) || a.reset(), i || (this.consent.reset(), null == (g = this.deadClicksAutocapture) || g.discardPending()), i || !p || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
		const m = null == (u = this.persistence) || null == (h = u.oh) ? void 0 : h.call(u), y = this.Sf;
		this.Sf = y || i;
		let b = !1;
		try {
			var w, S, E, k, x, T, C, P, O, I, F, A, j;
			if (null == (w = this.persistence) || w.clear(), null == (S = this.sessionPersistence) || S.clear(), this.Af.clear(), this._v(), R(f) || null == (I = this.persistence) || I.register({ $session_recording_remote_config: f }), null == (E = this.surveys) || E.reset(), null == (k = this.featureFlags) || k.reset(), null == (x = this.conversations) || x.reset(), null == (T = this.logs) || T.reset(), null == (C = this.metrics) || C.reset(), null == (P = this.persistence) || P.set_property("$user_state", "anonymous"), null == (O = this.sessionManager) || O.resetSessionId(), this.qf = null, "always" === this.config.cookieless_mode) this.register_once({
				distinct_id: ur,
				$device_id: null
			}, "");
			else {
				const i = this.config.get_device_id(Ur());
				this.register_once({
					distinct_id: i,
					$device_id: t ? i : d
				}, ""), t || R(v) || this.register({ [Bn]: v });
			}
			if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), e) {
				if (e.distinctID && !this.ff() && (null == (j = this.persistence) || j.set_property("$user_state", e.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: e.distinctID })), null == (F = this.featureFlags) || F.initialize(), !M(c) && !(null == (A = this.sessionManager) ? void 0 : A.setBootstrapSessionId(c, !0))) {
					const t = Ai({}, e);
					delete t.sessionID, this.config.bootstrap = t;
				}
			}
			delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, b = !0;
		} finally {
			var D, N;
			this.Sf = y, m && (null == (D = this.persistence) || null == (N = D.dh) || N.call(D, b));
		}
		var L;
		this.es && (null == (L = this.conversations) || L.onRemoteConfig(this.es)), !i && _ && this.$v(), this.reloadFeatureFlags();
	}
	shutdown(t) {
		var i = this;
		return Y(function* () {
			if (!i.__loaded) return void ls.uninitializedWarning("posthog.shutdown");
			i.If = !0, clearTimeout(i.Jf), i.Jf = void 0;
			const t = i.ov;
			i.ov = void 0;
			for (const e of [
				() => {
					var t;
					return null == (t = i.sessionRecording) ? void 0 : t.dispose();
				},
				() => i.scrollManager.dispose(),
				() => {
					var t;
					return null == (t = i.logs) ? void 0 : t.flushLogs("sendBeacon");
				},
				() => {
					var t;
					return null == (t = i.metrics) ? void 0 : t.flush("sendBeacon");
				},
				() => {
					var t;
					return null == (t = i.metrics) ? void 0 : t.dispose();
				},
				() => {
					var t;
					return null == (t = i.logs) ? void 0 : t.dispose();
				},
				() => {
					var t;
					return null == (t = i.exceptionObserver) ? void 0 : t.dispose();
				},
				() => {
					var t;
					return null == (t = i.surveys) ? void 0 : t.dispose();
				},
				() => {
					var t;
					return null == (t = i.autocapture) ? void 0 : t.dispose();
				},
				() => {
					var t;
					return null == (t = i.webVitalsAutocapture) ? void 0 : t.dispose();
				},
				() => null == t ? void 0 : t(),
				() => {
					var t;
					return null == (t = i.Hf) ? void 0 : t.unload();
				},
				() => {
					var t;
					return null == (t = i.Wf) ? void 0 : t.unload();
				},
				() => {
					var t;
					return null == (t = i.featureFlags) ? void 0 : t.destroy();
				},
				() => {
					var t;
					return null == (t = i.persistence) ? void 0 : t.destroy();
				},
				() => {
					var t;
					return null == (t = i.sessionPersistence) ? void 0 : t.destroy();
				}
			]) try {
				const t = e();
				t && C(t.then) && t.then(void 0, (t) => {
					ls.error("Error during shutdown", t);
				});
			} catch (t) {
				ls.error("Error during shutdown", t);
			}
		})();
	}
	setIdentity(t, i) {
		var e;
		delete this.config.identity_claims, this.config.identity_distinct_id = t, this.config.identity_hash = i, this.alias(t), null == (e = this.conversations) || e.Cv();
	}
	clearIdentity() {
		var t;
		delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null == (t = this.conversations) || t.Tv();
	}
	get_distinct_id() {
		return this.get_property("distinct_id");
	}
	getGroups() {
		return this.get_property("$groups") || {};
	}
	get_session_id() {
		var t, i;
		return null !== (t = null == (i = this.sessionManager) ? void 0 : i.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== t ? t : "";
	}
	get_session_replay_url(t) {
		if (!this.sessionManager) return "";
		const { sessionId: i, sessionStartTimestamp: e } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
		let s = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${i}`);
		if ((null == t ? void 0 : t.withTimestamp) && e) {
			var n;
			const i = null !== (n = t.timestampLookBack) && void 0 !== n ? n : 10;
			if (!e) return s;
			s += `?t=${Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - e) / 1e3) - i, 0)}`;
		}
		return s;
	}
	alias(t, i) {
		return t === this.get_property("$people_distinct_id") ? (ls.critical("Attempting to create alias for existing People user - aborting."), -2) : this.gv("posthog.alias") ? (R(i) && (i = this.get_distinct_id()), t !== i ? (this.wv(Un, t), this.capture("$create_alias", {
			alias: t,
			distinct_id: i
		})) : (ls.warn("alias matches current distinct_id - skipping api call."), this.identify(t), -1)) : void 0;
	}
	set_config(t) {
		const i = Ai({}, this.config);
		if (P(t)) {
			var e, s, n, r, o, l, a, u, h, c, d, v, f, p, _, g;
			const E = Lc(t);
			kr(this.config, E);
			const k = this.Cf();
			if (this.persistence) {
				const t = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
				var m, y;
				if (t && this.sessionPersistence !== this.persistence && (null == (m = this.sessionPersistence) || m.remove(), null == (y = this.sessionPersistence) || y.destroy()), this.persistence.update_config(this.config, i, k), t) this.sessionPersistence = this.persistence;
				else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Qa(Ai(Ai({}, this.config), {}, { persistence: "sessionStorage" }), k, !1);
				else {
					var b;
					null == (b = this.sessionPersistence) || b.update_config(Ai(Ai({}, this.config), {}, { persistence: "sessionStorage" }), Ai(Ai({}, i), {}, { persistence: "sessionStorage" }), k);
				}
			}
			const x = this.Bf(this.config.debug);
			var w, S;
			N(x) && (this.config.debug = x), N(this.config.debug) && (this.config.debug ? (zs.DEBUG = !0, oo.Ce() && oo.Te("ph_debug", !0), ls.info("set_config", {
				config: t,
				oldConfig: i,
				newConfig: Ai({}, this.config)
			})) : (zs.DEBUG = !1, oo.Ce() && oo.Ae("ph_debug"))), null == (e = this.featureFlags) || null == (s = e.updateConfig) || s.call(e, this.config, this.jh()), null == (n = this.exceptionObserver) || n.onConfigChange(E, i), null == (r = this.exceptions) || r.onConfigChange(), null == (o = this.metrics) || o.onConfigChange(), null == (l = this.webMCP) || l.startIfEnabled(), (t.disable_session_recording || "memory" === t.persistence || t.before_send || null != (a = t.session_recording) && a.selectMaskingFn) && (null == (w = this.Wf) || w.clearStoredReplayHandoff()), null == (u = this.sessionRecording) || u.startIfEnabledOrStop(), null == (h = this.tracingHeaders) || h.startIfEnabledOrStop(), null == (c = this.autocapture) || c.startIfEnabled(), null == (d = this.heatmaps) || d.startIfEnabled(), null == (v = this.webVitalsAutocapture) || v.startIfEnabledOrStop(), ("capture_pageview" in t || "disable_capture_url_hashes" in t) && (null == (S = this.historyAutocapture) || S.startIfEnabledOrStop()), null == (f = this.exceptionObserver) || f.startIfEnabledOrStop(), null == (p = this.deadClicksAutocapture) || p.startIfEnabledOrStop(), null == (_ = this.surveys) || _.loadIfEnabled(), this.xf(), null == (g = this.externalIntegrations) || g.startIfEnabledOrStop(), !i.segment && this.config.segment && this.persistence && Kl(this, pc, !1);
		}
	}
	_overrideSDKInfo(t, i) {
		zs.LIB_NAME = t, zs.LIB_VERSION = i;
	}
	startSessionRecording(t) {
		const i = !0 === t, e = {
			sampling: i || !!(null == t ? void 0 : t.sampling),
			linked_flag: i || !!(null == t ? void 0 : t.linked_flag),
			url_trigger: i || !!(null == t ? void 0 : t.url_trigger),
			event_trigger: i || !!(null == t ? void 0 : t.event_trigger)
		};
		var s, n, r, o, l;
		Object.values(e).some(Boolean) && (null == (s = this.sessionManager) || s.checkAndGetSessionAndWindowId(), e.sampling && (null == (n = this.sessionRecording) || n.overrideSampling()), e.linked_flag && (null == (r = this.sessionRecording) || r.overrideLinkedFlag()), e.url_trigger && (null == (o = this.sessionRecording) || o.overrideTrigger("url")), e.event_trigger && (null == (l = this.sessionRecording) || l.overrideTrigger("event")));
		this.set_config({ disable_session_recording: !1 });
	}
	stopSessionRecording() {
		this.set_config({ disable_session_recording: !0 });
	}
	sessionRecordingStarted() {
		var t;
		return !!(null == (t = this.sessionRecording) ? void 0 : t.started);
	}
	markUserActivity(t) {
		var i;
		if (!this.__loaded || !this.sessionManager || !this.is_capturing() || this.ff() || "visible" !== (null == s ? void 0 : s.visibilityState)) return;
		const e = Date.now(), n = e - this.Df;
		n >= 0 && 1e3 > n || (this.Df = e, this.sessionManager.checkAndGetSessionAndWindowId(!1), null != (i = this.sessionRecording) && i.started && this.sessionRecording.tryAddCustomEvent("$user_activity", { reason: I(t) && Ec.test(t) ? t : void 0 }));
	}
	captureException(t, i) {
		try {
			if (!this.exceptions) return;
			const e = this.exceptions.buildProperties(t, {
				handled: !0,
				syntheticException: /* @__PURE__ */ new Error("PostHog syntheticException")
			});
			return this.exceptions.sendExceptionEvent(Ai(Ai({}, e), i));
		} catch (t) {
			return;
		}
	}
	addExceptionStep(t, i) {
		var e;
		null == (e = this.exceptions) || e.addExceptionStep(t, i);
	}
	captureLog(t) {
		var i;
		null == (i = this.logs) || i.captureLog(t);
	}
	get logger() {
		var t, e;
		return null !== (t = null == (e = this.logs) ? void 0 : e.logger) && void 0 !== t ? t : i.Mv;
	}
	startExceptionAutocapture(t) {
		this.set_config({ capture_exceptions: null == t || t });
	}
	stopExceptionAutocapture() {
		this.set_config({ capture_exceptions: !1 });
	}
	loadToolbar(t) {
		var i, e;
		return null !== (i = null == (e = this.toolbar) ? void 0 : e.loadToolbar(t)) && void 0 !== i && i;
	}
	get_property(t) {
		var i;
		return null == (i = this.persistence) ? void 0 : i.props[t];
	}
	getSessionProperty(t) {
		var i;
		return null == (i = this.sessionPersistence) ? void 0 : i.props[t];
	}
	toString() {
		var t;
		let i = null !== (t = this.config.name) && void 0 !== t ? t : Ic;
		return i !== Ic && (i = "posthog." + i), i;
	}
	_isIdentified() {
		var t, i;
		return "identified" === (null == (t = this.persistence) ? void 0 : t.get_property("$user_state")) || "identified" === (null == (i = this.sessionPersistence) ? void 0 : i.get_property("$user_state"));
	}
	pv() {
		var t, i;
		return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && O(this.getGroups()) && !(null == (t = this.persistence) || null == (t = t.props) ? void 0 : t.__alias) && !(null == (i = this.persistence) || null == (i = i.props) ? void 0 : i.$epp));
	}
	fv() {
		return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && !!this.config.capture_pageview;
	}
	createPersonProfile() {
		this.pv() || this.gv("posthog.createPersonProfile") && this.setPersonProperties({}, {});
	}
	setInternalOrTestUser() {
		this.gv("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: !0 });
	}
	gv(t) {
		return "never" === this.config.person_profiles ? (ls.error(t + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this.bf(), this.wv(ar, !0), !0);
	}
	Cf() {
		if ("always" === this.config.cookieless_mode) return !0;
		const t = this.consent.isOptedOut();
		return this.config.disable_persistence || t && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode);
	}
	xf() {
		var t, i;
		const e = this.Cf();
		var s, n, r, o, l, a, u;
		if (this.consent.isOptedOut()) null == (s = this.Wf) || s.clearReplayRetries();
		else if (e) {
			var h;
			null == (h = this.Wf) || h.clearStoredReplayHandoff();
		}
		return this.is_capturing() || (null == (n = this.logs) || n.Iv(), null == (r = this.heatmaps) || r.discardPending(), null == (o = this.deadClicksAutocapture) || o.discardPending(), null == (l = this.exceptionObserver) || l.reset()), (null == (t = this.persistence) ? void 0 : t.ao) !== e && (null == (a = this.persistence) || a.set_disabled(e)), (null == (i = this.sessionPersistence) ? void 0 : i.ao) !== e && (null == (u = this.sessionPersistence) || u.set_disabled(e)), this._v(), e;
	}
	opt_in_capturing(t) {
		var e, s, n;
		if ("always" === this.config.cookieless_mode) return void ls.warn(gc);
		if (this.ff()) {
			var r, o, l, a, u, h;
			null == (r = this.sessionRecording) || r.dispose({ discardBufferedEvents: !0 }), this.xv(!0, !0), null == (o = this.sessionManager) || o.destroy(), null == (l = this.pageViewManager) || l.destroy(), this.sessionManager = new Sh(this), this.pageViewManager = new Xl(this), this.persistence && (this.sessionPropsManager = new Ph(this, this.sessionManager, this.persistence));
			const t = null !== (a = null == (u = Dc(this.config)) ? void 0 : u.sessionRecording) && void 0 !== a ? a : null == (h = i.__defaultExtensionClasses) ? void 0 : h.sessionRecording;
			var c, d;
			t && (this.sessionRecording = this.df(this.sessionRecording, new t(this)), this.es && (null == (c = this.sessionRecording) || null == (d = c.onRemoteConfig) || d.call(c, this.es)));
		}
		const v = 1 === this.consent.consent;
		var f, p, _, g, m;
		v ? this.kf() : (null == (f = this.heatmaps) || f.discardPending(), null == (p = this.deadClicksAutocapture) || p.discardPending()), this.consent.optInOut(!0), this.xf(), this.uv(), null == (e = this.sessionRecording) || e.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null == (_ = this.surveys) || _.loadIfEnabled(), null == (g = this.conversations) || g.loadIfEnabled()), v || !R(null == t ? void 0 : t.captureEventName) && !(null != t && t.captureEventName) || this.capture(null !== (m = null == t ? void 0 : t.captureEventName) && void 0 !== m ? m : "$opt_in", null == t ? void 0 : t.captureProperties, { send_instantly: !0 }), null == (s = this.persistence) || s.syncCookieProperties(), this.Xf(), null == (n = this.featureFlags) || n.sendFlagCallsPendingCapture(), this.config.capture_pageview && this.hv();
	}
	opt_out_capturing() {
		var t;
		if ("always" !== this.config.cookieless_mode) {
			if ("on_reject" !== this.config.cookieless_mode && !this.has_opted_out_capturing()) try {
				var i;
				null == (i = this.sessionRecording) || i.stopBeforeOptOut();
			} catch (t) {
				ls.error("could not hand over session recording data before opting out", t);
			}
			var e, s;
			if (null == (t = this.exceptionObserver) || t.reset(), this.consent.optInOut(!1), this.xf(), "on_reject" === this.config.cookieless_mode) "$posthog_cookieless" !== this.get_distinct_id() && (null == (e = this.deadClicksAutocapture) || e.discardPending()), this.$f();
			else null == (s = this.sessionRecording) || s.startIfEnabledOrStop();
		} else ls.warn(gc);
	}
	$f() {
		var t, i, e;
		const s = this.sessionRecording;
		s?.dispose({ discardBufferedEvents: !0 }), null == (t = this.heatmaps) || t.discardPending(), "$posthog_cookieless" !== this.get_distinct_id() && this.xv(!0, !0), this.register({
			distinct_id: ur,
			$device_id: null
		}), this.cf(s), this.sessionRecording = void 0, null == (i = this.sessionManager) || i.destroy(), null == (e = this.pageViewManager) || e.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.hv(), this.uv();
	}
	has_opted_in_capturing() {
		return this.consent.isOptedIn();
	}
	has_opted_out_capturing() {
		return this.consent.isOptedOut();
	}
	get_explicit_consent_status() {
		const t = this.consent.consent;
		return 1 === t ? "granted" : 0 === t ? "denied" : "pending";
	}
	is_capturing() {
		return !this.Sf && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()));
	}
	clear_opt_in_out_capturing() {
		var t;
		this.consent.reset(), null == (t = this.deadClicksAutocapture) || t.discardPending(), this.xf(), this.$v();
	}
	$v() {
		var t;
		this.has_opted_out_capturing() || null == (t = this.sessionRecording) || t.startIfEnabledOrStop();
	}
	_is_bot() {
		return e ? Rh(e, this.config.custom_blocked_useragents) : void 0;
	}
	hv() {
		s && ("visible" === s.visibilityState ? this.Lf || (this.Lf = !0, this.capture(yr, { title: s.title }, { send_instantly: !0 }), this.Nf && (s.removeEventListener(Cs, this.Nf), this.Nf = null)) : this.Nf || (this.Nf = this.hv.bind(this), Ir(s, Cs, this.Nf)));
	}
	debug(i) {
		!1 === i ? (t?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (t?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	jh() {
		const t = this.gf || {};
		return "advanced_disable_flags" in t ? !!t.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ls.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(t, i, e, s, n) {
			const r = i in t && !M(t[i]), o = e in t && !M(t[e]);
			return r ? t[i] : !!o && (n && n.warn(`Config field '${e}' is deprecated. Please use '${i}' instead. The old field will be removed in a future major version.`), t[e]);
		}(t, "advanced_disable_flags", "advanced_disable_decide", 0, ls);
	}
	xt(t, i) {
		var e;
		if (M(this.config.before_send)) return t;
		const s = Object.keys(null !== (e = t.properties) && void 0 !== e ? e : {}).filter(B), n = T(this.config.before_send) ? this.config.before_send : [this.config.before_send];
		let r = t;
		for (const e of n) try {
			if (r = e(r), M(r)) {
				const i = `Event '${t.event}' was rejected in beforeSend function`;
				return L(t.event) ? ls.warn(`${i}. This can cause unexpected behavior.`) : ls.info(i), null;
			}
			r.properties && !O(r.properties) || ls.warn(`Event '${t.event}' has no properties after beforeSend function, this is likely an error.`);
		} catch (e) {
			return ls.error(`Error in beforeSend function for event '${t.event}':`, e), i?.(), null;
		}
		for (const i of s) if (r.properties && M(r.properties[i])) return ls.warn(`Event '${t.event}' had its '${i}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
		return r;
	}
	getPageViewId() {
		var t;
		return null == (t = this.pageViewManager.uc) ? void 0 : t.pageViewId;
	}
	captureTraceFeedback(t, i) {
		this.capture("$ai_feedback", {
			$ai_trace_id: String(t),
			$ai_feedback_text: i
		});
	}
	captureTraceMetric(t, i, e) {
		this.capture("$ai_metric", {
			$ai_trace_id: String(t),
			$ai_metric_name: i,
			$ai_metric_value: String(e)
		});
	}
	Bf(t) {
		const i = N(t) && !t, e = oo.Ce() && "true" === oo.Ie("ph_debug");
		return !i && (!!e || t);
	}
};
Uc.__defaultExtensionClasses = {}, Uc.Mv = (() => {
	const t = () => {};
	return {
		trace: t,
		debug: t,
		info: t,
		warn: t,
		error: t,
		fatal: t
	};
})(), function(t, i) {
	for (let e = 0; i.length > e; e++) t.prototype[i[e]] = Tr(t.prototype[i[e]]);
}(Uc, ["identify"]);
var zc = ["[data-ph-capture-value]"];
var Hc = class {
	constructor(t) {
		this._instance = t;
	}
	refresh(t) {
		var i;
		const e = this._instance.config, s = P(e.autocapture) ? e.autocapture : void 0;
		t.enabled = !!e.autocapture, t.rageclick = e.rageclick, t.maskAllElementAttributes = e.mask_all_element_attributes, t.maskAllText = e.mask_all_text, t.disableCaptureUrlHashes = e.disable_capture_url_hashes, t.getCurrentUrl = e.get_current_url, t.remoteRequestsDisabled = this._instance.jh(), t.url_allowlist = null == s ? void 0 : s.url_allowlist, t.url_ignorelist = null == s ? void 0 : s.url_ignorelist, t.dom_event_allowlist = null == s ? void 0 : s.dom_event_allowlist, t.element_allowlist = null == s ? void 0 : s.element_allowlist, t.css_selector_allowlist = null == s ? void 0 : s.css_selector_allowlist, t.css_selector_ignorelist = null == s ? void 0 : s.css_selector_ignorelist, t.element_attribute_ignorelist = null == s ? void 0 : s.element_attribute_ignorelist, t.capture_copied_text = null == s ? void 0 : s.capture_copied_text, t.capture_value_css_selector_allowlist = null !== (i = null == s ? void 0 : s.capture_value_css_selector_allowlist) && void 0 !== i ? i : zc;
	}
};
var qc = (t) => {
	for (; null == t ? void 0 : t.__rrweb_original__;) t = t.__rrweb_original__;
	return t;
};
var Vc = (t) => {
	var i;
	return C(t) ? null !== (i = t.__posthog_layer__) && void 0 !== i ? i : t.__rrweb_layer__ : void 0;
};
var Wc = (t, i) => {
	try {
		return t();
	} catch (t) {
		return i;
	}
};
var Gc = (t, i) => Wc(() => t(i()), void 0);
var Kc = (t) => Wc(() => C(t) && C(t.call), !1);
var Jc = (t, i) => Wc(() => {
	t.__POSTHOG_INSTRUMENTED__ = !0, Object.defineProperty(t, "__posthog_layer__", {
		enumerable: !1,
		value: i
	});
}, void 0);
var Yc = (t, i, e, s) => {
	Wc(() => {
		delete e.__POSTHOG_INSTRUMENTED__;
	}, void 0), Wc(() => {
		const n = t[i];
		if (n === e) return void (t[i] = s.next);
		const r = [];
		let o = Vc(n);
		for (; o && -1 === r.indexOf(o);) {
			if (o.next === e) return void ((o.checksNext || Kc(s.next)) && (o.next = s.next));
			r.push(o), o = Vc(o.next);
		}
	}, void 0);
};
var Qc = as("[ExceptionAutocapture]");
var Xc;
var Zc = () => {};
var td = (t) => {
	var i;
	if ("function" == typeof t) return null !== (i = t.__posthog_layer__) && void 0 !== i ? i : t.__rrweb_layer__;
};
function id(t, i, e) {
	try {
		if (!(i in t)) return Zc;
		const s = { next: t[i] }, n = e(function(...t) {
			return s.next.apply(this, t);
		});
		return "function" == typeof n && (n.prototype = n.prototype || {}, Object.defineProperties(n, {
			__posthog_wrapped__: {
				enumerable: !1,
				value: !0
			},
			__posthog_layer__: {
				enumerable: !1,
				value: s
			}
		})), t[i] = n, () => {
			if (t[i] === n) return void (t[i] = s.next);
			let e = t[i], r = td(e);
			for (; r;) {
				if (r.next === n) return void (r.next = s.next);
				e = r.next, r = td(e);
			}
		};
	} catch (t) {
		return Zc;
	}
}
var ed = as("[TracingHeaders]");
var sd = (t, i) => (null == t ? void 0 : t.then) ? t.then(i) : i(t);
var nd = () => typeof window > "u" ? void 0 : window;
var rd = 9e5;
var od = [
	"CLS",
	"FCP",
	"INP",
	"LCP"
];
var ld = ["INP", "LCP"];
var ad = [
	"interactionTarget",
	"interactionType",
	"inputDelay",
	"processingDuration",
	"presentationDelay",
	"loadState",
	"target",
	"url",
	"timeToFirstByte",
	"resourceLoadDelay",
	"resourceLoadDuration",
	"elementRenderDelay",
	"largestShiftTarget",
	"largestShiftTime",
	"largestShiftValue",
	"firstByteToFCP"
];
var ud = class {
	constructor(t) {
		this.ne = t, this.name = "webVitalsAutocapture", this.mo = !1, this.Ev = !1, this.Lu = !1, this.Av = 0, this.xe = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		}, this.Rv = (t = !1) => {
			var i;
			const e = this.xe;
			this.bi(), 0 !== e.metrics.length && (null == (i = this.Xa) || i.capture("$web_vitals", Ai({ $current_url: e.url }, e.metrics.reduce((t, i) => Ai(Ai({}, t), {}, {
				[`$web_vitals_${i.name}_event`]: Ai({}, i),
				[`$web_vitals_${i.name}_value`]: i.value
			}), {})), t ? { delivery: "unload" } : void 0));
		}, this.Ov = (t) => {
			if (!this.Xa || this.mo || !this.isEnabled) return;
			if (this.xe = this.xe || {
				navigationKey: void 0,
				url: void 0,
				metrics: [],
				firstMetricTimestamp: void 0
			}, M(null == t ? void 0 : t.name) || M(null == t ? void 0 : t.value)) return void this.Xa.logger.error("[Web Vitals] Invalid metric received", t);
			const i = "string" == typeof t.navigationURL ? t.navigationURL : void 0, e = this.Pv(i);
			if (R(e)) return;
			const s = j(t.navigationId) || "string" == typeof t.navigationId ? `navigation:${t.navigationId}` : `url:${e}`;
			if (this.Fv && t.value >= this.Fv) return void this.Xa.logger.error("[Web Vitals] Ignoring metric with value >= " + this.Fv, t);
			if (this.xe.navigationKey !== s) {
				if (this.Rv(), this.mo) return;
				this.Dv = setTimeout(this.Rv, this.flushToCaptureTimeoutMs);
			}
			R(this.xe.navigationKey) && (this.xe.navigationKey = s, this.xe.url = e), this.xe.firstMetricTimestamp = R(this.xe.firstMetricTimestamp) ? Date.now() : this.xe.firstMetricTimestamp;
			const n = this.Xa.session, r = Ai(Ai(Ai({}, t), i ? { navigationURL: e } : {}), {}, {
				$current_url: e,
				timestamp: Date.now()
			});
			if (delete r.entries, P(t.attribution) && this.attributionMetrics.indexOf(t.name) > -1) {
				const i = {};
				for (const e of ad) {
					const s = "url" === e && "string" == typeof t.attribution[e] ? this.Pv(t.attribution[e]) : t.attribution[e];
					R(s) || (i[e] = s);
				}
				r.attribution = i;
			} else delete r.attribution;
			null != n && n.sessionId && n.windowId && (r.$session_id = n.sessionId, r.$window_id = n.windowId), this.xe.metrics.push(r), this.xe.metrics.length === this.allowedMetrics.length && this.Rv();
		}, this.Ci = () => {
			var t;
			"hidden" === (null == (t = nd()) ? void 0 : t.document.visibilityState) && this.Rv(!0);
		}, this.wi = () => this.Rv(!0), this.Lv = (t) => {
			var i;
			if (this.mo || this.Lu || !this.isEnabled) return;
			let e, s, n, r, o = !1;
			if (!R(t)) {
				const i = t.withoutAttribution, l = this.attributionMetrics;
				o = !R(i), e = l.indexOf("LCP") > -1 ? t.onLCP : (null == i ? void 0 : i.onLCP) || t.onLCP, s = l.indexOf("CLS") > -1 ? t.onCLS : (null == i ? void 0 : i.onCLS) || t.onCLS, n = l.indexOf("FCP") > -1 ? t.onFCP : (null == i ? void 0 : i.onFCP) || t.onFCP, r = l.indexOf("INP") > -1 ? t.onINP : (null == i ? void 0 : i.onINP) || t.onINP;
			}
			if (!(e && s && n && r)) return void (null == (i = this.Xa) || i.logger.error("[Web Vitals] callbacks not loaded - not starting"));
			const l = { reportSoftNavs: this.useSoftNavs }, a = o && this.attributionMetrics.indexOf("INP") > -1 ? Ai(Ai({}, l), {}, { includeProcessedEventEntries: !1 }) : l;
			if (this.allowedMetrics.indexOf("LCP") > -1 && e(this.Ov.bind(this), l), this.allowedMetrics.indexOf("CLS") > -1 && s(this.Ov.bind(this), l), this.allowedMetrics.indexOf("FCP") > -1 && n(this.Ov.bind(this), l), this.allowedMetrics.indexOf("INP") > -1 && r(this.Ov.bind(this), a), this.mo) return;
			const u = nd();
			Ir(null == u ? void 0 : u.document, Cs, this.Ci), Ir(u, "pagehide", this.wi), this.Lu = !0;
		};
	}
	setup(t) {
		if (!this.mo) return this.Xa = t, sd(t.kv.initialize(), () => {
			if (this.mo) return;
			this.Ev = !!t.kv.get(Ps);
			const i = this.Av, e = t.onRemoteConfig((t) => this.onRemoteConfig(t));
			this.mo ? e.dispose() : (this.vu = e, this.Av === i && this.startIfEnabled());
		});
	}
	dispose() {
		var t;
		if (this.mo) return;
		this.mo = !0, null == (t = this.vu) || t.dispose();
		const i = nd();
		i?.document.removeEventListener("visibilitychange", this.Ci), i?.removeEventListener("pagehide", this.wi), this.bi(), this.Xa = void 0;
	}
	clearPendingMetrics() {
		this.bi();
	}
	get Nv() {
		return this.ne.getConfig().capture_performance;
	}
	get allowedMetrics() {
		var t, i;
		const e = P(this.Nv) ? null == (t = this.Nv) ? void 0 : t.web_vitals_allowed_metrics : void 0;
		return M(e) ? (null == (i = this.Xa) ? void 0 : i.kv.get("$web_vitals_allowed_metrics")) || od : e;
	}
	get flushToCaptureTimeoutMs() {
		return (P(this.Nv) ? this.Nv.web_vitals_delayed_flush_ms : void 0) || 5e3;
	}
	get attributionMetrics() {
		const t = P(this.Nv) ? this.Nv.web_vitals_attribution : void 0;
		return N(t) ? t ? od : [] : T(t) ? t : ld;
	}
	get useAttribution() {
		return this.attributionMetrics.length > 0;
	}
	get useSoftNavs() {
		const t = P(this.Nv) ? this.Nv.__preview_web_vitals_soft_navs : void 0;
		return null != t && t;
	}
	get Fv() {
		const t = P(this.Nv) && j(this.Nv.__web_vitals_max_value) ? this.Nv.__web_vitals_max_value : rd;
		return t > 0 && 6e4 >= t ? rd : t;
	}
	get isEnabled() {
		var t;
		const i = null == (t = typeof location > "u" ? void 0 : location) ? void 0 : t.protocol;
		var e;
		if ("http:" !== i && "https:" !== i) return null == (e = this.Xa) || e.logger.info("[Web Vitals] disabled on non-http/https protocols"), !1;
		const s = P(this.Nv) ? this.Nv.web_vitals : N(this.Nv) ? this.Nv : void 0;
		return N(s) ? s : this.Ev;
	}
	startIfEnabled() {
		this.Xa && !this.mo && this.isEnabled && !this.Lu && (this.Av++, this.Xa.logger.info("[Web Vitals] enabled, starting..."), this.ne.loadObservers(() => this.jv, this.Lv));
	}
	startIfEnabledOrStop() {
		this.isEnabled ? this.startIfEnabled() : this.bi();
	}
	onRemoteConfig(t) {
		if (!this.Xa || this.mo || !t.ok) return;
		const i = t.config;
		if (!("capturePerformance" in i)) return;
		const e = P(i.capturePerformance) && !!i.capturePerformance.web_vitals, s = P(i.capturePerformance) ? i.capturePerformance.web_vitals_allowed_metrics : void 0;
		this.Xa.kv.set({
			[Ps]: e,
			[Os]: s
		}), this.Ev = e, this.startIfEnabled();
	}
	get jv() {
		return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals";
	}
	Pv(t) {
		var i, e;
		const s = t || (null == (i = nd()) ? void 0 : i.location.href);
		if (!s) return void (null == (e = this.Xa) || e.logger.error("[Web Vitals] Could not determine current URL"));
		const n = this.ne.getConfig(), r = n.disable_capture_url_hashes ? Ti(s) : s, o = n.custom_personal_data_properties;
		return fa(r, n.mask_personal_data_properties ? [...va, ...o || []] : [], ha);
	}
	bi() {
		clearTimeout(this.Dv), this.Dv = void 0, this.xe = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		};
	}
};
var hd = as("[SessionRecording]");
var cd = [
	vr,
	fr,
	$n,
	Sn,
	En,
	kn,
	xn,
	Tn,
	Cn
];
function dd(t, i) {
	return i.some((i) => function(t, i) {
		const e = i.split("*");
		if (1 === e.length) return t === i;
		const s = e[0], n = e[e.length - 1];
		if (s.length + n.length > t.length || t.slice(0, s.length) !== s) return !1;
		const r = t.length - n.length;
		if (t.slice(r) !== n) return !1;
		let o = s.length;
		for (let i = 1; e.length - 1 > i; i++) {
			const s = e[i], n = t.indexOf(s, o);
			if (-1 === n || n + s.length > r) return !1;
			o = n + s.length;
		}
		return !0;
	}(t, i));
}
var vd = [
	"$current_url",
	"$pathname",
	"$referrer",
	"$referring_domain",
	"$session_entry_url",
	"$session_entry_pathname",
	"$session_entry_referrer",
	"$session_entry_referring_domain"
];
var fd = as("[Heatmaps]");
function pd(t) {
	return P(t) && "clientX" in t && "clientY" in t && j(t.clientX) && j(t.clientY);
}
function _d(t) {
	return T(t) && t.every((t) => I(t) && t.length > 0);
}
var gd = as("[Product Tours]");
var md = [
	Zn,
	tr,
	ir,
	Kn
];
var yd = [
	"ph_product_tour_shown_",
	"ph_product_tour_completed_",
	"ph_product_tour_dismissed_",
	"ph_last_seen_tour_date_"
];
var bd = as("[SiteApps]");
var wd = "Error while initializing PostHog app with config id ";
function $d(t, i, e) {
	if (M(t)) return !1;
	switch (e) {
		case "exact": return t === i;
		case "contains": {
			const e = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
			return new RegExp(e, "i").test(t);
		}
		case "regex": return rn(t, i);
		default: return !1;
	}
}
var Sd = class {
	constructor(t) {
		this.xo = t, this.Al = /* @__PURE__ */ new Set(), this.Rl = /* @__PURE__ */ new Set(), this.Ol = new yh(), this.Pl = (t, i) => this.Fl(t, i) && this.Dl(t, i) && this.Ll(t, i) && this.Nl(t, i), this.Fl = (t, i) => !(null == i ? void 0 : i.event) || (null == t ? void 0 : t.event) === (null == i ? void 0 : i.event);
	}
	init() {
		var t, i;
		R(null == (t = this.xo) ? void 0 : t.subscribeCapture) || (this.jl = null == (i = this.xo) ? void 0 : i.subscribeCapture((t, i) => {
			this.on(t, i);
		}));
	}
	dispose() {
		var t, i, e;
		null == (t = this.jl) || t.call(this), this.jl = void 0, null == (i = this.xo) || null == (e = i.setElementSelectors) || e.call(i, /* @__PURE__ */ new Set(), this), this.Ol = new yh();
	}
	register(t) {
		var i, e;
		if (!R(null == (i = this.xo) ? void 0 : i.subscribeCapture) && (t.forEach((t) => {
			var i;
			this.Al.add(t), null == (i = t.steps) || i.forEach((t) => {
				this.Rl.add((null == t ? void 0 : t.event) || "");
			});
		}), null == (e = this.xo) ? void 0 : e.setElementSelectors)) {
			const t = /* @__PURE__ */ new Set();
			this.Al.forEach((i) => {
				var e;
				null == (e = i.steps) || e.forEach((i) => {
					null != i && i.selector && t.add(i.selector);
				});
			}), this.xo.setElementSelectors(t, this);
		}
	}
	replace(t) {
		this.Al.clear(), this.Rl.clear(), this.register(t);
	}
	on(t, i) {
		null != i && 0 != t.length && (this.Rl.has(t) || this.Rl.has(i.event)) && this.Al.forEach((t) => {
			this.ql(i, t) && this.Ol.emit("actionCaptured", t.name);
		});
	}
	Bl(t) {
		this.onAction("actionCaptured", (i) => t(i));
	}
	ql(t, i) {
		if (null == (null == i ? void 0 : i.steps)) return !1;
		for (const e of i.steps) if (this.Pl(t, e)) return !0;
		return !1;
	}
	onAction(t, i) {
		return this.Ol.on(t, i);
	}
	Dl(t, i) {
		if (null == i ? void 0 : i.url) {
			var e;
			let r = null == t || null == (e = t.properties) ? void 0 : e.$current_url;
			if (!(null == t ? void 0 : t.properties) || !("$current_url" in t.properties)) try {
				var s, n;
				r = null == (s = this.xo) || null == (n = s.getActionUrl) ? void 0 : n.call(s);
			} catch (t) {
				return !1;
			}
			if (!r || "string" != typeof r) return !1;
			if (!$d(r, i.url, i.url_matching || "contains")) return !1;
		}
		return !0;
	}
	Ll(t, i) {
		return !!this.zl(t, i) && !!this.Hl(t, i) && !!this.Ul(t, i);
	}
	zl(t, i) {
		var e;
		if (!(null == i ? void 0 : i.href)) return !0;
		const s = this.Wl(t);
		if (s.length > 0) return s.some((t) => $d(t.href, i.href, i.href_matching || "exact"));
		const n = (null == t || null == (e = t.properties) ? void 0 : e.$elements_chain) || "";
		return !!n && $d(function(t) {
			const i = t.match(/(?::|")href="(.*?)"/);
			return i ? i[1] : "";
		}(n), i.href, i.href_matching || "exact");
	}
	Hl(t, i) {
		var e;
		if (!(null == i ? void 0 : i.text)) return !0;
		const s = this.Wl(t);
		if (s.length > 0) return s.some((t) => $d(t.text, i.text, i.text_matching || "exact") || $d(t.$el_text, i.text, i.text_matching || "exact"));
		const n = (null == t || null == (e = t.properties) ? void 0 : e.$elements_chain) || "";
		return !!n && (r = function(t) {
			const i = [], e = /(?::|")text="(.*?)"/g;
			let s;
			for (; !M(s = e.exec(t));) i.includes(s[1]) || i.push(s[1]);
			return i;
		}(n), o = i.text, l = i.text_matching || "exact", r.some((t) => $d(t, o, l)));
		var r, o, l;
	}
	Ul(t, i) {
		var e, s;
		if (!(null == i ? void 0 : i.selector)) return !0;
		const n = null == t || null == (e = t.properties) ? void 0 : e.$element_selectors;
		if (null == n ? void 0 : n.includes(i.selector)) return !0;
		const r = (null == t || null == (s = t.properties) ? void 0 : s.$elements_chain) || "";
		if (i.selector_regex && r) try {
			return new RegExp(i.selector_regex).test(r);
		} catch (t) {}
		return !1;
	}
	Wl(t) {
		var i;
		return null == (null == t || null == (i = t.properties) ? void 0 : i.$elements) ? [] : null == t ? void 0 : t.properties.$elements;
	}
	Nl(t, i) {
		return s = null == t ? void 0 : t.properties, (null != (e = null == i ? void 0 : i.properties) ? e : []).every(({ key: t, value: i, operator: e }) => {
			const n = null == s ? void 0 : s[t], r = null != n;
			if ("is_set" === e || "is_not_set" === e) return r === ("is_set" === e);
			const o = Array.isArray(i) ? i.map(String) : null == i ? [] : [String(i)];
			if ("gte" === e || "lte" === e) {
				const t = r ? parseFloat(String(n)) : NaN;
				return !isNaN(t) && o.some((i) => "gte" === e ? t >= parseFloat(i) : t <= parseFloat(i));
			}
			return an({ [t]: {
				values: o,
				operator: e || "exact"
			} }, s);
		});
		var e, s;
	}
};
var Ed = class {
	constructor(t, i) {
		this.Vl = i, this.Gl = [], this.xo = t, this.Ql = /* @__PURE__ */ new Map(), this.Jl = /* @__PURE__ */ new Map(), this.Zl = /* @__PURE__ */ new Map();
	}
	Kl() {
		var t, i;
		this.Yl = null == (t = (i = this.xo).subscribeSession) ? void 0 : t.call(i, (t) => this.Xl(t));
	}
	ya(t) {
		return !1;
	}
	ba() {
		return null;
	}
	_a(t) {}
	wa() {}
	ka(t, i) {
		return !!t && an(t.propertyFilters, null == i ? void 0 : i.properties);
	}
	Sa(t, i) {
		const e = /* @__PURE__ */ new Map();
		return t.forEach((t) => {
			var s;
			null == (s = t.conditions) || null == (s = s[i]) || null == (s = s.values) || s.forEach((i) => {
				if (null == i ? void 0 : i.name) {
					const s = e.get(i.name) || [];
					s.push(t.id), e.set(i.name, s);
				}
			});
		}), e;
	}
	xa(t, i, e) {
		const s = (e === Za.Activation ? this.Ql : this.Jl).get(t);
		let n = [];
		return this.$a((t) => {
			n = t.filter((t) => null == s ? void 0 : s.includes(t.id));
		}), n.filter((s) => {
			var n;
			const r = null == (n = s.conditions) || null == (n = n[e]) || null == (n = n.values) ? void 0 : n.find((i) => i.name === t);
			return this.ka(r, i);
		});
	}
	register(t) {
		this.Ca(t, !1);
	}
	replace(t) {
		this.Ca(t, !0);
	}
	Ca(t, i) {
		R(this.xo.subscribeCapture) || (this.Ta(t, i), this.Ma(t, i));
	}
	Ma(t, i) {
		const e = t.filter((t) => {
			var i;
			return null == (i = t.conditions) || null == (i = i.actions) || null == (i = i.values) ? void 0 : i.length;
		});
		var s;
		if (i && this.Zl.clear(), 0 === e.length) return void (i && (null == (s = this.Ia) || s.replace([])));
		this.Ia || (this.Ia = new Sd(this.xo), this.Ia.init(), this.Ia.Bl((t) => this.onAction(t)));
		const n = [];
		e.forEach((t) => {
			var i;
			null == (i = t.conditions) || null == (i = i.actions) || i.values.forEach((i) => {
				if (n.push(i), i.name) {
					var e;
					const s = null !== (e = this.Zl.get(i.name)) && void 0 !== e ? e : [];
					s.includes(t.id) || s.push(t.id), this.Zl.set(i.name, s);
				}
			});
		}), i ? this.Ia.replace(n) : this.Ia.register(n);
	}
	Ea(t, i) {
		i.forEach((i, e) => {
			var s;
			const n = null !== (s = t.get(e)) && void 0 !== s ? s : [];
			i.forEach((t) => {
				n.includes(t) || n.push(t);
			}), t.set(e, n);
		});
	}
	Ta(t, i) {
		var e, s, n;
		const r = t.filter((t) => {
			var i, e;
			return (null == (i = t.conditions) ? void 0 : i.events) && (null == (e = t.conditions) || null == (e = e.events) || null == (e = e.values) ? void 0 : e.length) > 0;
		}), o = t.filter((t) => {
			var i, e;
			return (null == (i = t.conditions) ? void 0 : i.cancelEvents) && (null == (e = t.conditions) || null == (e = e.cancelEvents) || null == (e = e.values) ? void 0 : e.length) > 0;
		}), l = this.Sa(t, Za.Activation), a = this.Sa(t, Za.Cancellation);
		i ? (this.Ql = l, this.Jl = a) : (this.Ea(this.Ql, l), this.Ea(this.Jl, a)), (0 !== r.length || 0 !== o.length || t.some((t) => {
			var i;
			return null == (i = t.conditions) || null == (i = i.actions) || null == (i = i.values) ? void 0 : i.length;
		})) && (null !== (e = this.jl) && void 0 !== e || (this.jl = null == (s = (n = this.xo).subscribeCapture) ? void 0 : s.call(n, (t, i) => {
			this.onEvent(t, i);
		})));
	}
	onEvent(t, i) {
		var e;
		const s = this.Aa(), n = null == i || null == (e = i.properties) ? void 0 : e.$survey_id;
		if (n && this.getActivatedIds().includes(n)) {
			const e = this.Ra(t, n, i);
			if ("consume" === e) return s.info("event consumed activated item, removing it", {
				event: t,
				itemId: n
			}), void this.Oa([n]);
			if ("persist" === e) return s.info("shown item promoted to persisted activation", {
				event: t,
				itemId: n
			}), this.Pa(n), void this.Fa([n]);
		}
		if (this.Jl.has(t)) {
			const e = this.xa(t, i, Za.Cancellation);
			e.length > 0 && (s.info("cancel event matched, cancelling items", {
				event: t,
				itemsToCancel: e.map((t) => t.id)
			}), this.Oa(e.map((t) => t.id)), e.forEach((t) => this.Da(t.id)));
		}
		if (!this.Ql.has(t)) return;
		s.info("event name matched", {
			event: t,
			eventPayload: i,
			items: this.Ql.get(t)
		});
		const r = this.xa(t, i, Za.Activation);
		this.La(r.map((t) => t.id));
	}
	onAction(t) {
		this.Zl.has(t) && this.La(this.Zl.get(t) || []);
	}
	La(t) {
		if (0 === t.length) return;
		const i = !!this.xo.getSessionId(), e = [];
		for (const s of t) i && this.ya(s) ? this.Pa(s) && this.Na(s) : e.push(s);
		e.length > 0 && (this.Gl = [.../* @__PURE__ */ new Set([...this.Gl, ...e])]), this.Aa().info("updating activated items", { activatedItems: this.getActivatedIds() }), this.ja();
	}
	Pa(t) {
		this.Gl = this.Gl.filter((i) => i !== t);
		const i = this.qa();
		return !i.includes(t) && (this.Ba([...i, t]), this.za(), !0);
	}
	Oa(t) {
		const i = new Set(t);
		this.Gl = this.Gl.filter((t) => !i.has(t));
		const e = this.Ha(), s = e.filter((t) => !i.has(t));
		s.length !== e.length && (this.Ba(s), 0 === s.length && this.Ua()), this.Fa(t), this.ja();
	}
	ja() {
		try {
			var t;
			null == (t = this.Vl) || t.call(this);
		} catch (t) {
			this.Aa().error("Error while handling activated items change", t);
		}
	}
	Wa() {
		const t = this.ba();
		if (!t) return {};
		const i = this.xo.getProperty(t);
		return i && "object" == typeof i ? i : {};
	}
	Na(t) {
		if (!this.ba()) return;
		const i = this.Wa();
		this._a(Ai(Ai({}, i), {}, { [t]: Date.now() }));
	}
	Fa(t) {
		if (!this.ba()) return;
		const i = this.Wa(), e = {};
		let s = !1;
		for (const [n, r] of Object.entries(i)) t.includes(n) ? s = !0 : e[n] = r;
		s && (O(e) ? this.wa() : this._a(e));
	}
	Va() {
		this.ba() && this.wa();
	}
	getActivationTimestamp(t) {
		if (!this.qa().includes(t)) return;
		const i = this.Wa()[t];
		return j(i) ? i : void 0;
	}
	Ha() {
		const t = this.Ga();
		return this.xo.getProperty(t) || [];
	}
	qa() {
		const t = this.Ha();
		if (0 === t.length) return [];
		const i = this.xo.getProperty(this.Qa()), e = this.xo.getSessionId();
		return e && i === e ? t : [];
	}
	za() {
		const t = this.xo.getSessionId();
		t && this.Ja(t);
	}
	Ua() {
		this.Za();
	}
	Xl(t) {
		const i = this.xo.getProperty(this.Qa());
		if (i && i !== t) {
			const t = this.Ha(), i = this.Wa();
			t.length > 0 && (this.Ba([]), t.filter((t) => j(i[t])).forEach((t) => this.Da(t))), this.Ua(), this.Va(), t.length > 0 && this.ja();
		}
	}
	getActivatedIds() {
		return [.../* @__PURE__ */ new Set([...this.qa(), ...this.Gl])].filter((t) => !this.Ka(t));
	}
	dispose() {
		var t, i, e;
		null == (t = this.Yl) || t.call(this), this.Yl = void 0, null == (i = this.jl) || i.call(this), this.jl = void 0, null == (e = this.Ia) || e.dispose(), this.Ia = void 0;
	}
	reset() {
		this.Gl = [], this.Ha().length > 0 && this.Ba([]), this.Ua(), this.Va(), this.ja();
	}
	getEventToItemsMap() {
		return this.Ql;
	}
	Ya() {
		return this.Ia;
	}
};
var kd = class extends Ed {
	constructor(t, i, e, s) {
		var n;
		super({
			subscribeCapture(i) {
				const e = t.onEvent((t) => i(t.event, t));
				return () => e.dispose();
			},
			subscribeSession(i) {
				const e = t.onSession(i);
				return () => e.dispose();
			},
			getSessionId() {
				var i;
				return null == (i = t.session) ? void 0 : i.sessionId;
			},
			getProperty: (i) => t.kv.get(i),
			getActionUrl: null == e ? void 0 : e.getActionUrl,
			setElementSelectors: null !== (n = null == e ? void 0 : e.setElementSelectors) && void 0 !== n ? n : (i, e) => {
				var s;
				return null == (s = t.getExtension("autocapture")) ? void 0 : s.setElementSelectors(i, e);
			}
		}, s), this.Xa = t, this.tu = i, this.Kl();
	}
	Ga() {
		return Mn;
	}
	Qa() {
		return jn;
	}
	ba() {
		return Dn;
	}
	_a(t) {
		this.Xa.kv.set({ [Dn]: t });
	}
	wa() {
		this.Xa.kv.remove(Dn);
	}
	ya(t) {
		var i;
		let e;
		this.$a((i) => {
			e = i.find((i) => i.id === t);
		});
		const s = null == e || null == (i = e.appearance) ? void 0 : i.surveyPopupDelaySeconds;
		return j(s) && s > 0;
	}
	eu() {
		return lu.SHOWN;
	}
	$a(t) {
		this.tu.getSurveys(t);
	}
	Da(t) {
		this.tu.cancelPendingSurvey(t);
	}
	Aa() {
		return Bh;
	}
	Ba(t) {
		this.Xa.kv.set({ [Mn]: t });
	}
	Ja(t) {
		this.Xa.kv.set({ [jn]: t });
	}
	Za() {
		this.Xa.kv.remove(jn);
	}
	Ka() {
		return !1;
	}
	Ra(t, i, e) {
		var s;
		if (t === lu.SENT && !1 === (null == e || null == (s = e.properties) ? void 0 : s.$survey_completed)) return "ignore";
		let n;
		return this.$a((t) => {
			n = t.find((t) => t.id === i);
		}), !n || function(t) {
			var i;
			return qs(t) && !!(null == (i = t.conditions) || null == (i = i.events) ? void 0 : i.repeatedActivation) || "always" === t.schedule;
		}(n) ? t === lu.SHOWN ? "consume" : "ignore" : t === lu.SHOWN ? "persist" : t === lu.DISMISSED || t === lu.SENT ? "consume" : "ignore";
	}
	getSurveys() {
		return this.getActivatedIds();
	}
	getEventToSurveys() {
		return this.getEventToItemsMap();
	}
};
var xd = "SDK is not enabled or survey functionality is not yet loaded";
var Td = "Disabled. Not loading surveys.";
var Cd = class {
	constructor(t) {
		this.iu = t, this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this.nu = !1, this.su = !1, this.ru = [], this.ou = [], this.lu = null, this.au = null, this.mo = !1, this.uu = /* @__PURE__ */ new Set(), this.onRemoteConfig = (t) => {
			if (this.mo) return;
			if (this.Y.disableSurveys) return;
			if (!t.ok) return this.su = !0, this.cu({
				isLoaded: !1,
				error: "Remote config unavailable. Not loading surveys."
			}), Bh.warn("Remote config unavailable. Not loading surveys.");
			const i = t.config.surveys;
			if (M(i)) return Bh.warn("Flags not loaded yet. Not loading surveys.");
			this.hu = N(i) ? i : i.length > 0, Bh.info(`flags response received, isSurveysEnabled: ${this.hu}`), this.loadIfEnabled();
		}, this.cu = (t) => {
			this.ou.slice().forEach((i) => this.du(i, t));
		};
	}
	setup(t) {
		if (!this.mo) return this.fu = t, sd(t.kv.initialize(), () => {
			if (this.fu !== t || this.mo) return;
			this.fu = void 0, this.Xa = t;
			const i = t.onRemoteConfig(this.onRemoteConfig);
			this.mo ? i.dispose() : (this.vu = i, this.loadIfEnabled());
		});
	}
	dispose() {
		var t, i, e, s, n;
		this.mo || (this.mo = !0, this.fu = void 0, this.Xa = void 0, null == (t = this.vu) || t.dispose(), this.vu = void 0, null == (i = this._surveyEventReceiver) || i.dispose(), this._surveyEventReceiver = null, null == (e = this._surveyManager) || null == (s = e.dispose) || s.call(e), this._surveyManager = null, this.ru = [], this.ou.forEach((t) => {
			t.active = !1;
		}), this.ou = [], null == (n = this.pu) || n.call(this), this.pu = void 0, this.lu = null, this.uu.forEach((t) => clearTimeout(t)), this.uu.clear());
	}
	get Y() {
		return this.iu.get();
	}
	getRenderContext() {
		if (!this.Xa) return;
		const t = this;
		return {
			client: this.Xa,
			get config() {
				return t.Y;
			},
			surveys: t
		};
	}
	initialize() {
		this.loadIfEnabled();
	}
	reset() {
		var t, i;
		null == (t = this._surveyManager) || null == (i = t.clearInMemoryInProgressSurveyState) || i.call(t);
		try {
			var e;
			null == (e = this._surveyEventReceiver) || e.reset(), localStorage.removeItem("lastSeenSurveyDate");
			const t = [];
			for (let i = 0; i < localStorage.length; i++) {
				const e = localStorage.key(i);
				(null != e && e.startsWith("seenSurvey_") || null != e && e.startsWith("inProgressSurvey_") || null != e && e.startsWith("abandonedSurvey_")) && t.push(e);
			}
			t.forEach((t) => localStorage.removeItem(t));
		} catch (t) {}
		this.cu();
	}
	loadIfEnabled() {
		if (this.mo || !this.Xa) return;
		const t = this.Y;
		if (this._surveyManager) return;
		if (this.nu) return void Bh.info("Already initializing surveys, skipping...");
		if (t.disableSurveys) return void Bh.info(Td);
		if (t.cookielessMode && this.Xa.isOptedOut) return void Bh.info("Not loading surveys in cookieless mode without consent.");
		const i = this.iu.getExtensions();
		if (!i) return void this.gu("PostHog Extensions not found.");
		if (R(this.hu) && !t.advancedEnableSurveys) return;
		const e = this.hu || t.advancedEnableSurveys;
		this.nu = !0, this.su = !1;
		try {
			const t = i.generateSurveys;
			if (t) return this.mu(t, e), void (this.nu = !1);
			const s = i.loadExternalDependency;
			if (!s) return this.gu(An), void (this.nu = !1);
			s((t) => {
				try {
					if (this.mo) return;
					const i = this.iu.getExtensions();
					t || !(null == i ? void 0 : i.generateSurveys) ? this.gu("Could not load surveys script", t) : this.mu(i.generateSurveys, e);
				} finally {
					this.nu = !1;
				}
			});
		} catch (t) {
			throw this.nu = !1, this.gu("Error initializing surveys", t), t;
		}
	}
	mu(t, i) {
		var e;
		if (this.mo) return;
		this._surveyManager = t(i), this._surveyEventReceiver = this.yu(this.Xa, this.cu);
		const s = null == (e = this.Xa) ? void 0 : e.kv.get(In);
		s && this.bu(s), Bh.info("Surveys loaded successfully"), this._u(), this.cu(), this.wu({ isLoaded: !0 });
	}
	yu(t, i) {
		return new kd(t, this, void 0, i);
	}
	gu(t, i) {
		this.su = !0, Bh.error(t, i), this.cu({
			isLoaded: !1,
			error: t
		}), this.wu({
			isLoaded: !1,
			error: t
		});
	}
	onSurveysLoaded(t) {
		return this.ru.push(t), this._surveyManager && this.wu({ isLoaded: !0 }), () => {
			this.ru = this.ru.filter((i) => i !== t);
		};
	}
	getSurveys(t, i = !1) {
		if (this.mo) return;
		const e = this.Xa;
		if (!e) return t([], {
			isLoaded: !1,
			error: xd
		});
		if (this.Y.disableSurveys) return Bh.info(Td), t([]);
		const s = e.kv.get(In);
		if (s && !i) return t(s, { isLoaded: !0 }), void (this.ku() && this.getSurveys(() => {}, !0));
		if (this.lu) return void this.lu.then(({ surveys: i, context: e }) => {
			this.mo || t(i, e);
		}).catch((t) => Bh.error("Error in survey callback", t));
		const n = e.sendRequest("/api/surveys/", {
			method: "GET",
			query: { token: e.projectToken },
			sentAt: "query",
			timeoutMs: this.Y.requestTimeoutMs
		}).then((t) => {
			try {
				return this.Su(e, t);
			} catch (t) {
				return Bh.error("Error processing surveys response", t), this.Su(e, {
					statusCode: 0,
					error: t
				});
			}
		}, (t) => this.Su(e, {
			statusCode: 0,
			error: t
		}));
		this.lu = n;
		const r = () => {
			this.lu === n && (this.lu = null);
		};
		n.then((i) => {
			r(), this.mo || (this.cu(i.context), t(i.surveys, i.context));
		}, r).catch((t) => Bh.error("Error in survey callback", t));
	}
	Su(t, i) {
		if (this.mo) return {
			surveys: [],
			context: {
				isLoaded: !1,
				error: xd
			}
		};
		const e = i.statusCode;
		if (200 !== e || !i.json) {
			const t = `Surveys API could not be loaded, status: ${e}`;
			return 0 !== e ? Bh.error(t) : i.error || Bh.warn(t), this.au = Date.now(), {
				surveys: [],
				context: {
					isLoaded: !1,
					error: t
				}
			};
		}
		this.au = null;
		const s = i.json.surveys || [];
		return t.kv.set({
			[In]: s,
			[Fn]: Date.now()
		}), this.bu(s), {
			surveys: s,
			context: { isLoaded: !0 }
		};
	}
	bu(t) {
		const i = t.filter((t) => function(t) {
			return !(!t.start_date || t.end_date);
		}(t) && (qs(t) || function(t) {
			var i;
			return !!(null == (i = t.conditions) || null == (i = i.actions) || null == (i = i.values) ? void 0 : i.length);
		}(t)));
		this.xu(i);
	}
	xu(t) {
		var i;
		null == (i = this._surveyEventReceiver) || i.replace(t);
	}
	ku() {
		return this.$u() && !this.lu && !this.Cu();
	}
	$u() {
		var t;
		const i = null == (t = this.Xa) ? void 0 : t.kv.get(Fn);
		return j(i) && Date.now() - i > 3e5;
	}
	Cu() {
		return j(this.au) && 3e5 > Date.now() - this.au;
	}
	markSurveyAsSeen(t, i) {
		var e;
		Uh({
			id: t,
			current_iteration: null !== (e = null == i ? void 0 : i.iteration) && void 0 !== e ? e : null
		});
		try {
			localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
		} catch (t) {}
		this.cu();
	}
	wu(t) {
		for (const i of this.ru) {
			if (this.mo) return;
			try {
				t.isLoaded ? this.getSurveys(i) : i([], t);
			} catch (t) {
				Bh.error("Error in survey callback", t);
			}
		}
	}
	getActiveMatchingSurveys(t, i = !1) {
		if (!M(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(t, i);
		Bh.warn("init was not called");
	}
	onActiveMatchingSurveysChanged(t) {
		var i;
		if (this.mo) return () => {};
		const e = {
			callback: t,
			active: !0,
			revision: 0
		};
		this.ou.push(e), this._u();
		const s = null == (i = this.Xa) ? void 0 : i.kv.get(In);
		return this.Y.disableSurveys || !this._surveyManager && this.su && !this.nu || !s && !M(this.au) && !this.lu ? this.du(e, { isLoaded: !1 }) : this._surveyManager && this.du(e), () => {
			var t;
			e.active = !1, this.ou = this.ou.filter((t) => t !== e), 0 === this.ou.length && (null == (t = this.pu) || t.call(this), this.pu = void 0);
		};
	}
	_u() {
		var t, i, e;
		this._surveyManager && this.ou.length > 0 && (null !== (t = this.pu) && void 0 !== t || (this.pu = null == (i = (e = this.iu).onMatchingConditionsChanged) ? void 0 : i.call(e, this.cu)));
	}
	du(t, i) {
		if (this.mo || !t.active) return;
		const e = ++t.revision, s = (s) => {
			if (!this.mo && t.active && e === t.revision) try {
				const e = null != i ? i : { isLoaded: !0 }, n = JSON.stringify([s, e]);
				if (n === t.lastResult) return;
				t.lastResult = n, t.callback(s, e);
			} catch (t) {
				Bh.error("Error in active matching surveys callback", t);
			}
		};
		try {
			i && !i.isLoaded ? s([]) : this.getActiveMatchingSurveys(s);
		} catch (t) {
			Bh.error("Error in active matching surveys callback", t);
		}
	}
	Tu(t) {
		let i = null;
		return this.getSurveys((e) => {
			var s;
			i = null !== (s = e.find((i) => i.id === t)) && void 0 !== s ? s : null;
		}), i;
	}
	Mu(t) {
		if (M(this._surveyManager)) return {
			eligible: !1,
			reason: xd
		};
		const i = "string" == typeof t ? this.Tu(t) : t;
		return i ? this._surveyManager.checkSurveyEligibility(i) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	Iu(t) {
		var i;
		if (!(null == (i = this.Xa) ? void 0 : i.canCapture)) return {
			eligible: !1,
			reason: "PostHog is not capturing, so a survey response cannot be recorded"
		};
		if (M(this._surveyManager)) return {
			eligible: !1,
			reason: xd
		};
		const e = "string" == typeof t ? this.Tu(t) : t;
		return e ? this._surveyManager.checkSurveyRenderability(e) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	canRenderSurvey(t) {
		if (M(this._surveyManager)) return Bh.warn("init was not called"), {
			visible: !1,
			disabledReason: xd
		};
		const i = this.Iu(t);
		return {
			visible: i.eligible,
			disabledReason: i.reason
		};
	}
	canRenderSurveyAsync(t, i) {
		return M(this._surveyManager) ? (Bh.warn("init was not called"), Promise.resolve({
			visible: !1,
			disabledReason: xd
		})) : new Promise((e) => {
			this.getSurveys((i) => {
				var s;
				const n = null !== (s = i.find((i) => i.id === t)) && void 0 !== s ? s : null;
				if (n) {
					const t = this.Iu(n);
					e({
						visible: t.eligible,
						disabledReason: t.reason
					});
				} else e({
					visible: !1,
					disabledReason: "Survey not found"
				});
			}, i);
		});
	}
	renderSurvey(t, i, e) {
		var s, n, r;
		if (!(null == (s = this.Xa) ? void 0 : s.canCapture)) return;
		if (M(this._surveyManager)) return void Bh.warn("init was not called");
		const o = "string" == typeof t ? this.Tu(t) : t;
		if (!(null == o ? void 0 : o.id)) return void Bh.warn("Survey not found");
		if (!zh.includes(o.type)) return void Bh.warn(`Surveys of type ${o.type} cannot be rendered in the app`);
		const l = null == (n = typeof document > "u" ? void 0 : document) ? void 0 : n.querySelector(i);
		if (l) {
			if (null == (r = o.appearance) ? void 0 : r.surveyPopupDelaySeconds) {
				Bh.info(`Rendering survey ${o.id} with delay of ${o.appearance.surveyPopupDelaySeconds} seconds`);
				const t = setTimeout(() => {
					var i, s, n;
					this.uu.delete(t), !this.mo && null != (i = this.Xa) && i.canCapture && (Bh.info(`Rendering survey ${o.id} with delay of ${null == (s = o.appearance) ? void 0 : s.surveyPopupDelaySeconds} seconds`), null == (n = this._surveyManager) || n.renderSurvey(o, l, e), Bh.info(`Survey ${o.id} rendered`));
				}, 1e3 * o.appearance.surveyPopupDelaySeconds);
				this.uu.add(t);
				return;
			}
			this._surveyManager.renderSurvey(o, l, e);
		} else Bh.warn("Survey element not found");
	}
	displaySurvey(t, i) {
		var e, s;
		if (!(null == (e = this.Xa) ? void 0 : e.canCapture)) return;
		if (M(this._surveyManager)) return void Bh.warn("init was not called");
		const n = this.Tu(t);
		if (!n) return void Bh.warn("Survey not found");
		let r = n;
		if (null != (s = n.appearance) && s.surveyPopupDelaySeconds && i.ignoreDelay && (r = Ai(Ai({}, n), {}, { appearance: Ai(Ai({}, n.appearance), {}, { surveyPopupDelaySeconds: 0 }) })), i.displayType !== uu.Popover && i.initialResponses && Bh.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === i.ignoreConditions) {
			const t = this.Mu(n);
			if (!t.eligible) return void Bh.warn("Survey is not eligible to be displayed: ", t.reason);
		}
		i.displayType !== uu.Inline ? this._surveyManager.handlePopoverSurvey(r, i) : this.renderSurvey(r, i.selector, i.properties);
	}
	cancelPendingSurvey(t) {
		M(this._surveyManager) ? Bh.warn("init was not called") : this._surveyManager.cancelSurvey(t);
	}
	handlePageUnload() {
		var t, i;
		null == (t = this._surveyManager) || null == (i = t.handlePageUnload) || i.call(t);
	}
};
var Pd = class {
	constructor(t) {
		this._instance = t;
	}
	get() {
		var t, i, e, s;
		const n = null == (t = this._instance) ? void 0 : t.config;
		return {
			disableSurveys: !!(null == n ? void 0 : n.disable_surveys),
			cookielessMode: !!(null == n ? void 0 : n.cookieless_mode),
			advancedEnableSurveys: !!(null == n ? void 0 : n.advanced_enable_surveys),
			requestTimeoutMs: null !== (i = null == n ? void 0 : n.surveys_request_timeout_ms) && void 0 !== i ? i : 1e4,
			prefillFromUrl: !!(null == n || null == (e = n.surveys) ? void 0 : e.prefillFromUrl),
			automaticDisplay: !(null == n ? void 0 : n.disable_surveys_automatic_display),
			featureFlagEvaluation: !(null == n ? void 0 : n.advanced_disable_feature_flags),
			overrideLanguage: null == n ? void 0 : n.override_display_language,
			prepareStylesheet: null == n ? void 0 : n.prepare_external_dependency_stylesheet,
			get_current_url: null == n ? void 0 : n.get_current_url,
			uiHost: null == (s = this._instance) || null == (s = s.requestRouter) ? void 0 : s.endpointFor("ui", "")
		};
	}
	getExtensions() {
		const t = null == c ? void 0 : c.__PosthogExtensions__;
		if (!t || !this._instance) return;
		const i = this._instance, { generateSurveys: e } = t, s = ds(i);
		return {
			generateSurveys: e ? (t) => e(i, t) : void 0,
			loadExternalDependency: s ? (t) => s(i, "surveys", t) : void 0
		};
	}
	onMatchingConditionsChanged(i) {
		var e, s;
		const n = null == (e = this._instance) ? void 0 : e._addCaptureHook((t) => {
			"$pageview" !== t && t !== lu.SHOWN && t !== lu.DISMISSED && t !== lu.SENT || i();
		}), r = () => i();
		Ir(t, "PHSurveyShown", r);
		let o = !1;
		const l = null == (s = this._instance) ? void 0 : s.onFeatureFlags(() => {
			o && i();
		});
		return o = !0, () => {
			o = !1, n?.(), l?.(), t?.removeEventListener("PHSurveyShown", r);
		};
	}
};
var Od = (() => (null == t ? void 0 : t.location) ? ba(t.location.hash, "__posthog") || ba(location.hash, "state") : null)();
var Rd = as("[Toolbar]");
var Id = as("[FeatureFlags]");
var Fd = as("[FeatureFlags]", { debugEnabled: !0 });
var Ad = "\" failed. Feature flags didn't load in time.";
var Md = [502, 504];
var jd = [
	"click",
	"keydown",
	"wheel",
	"touchstart",
	"pointerdown"
];
var Dd = "connection_error";
var Nd = (t, i) => {
	const e = Object.keys(i || {}).filter((t) => {
		var e;
		return null == i || null == (e = i[t]) ? void 0 : e.failed;
	});
	if (!e.length) return t || {};
	const s = Ai({}, t);
	return e.forEach((t) => delete s[t]), s;
};
var Ld = (t, i) => {
	const e = Ai({}, t);
	return i.forEach((t) => {
		var i;
		null != (i = e[t]) && i.failed && delete e[t];
	}), e;
};
var Bd = (t, i) => !!(null == i ? void 0 : i.partialResponse) || !!t.errorsWhileComputingFlags;
var Ud = (t) => {
	const i = {};
	for (let e = 0; t.length > e; e++) i[t[e]] = !0;
	return i;
};
var zd = (t) => {
	const i = {};
	for (const [e, s] of xr(t || {})) s && (i[e] = s);
	return i;
};
var Hd = (t, i) => {
	const e = t.flags;
	if (e) {
		const i = Object.fromEntries(Object.keys(e).filter((t) => !e[t].failed).map((t) => {
			var i;
			return [t, null !== (i = e[t].variant) && void 0 !== i ? i : e[t].enabled];
		})), s = Object.fromEntries(Object.keys(e).filter((t) => !e[t].failed && e[t].enabled).filter((t) => {
			var i;
			return !R(null == (i = e[t].metadata) ? void 0 : i.payload);
		}).map((t) => {
			var i;
			return [t, null == (i = e[t].metadata) ? void 0 : i.payload];
		}));
		return Ai(Ai({}, t), {}, {
			featureFlags: i,
			featureFlagPayloads: s
		});
	}
	return t.featureFlags && i.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), t;
};
var qd = { version: 2 };
var Vd = (t, i) => t.distinctId === i.distinctId && t.sessionId === i.sessionId && ((t, i) => {
	const e = Object.keys(t);
	return e.length === Object.keys(i).length && e.every((e) => t[e] === i[e]);
})(t.groups, i.groups);
var Wd = class {
	constructor(t) {
		this.name = "featureFlags", this.qv = !1, this.featureFlagEventHandlers = [], this.R = Id, this.Bv = {}, this.zv = {}, this.Hv = [], this.Uv = /* @__PURE__ */ new Set(), this.Wv = /* @__PURE__ */ new Set(), this.Vv = !1, this.Gv = !1, this.Qv = 0, this.Jv = !1, this.Zv = !1, this.Kv = !1, this.Yv = /* @__PURE__ */ new Map(), this.Xv = !1, this.tp = !1, this.ep = !1, this.np = 0, this.sp = !1, this.rp = !1, this.op = /* @__PURE__ */ new WeakMap(), this.lp = /* @__PURE__ */ new Map(), this.Mi = () => {
			const t = this.ap();
			this.np = 0, t && this.reloadFeatureFlags();
		}, this.up = () => {
			var t, i;
			const e = this.cp, s = null !== (t = this.hp) && void 0 !== t ? t : e;
			R(e) || R(s) || this.Y.remoteRequestsDisabled || !this.dp || "hidden" === this.dp.visibilityState || Date.now() - (null !== (i = this.fp) && void 0 !== i ? i : 0) < s || (this.hp = this.sp || !this.Y.idleRefreshBackoff ? e : Math.min(2 * s, 36e5), this.sp = !1, this.reloadFeatureFlags(), this.vp());
		}, this.pp = () => {
			this.sp && this.hp === this.cp || this.gp();
		}, this.Ci = () => {
			var t;
			"visible" === (null == (t = this.dp) ? void 0 : t.visibilityState) && this.gp();
		}, this.iu = t;
	}
	get mp() {
		return qd;
	}
	get yp() {}
	bp() {
		this._p(), this.Xa && this.wp();
	}
	setup(t) {
		try {
			this.kp = typeof window > "u" ? void 0 : window, this.dp = typeof document > "u" ? void 0 : document;
		} catch (t) {
			this.kp = void 0, this.dp = void 0;
		}
		return this.fu = t, this.R = t.logger.createLogger("[FeatureFlags]"), sd(t.kv.initialize(), () => {
			this.fu === t && (this.fu = void 0, this.Xa = t, this.Sp(t));
		});
	}
	Sp(t) {
		var i;
		if (this.Xa === t) return this.kp && Ir(this.kp, "online", this.Mi), this.wp(), this.xp = t.registerDynamicEventProperties(() => this.$p() ? this.Bv : this.zv), this.Cp = null == (i = this.yp) ? void 0 : i.onCrossTabFeatureFlagChange(() => {
			this.Tp(), this._p(), this.Mp(), this.Ip();
		}), this.Mp(), this.initialize();
	}
	gp() {
		this.sp = !0, this.hp = this.cp, this.up();
	}
	wp() {
		var t;
		const i = this.Y.refreshIntervalMs, e = !this.Y.remoteRequestsDisabled && this.dp && !R(i) && i > 0 ? i : void 0;
		this.Y.idleRefreshBackoff || (this.hp = e), e !== this.cp && (this.Ep(), R(e) || (this.cp = e, this.hp = e, this.vp(), null != (t = this.dp) && t.addEventListener && (Ir(this.dp, Cs, this.Ci), Sr(jd, (t) => {
			Ir(this.dp, t, this.pp, { capture: !0 });
		}))));
	}
	vp() {
		R(this.cp) || (R(this.Ap) || clearInterval(this.Ap), this.fp = Date.now(), this.Ap = setInterval(this.up, this.cp));
	}
	Ep() {
		var t, i;
		R(this.Ap) || (clearInterval(this.Ap), this.Ap = void 0, null == (t = this.dp) || null == (i = t.removeEventListener) || i.call(t, "visibilitychange", this.Ci), Sr(jd, (t) => {
			var i, e;
			null == (i = this.dp) || null == (e = i.removeEventListener) || e.call(i, t, this.pp, { capture: !0 });
		})), this.cp = void 0, this.hp = void 0, this.sp = !1, this.fp = void 0;
	}
	destroy() {
		this.Rp();
	}
	dispose() {
		this.Rp();
	}
	Rp() {
		var t, i, e;
		this.Ep(), this.Qv++, this.Zv = !1, this.fu = void 0, this.Op(this.Uv, "cancelled"), this.Op(this.Wv, "cancelled"), this.Xa && (this.Pp(), null == (t = this.xp) || t.dispose(), this.xp = void 0, null == (i = this.Cp) || i.call(this), this.Cp = void 0, this.Hv = [], null == (e = this.kp) || e.removeEventListener("online", this.Mi), this.Xa = void 0);
	}
	get Y() {
		return this.iu.get();
	}
	Fp(t) {
		var i;
		return this.Dp && t in this.Dp ? this.Dp[t] : null == (i = this.Xa) ? void 0 : i.kv.get(t);
	}
	Tp() {
		return !!this.Dp && (this.Dp = void 0, !0);
	}
	Lp() {
		var t;
		return !R(null == (t = this.Xa) ? void 0 : t.kv.get("$enabled_feature_flags")) && this.Tp();
	}
	Te(t) {
		this.Np(() => {
			var i;
			return null == (i = this.Xa) ? void 0 : i.kv.set(t);
		});
	}
	jp(t, i, e) {
		if (!this.yp || !t.$enabled_feature_flags) return;
		const s = this.Fp("$enabled_feature_flags") || {}, n = t.$enabled_feature_flags || {}, r = i.flags || i.featureFlags, o = i.flags ? Object.entries(i.flags).filter(([, t]) => !(null == t ? void 0 : t.failed)).map(([t]) => t) : [], l = !!i.errorsWhileComputingFlags && !!i.flags, a = l || e && i.flags ? o : e && !T(r) ? Object.keys(r || {}) : Array.from(/* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(n)])), u = this.Fp("$feature_flag_payloads") || {}, h = t.$feature_flag_payloads || {}, c = l || e ? a : Array.from(/* @__PURE__ */ new Set([...Object.keys(u), ...Object.keys(h)])), d = !l && !e, v = !!d || a, f = !!d || c, p = {
			[fs]: v,
			[bs]: v,
			[ks]: f
		};
		t.$feature_flag_details && (p[ps] = v);
		for (const i of [
			ms,
			gs,
			ys
		]) R(t[i]) || (p[i] = !0);
		this.yp.markCrossTabFeatureFlagChanges(p);
	}
	Ae(t) {
		this.Np(() => {
			var i;
			return null == (i = this.Xa) ? void 0 : i.kv.remove(t);
		});
	}
	Np(t) {
		try {
			t();
		} catch (t) {
			this.R.error("Failed to update feature flag persistence", t);
		}
	}
	Mp() {
		const t = {}, i = this.Fp(ps);
		for (const i of [ms, xs]) {
			const e = this.Fp(i);
			R(e) || (t[i] = e);
		}
		const e = this.Fp(fs);
		e && (t[fs] = e.filter((t) => {
			var e;
			return !(null == i || null == (e = i[t]) ? void 0 : e.failed);
		}));
		const s = this.Fp(ks);
		s && (t[ks] = Nd(s, i)), this.Bv = t;
		const n = Ai({}, t), r = Nd(this.Fp(bs), i);
		if (r) for (const [t, i] of Object.entries(r)) n[`$feature/${t}`] = i;
		this.zv = n;
	}
	$p() {
		const t = this.Y.cacheTtlMs;
		if (!t || 0 >= t) return !1;
		const i = this.Fp(gs);
		return "number" != typeof i || Date.now() - i > t;
	}
	_p() {
		this.$p() || (this.ep = !1);
	}
	qp() {
		return this.$p() ? (this.ep || this.Gv || this.Kv || (this.ep = !0, this.R.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0) : (this.ep = !1, !1);
	}
	Bp() {
		const t = this.Y.evaluationContexts;
		return (null == t ? void 0 : t.length) ? t.filter((t) => {
			const i = t && "string" == typeof t && t.trim().length > 0;
			return i || this.R.error("Invalid evaluation context found:", t, "Expected non-empty string"), i;
		}) : [];
	}
	zp() {
		const t = this.Y.flagKeys;
		if (!R(t)) return t.filter((t) => {
			const i = t && "string" == typeof t && t.trim().length > 0;
			return i || this.R.error("Invalid flag key found:", t, "Expected non-empty string"), i;
		});
	}
	initialize() {
		var t, i;
		const e = this.Y, s = null !== (t = null == (i = e.bootstrap) ? void 0 : i.featureFlags) && void 0 !== t ? t : {};
		if (Object.keys(s).length) {
			var n, r;
			const t = null !== (n = null == (r = e.bootstrap) ? void 0 : r.featureFlagPayloads) && void 0 !== n ? n : {}, i = Object.keys(s).filter((t) => !R(s[t])).reduce((t, i) => (t[i] = s[i], t), {}), o = Object.keys(t).filter((t) => i[t]).reduce((i, s) => (i[s] = e.encodeBootstrapPayloads ? JSON.stringify(t[s]) : t[s], i), {});
			return this.Hp({
				featureFlags: i,
				featureFlagPayloads: o
			}, void 0, { persist: !1 });
		}
	}
	updateFlags(t, i, e) {
		const s = (null == e ? void 0 : e.merge) ? Nd(this.Fp(bs), this.Fp(ps)) : {}, n = (null == e ? void 0 : e.merge) ? Nd(this.Fp(ks), this.Fp(ps)) : {}, r = Ai(Ai({}, s), t), o = Ai(Ai({}, n), i), l = {};
		for (const [t, i] of Object.entries(r)) l[t] = {
			key: t,
			enabled: Te(i),
			variant: Ce(i),
			reason: void 0,
			metadata: R(null == o ? void 0 : o[t]) ? void 0 : {
				id: 0,
				version: void 0,
				description: void 0,
				payload: o[t]
			}
		};
		this.Hp({ flags: l });
	}
	get hasLoadedFlags() {
		return this.Vv;
	}
	getFlags() {
		return Object.keys(this.getFlagVariants());
	}
	getFlagsWithDetails() {
		const t = this.Up(), i = this.mp.publicDetail;
		return i ? Object.fromEntries(Object.entries(t).map(([t, e]) => [t, i(e)])) : t;
	}
	Up() {
		const t = this.Fp(ps), i = this.Fp(xs), e = this.Fp(Ts);
		if (!e && !i) return t || {};
		const s = kr({}, t || {}), n = [.../* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(i || {})])];
		for (const t of n) {
			var r, o;
			const n = s[t], l = null == i ? void 0 : i[t], a = R(l) ? null !== (r = null == n ? void 0 : n.enabled) && void 0 !== r && r : !!l, u = R(l) ? null == n ? void 0 : n.variant : "string" == typeof l ? l : void 0, h = null == e ? void 0 : e[t], c = Ai(Ai({}, n), {}, {
				enabled: a,
				variant: a ? null != u ? u : null == n ? void 0 : n.variant : void 0
			});
			a !== (null == n ? void 0 : n.enabled) && (c.original_enabled = null == n ? void 0 : n.enabled), u !== (null == n ? void 0 : n.variant) && (c.original_variant = null == n ? void 0 : n.variant), h && (c.metadata = Ai(Ai({}, null == n ? void 0 : n.metadata), {}, {
				payload: h,
				original_payload: null == n || null == (o = n.metadata) ? void 0 : o.payload
			})), s[t] = c;
		}
		return this.qv || (this.R.warn(" Overriding feature flag details!", {
			flagDetails: t,
			overriddenPayloads: e,
			finalDetails: s
		}), this.qv = !0), s;
	}
	getAllFeatureFlags() {
		const t = this.getFlagVariants(), i = this.getFlagPayloads();
		return Object.keys(t).map((e) => {
			const s = t[e];
			return {
				key: e,
				enabled: Te(s),
				variant: Ce(s),
				payload: xe(i[e])
			};
		});
	}
	getFlagVariants() {
		const t = Nd(this.Fp(bs), this.Fp(ps)), i = this.Fp(xs);
		if (!i) return t || {};
		const e = kr({}, t || {}), s = Object.keys(i);
		for (let t = 0; s.length > t; t++) e[s[t]] = i[s[t]];
		return this.qv || (this.R.warn(" Overriding feature flags!", {
			enabledFlags: t,
			overriddenFlags: i,
			finalFlags: e
		}), this.qv = !0), e;
	}
	getFlagPayloads() {
		const t = Nd(this.Fp(ks), this.Fp(ps)), i = this.Fp(Ts);
		if (!i) return t || {};
		const e = kr({}, t || {}), s = Object.keys(i);
		for (let t = 0; s.length > t; t++) e[s[t]] = i[s[t]];
		return this.qv || (this.R.warn(" Overriding feature flag payloads!", {
			flagPayloads: t,
			overriddenPayloads: i,
			finalPayloads: e
		}), this.qv = !0), e;
	}
	reloadFeatureFlags() {
		this.Jv || this.Y.featureFlagsDisabled || this.ap() || (this.Kv && this.R.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."), this.Gv && (this.Zv = !0), this.Wp || (this.Wp = setTimeout(() => {
			this.Vp();
		}, 5), this.Hv.slice().forEach((t) => {
			try {
				t();
			} catch (t) {
				this.R.error("Error while running feature flags reloading callback", t);
			}
		})));
	}
	reloadFeatureFlagsAsync() {
		return !this.Xa || this.Jv || this.Y.featureFlagsDisabled || this.Y.remoteRequestsDisabled || this.ap() ? Promise.resolve({ status: "skipped" }) : new Promise((t) => {
			this.Uv.add(t), this.reloadFeatureFlags();
		});
	}
	Op(t, i) {
		t.forEach((t) => t({ status: i })), t.clear();
	}
	Pp() {
		clearTimeout(this.Wp), this.Wp = void 0;
	}
	onReloading(t) {
		return this.Hv.push(t), () => {
			this.Hv = this.Hv.filter((i) => i !== t);
		};
	}
	ensureFlagsLoaded() {
		this.Vv || this.Gv || this.Wp || this.reloadFeatureFlags();
	}
	setAnonymousDistinctId(t) {
		this.$anon_distinct_id = t;
	}
	setReloadingPaused(t) {
		this.Jv = t;
	}
	resetFlagCallReported() {
		this.Ae(Ss), this.Yv = /* @__PURE__ */ new Map(), this.lp = /* @__PURE__ */ new Map();
	}
	sendFlagCallsPendingCapture() {
		var t;
		if (0 !== this.Yv.size && !this.Xv && (null == (t = this.Xa) ? void 0 : t.canCapture) && !this.Xa.isRateLimited) {
			this.Xv = !0;
			try {
				const t = this.getFlagVariants();
				for (const e of Array.from(this.Yv.keys())) {
					var i;
					const s = this.Yv.get(e);
					if (!s) continue;
					const n = null == (i = this.Gp(e, t[e])) ? void 0 : i.calledKey;
					if (s.value !== String(t[e]) || s.calledKey && s.calledKey !== n || !Vd(s.context, this.Qp())) this.Yv.delete(e);
					else if (this.getFeatureFlagResult(e), this.Yv.has(e)) break;
				}
			} finally {
				this.Xv = !1;
			}
		}
	}
	Vp(t) {
		var i;
		this.Pp();
		const e = this.Xa;
		if (!e || this.Y.remoteRequestsDisabled || this.ap()) return void this.Op(this.Uv, "skipped");
		if (this.Gv) return void (this.Zv = !0);
		const s = {
			token: e.projectToken,
			distinct_id: e.distinctId,
			groups: e.groups,
			$anon_distinct_id: this.$anon_distinct_id,
			person_properties: Ai(Ai(Ai({}, e.initialPersonProperties), this.Fp("$stored_person_properties") || {}), {}, {
				$lib: e.library.name,
				$lib_version: e.library.version
			}),
			group_properties: this.Fp(ws),
			timezone: aa()
		};
		R(e.deviceId) || (s.$device_id = e.deviceId), (null != t && t.disableFlags || this.Y.featureFlagsDisabled) && (s.disable_flags = !0);
		const n = this.Bp();
		n.length && (s.evaluation_contexts = n);
		const r = this.zp();
		R(r) || (s.flag_keys = r);
		const o = this.Y.onlyEvaluateSurveyFeatureFlags, l = `/flags/?v=${this.mp.version}${o ? "&only_evaluate_survey_feature_flags=true" : ""}`, a = this.Qv, u = this.Uv;
		this.Uv = /* @__PURE__ */ new Set(), this.Wv = u, this.Gv = !0;
		const h = () => {
			this.Zv && (this.Zv = !1, this.Vp());
		}, c = (t) => {
			var i;
			const e = this.Jp(t.json), n = 200 !== t.statusCode;
			if (this.Gv = !1, a !== this.Qv) return void h();
			if (this.Zp(t.statusCode), n || this.Zv || (this.$anon_distinct_id = void 0), s.disable_flags && !this.Zv) return void this.Op(u, "skipped");
			this.tp = !n;
			const r = [];
			t.error ? r.push(t.error instanceof Error && "AbortError" === t.error.name ? "timeout" : t.error instanceof Error ? Dd : "unknown_error") : 200 !== t.statusCode && r.push(`api_error_${t.statusCode}`), e.errorsWhileComputingFlags && r.push("errors_while_computing_flags");
			const l = !!(null == (i = e.quotaLimited) ? void 0 : i.includes("feature_flags"));
			l && r.push("quota_limited"), this.Te({ [_s]: r }), l ? this.R.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : s.disable_flags || this.Hp(e, n, { partialResponse: o }), this.Op(u, s.disable_flags ? "skipped" : r.length || !e.flags && !e.featureFlags ? "error" : "loaded"), h();
		}, d = (t) => {
			this.Gv = !1, a === this.Qv ? (this.Te({ [_s]: [Dd] }), this.R.error("Feature flag request failed", t), this.Lp() && this.Ip(!0), this.Op(u, "error"), h()) : h();
		};
		let v = null !== (i = this.Y.requestMaxRetries) && void 0 !== i ? i : 1;
		const f = () => v > 0 && a === this.Qv, p = () => {
			if (a !== this.Qv || !this.Xa || this.Y.remoteRequestsDisabled) return this.Gv = !1, this.Op(u, "skipped"), void h();
			try {
				e.sendRequest(l, {
					target: "flags",
					method: "POST",
					body: s,
					compression: this.Y.compression,
					sentAt: "body",
					timeoutMs: this.Y.requestTimeoutMs
				}).then((t) => {
					if (((t) => Md.includes(t.statusCode) || ((t) => 0 === t.statusCode && t.error instanceof Error && "AbortError" === t.error.name)(t))(t) && f()) return v--, void setTimeout(p, 500);
					c(t);
				}).catch(d);
			} catch (t) {
				d(t);
			}
		};
		p();
	}
	Jp(t) {
		const i = null != t ? t : {}, e = this.mp.read;
		if (!e) return i;
		const { body: s, withoutTypedValues: n } = e(i);
		return n && !this.rp && (this.rp = !0, this.R.info("The /flags response has no typed flag values. Its flags are read as before.")), s;
	}
	ap() {
		return _a$1(this.np, 3);
	}
	Zp(t) {
		this.np = ga(t, this.np, 3, () => this.R.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."));
	}
	Kp(t) {
		var i;
		return !this.Vv && !this.getFlags().length && !(null == (i = this.getFeatureFlagDetails(t)) ? void 0 : i.failed);
	}
	getFeatureFlag(t, i = {}) {
		var e;
		if (i.fresh && !this.tp) return;
		if (this.Kp(t)) return void this.R.warn("getFeatureFlag for key \"" + t + Ad);
		if (this.qp()) return;
		const s = this.getFeatureFlagResult(t, i);
		return null !== (e = null == s ? void 0 : s.variant) && void 0 !== e ? e : null == s ? void 0 : s.enabled;
	}
	getFeatureFlagDetails(t) {
		const i = this.Up()[t], e = this.mp.publicDetail;
		return i && e ? e(i) : i;
	}
	getFeatureFlagPayload(t) {
		const i = this.getFeatureFlagResult(t, { send_event: !1 });
		return null == i ? void 0 : i.payload;
	}
	getFeatureFlagResult(t, i = {}) {
		var e;
		if (i.fresh && !this.tp) return;
		if (this.Kp(t)) return void this.R.warn("getFeatureFlagResult for key \"" + t + Ad);
		if (this.qp()) return;
		const s = null == (e = this.Fp("$feature_flag_details")) || null == (e = e[t]) ? void 0 : e.failed, n = s ? void 0 : this.Fp(bs), r = s ? void 0 : this.Fp(ks), o = this.Fp(xs), l = !!o && {}.hasOwnProperty.call(o, t), a = l || !!n && t in n, u = l ? o[t] : null == n ? void 0 : n[t], h = this.Fp(Ts), c = h && {}.hasOwnProperty.call(h, t) ? h[t] : null == r ? void 0 : r[t], d = String(u), v = this.Fp("$feature_flag_request_id") || void 0, f = this.Fp("$feature_flag_evaluated_at") || void 0;
		let p, _ = this.Fp("$flag_call_reported") || {};
		if (this.Y.deduplicateCallsPerSession) {
			var g;
			const t = null == (g = this.Xa) || null == (g = g.session) ? void 0 : g.sessionId, i = this.Fp(Es);
			t && t !== i && (_ = {}, p = t);
		}
		if (!i.send_event && "send_event" in i) p && this.Te({
			[Ss]: _,
			[Es]: p
		});
		else {
			var m, y, b, w;
			const i = !(null == (m = this.Xa) ? void 0 : m.canCapture), e = !i && !(null == (y = this.Xa) ? void 0 : y.isRateLimited), s = this.Gp(t, u), n = s ? s.calledKey : d, r = null == s ? void 0 : s.exposureKey, o = () => this.Yp(t, d, null == s ? void 0 : s.calledKey);
			var S, E;
			e ? this.Yv.delete(t) : (i && Object.keys(_).length > 0 && (_ = {}, this.Te({ [Ss]: _ })), (!(null != (S = _[t]) && S.includes(n)) || r && !(null != (E = _[t]) && E.includes(r))) && o());
			const l = !(null == (b = _[t]) ? void 0 : b.includes(n)), a = !!r && !(null == (w = _[t]) ? void 0 : w.includes(r));
			if (e && s && (l || a)) {
				p && this.Te({
					[Ss]: _,
					[Es]: p
				});
				const i = s.build(this.Xp(t, u, c, v, f)), e = l ? this.tg(t, n, i.called, o) : void 0;
				a && i.exposure && this.tg(t, r, i.exposure, o, e);
			} else if (e && l) {
				T(_[t]) ? _[t].push(d) : _[t] = [d], this.Te(Ai({ [Ss]: _ }, p ? { [Es]: p } : {}));
				const i = this.Xp(t, u, c, v, f);
				this.eg(i) || (this.ig(t, d), o());
			} else p && this.Te({
				[Ss]: _,
				[Es]: p
			});
		}
		return a ? {
			key: t,
			enabled: !!u,
			variant: "string" == typeof u ? u : void 0,
			payload: xe(c)
		} : void 0;
	}
	Xp(t, i, e, s, n) {
		var r, o, l, a, u, h, c, d, v, f, p, _, g;
		const m = this.Up()[t], y = [...null !== (r = this.Fp("$feature_flag_errors")) && void 0 !== r ? r : []];
		R(i) && y.push((null == m ? void 0 : m.failed) ? "evaluation_failed" : "flag_missing");
		const b = {
			$feature_flag: t,
			$feature_flag_response: i,
			$feature_flag_payload: null != e ? e : null,
			$feature_flag_request_id: s,
			$feature_flag_evaluated_at: n,
			$feature_flag_bootstrapped_response: null !== (o = null == (l = this.Y.bootstrap) || null == (l = l.featureFlags) ? void 0 : l[t]) && void 0 !== o ? o : null,
			$feature_flag_bootstrapped_payload: null !== (a = null == (u = this.Y.bootstrap) || null == (u = u.featureFlagPayloads) ? void 0 : u[t]) && void 0 !== a ? a : null,
			$used_bootstrap_value: !this.tp
		};
		R(null == m || null == (h = m.metadata) ? void 0 : h.has_experiment) || (b.$feature_flag_has_experiment = m.metadata.has_experiment), R(null == m || null == (c = m.metadata) ? void 0 : c.version) || (b.$feature_flag_version = m.metadata.version);
		const w = null !== (d = null == m || null == (v = m.reason) ? void 0 : v.description) && void 0 !== d ? d : null == m || null == (f = m.reason) ? void 0 : f.code;
		return w && (b.$feature_flag_reason = w), null != m && null != (p = m.metadata) && p.id && (b.$feature_flag_id = m.metadata.id), R(null == m ? void 0 : m.original_variant) && R(null == m ? void 0 : m.original_enabled) || (b.$feature_flag_original_response = R(m.original_variant) ? m.original_enabled : m.original_variant), null != m && null != (_ = m.metadata) && _.original_payload && (b.$feature_flag_original_payload = null == m || null == (g = m.metadata) ? void 0 : g.original_payload), y.length && (b.$feature_flag_error = y.join(",")), b;
	}
	Gp(t, i) {
		var e, s, n;
		const r = this.mp.flagEvents, o = this.Fp(xs);
		if (!(!r || P(o) && k.call(o, t))) return r({
			key: t,
			response: i,
			groups: null !== (e = null == (s = this.Xa) ? void 0 : s.groups) && void 0 !== e ? e : {},
			record: null == (n = this.Fp("$feature_flag_details")) ? void 0 : n[t]
		});
	}
	tg(t, i, e, s, n) {
		var r;
		const o = this.Fp("$flag_call_reported") || {}, l = t + i, a = this.lp.get(l) || 0;
		if ((null == (r = o[t]) ? void 0 : r.includes(i)) || a > 1) return;
		this.Te({ [Ss]: Ai(Ai({}, o), {}, { [t]: [...o[t] || [], i].slice(-10) }) });
		let u, h, c = !1, d = !1;
		this.op.set(e.properties, Ai(Ai({}, e.capture), {}, {
			failed() {
				c = !0;
			},
			resolved: (t) => (h = t.$session_id, u = JSON.stringify([
				t.distinct_id,
				t.$groups,
				h,
				t.$process_person_profile
			]), d = !!n && u !== n, !d)
		}));
		let v = !1;
		try {
			var f, p;
			v = !1 !== (null == (f = this.Xa) ? void 0 : f.capture(e.event, e.properties)) && !!(null == (p = this.Xa) ? void 0 : p.canCapture), v || s();
		} catch (t) {
			c = !0, this.R.error("Failed to capture " + e.event, t);
		}
		c && this.lp.set(l, a + 1);
		const _ = v && !c && !d;
		return _ || this.ig(t, i), this.Y.deduplicateCallsPerSession && h && h !== this.Fp("$flag_call_reported_session_id") && this.Te({
			[Ss]: _ ? { [t]: [i] } : {},
			[Es]: h
		}), u;
	}
	flagEventCapture(t) {
		return t ? this.op.get(t) : void 0;
	}
	eg(t) {
		try {
			var i;
			return !1 !== (null == (i = this.Xa) ? void 0 : i.capture("$feature_flag_called", t));
		} catch (t) {
			return this.R.error("Failed to capture feature flag call", t), !0;
		}
	}
	Yp(t, i, e) {
		this.Yv.set(t, {
			value: i,
			calledKey: e,
			context: this.Qp()
		});
	}
	Qp() {
		var t, i, e;
		return {
			distinctId: null == (t = this.Xa) ? void 0 : t.distinctId,
			groups: Ai({}, null == (i = this.Xa) ? void 0 : i.groups),
			sessionId: this.Y.deduplicateCallsPerSession ? null == (e = this.Xa) || null == (e = e.session) ? void 0 : e.sessionId : void 0
		};
	}
	ig(t, i) {
		const e = this.Fp("$flag_call_reported") || {}, s = e[t];
		T(s) && s.includes(i) && (e[t] = s.filter((t) => t !== i), this.Te({ [Ss]: e }));
	}
	getRemoteConfigPayload(t, i) {
		this.ng(t, i);
	}
	ng(t, i) {
		var e = this;
		return Y(function* () {
			const s = e.Xa;
			if (!s) return;
			const n = {
				distinct_id: s.distinctId,
				token: s.projectToken,
				person_properties: {
					$lib: s.library.name,
					$lib_version: s.library.version
				}
			}, r = e.Bp();
			r.length && (n.evaluation_contexts = r);
			const o = e.zp();
			let l;
			R(o) || (n.flag_keys = o);
			try {
				const i = (yield s.sendRequest("/flags/?v=2", {
					target: "flags",
					method: "POST",
					body: n,
					compression: e.Y.compression,
					sentAt: "body",
					timeoutMs: e.Y.requestTimeoutMs
				})).json, r = i ? Hd(i, e.R).featureFlagPayloads : void 0;
				l = r && k.call(r, t) ? xe(r[t] || void 0) : void 0;
			} catch (t) {
				e.R.error("Remote config feature flag request failed", t);
				return;
			}
			try {
				i(l);
			} catch (t) {
				e.R.error("Remote config feature flag callback failed", t);
			}
		})();
	}
	isFeatureEnabled(t, i = {}) {
		if (i.fresh && !this.tp) return i.defaultValue;
		if (this.Kp(t)) return this.R.warn("isFeatureEnabled for key \"" + t + Ad), i.defaultValue;
		const e = this.getFeatureFlag(t, i);
		return R(e) ? i.defaultValue : !!e;
	}
	addFeatureFlagsHandler(t) {
		this.featureFlagEventHandlers.push(t);
	}
	removeFeatureFlagsHandler(t) {
		this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((i) => i !== t);
	}
	receivedFeatureFlags(t, i, e) {
		this.Hp(t, i, e);
	}
	Hp(t, i, e) {
		if (!this.Xa) return;
		var s, n;
		this.Vv = !0, !1 !== (null == e ? void 0 : e.persist) && Bd(t, e) && null != (s = this.yp) && null != (n = s.reconcileFeatureFlagsBeforeMerge) && n.call(s) && this.Tp();
		const r = this.getFlagVariants(), o = !t.flags && T(t.featureFlags), l = ((t, i = {}, e = {}, s = {}, n, r = Id) => {
			const o = Hd(t, r), l = o.flags, a = o.featureFlags, u = o.featureFlagPayloads;
			if (!a) return;
			const h = t.requestId, c = t.evaluatedAt;
			if (T(a)) {
				r.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
				const t = {};
				if (a) for (let i = 0; a.length > i; i++) t[a[i]] = !0;
				return {
					[fs]: a,
					[bs]: t,
					[ps]: Ld(s, a),
					[ks]: Nd(e, s),
					[ys]: !1
				};
			}
			const d = Re(t.minimalFlagCalledEventsKeep);
			let v = a, f = u, p = l;
			if (Bd(t, n)) {
				const t = (t) => ({}).hasOwnProperty.call(i, t) && !R(i[t]), r = Object.keys(v), o = f || {};
				v = Ai(Ai({}, i), v), f = Ai(Ai({}, e), o), (null != n && n.partialResponse || l) && r.forEach((t) => {
					t in o || null == f || delete f[t];
				}), p = l ? Ai(Ai({}, s), Object.fromEntries(Object.entries(l).filter(([i, e]) => !e.failed || !t(i)))) : Ld(s, r);
			}
			return Ai(Ai({
				[fs]: Object.keys(zd(v)),
				[bs]: v || {},
				[ks]: f || {},
				[ps]: p || {},
				[ys]: d.length ? d : !0 === t.minimalFlagCalledEvents
			}, h ? { [ms]: h } : {}), c ? { [gs]: c } : {});
		})(t, r, o ? this.Fp("$feature_flag_payloads") || {} : this.getFlagPayloads(), o ? this.Fp("$feature_flag_details") || {} : this.Up(), e, this.R);
		if (l) if (!1 === (null == e ? void 0 : e.persist)) {
			const t = !R(this.Xa.kv.get(bs));
			this.Dp = l, t || this.Te(l);
		} else this.Tp(), this.jp(l, t, !!(null == e ? void 0 : e.partialResponse)), this.Te(l);
		else i && this.Lp();
		i || this.$p() || (this.ep = !1), this.Ip(i);
	}
	override(t, i = !1) {
		this.R.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
			flags: t,
			suppressWarning: i
		});
	}
	overrideFeatureFlags(t) {
		this.sg(t);
	}
	sg(t) {
		if (this.Xa) {
			if (!1 === t) return this.Ae([xs, Ts]), this.Ip(), void Fd.info("All overrides cleared");
			if (T(t)) return this.Te({ [xs]: Ud(t) }), this.Ip(), void Fd.info("Flag overrides set", { flags: t });
			if (t && "object" == typeof t && ("flags" in t || "payloads" in t)) {
				var i;
				const e = t;
				this.qv = Boolean(null !== (i = e.suppressWarning) && void 0 !== i && i);
				const s = {}, n = e.flags, r = e.payloads;
				n && (s[xs] = T(n) ? Ud(n) : n), r && (s[Ts] = r), Object.keys(s).length && this.Te(s), !1 === n && !1 === r ? this.Ae([xs, Ts]) : !1 === n ? this.Ae(xs) : !1 === r && this.Ae(Ts), this.Ip(), !1 === n ? Fd.info("Flag overrides cleared") : n && Fd.info("Flag overrides set", { flags: n }), !1 === r ? Fd.info("Payload overrides cleared") : r && Fd.info("Payload overrides set", { payloads: r });
				return;
			}
			if (t && "object" == typeof t) return this.Te({ [xs]: t }), this.Ip(), void Fd.info("Flag overrides set", { flags: t });
			this.R.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: t });
		} else this.R.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready");
	}
	onFeatureFlags(t) {
		if (this.addFeatureFlagsHandler(t), this.Vv) {
			const { flags: i, flagVariants: e } = this.rg();
			try {
				t(i, e);
			} catch (t) {
				this.R.error("Error while running feature flags callback", t);
			}
		}
		return () => this.removeFeatureFlagsHandler(t);
	}
	updateEarlyAccessFeatureEnrollment(t, i, e) {
		var s, n;
		const r = (this.Fp("$early_access_features") || []).find((i) => i.flagKey === t), o = { [`$feature_enrollment/${t}`]: i }, l = {
			$feature_flag: t,
			$feature_enrollment: i,
			$set: o
		};
		r && (l.$early_access_feature_name = r.name), e && (l.$feature_enrollment_stage = e);
		const a = Ai(Ai({}, this.getFlagVariants()), {}, { [t]: i }), u = Ai({}, this.Fp(ps)), h = null == (s = u[t]) ? void 0 : s.failed, c = Ai({}, this.Fp(ks));
		h && (delete u[t], delete c[t]), null == (n = this.yp) || n.markCrossTabFeatureFlagChanges(Ai(Ai({
			$active_feature_flags: [t],
			$enabled_feature_flags: [t]
		}, h ? {
			$feature_flag_details: [t],
			$feature_flag_payloads: [t]
		} : {}), {}, { $stored_person_properties: Object.keys(o) })), this.Te(Ai(Ai({
			[fs]: Object.keys(zd(a)),
			[bs]: a
		}, h ? {
			[ps]: u,
			[ks]: c
		} : {}), {}, { [$s]: Ai(Ai({}, this.Fp("$stored_person_properties") || {}), o) })), this.Ip();
		try {
			var d;
			null == (d = this.Xa) || d.capture("$feature_enrollment_update", l);
		} catch (t) {
			this.R.error("Failed to capture early access feature enrollment", t);
		}
	}
	getEarlyAccessFeatures(t, i = !1, e) {
		const s = this.Fp(vs);
		!s || i ? this.og(t, e) : t(s);
	}
	og(t, i) {
		var e = this;
		return Y(function* () {
			const s = e.Xa;
			if (!s) return;
			const n = i ? `&${i.map((t) => `stage=${t}`).join("&")}` : "";
			let r;
			try {
				const t = yield s.sendRequest(`/api/early_access_features/?token=${s.projectToken}${n}`, {
					target: "api",
					method: "GET",
					sentAt: "query"
				});
				if (!t.json) return;
				r = t.json.earlyAccessFeatures, e.Te({ [vs]: r });
			} catch (t) {
				e.R.error("Early access feature request failed", t);
				return;
			}
			try {
				t(r);
			} catch (t) {
				e.R.error("Early access feature callback failed", t);
			}
		})();
	}
	rg() {
		const t = this.getFlags(), i = this.getFlagVariants();
		return {
			flags: t.filter((t) => i[t]),
			flagVariants: Object.keys(i).filter((t) => i[t]).reduce((t, e) => (t[e] = i[e], t), {})
		};
	}
	Ip(t) {
		this.Mp();
		const { flags: i, flagVariants: e } = this.rg(), s = this.Kv;
		this.Kv = !0, this.featureFlagEventHandlers.forEach((s) => {
			try {
				s(i, e, { errorsLoading: t });
			} catch (t) {
				this.R.error("Error while running feature flags callback", t);
			}
		}), this.Kv = s;
	}
	setPersonPropertiesForFlags(t, i = !0) {
		this.lg(t, i);
	}
	lg(t, i = !0) {
		const e = this.Fp("$stored_person_properties") || {}, s = (null == t ? void 0 : t.$set) || ((null == t ? void 0 : t.$set_once) ? {} : t), n = null == t ? void 0 : t.$set_once, r = {};
		if (n) for (const t in n) ({}).hasOwnProperty.call(n, t) && (t in e || (r[t] = n[t]));
		this.Te({ [$s]: Ai(Ai(Ai({}, e), r), s) }), i && this.reloadFeatureFlags();
	}
	unsetPersonPropertiesForFlags(t, i = !0) {
		const e = Ai({}, this.Fp("$stored_person_properties") || {});
		t.forEach((t) => {
			delete e[t];
		}), this.Te({ [$s]: e }), i && this.reloadFeatureFlags();
	}
	resetPersonPropertiesForFlags(t = !0) {
		this.Ae($s), t && this.reloadFeatureFlags();
	}
	setGroupPropertiesForFlags(t, i = !0) {
		const e = this.Fp("$stored_group_properties") || {}, s = Ai({}, e);
		for (const i of Object.keys(t)) s[i] = Ai(Ai({}, e[i]), t[i]);
		this.Te({ [ws]: s }), i && this.reloadFeatureFlags();
	}
	resetGroupPropertiesForFlags(t) {
		if (t) {
			const i = this.Fp("$stored_group_properties") || {};
			this.Te({ [ws]: Ai(Ai({}, i), {}, { [t]: {} }) });
		} else this.Ae(ws);
	}
	reset() {
		this.Qv++, this.Op(this.Uv, "cancelled"), this.Op(this.Wv, "cancelled"), this.Zv = !1, this.Bv = {}, this.zv = {}, this.Dp = void 0, this.Vv = !1, this.Jv = !1, this.tp = !1, this.$anon_distinct_id = void 0, this.Pp(), this.qv = !1, this.np = 0, this.ep = !1, this.Yv = /* @__PURE__ */ new Map(), this.lp = /* @__PURE__ */ new Map();
	}
};
var Gd = (t) => P(t) && "value" in t ? t : void 0;
var Kd = (t) => I(t) ? t : j(t) || P(t) || !0 === t;
var Jd = "$experiment_exposure";
var Yd = "experiment_split";
var Qd = "experiment";
var Xd = {
	targeting_match: ["targeted_release", "percentage_rollout"],
	[Yd]: [Qd],
	rollout_miss: ["percentage_rollout", Qd],
	experiment_paused: [Qd],
	holdout: [Qd]
};
var Zd = "$feature_flag_config_version";
var tv = "$feature_flag_reason_code";
var iv = "$feature_flag_rule_id";
var ev = "$feature_flag_rule_type";
var sv = "$feature_flag_variant_key";
var nv = "$feature_flag_experiment_id";
var rv = "$feature_flag_forced_variant";
var ov = [
	Zd,
	tv,
	iv,
	ev,
	sv
];
var lv = [
	...ov,
	"$feature_flag_reason",
	rv,
	nv
];
var av = [
	Zd,
	tv,
	ev,
	"$experiment_exposure_source",
	nv,
	rv
];
var uv = [
	"$feature_flag_id",
	"$feature_flag_version",
	"$feature_flag_request_id",
	"$feature_flag_evaluated_at"
];
var hv = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var cv = (t) => I(t) ? t : void 0;
var dv = {};
var vv = (t) => j(t) && t % 1 == 0;
var fv = [["key", I], ["failed", N]];
var pv = [
	["code", I],
	["condition_index", vv],
	["description", I]
];
var _v = [
	["id", vv],
	["version", vv],
	["description", I],
	["has_experiment", N],
	["config_version", vv],
	["rule_type", I],
	["rule_id", I],
	["variant_key", I],
	["forced_variant", N],
	["experiment_id", vv]
];
var gv = (t, i) => {
	if (M(t)) return;
	if (!P(t)) throw dv;
	const e = {};
	for (const [s, n] of i) {
		const i = t[s];
		if (!M(i)) {
			if (!n(i)) throw dv;
			e[s] = i;
		}
	}
	return e;
};
var mv = (t, i) => {
	const e = gv(i, fv), s = null == i ? void 0 : i.value;
	if (!e || !(A(s) || N(s) || I(s) || P(s) || j(s) && isFinite(s))) throw dv;
	const n = i.metadata, r = gv(n, _v), o = !0 === e.failed, l = o ? null : s, a = j(l) || P(l), u = Kd(l);
	return {
		key: t,
		enabled: !1 !== u,
		variant: I(u) ? u : null,
		value: l,
		reason: gv(i.reason, pv),
		metadata: r || a ? Ai(Ai({}, r), {}, {
			payload: o ? null : a ? JSON.stringify(l) : null == n ? void 0 : n.payload,
			experiment_id: void 0
		}) : void 0,
		failed: o || void 0
	};
};
var yv = [
	"config_version",
	"rule_type",
	"rule_id",
	"variant_key",
	"forced_variant"
];
var bv = {
	version: 4,
	read(t) {
		const i = P(t) ? t.flags : void 0;
		let e = !1;
		if (!P(i)) {
			const i = P(t) ? t.featureFlags : void 0;
			return {
				body: t,
				withoutTypedValues: P(i) && Object.keys(i).length > 0
			};
		}
		const s = Object.fromEntries(Object.keys(i).map((t) => {
			const s = i[t];
			if (P(s) && !("value" in s)) return e = !0, [t, s];
			try {
				return [t, mv(t, s)];
			} catch (i) {
				return [t, {
					key: t,
					enabled: !1
				}];
			}
		}));
		return {
			body: Ai(Ai({}, t), {}, { flags: s }),
			withoutTypedValues: e
		};
	},
	publicDetail(t) {
		if (!Gd(t)) return t;
		const i = Ai({}, t);
		if (delete i.value, P(i.metadata)) {
			const t = i.metadata = Ai({}, i.metadata);
			for (const i of yv) delete t[i];
		}
		return i;
	},
	flagEvents(t) {
		const { key: i, response: e, record: s } = t, n = ((t) => {
			var i;
			const e = Gd(t), s = null == e ? void 0 : e.metadata;
			if (!e || 2 !== (null == s ? void 0 : s.config_version)) return;
			const n = cv(null == (i = e.reason) ? void 0 : i.code) || void 0;
			let r, o, l;
			const a = n && k.call(Xd, n) ? Xd[n] : void 0, u = cv(s.rule_id), h = cv(s.rule_type);
			return !e.failed && a && u && hv.test(u) && h && -1 !== a.indexOf(h) && (n !== Yd ? (r = u, o = h) : I(s.variant_key) && (r = u, o = h, l = s.variant_key)), {
				reasonCode: n,
				ruleId: r,
				ruleType: o,
				variantKey: l
			};
		})(s), r = Gd(s);
		if (!n || !r || (r.failed ? !R(e) : Kd(r.value) !== e)) return;
		const { reasonCode: o, ruleId: l, ruleType: a, variantKey: u } = n, h = Object.keys(t.groups).sort().map((i) => [i, t.groups[i]]), c = { [Zd]: 2 };
		o && (c[tv] = o), l && (c[iv] = l, c[ev] = a);
		const d = I(u);
		return d && (c[sv] = u), {
			calledKey: JSON.stringify([
				e,
				h,
				2,
				o || null,
				l || null,
				a || null,
				d ? u : null
			]),
			exposureKey: d ? JSON.stringify([
				Jd,
				h,
				2,
				l,
				u
			]) : void 0,
			build(t) {
				const s = Ai(Ai({}, t), c);
				delete s.$feature_flag_reason;
				const n = {
					event: "$feature_flag_called",
					properties: s,
					capture: {
						omit: lv.filter((t) => !(t in s)),
						keep: ov
					}
				};
				if (!d) return {
					called: n,
					exposure: void 0
				};
				const r = {};
				for (const t of uv) R(s[t]) || (r[t] = s[t]);
				return r.$feature_flag = i, r.$feature_flag_response = e, r[sv] = u, r[iv] = l, r.locally_evaluated = !1, {
					called: n,
					exposure: {
						event: Jd,
						properties: r,
						capture: {
							omit: av,
							keep: []
						}
					}
				};
			}
		};
	}
};
var wv = as("[FeatureFlags]");
var $v = class {
	constructor(t, i = !1) {
		this.ag = !1, this.update(t, i);
	}
	update(t, i) {
		this.ug = ((t, i) => {
			var e, s, n, r, o, l, a, u;
			return {
				bootstrap: {
					featureFlags: null !== (e = null == (s = t.bootstrap) ? void 0 : s.featureFlags) && void 0 !== e ? e : void 0,
					featureFlagPayloads: null !== (n = null == (r = t.bootstrap) ? void 0 : r.featureFlagPayloads) && void 0 !== n ? n : void 0
				},
				remoteRequestsDisabled: i,
				featureFlagsDisabled: !!t.advanced_disable_feature_flags,
				onlyEvaluateSurveyFeatureFlags: !!t.advanced_only_evaluate_survey_feature_flags,
				deduplicateCallsPerSession: !!t.advanced_feature_flags_dedup_per_session,
				cacheTtlMs: t.feature_flag_cache_ttl_ms,
				refreshIntervalMs: null !== (o = t.remote_config_refresh_interval_ms) && void 0 !== o ? o : 3e5,
				idleRefreshBackoff: R(t.remote_config_refresh_interval_ms),
				requestTimeoutMs: t.feature_flag_request_timeout_ms,
				requestMaxRetries: Math.max(0, null !== (l = t.feature_flag_request_max_retries) && void 0 !== l ? l : 1),
				compression: t.disable_compression ? void 0 : "best-available",
				evaluationContexts: null !== (a = null !== (u = t.evaluation_contexts) && void 0 !== u ? u : t.evaluation_environments) && void 0 !== a ? a : [],
				flagKeys: T(t.flag_keys) ? t.flag_keys : void 0
			};
		})(t, i), !t.evaluation_environments || t.evaluation_contexts || this.ag || (wv.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this.ag = !0), R(t.flag_keys) || T(t.flag_keys) || wv.error("Invalid flag_keys found:", t.flag_keys, "Expected array of non-empty strings");
	}
	get() {
		return this.ug;
	}
};
var Sv = as("[Error tracking]");
var Ev = "Refusing to render web experiment since the viewer is a likely bot";
var kv = {
	icontains: (t, i) => i.toLowerCase().indexOf(t.toLowerCase()) > -1,
	not_icontains: (t, i) => -1 === i.toLowerCase().indexOf(t.toLowerCase()),
	regex: (t, i) => rn(i, t),
	not_regex: (t, i) => ln.not_regex([t], [i]),
	exact: (t, i) => i === t,
	is_not: (t, i) => i !== t
};
var xv = as("[Conversations]");
var Tv = "Conversations not available yet.";
function Cv(t, i) {
	var e, s, n, r, o, l, a;
	const u = null !== (e = null == t ? void 0 : t.flushIntervalMs) && void 0 !== e ? e : 3e3, h = null !== (s = null == t ? void 0 : t.maxBufferSize) && void 0 !== s ? s : 100, c = (null == i ? void 0 : i.consoleCapture) ? void 0 : null !== (n = null == t ? void 0 : t.maxLogsPerInterval) && void 0 !== n ? n : 1e3, d = R(c) ? Math.max(h, 2048) : Math.max(h, c), v = Ai(Ai({}, function() {
		let t = "", i = "";
		try {
			var e;
			const s = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0, n = null == s || null == (e = s.navigator) ? void 0 : e.userAgent;
			n && ([t, i] = vi(n));
		} catch (t) {}
		return function(t, i) {
			const e = function(t) {
				if (t) return {}.hasOwnProperty.call(Ye, t) ? Ye[t] : t;
			}(t);
			return Ai(Ai({}, e ? { "os.name": e } : {}), i ? { "os.version": i } : {});
		}(t, i);
	}()), null == t ? void 0 : t.resourceAttributes);
	return {
		serviceName: null !== (r = null !== (o = null == v ? void 0 : v["service.name"]) && void 0 !== o ? o : null == t ? void 0 : t.serviceName) && void 0 !== r ? r : null == i ? void 0 : i.serviceNameDefault,
		serviceVersion: null !== (l = null == v ? void 0 : v["service.version"]) && void 0 !== l ? l : null == t ? void 0 : t.serviceVersion,
		environment: null !== (a = null == v ? void 0 : v["deployment.environment"]) && void 0 !== a ? a : null == t ? void 0 : t.environment,
		resourceAttributes: v,
		beforeSend: null == t ? void 0 : t.beforeSend,
		flushIntervalMs: u,
		maxBufferSize: h,
		maxQueueSize: d,
		maxBatchRecordsPerPost: 100,
		rateCapWindowMs: u,
		maxLogsPerInterval: c,
		backgroundFlushBudgetMs: 0,
		terminationFlushBudgetMs: 0
	};
}
var Pv = [
	"debug",
	"log",
	"warn",
	"error",
	"info"
];
var Ov = "logs_queue";
var Rv = "console";
var Iv = "__posthogHandledLogsRequestError";
var Fv = (t, i) => {
	const e = t instanceof Error ? t : new Error(i);
	return e[Iv] = !0, e;
};
var Av = (t) => !!t && "object" == typeof t && !0 === t[Iv];
var Mv = class {
	get cg() {
		return Ai(Ai({}, this.R), {}, { error: (...t) => {
			t.some(Av) || this.R.error(...t);
		} });
	}
	constructor(t, i) {
		var e;
		this.iu = t, this.hg = i, this.name = "logs", this.dg = !1, this.fg = !1, this.vg = !1, this.R = as("[logs]"), this.Bh = [], this.pg = [], this.np = 0, this.gg = !1, this.mo = !1, this.mg = [], this.yg = [], this.bg = !1, this._g = !1, this.wg = !1, this.kg = () => {
			var t, i;
			this.mo || (this.np = 0, null == (t = this.pa) || t.onReconnect(), null == (i = this.Sg) || i.onReconnect());
		}, this.dg = !!(null == (e = t.get()) ? void 0 : e.captureConsoleLogs);
	}
	get xg() {
		return !0;
	}
	$g() {}
	Cg() {
		if (!this.wg) {
			try {
				this.kp = typeof window > "u" ? void 0 : window;
			} catch (t) {
				this.kp = void 0;
			}
			this.kp && (Ir(this.kp, "online", this.kg), this.wg = !0);
		}
	}
	Tg(t, i, e, s) {
		this.Cg();
		const n = Cv(this.iu.get(), e);
		return [new rs(this.ma(t, i), n, this.cg, () => this.hg(), (t) => t(), void 0, s), n];
	}
	fa() {
		const t = this.iu.get();
		var i;
		return this.pa && this.va === t || (null == (i = this.pa) || i.reset(), this.va = t, [this.pa, this.Mg] = this.Tg(() => this.Bh, (t) => {
			this.Bh = t;
		})), this.pa;
	}
	Ig() {
		const t = this.iu.get();
		var i;
		return this.Sg && this.Eg === t || (null == (i = this.Sg) || i.reset(), this.Eg = t, [this.Sg, this.Ag] = this.Tg(() => this.pg, (t) => {
			this.pg = t;
		}, {
			serviceNameDefault: "posthog-browser-logs",
			consoleCapture: !0
		}, Rv)), this.Sg;
	}
	setup(t) {
		if (!this.mo && !this.gg) return this.gg = !0, this.Xa = t, this.R = t.logger.createLogger("[logs]"), sd(t.kv.initialize(), () => {
			this.mo || this.Sp(t);
		});
	}
	Sp(t) {
		var i;
		this.Cg(), null != (i = this.iu.get()) && i.captureConsoleLogs && (this.dg = !0), (this.dg || this.iu.remoteConfigWillArrive && t.kv.get(this.iu.captureHintKey)) && this.Rg();
		let e = !1;
		const s = t.onRemoteConfig((t) => {
			var i;
			e = t.ok && !0 === (null == (i = t.config.logs) ? void 0 : i.captureConsoleLogs), this.onRemoteConfig(t);
		});
		this.mo ? s.dispose() : (this.vu = s, e || this.loadIfEnabled());
	}
	dispose() {
		var t, i, e, s, n, r, o;
		this.mo || (this.mo = !0, this.Og(), null == (t = this.vu) || t.dispose(), this.vu = void 0, this.Xa = void 0, this.vg = !1, null == (i = this.kp) || i.removeEventListener("online", this.kg), null == (e = this.Pg) || e.call(this), this.Pg = void 0, null == (s = this.pa) || s.clearQueue(), null == (n = this.Sg) || n.clearQueue(), null == (r = this.pa) || r.reset(), null == (o = this.Sg) || o.reset());
	}
	onRemoteConfig(t) {
		var i, e;
		if (this.mo) return;
		const s = t.ok ? null == (i = t.config.logs) ? void 0 : i.captureConsoleLogs : void 0;
		M(s) ? this.Fg() : (null == (e = this.Xa) || e.kv.set(this.iu.captureHintKey, !!s), s ? (this.dg = !0, this.fg || this.Rg(), this.loadIfEnabled()) : this.Fg());
	}
	reset() {
		var t, i, e, s;
		this.Og(), null == (t = this.pa) || t.clearQueue(), this.Bh = [], null == (i = this.pa) || i.reset(), null == (e = this.Sg) || e.clearQueue(), this.pg = [], null == (s = this.Sg) || s.reset(), this.np = 0;
	}
	captureLog(t) {
		!this.mo && this.Xa && this.fa().captureLog(t);
	}
	captureConsoleLog(t) {
		!this.mo && this.Xa && this.Ig().captureLog(t);
	}
	captureBufferedConsoleLog(t, i, e) {
		!this.mo && this.Xa && this.Ig().captureLog(t, {
			context: i,
			occurredAtMs: e
		});
	}
	Iv() {
		var t;
		this.Og(), null == (t = this.Sg) || t.clearQueue(), this.pg = [];
	}
	Fg() {
		this.dg || this.Og();
	}
	Rg() {
		var t;
		if (this.bg || !(null == (t = this.kp) ? void 0 : t.console)) return;
		const i = Cv(this.iu.get()).maxBufferSize;
		let e = !0;
		this.yg.push(() => {
			e = !1;
		});
		for (const t of Pv) {
			let s;
			try {
				s = qc(this.kp.console[t]);
			} catch (t) {
				continue;
			}
			s && this.yg.push(id(this.kp.console, t, (n) => {
				const r = (...s) => {
					try {
						e && this.Dg(t, s, i);
					} catch (t) {}
					return n.apply(this.kp.console, s);
				};
				return r.__rrweb_original__ = s, r;
			}));
		}
		this.bg = !0, this.Lg = setTimeout(() => {
			this.Og();
		}, 3e4);
	}
	Dg(t, i, e) {
		var s;
		if (this.bg && !this._g && 0 !== i.length) if (null == (s = this.Xa) ? void 0 : s.canCapture) {
			if (e > this.mg.length) {
				this._g = !0;
				try {
					this.mg.push({
						level: t,
						args: i,
						occurredAtMs: Date.now(),
						context: this.hg()
					});
				} finally {
					this._g = !1;
				}
			}
		} else this.Og();
	}
	Og() {
		if (this.mg = [], this.bg) {
			this.bg = !1, this.Lg && (clearTimeout(this.Lg), this.Lg = void 0);
			for (const t of this.yg) t();
			this.yg = [];
		}
	}
	Ng() {
		const t = this.mg;
		return this.Og(), t;
	}
	get logger() {
		return this.jg || (this.jg = {
			trace: (t, i) => this.captureLog({
				body: t,
				level: "trace",
				attributes: i
			}),
			debug: (t, i) => this.captureLog({
				body: t,
				level: "debug",
				attributes: i
			}),
			info: (t, i) => this.captureLog({
				body: t,
				level: "info",
				attributes: i
			}),
			warn: (t, i) => this.captureLog({
				body: t,
				level: "warn",
				attributes: i
			}),
			error: (t, i) => this.captureLog({
				body: t,
				level: "error",
				attributes: i
			}),
			fatal: (t, i) => this.captureLog({
				body: t,
				level: "fatal",
				attributes: i
			})
		}), this.jg;
	}
	flushLogs(t) {
		this.Xa && (t ? this.qg(t) : (this.pa && this.pa.flush().catch((t) => this.Bg(t)), this.Sg && this.Sg.flush().catch((t) => this.Bg(t))));
	}
	flush() {
		var t = this;
		return Y(function* () {
			var i, e;
			const s = null == (i = t.pa) ? void 0 : i.flush().catch((i) => t.Bg(i)), n = null == (e = t.Sg) ? void 0 : e.flush().catch((i) => t.Bg(i));
			yield s, yield n;
		})();
	}
	Bg(t) {
		Av(t) || this.R.error("PostHog logs flush failed:", t);
	}
	loadIfEnabled() {
		if (this.mo || !this.dg || this.fg || this.vg) return;
		const t = this.$g();
		if (t) {
			this.vg = !0;
			try {
				t((t, i) => {
					if (this.vg = !1, !this.mo && this.dg) if (t || !i) this.R.error("Could not load logs script", t), this.Og();
					else {
						const t = this.Ng();
						this.Pg = i.initialize(this.Xa), this.fg = !0, t.length > 0 && i.replay(this.Xa, t);
					}
				});
			} catch (t) {
				throw this.vg = !1, t;
			}
		} else this.Og();
	}
	ma(t, i) {
		const e = this.Xa;
		return {
			get isDisabled() {
				return !1;
			},
			get optedOut() {
				return !e.canCapture;
			},
			getPersistedProperty: (i) => i === Ov ? t() : void 0,
			setPersistedProperty(t, e) {
				t === Ov && i(null != e ? e : []);
			},
			Ml: (t) => this.Ml(t),
			getLibraryId: () => e.library.name,
			getLibraryVersion: () => e.library.version
		};
	}
	Ml(t) {
		return new Promise((i) => {
			if (_a$1(this.np, 3)) return void i({
				kind: "fatal",
				error: Fv(void 0, "logs endpoint is unreachable, dropping batch")
			});
			let e = !1;
			const s = (t) => {
				e || (e = !0, clearTimeout(n), i(t));
			}, n = setTimeout(() => {
				this.R.warn("Logs request timed out before receiving a response"), s({
					kind: "retry-later",
					error: Fv(void 0, "logs request timed out")
				});
			}, 9e4), r = this.xg;
			this.Xa.sendRequest("/i/v1/logs", {
				method: "POST",
				query: { token: this.Xa.projectToken },
				body: t,
				compression: "best-available",
				timeoutMs: 6e4
			}).then((t) => {
				var i;
				const e = t.statusCode;
				this.zg(e, r), e >= 200 && 300 > e ? s({ kind: "ok" }) : 413 === e ? s({ kind: "too-large" }) : 0 !== e && 408 !== e && 429 !== e && 500 > e ? s({
					kind: "fatal",
					error: /* @__PURE__ */ new Error(`logs request failed with status ${e}`)
				}) : 0 === e ? (t.error || this.R.warn("Logs request failed before receiving an HTTP response"), s({
					kind: "retry-later",
					error: Fv(t.error, "logs request failed before receiving an HTTP response")
				})) : s({
					kind: "retry-later",
					error: null !== (i = t.error) && void 0 !== i ? i : /* @__PURE__ */ new Error(`logs request failed with status ${e}`)
				});
			}, (t) => {
				s({
					kind: "retry-later",
					error: t
				});
			});
		});
	}
	zg(t, i) {
		(0 !== t || i) && (this.np = ga(t, this.np, 3, () => this.R.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")));
	}
	qg(t) {
		this.Bh.length > 0 && this.Hg(t, this.Bh, this.Mg, this.Xa.library.name, (t) => {
			this.Bh = t;
		}), this.pg.length > 0 && this.Hg(t, this.pg, this.Ag, Rv, (t) => {
			this.pg = t;
		});
	}
	Hg(t, i, e, s, n) {
		if (0 === i.length) return;
		const r = i.map((t) => t.record);
		n([]);
		const o = es(r, is(e, this.Xa.library.name, this.Xa.library.version), s, this.Xa.library.version);
		this.Xa.sendRequest("/i/v1/logs", {
			method: "POST",
			query: { token: this.Xa.projectToken },
			body: o,
			compression: "best-available",
			transport: t,
			timeoutMs: 6e4
		}).catch((t) => this.Bg(t));
	}
};
var jv = [
	"count",
	"gauge",
	"histogram"
];
var Dv = ({ type: t, name: i, value: e, unit: s, attributes: n, bounds: r }) => ({
	type: t,
	name: i,
	value: e,
	unit: s,
	attributes: n && Ai({}, n),
	bounds: T(r) ? r.slice() : r
});
var Nv = as("[WebMCP]");
var Lv = /* @__PURE__ */ new WeakMap();
var Bv = 0;
var Uv = /* @__PURE__ */ new Set([
	"$comment",
	"$defs",
	"$id",
	"$schema",
	"additionalProperties",
	"default",
	"definitions",
	"deprecated",
	"description",
	"examples",
	"minProperties",
	"properties",
	"readOnly",
	"required",
	"title",
	"type",
	"writeOnly"
]);
function zv(t) {
	if (t) return !0 === t ? {
		intent: !0,
		model: !0
	} : {
		intent: !1 !== t.intent,
		model: !1 !== t.model
	};
}
function Hv(t, i) {
	return {}.hasOwnProperty.call(t, i);
}
function qv(t, i) {
	const e = Object.create(t);
	return i && Object.defineProperty(e, "inputSchema", {
		configurable: !0,
		enumerable: !0,
		writable: !0,
		value: i
	}), e;
}
function Vv(t) {
	try {
		return P(t) && !0 === t.isError;
	} catch (t) {
		return !1;
	}
}
var Wv = () => {
	var t;
	return null == (t = c.__PosthogExtensions__) || null == (t = t.webMCP) ? void 0 : t.captureToolCall;
};
Uc.__defaultExtensionClasses = Ai({}, {
	featureFlags: class extends Wd {
		constructor(t) {
			const i = new $v(t.config, t.jh());
			super(i), this.name = nc, this._instance = t, this.Ug = i;
		}
		get yp() {
			return this._instance.persistence;
		}
		get mp() {
			return bv;
		}
		updateConfig(t, i) {
			this.Ug.update(t, i), this.bp();
		}
	},
	sessionRecording: class {
		get Y() {
			return this._instance.config;
		}
		get od() {
			return this._instance.persistence;
		}
		get started() {
			var t;
			return !!(null == (t = this.Wg) ? void 0 : t.isStarted);
		}
		get status() {
			var t, i;
			return this.isReplayOff ? On : "awaiting_config" === this.Vg || "missing_config" === this.Vg ? this.Vg : null !== (t = null == (i = this.Wg) ? void 0 : i.status) && void 0 !== t ? t : this.Vg;
		}
		constructor(i) {
			if (this._instance = i, this._forceAllowLocalhostNetworkCapture = !1, this.Vg = On, this.Gg = void 0, this.Qg = !1, this.qr = void 0, this.pi = (() => {
				var i, e;
				if (!(null == s ? void 0 : s.visibilityState) || "visible" === s.visibilityState) return !0;
				const n = null == t || null == (i = t.performance) || null == (e = i.getEntriesByType) ? void 0 : e.call(i, "visibility-state");
				return !(null == n ? void 0 : n.length) || n.some((t) => "visible" === t.name);
			})(), this.Ci = () => {
				var t, i;
				"visible" === (null == s ? void 0 : s.visibilityState) && (this.pi = !0, null == (t = this.Wg) || null == (i = t.setDocumentWasEverVisible) || i.call(t, !0));
			}, !this._instance.sessionManager) throw hd.error("started without valid sessionManager"), /* @__PURE__ */ new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
			if ("always" === this.Y.cookieless_mode) throw new Error("[SessionRecording] cannot be used with cookieless_mode=\"always\"");
			const e = this._instance.get_property(wn);
			var n;
			I(e) && "!" === e[0] && (null == (n = this.od) || n.unregister("$session_is_sampled")), null != s && s.addEventListener && Ir(s, "visibilitychange", this.Ci);
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		dispose({ discardBufferedEvents: t = !1 } = {}) {
			var i;
			this.Qg = !0, null == s || null == (i = s.removeEventListener) || i.call(s, "visibilitychange", this.Ci), t ? this.Jg(!0) : this.stopRecording();
		}
		get Zg() {
			var i;
			const e = !!(null == (i = this._instance.get_property("$session_recording_remote_config")) ? void 0 : i.enabled), s = !this.Y.disable_session_recording, n = this.Y.disable_session_recording || this._instance.consent.isOptedOut();
			return t && e && s && !n;
		}
		get isReplayOff() {
			var t;
			return !!this.Y.disable_session_recording || this._instance.consent.isOptedOut() || !1 === (null == (t = this._instance.get_property("$session_recording_remote_config")) ? void 0 : t.enabled);
		}
		startIfEnabledOrStop(t) {
			if (this.Qg) return;
			var i;
			if (this.Wg) {
				if (this.qr !== (null == (i = this.Y.session_recording) ? void 0 : i.selectMaskingFn)) $o.Ae(Pn(this.Y)), this.Wg.discard({ discardProducerEvents: !0 }), this.qr = void 0;
				else if (this.Wg.isStarted && this.Zg) return void (this.Kg() || this.Jg(!0));
			}
			const e = !R(Object.assign) && !R(Array.from);
			this.Zg && e ? (this.Yg(t), hd.info("starting")) : (this.Vg = On, this.stopRecording());
		}
		Yg(t) {
			var i, e;
			if (this.Zg) if ("awaiting_config" !== this.Vg && "missing_config" !== this.Vg && (this.Vg = Rn), (null == c || null == (i = c.__PosthogExtensions__) || null == (i = i.rrweb) ? void 0 : i.record) && (null == (e = c.__PosthogExtensions__) ? void 0 : e.initSessionRecording)) this.Xg(t);
			else {
				var s;
				const i = this._instance.sessionManager;
				null == (s = ds(this._instance)) || s(this._instance, this.tm, (e) => {
					if (!this.Qg && this.Zg && this._instance.sessionManager === i) return e ? (this._instance.register_for_session({ $sdk_debug_recording_script_not_loaded: !0 }), hd.error("could not load recorder", e)) : void this.Xg(t);
					this.Vg = "disabled";
				});
			}
		}
		stopRecording() {
			var t, i;
			null == (t = this.Gg) || t.call(this), this.Gg = void 0, null == (i = this.Wg) || i.stop();
		}
		Jg(t = !1) {
			var i, e, s;
			t && (this.qr || null != (i = this.Y.session_recording) && i.selectMaskingFn) && $o.Ae(Pn(this.Y)), null == (e = this.Gg) || e.call(this), this.Gg = void 0, null == (s = this.Wg) || s.discard({ discardProducerEvents: t }), this.qr = void 0;
		}
		im() {
			var t, i;
			null == (t = this.od) || t.unregister("$session_is_sampled"), null == (i = this.od) || i.unregister("$replay_sample_rate");
		}
		nm(t, i) {
			if (M(t)) return null;
			const e = j(t) ? t : parseFloat(t);
			return "number" != typeof (s = e) || !Number.isFinite(s) || 0 > s || s > 1 ? (hd.warn(`${i} must be between 0 and 1. Ignoring invalid value:`, t), null) : e;
			var s;
		}
		sm(t) {
			if (this.od) {
				var i, e;
				const s = this.od, n = () => {
					var i;
					const e = !1 === t.sessionRecording ? void 0 : t.sessionRecording, n = this.nm(null == (i = this.Y.session_recording) ? void 0 : i.sampleRate, "session_recording.sampleRate"), r = this.nm(null == e ? void 0 : e.sampleRate, "remote config sampleRate"), o = null != n ? n : r;
					M(o) && this.im();
					const l = null == e ? void 0 : e.minimumDurationMilliseconds;
					s.register({ [yn]: Ai(Ai({
						cache_timestamp: Date.now(),
						enabled: !!e
					}, e), {}, {
						networkPayloadCapture: Ai({ capturePerformance: t.capturePerformance }, null == e ? void 0 : e.networkPayloadCapture),
						canvasRecording: {
							enabled: null == e ? void 0 : e.recordCanvas,
							fps: null == e ? void 0 : e.canvasFps,
							quality: null == e ? void 0 : e.canvasQuality
						},
						sampleRate: o,
						minimumDurationMilliseconds: R(l) ? null : l,
						endpoint: null == e ? void 0 : e.endpoint,
						triggerMatchType: null == e ? void 0 : e.triggerMatchType,
						masking: null == e ? void 0 : e.masking,
						urlTriggers: null == e ? void 0 : e.urlTriggers,
						version: null == e ? void 0 : e.version,
						triggerGroups: null == e ? void 0 : e.triggerGroups
					}) });
				};
				n(), null == (i = this.Gg) || i.call(this), this.Gg = null == (e = this._instance.sessionManager) ? void 0 : e.onSessionId(n);
			}
		}
		onRemoteConfig(t) {
			const i = t.ok ? t.config : void 0;
			i && "sessionRecording" in i ? !1 === i.sessionRecording ? (this.sm(i), this.Jg()) : (this.sm(i), this.startIfEnabledOrStop()) : ("awaiting_config" === this.Vg && (this.Vg = "missing_config", this._instance.register_for_session({ [fr]: !0 }), hd.warn("config refresh failed, recording will not start until page reload")), this.startIfEnabledOrStop());
		}
		log(t, i = "log") {
			var e;
			(null == (e = this.Wg) ? void 0 : e.log) ? this.Wg.log(t, i) : hd.warn("log called before recorder was ready");
		}
		get tm() {
			var t, i;
			const e = null == (t = this._instance) || null == (t = t.persistence) ? void 0 : t.get_property(yn);
			return (null == e || null == (i = e.scriptConfig) ? void 0 : i.script) || "lazy-recorder";
		}
		rm() {
			const t = this._instance.get_property(yn);
			if (!t) return !1;
			let i;
			try {
				i = "object" == typeof t ? t : JSON.parse(t);
			} catch (t) {
				return hd.warn("persisted remote config for session recording is invalid and will be ignored", t), !1;
			}
			return !M(i.cache_timestamp) && 36e5 >= Date.now() - i.cache_timestamp;
		}
		Kg() {
			var t, i, e;
			return !(null == (t = this.Y.session_recording) ? void 0 : t.selectMaskingFn) || !(!0 !== (null == (i = c.__PosthogExtensions__) || null == (i = i.rrweb) || null == (i = i.record) ? void 0 : i.supportsSelectMasking) || !0 !== (null == (e = c.__PosthogExtensions__) || null == (e = e.initSessionRecording) ? void 0 : e.supportsSelectMasking) || this.Wg && !0 !== this.Wg.supportsSelectMasking) || (this.Vg = On, hd.error("Session recording has not started: the recorder does not support selectMaskingFn."), !1);
		}
		Xg(t) {
			var i, e, s, n, r, o;
			if (this.Qg || !this.Zg || !this._instance.sessionManager) return void (this.Vg = On);
			if (!(null == (i = c.__PosthogExtensions__) ? void 0 : i.initSessionRecording)) return hd.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [vr]: !0 });
			if (!this.Kg()) return;
			if (this.Wg || (this.Wg = null == (o = c.__PosthogExtensions__) ? void 0 : o.initSessionRecording(this._instance, this.pi), this.Wg._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.Kg()) return void this.Jg(!0);
			if (!this.rm()) {
				if ("missing_config" === this.Vg || "awaiting_config" === this.Vg) return;
				this.Vg = "awaiting_config", hd.info("persisted remote config is stale, requesting fresh config before starting"), new fu(this._instance).load();
				return;
			}
			this.Vg = Rn, null == (e = (s = this.Wg).setDocumentWasEverVisible) || e.call(s, this.pi);
			const l = null == (n = this.Y.session_recording) ? void 0 : n.selectMaskingFn;
			this.Wg.start(t), this.qr = l, this.Wg.isStarted && l !== (null == (r = this.Y.session_recording) ? void 0 : r.selectMaskingFn) && this.startIfEnabledOrStop();
		}
		onRRwebEmit(t) {
			var i, e;
			null == (i = this.Wg) || null == (e = i.onRRwebEmit) || e.call(i, t);
		}
		overrideLinkedFlag() {
			var t, i;
			this.Wg || null == (i = this.od) || i.register({ $replay_override_linked_flag: !0 }), null == (t = this.Wg) || t.overrideLinkedFlag();
		}
		overrideSampling() {
			var t, i;
			this.Wg || null == (i = this.od) || i.register({ $replay_override_sampling: !0 }), null == (t = this.Wg) || t.overrideSampling();
		}
		overrideTrigger(t) {
			var i, e;
			this.Wg || null == (e = this.od) || e.register({ ["url" === t ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0 }), null == (i = this.Wg) || i.overrideTrigger(t);
		}
		get sdkDebugProperties() {
			var t;
			if (this.isReplayOff) return { $recording_status: On };
			const i = {};
			for (const t of cd) {
				var e;
				const s = null == (e = this._instance.sessionPersistence) ? void 0 : e.get_property(t);
				R(s) || (i[t] = s);
			}
			return Ai(Ai({}, i), (null == (t = this.Wg) ? void 0 : t.sdkDebugProperties) || { $recording_status: this.status });
		}
		tryAddCustomEvent(t, i) {
			var e;
			return !!(null == (e = this.Wg) ? void 0 : e.tryAddCustomEvent(t, i));
		}
		flushBeforeIdentityReset() {
			var t, i;
			null == (t = this.Wg) || null == (i = t.flushBeforeIdentityReset) || i.call(t);
		}
		stopBeforeOptOut() {
			var t, i;
			const e = this.Wg;
			e && (null == (t = e.flushBeforeIdentityReset) || t.call(e), e.isStarted && e.stop(), null == (i = e.flushBeforeIdentityReset) || i.call(e));
		}
		discardHeldDataOnStop() {
			var t, i;
			null == (t = this.Wg) || null == (i = t.discardHeldDataOnStop) || i.call(t);
		}
	},
	autocapture: class extends sc {
		constructor(t) {
			super(new Hc(t)), this.instance = t;
		}
	},
	historyAutocapture: class {
		constructor(t) {
			this.om = !1, this._instance = t, this.lm = this.am();
		}
		initialize() {
			this.startIfEnabled();
		}
		get isEnabled() {
			const t = this.um();
			return !!(t.path || t.search || this.hm(t));
		}
		startIfEnabled() {
			this.isEnabled && (ls.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
		}
		startIfEnabledOrStop() {
			this.stop(), this.lm = this.am(), this.startIfEnabled();
		}
		stop() {
			this.dm && this.dm(), this.dm = void 0, this.fm && this.fm(), this.fm = void 0, ls.info("History API monitoring stopped");
		}
		monitorHistoryChanges() {
			t && t.history && (this.vm("pushState"), this.vm("replaceState"), this.pm(), this.hm() && this.gm());
		}
		vm(i) {
			var e;
			if (!t || (null == (e = t.history[i]) ? void 0 : e.__posthog_wrapped__)) return;
			const s = this;
			id(t.history, i, (e) => function(n, r, o) {
				var l;
				s.ym(o) && s.bm(), e.call(this, n, r, o), s._m(i, !s.om && "popstate" !== (null == t || null == (l = t.event) ? void 0 : l.type));
			});
		}
		am() {
			const i = null == t ? void 0 : t.location;
			if (null == i ? void 0 : i.pathname) return {
				pathname: i.pathname,
				search: i.search,
				hash: i.hash
			};
		}
		um() {
			const t = this._instance.config.capture_pageview;
			return "history_change" === t ? { path: !0 } : P(t) ? t : {};
		}
		hm(t = this.um()) {
			return !!t.hash && !this._instance.config.disable_capture_url_hashes;
		}
		wm(t) {
			const i = this.um(), e = this.lm;
			return !(!e || !(i.path && t.pathname !== e.pathname || i.search && t.search !== e.search || this.hm(i) && t.hash !== e.hash));
		}
		_m(t, i = !1) {
			try {
				i || this.bm();
				const e = this.am();
				if (!e) return;
				if (this.wm(e)) {
					const e = () => this._instance.capture(yr, { navigation_type: t });
					i ? (this.km = e, Promise.resolve().then(() => this.bm())) : e();
				}
				this.lm = e;
			} catch (i) {
				ls.error(`Error capturing ${t} pageview`, i);
			}
		}
		ym(i) {
			var e, s;
			return !(M(i) || !t) && (null == (e = ua(String(i))) ? void 0 : e.href) !== (null == (s = t.location) ? void 0 : s.href);
		}
		bm() {
			const t = this.km;
			if (t) {
				this.km = void 0, this.om = !0;
				try {
					t();
				} catch (t) {
					ls.error("Error capturing deferred pageview", t);
				} finally {
					this.om = !1;
				}
				this.lm = this.am();
			}
		}
		pm() {
			if (this.dm) return;
			const i = () => {
				this._m("popstate");
			};
			Ir(t, "popstate", i), this.dm = () => {
				t && t.removeEventListener("popstate", i);
			};
		}
		gm() {
			if (this.fm) return;
			const i = () => {
				this._m("hashchange");
			};
			Ir(t, "hashchange", i), this.fm = () => {
				t && t.removeEventListener("hashchange", i);
			};
		}
	},
	heatmaps: class {
		get Y() {
			return this.instance.config;
		}
		constructor(t) {
			var i, e;
			this.Ev = !1, this.Lu = !1, this.Sm = !1, this.xm = 0, this.$m = null, this.Cm = /* @__PURE__ */ new WeakMap(), this.instance = t, this.Ev = !!(null == (i = this.instance.persistence) ? void 0 : i.props[Vn]);
			const s = null == (e = this.instance.persistence) ? void 0 : e.props[Wn];
			(A(s) || _d(s)) && (this.Tm = s), this.rageclicks = new Gh(t.config.rageclick);
		}
		initialize() {
			this.startIfEnabled();
		}
		get flushIntervalMilliseconds() {
			let t = 5e3;
			return P(this.Y.capture_heatmaps) && this.Y.capture_heatmaps.flush_interval_milliseconds && (t = this.Y.capture_heatmaps.flush_interval_milliseconds), t;
		}
		get isEnabled() {
			var t;
			return 0 !== (null == (t = this.Tm) ? void 0 : t.length) && (M(this.Y.capture_heatmaps) ? M(this.Y.enable_heatmaps) ? this.Ev : this.Y.enable_heatmaps : !1 !== this.Y.capture_heatmaps);
		}
		startIfEnabled() {
			if (this.isEnabled) {
				if (this.Lu) return;
				fd.info("starting..."), this.Mm(), this.Ci();
			} else {
				var t;
				clearInterval(null !== (t = this.$m) && void 0 !== t ? t : void 0), this.Im(), this.getAndClearBuffer();
			}
		}
		onRemoteConfig(t) {
			if (!t.ok) return;
			const i = t.config;
			if (!("heatmaps" in i)) return void (R(this.Tm) && this.Em(null));
			const e = i.heatmaps, s = P(n = e) && !0 === n.urlAllowlistEnforced && "all" !== n.captureMode ? "url_allowlist" === n.captureMode && _d(n.urlAllowlist) ? n.urlAllowlist : [] : null;
			var n;
			const r = !!e && 0 !== (null == s ? void 0 : s.length), o = this.instance.persistence;
			if (o) {
				o.register({ [Vn]: r });
				const t = A(s) || !o.fh() && 2e3 >= JSON.stringify(s).length;
				e && t ? o.register({ [Wn]: s }) : o.unregister(Wn);
			}
			this.Ev = r, this.Em(s), this.startIfEnabled();
		}
		Em(t) {
			this.Tm = t;
			const i = this.xe;
			if (t && i && !this.Am) for (const e of Object.keys(i)) dd(e, t) || delete i[e];
		}
		get Am() {
			return !(!this.Y.sanitize_properties && !this.Y.before_send);
		}
		filterHeatmapEvent(t) {
			const i = this.Tm;
			if (!i) return t;
			const e = t.properties.$heatmap_data;
			if (!P(e)) return;
			const s = {};
			let n = !1;
			for (const t of Object.keys(e)) dd(t, i) && (s[t] = e[t], n = !0);
			if (!n) return;
			const r = Ai(Ai({}, t.properties), {}, { $heatmap_data: s });
			for (const t of vd) delete r[t];
			const o = Ai(Ai({}, t), {}, { properties: r });
			return delete o.$set_once, o;
		}
		Rm(t) {
			if (R(t)) return;
			const i = this.Om(t);
			if (!this.Tm || this.Am || dd(i, this.Tm)) return i;
			fd.info("not capturing heatmap data, URL is not in the capture URL allowlist", i);
		}
		Om(t) {
			const i = this.Y.disable_capture_url_hashes ? Ti(t) : t, e = this.Y.custom_personal_data_properties;
			return fa(i, this.Y.mask_personal_data_properties ? [...va, ...e || []] : [], ha);
		}
		getAndClearBuffer() {
			const t = this.xe;
			return this.xe = void 0, t;
		}
		discardPending() {
			this.xm = Date.now(), this.Cm = /* @__PURE__ */ new WeakMap(), clearTimeout(this.Pm), this.Pm = void 0, this.getAndClearBuffer();
		}
		Fm(t) {
			if (!pd(t.originalEvent) || this.xm >= t.timestamp || !this.instance.is_capturing()) return;
			const i = this.Cm.get(t.originalEvent);
			i && (this.Cm.delete(t.originalEvent), this.vt(i.url, Ai(Ai({}, i.properties), {}, { type: "deadclick" })));
		}
		Ci() {
			this.$m && clearInterval(this.$m), this.$m = "visible" === (null == s ? void 0 : s.visibilityState) ? setInterval(this.Jh.bind(this), this.flushIntervalMilliseconds) : null;
		}
		Mm() {
			t && s && (this.Dm = this.Jh.bind(this), Ir(t, mr, this.Dm), this.Lm = (i) => this.Is(i || (null == t ? void 0 : t.event)), Ir(s, "click", this.Lm, { capture: !0 }), this.Nm = (i) => this.jm(i || (null == t ? void 0 : t.event)), Ir(s, "mousemove", this.Nm, { capture: !0 }), this.qm = new Wl(this.instance, ql, this.Fm.bind(this)), this.qm.startIfEnabledOrStop(), this.Bm = this.Ci.bind(this), Ir(s, Cs, this.Bm), this.Lu = !0);
		}
		Im() {
			var i;
			t && s && (this.Dm && t.removeEventListener(mr, this.Dm), this.Lm && s.removeEventListener("click", this.Lm, { capture: !0 }), this.Nm && s.removeEventListener("mousemove", this.Nm, { capture: !0 }), this.Bm && s.removeEventListener(Cs, this.Bm), clearTimeout(this.Pm), this.Pm = void 0, null == (i = this.qm) || i.stop(), this.Cm = /* @__PURE__ */ new WeakMap(), this.Lu = !1);
		}
		zm(i, e) {
			const s = this.instance.scrollManager.scrollY(), n = this.instance.scrollManager.scrollX(), r = this.instance.scrollManager.scrollElement(), o = function(i, e, s) {
				let n = i;
				for (; n && Po(n) && !Oo(n, "body");) {
					if (n === s) return !1;
					let i;
					try {
						var r, o, l;
						i = null == (r = null !== (o = null == (l = n.ownerDocument) ? void 0 : l.defaultView) && void 0 !== o ? o : t) ? void 0 : r.getComputedStyle(n).position;
					} catch (t) {
						return !1;
					}
					if (y(e, i)) return !0;
					n = qo(n);
				}
				return !1;
			}(Bo(i), ["fixed", "sticky"], r);
			return {
				x: i.clientX + (o ? 0 : n),
				y: i.clientY + (o ? 0 : s),
				target_fixed: o,
				type: e
			};
		}
		Is(i) {
			try {
				var e;
				if (Co(i.target) || !pd(i) || !this.instance.is_capturing()) return;
				const s = this.Rm(null == t ? void 0 : t.location.href);
				if (R(s)) return;
				const n = this.zm(i, "click");
				this.Cm.set(i, {
					url: s,
					properties: n
				}), null != (e = this.rageclicks) && e.isRageClick(i.clientX, i.clientY, (/* @__PURE__ */ new Date()).getTime(), Bo(i)) && rl(Bo(i), this.instance.config.rageclick) && this.vt(s, Ai(Ai({}, n), {}, { type: "rageclick" })), this.vt(s, n);
			} catch (t) {
				fd.error("failed to record click", t);
			}
		}
		jm(i) {
			try {
				if (Co(i.target) || !pd(i)) return;
				R(this.Pm) && (this.Sm = this.instance.is_capturing());
				const e = null == t ? void 0 : t.location.href;
				clearTimeout(this.Pm), this.Pm = setTimeout(() => {
					this.Pm = void 0;
					try {
						if (!this.Sm || !this.instance.is_capturing() || (null == t ? void 0 : t.location.href) !== e) return;
						const s = this.Rm(e);
						if (R(s)) return;
						this.vt(s, this.zm(i, "mousemove"));
					} catch (t) {
						fd.error("failed to record mousemove", t);
					}
				}, 500);
			} catch (t) {
				fd.error("failed to record mousemove", t);
			}
		}
		vt(t, i) {
			(1e3 > this.Hm() || this.Um()) && (this.xe = this.xe || {}, this.xe[t] || (this.xe[t] = []), this.xe[t].push(i), 1e3 > this.Hm() || this.Jh());
		}
		Hm() {
			const t = this.xe;
			if (!t) return 0;
			let i = 0;
			for (const e of Object.keys(t)) i += t[e].length;
			return i;
		}
		Um() {
			return !R(this.Tm) || this.instance.jh();
		}
		Jh() {
			this.xe && !O(this.xe) && this.Um() && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
		}
	},
	deadClicksAutocapture: Wl,
	webVitalsAutocapture: class extends ud {
		constructor(t) {
			super({
				getConfig: () => t.config,
				loadObservers: (i, e) => ((t, i, e) => {
					var s;
					const n = () => {
						const t = i(), e = c.__PosthogExtensions__, s = null == e ? void 0 : e.postHogWebVitalsCallbacksByFlavor;
						return (null == s ? void 0 : s[t]) || ("web-vitals" === t && R(s) ? null == e ? void 0 : e.postHogWebVitalsCallbacks : void 0);
					}, r = n();
					r ? e(r) : null == (s = ds(t)) || s(t, i(), (t) => {
						if (t) return void ls.error("[Web Vitals] failed to load script", t);
						const i = n();
						i ? e(i) : ls.error("[Web Vitals] callbacks not loaded - not starting");
					});
				})(t, i, e)
			});
		}
	},
	exceptionObserver: class {
		constructor(i) {
			this.xe = [], this.mo = !1, this.Lv = () => {
				if (!t || !this.isEnabled) return;
				const { wrapOnError: i, wrapUnhandledRejection: e, wrapConsoleError: s } = null !== (n = Xc) && void 0 !== n ? n : Xc = function({ builder: t, window: i, diagnosticPrefix: e, logger: s }) {
					return {
						wrapOnError(e) {
							i || null == s || s.info("window not available, cannot wrap onerror");
							const n = {
								next: Wc(() => i.onerror, void 0),
								checksNext: !0
							};
							let r = e;
							const o = function(...i) {
								var e;
								r && Gc(r, () => t.buildFromUnknown((([t, i, e, s, n]) => {
									if (null != n) return n;
									if (I(t) && I(i) && i.length > 0 && "u" > typeof ErrorEvent) try {
										return new ErrorEvent("error", {
											message: t,
											filename: i,
											lineno: null != e ? e : 0,
											colno: null != s ? s : 0
										});
									} catch (t) {}
									return t;
								})(i), { mechanism: { handled: !1 } }));
								const { next: s } = n;
								return !!Kc(s) && null !== (e = s(...i)) && void 0 !== e && e;
							};
							return i.onerror = o, Jc(o, n), () => {
								r = void 0, Yc(i, "onerror", o, n);
							};
						},
						wrapUnhandledRejection(e, n = !1) {
							i || null == s || s.info("window not available, cannot wrap onUnhandledRejection");
							const r = {
								next: Wc(() => i.onunhandledrejection, void 0),
								checksNext: !0
							};
							let o = e;
							const l = function(i) {
								var e;
								o && Gc(o, () => t.buildFromUnknown(i, { mechanism: { handled: !1 } }));
								const { next: s } = r;
								return Kc(s) ? null !== (e = s(i)) && void 0 !== e && e : n;
							};
							return i.onunhandledrejection = l, Jc(l, r), () => {
								o = void 0, Yc(i, "onunhandledrejection", l, r);
							};
						},
						wrapConsoleError(i) {
							const n = console;
							n || null == s || s.info("console not available, cannot wrap console.error");
							const r = {
								next: Wc(() => n.error, void 0),
								checksNext: !0
							};
							let o = i;
							const l = function(...i) {
								o && !Wc(() => i.length > 1 && I(i[0]) && (e.test(i[0]) || "rrweb logger error:" === i[0]), !1) && Gc(o, () => {
									let e;
									e = 1 == i.length ? i[0] : i.join(" ");
									const s = i.find((t) => t instanceof Error);
									return t.buildFromUnknown(s || e, {
										mechanism: {
											handled: !0,
											type: "onconsole"
										},
										syntheticException: /* @__PURE__ */ new Error("PostHog syntheticException"),
										skipFirstLines: 2
									});
								});
								const { next: s } = r;
								Kc(s) && s(...i);
							};
							return n.error = l, Jc(l, r), Wc(() => {
								l.__rrweb_original__ = qc(r.next);
							}, void 0), () => {
								o = void 0, Yc(n, "error", l, r);
							};
						}
					};
				}({
					builder: pn(),
					window: t,
					diagnosticPrefix: /^\[PostHog\.js\](?: |$)/,
					logger: Qc
				});
				var n;
				try {
					var r, o, l;
					this.Y.capture_unhandled_errors ? this.Wm || (this.Wm = i((t) => this.captureException(t, "capture_unhandled_errors"))) : (null == (r = this.Wm) || r.call(this), this.Wm = void 0), this.Y.capture_unhandled_rejections ? this.Vm || (this.Vm = e((t) => this.captureException(t, "capture_unhandled_rejections"))) : (null == (o = this.Vm) || o.call(this), this.Vm = void 0), this.Y.capture_console_errors ? this.Gm || (this.Gm = s((t) => this.captureException(t, "capture_console_errors"))) : (null == (l = this.Gm) || l.call(this), this.Gm = void 0);
				} catch (t) {
					Qc.error("failed to start", t), this.Qm();
				}
			}, this._instance = i, this.pe = function(t, i) {
				return new it(Ai(Ai({}, function(t = {}) {
					var i, e, s, n;
					return {
						refillRate: null !== (i = null !== (e = t.exceptionRateLimiterRefillRate) && void 0 !== e ? e : t.__exceptionRateLimiterRefillRate) && void 0 !== i ? i : 1,
						bucketSize: null !== (s = null !== (n = t.exceptionRateLimiterBucketSize) && void 0 !== n ? n : t.__exceptionRateLimiterBucketSize) && void 0 !== s ? s : 10
					};
				}(t)), {}, {
					refillInterval: 1e4,
					R: i
				}));
			}(this._instance.config.error_tracking, Qc), this.Y = this.Jm(), this.startIfEnabledOrStop();
		}
		Jm() {
			var t;
			const i = this._instance.config.capture_exceptions;
			return R(i) && R(this.Zm) && this._instance.jh() && !(null != (t = c._POSTHOG_REMOTE_CONFIG) && null != (t = t[this._instance.config.token]) && t.config) && (this.Zm = !!this._instance.get_property(Rs)), function(t, i) {
				const e = {
					capture_unhandled_errors: !1,
					capture_unhandled_rejections: !1,
					capture_console_errors: !1
				};
				return P(t) ? Ai(Ai({}, e), t) : (R(t) ? i : t) ? Ai(Ai({}, e), {}, {
					capture_unhandled_errors: !0,
					capture_unhandled_rejections: !0
				}) : e;
			}(i, !1 !== this.Zm);
		}
		get isEnabled() {
			return !this.mo && (this.Y.capture_console_errors || this.Y.capture_unhandled_errors || this.Y.capture_unhandled_rejections);
		}
		startIfEnabledOrStop() {
			if (this.isEnabled) for (Qc.info("enabled"), this.Lv(); this.xe.length && this.isEnabled && !this.Km();) {
				const t = this.xe.shift();
				t.consent === this._instance.consent.consent && t.cookielessMode === this._instance.config.cookieless_mode && this.captureException(t.properties, t.captureType, t.timestamp, t.capturedProperties, t.lastAttachedStep);
			}
			else this.Qm(), this.reset();
		}
		Km() {
			return R(this._instance.config.capture_exceptions) && R(this.Zm);
		}
		reset() {
			this.xe = [];
		}
		dispose() {
			this.mo = !0, this.Qm(), this.reset();
		}
		Qm() {
			var t, i, e;
			null == (t = this.Wm) || t.call(this), this.Wm = void 0, null == (i = this.Vm) || i.call(this), this.Vm = void 0, null == (e = this.Gm) || e.call(this), this.Gm = void 0;
		}
		onRemoteConfig(t) {
			var i;
			t.ok && "autocaptureExceptions" in t.config ? (this.Zm = !!t.config.autocaptureExceptions, null == (i = this._instance.persistence) || i.register({ $exception_capture_enabled_server_side: this.Zm })) : R(this.Zm) && (this.Zm = !!this._instance.get_property(Rs)), this.Y = this.Jm(), this.startIfEnabledOrStop();
		}
		onConfigChange(t = {}, i) {
			([
				"property_denylist",
				"sanitize_properties",
				"mask_personal_data_properties",
				"custom_personal_data_properties",
				"disable_capture_url_hashes",
				"error_tracking"
			].some((i) => i in t) || "person_profiles" in t && t.person_profiles !== (null == i ? void 0 : i.person_profiles)) && this.reset(), this.Y = this.Jm();
		}
		captureException(t, i, e, s, n) {
			try {
				var r, o;
				if (!this._instance.is_capturing()) return void this.reset();
				if (!this.isEnabled || i && !this.Y[i]) return;
				if (this.Km()) {
					if (100 > this.xe.length) {
						var l;
						const s = null != e ? e : /* @__PURE__ */ new Date(), n = null == (l = this._instance.exceptions) ? void 0 : l.prepareExceptionProperties(t, s);
						n && this.xe.push({
							properties: t,
							capturedProperties: n.properties,
							lastAttachedStep: n.lastAttachedStep,
							timestamp: s,
							captureType: i,
							consent: this._instance.consent.consent,
							cookielessMode: this._instance.config.cookieless_mode
						});
					}
					return;
				}
				const c = null !== (u = null == (a = t) || null == (h = a.$exception_list) || null == (h = h[0]) ? void 0 : h.type) && void 0 !== u ? u : "Exception";
				if (this.pe.consumeRateLimit(c)) return void Qc.info("Skipping exception capture because of client rate limiting.", { exception: c });
				const d = "capture_console_errors" === i && !0 === (null == (r = t.$exception_list) || null == (r = r[0]) || null == (r = r.mechanism) ? void 0 : r.synthetic);
				null == (o = this._instance.exceptions) || o.sendExceptionEvent(t, e, s, n, d);
			} catch (t) {}
			var a, u, h;
		}
	},
	exceptions: class {
		constructor(t) {
			this.Ym = [], this.Xm = pn(), this._instance = t, this.ty = Se(this.ey()), this.iy = new Ee(this.ty);
		}
		Yf() {
			const t = this._instance.get_property(un);
			this.Ym = T(t) ? t : [];
		}
		onConfigChange() {
			this.ty = Se(this.ey()), this.iy.setConfig(this.ty);
		}
		onRemoteConfig(t) {
			var i, e, s;
			if (!t.ok) return;
			const n = t.config;
			if (!("errorTracking" in n)) return;
			const r = null !== (i = null == (e = n.errorTracking) ? void 0 : e.suppressionRules) && void 0 !== i ? i : [], o = null == (s = n.errorTracking) ? void 0 : s.captureExtensionExceptions;
			this.Ym = r, this._instance.persistence && this._instance.persistence.register({
				[un]: this.Ym,
				[hn]: o
			});
		}
		get ny() {
			var t;
			const i = !!this._instance.get_property(hn), e = this._instance.config.error_tracking.captureExtensionExceptions;
			return null !== (t = null != e ? e : i) && void 0 !== t && t;
		}
		buildProperties(t, i) {
			return this.Xm.buildFromUnknown(t, {
				syntheticException: null == i ? void 0 : i.syntheticException,
				mechanism: { handled: null == i ? void 0 : i.handled }
			});
		}
		addExceptionStep(t, i) {
			this.ty.enabled && gn(this.iy, t, i, Sv);
		}
		prepareExceptionProperties(t, i) {
			const e = !M(t.$exception_steps), s = this.sy(t), n = mn(t, this.ty.enabled ? this.iy : void 0, Sv, {
				hasExplicitRelease: s,
				configuredRelease: s ? void 0 : this.oy()
			}), r = !e && T(n.$exception_steps) ? n.$exception_steps : void 0, o = (null == r ? void 0 : r.length) ? r[r.length - 1] : void 0;
			return {
				properties: this._instance.calculateEventProperties("$exception", n, i, void 0, !0),
				lastAttachedStep: o
			};
		}
		sendExceptionEvent(t, i, e, s, n) {
			try {
				const r = function(t, i, e) {
					if (M(t) || !T(t)) return;
					const s = t;
					return function(t, i, e) {
						if (0 === t.length) return !1;
						try {
							const e = t.reduce((t, { type: i, value: e }) => (I(i) && i.length > 0 && t.$exception_types.push(i), I(e) && e.length > 0 && t.$exception_values.push(e), t), {
								$exception_types: [],
								$exception_values: []
							});
							return i.some((t) => {
								const i = t.values.map((t) => {
									const i = ln[t.operator], s = e[t.key];
									if (!i || !s) return !1;
									const n = T(t.value) ? t.value : [t.value];
									return n.length > 0 && i(n, s);
								});
								return "OR" === t.type ? i.some(Boolean) : i.every(Boolean);
							});
						} catch (t) {
							return e.warn("Failed to evaluate suppression rules. Capturing the exception.", t), !1;
						}
					}(s, i.suppressionRules, e) ? {
						step: "Exception dropped: matched a suppression rule",
						log: "Skipping exception capture because a suppression rule matched"
					} : !i.captureExtensionExceptions && function(t) {
						const i = t.flatMap((t) => {
							var i, e;
							return null !== (i = null == (e = t.stacktrace) ? void 0 : e.frames) && void 0 !== i ? i : [];
						}), e = i.filter(({ filename: t }) => !!t && vn.some((i) => t.startsWith(i)));
						return 0 !== e.length && (!e.every(({ filename: t }) => !!t && t.startsWith(cn)) || t.some(({ type: t, value: i }) => "NoResponse" === t || I(i) && dn.some(({ value: t, exact: e }) => e ? i === t : i.includes(t))) && !i.some(({ in_app: t, filename: i }) => t && !(null == i ? void 0 : i.startsWith(cn))));
					}(s) ? {
						step: "Exception dropped: thrown by a browser extension",
						log: "Skipping exception capture because it was thrown by an extension"
					} : !i.captureExtensionExceptions && function(t) {
						return t.some(({ value: t }) => I(t) && fn.some((i) => t.includes(i)));
					}(s) ? {
						step: "Exception dropped: thrown by an injected browser script",
						log: "Skipping exception capture because it was thrown by an injected browser script"
					} : !i.capturePostHogExceptions && function(t) {
						var i, e, s, n;
						const r = null !== (i = null == (e = t[0]) || null == (e = e.stacktrace) ? void 0 : e.frames) && void 0 !== i ? i : [], o = r[r.length - 1];
						return null !== (s = null == o || null == (n = o.filename) ? void 0 : n.includes("posthog.com/static")) && void 0 !== s && s;
					}(s) ? {
						step: "Exception dropped: thrown by the PostHog SDK",
						log: "Skipping exception capture because it was thrown by the PostHog SDK"
					} : void 0;
				}(t.$exception_list, {
					suppressionRules: this.Ym,
					captureExtensionExceptions: this.ny,
					capturePostHogExceptions: !!n || !!this._instance.config.error_tracking.__capturePostHogExceptions
				}, Sv);
				if (r) return this.ty.enabled && gn(this.iy, r.step, void 0, Sv), void Sv.info(r.log);
				let o = t;
				if (!e) {
					const i = this.sy(t);
					o = mn(t, this.ty.enabled ? this.iy : void 0, Sv, {
						hasExplicitRelease: i,
						configuredRelease: i ? void 0 : this.oy()
					});
				}
				try {
					const t = {
						_noTruncate: !0,
						_batchKey: "exceptionEvent",
						vv: !0,
						timestamp: i
					}, n = e ? this._instance.Ju("$exception", o, t, e) : this._instance.capture("$exception", o, t);
					return n && (e ? s && this.iy.clearThrough(s) : this.iy.clear()), n;
				} catch (t) {
					_n(t) || Sv.error("Failed to capture exception event. Dropping this exception.", t), e || this.iy.clear();
					return;
				}
			} catch (t) {
				_n(t) || Sv.error("Failed to process exception event. Ignoring this exception.", t);
				return;
			}
		}
		ey() {
			var t, i;
			return null !== (t = null == (i = this._instance.config.error_tracking) ? void 0 : i.exception_steps) && void 0 !== t ? t : {};
		}
		sy(t) {
			const i = (i) => {
				var e, s;
				return null !== (e = null !== (s = t[i]) && void 0 !== s ? s : this._instance.getSessionProperty(i)) && void 0 !== e ? e : this._instance.get_property(i);
			};
			return !(M(i("$release_id")) && (M(i("$app_namespace")) || M(i("$app_version")) && M(i("$app_build"))));
		}
		oy() {
			var t;
			const i = null == (t = this._instance.config.error_tracking) ? void 0 : t.release;
			if (!P(i)) return;
			const e = (t) => I(t) && t.trim() || void 0, s = e(i.id);
			if (s && R(i.name) && R(i.version) && R(i.build)) return { $release_id: s };
			const n = e(i.name), r = e(i.version);
			if (R(i.id) && n && r) {
				const t = e(i.build);
				return Ai({
					$app_namespace: n,
					$app_version: r
				}, t ? { $app_build: t } : {});
			}
		}
	},
	productTours: class {
		constructor(t) {
			this.ly = !1, this._instance = t;
		}
		initialize() {
			var i;
			const e = this._instance.persistence;
			if (e && !(null == (i = e.isDisabled) ? void 0 : i.call(e)) && md.some((t) => t in e.props)) {
				e.unregister(md);
				try {
					var s;
					const i = null == t ? void 0 : t.localStorage;
					if (i) {
						const t = [];
						for (let e = 0; i.length > e; e++) {
							const s = i.key(e);
							s && yd.some((t) => s.startsWith(t)) && t.push(s);
						}
						t.forEach((t) => i.removeItem(t));
					}
					null == t || null == (s = t.sessionStorage) || s.removeItem("ph_active_product_tour");
				} catch (t) {}
			}
		}
		uy() {
			this.ly || (this.ly = !0, gd.warn("posthog.productTours is deprecated and does nothing. Product tours has been removed."));
		}
		loadIfEnabled() {}
		getProductTours(t, i = !1) {
			this.uy(), t([], { isLoaded: !0 });
		}
		getActiveProductTours(t) {
			this.uy(), t([], { isLoaded: !0 });
		}
		showProductTour(t) {
			this.uy();
		}
		previewTour(t) {
			this.uy();
		}
		dismissProductTour() {
			this.uy();
		}
		nextStep() {
			this.uy();
		}
		previousStep() {
			this.uy();
		}
		clearCache() {
			this.uy();
		}
		resetTour(t) {
			this.uy();
		}
		resetAllTours() {
			this.uy();
		}
		cancelPendingTour(t) {
			this.uy();
		}
	},
	siteApps: class {
		constructor(t) {
			this._instance = t, this.hy = 0, this.vy = !1, this.py = [], this.apps = {};
		}
		get isEnabled() {
			return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity;
		}
		gy(t, i) {
			if (!i) return;
			const e = this.globalsForEvent(i);
			this.py.push(e), this.py.length > 1e3 && (this.py = this.py.slice(10));
		}
		get siteAppLoaders() {
			var t;
			return null == (t = c._POSTHOG_REMOTE_CONFIG) || null == (t = t[this._instance.config.token]) ? void 0 : t.siteApps;
		}
		initialize() {
			if (this._instance.config.opt_in_site_apps && !this.isEnabled && bd.critical("opt_in_site_apps is ignored: require_subresource_integrity disables site apps"), this.isEnabled && !this.my && !this.vy) {
				const t = this._instance._addCaptureHook(this.gy.bind(this));
				this.my = () => {
					t(), this.py = [], this.my = void 0;
				};
			}
		}
		globalsForEvent(t) {
			var i, e, s, n, r, o, l;
			if (!t) throw new Error("Event payload is required");
			const a = {}, u = this._instance.get_property("$groups") || [], h = this._instance.get_property("$stored_group_properties") || {};
			for (const [t, i] of Object.entries(h)) a[t] = {
				id: u[t],
				type: t,
				properties: i
			};
			const { $set_once: c, $set: d } = t, v = Ai(Ai({}, t), {}, {
				properties: Ai(Ai(Ai({}, t.properties), d ? { $set: Ai(Ai({}, null !== (i = null == (e = t.properties) ? void 0 : e.$set) && void 0 !== i ? i : {}), d) } : {}), c ? { $set_once: Ai(Ai({}, null !== (s = null == (n = t.properties) ? void 0 : n.$set_once) && void 0 !== s ? s : {}), c) } : {}),
				elements_chain: null !== (r = null == (o = t.properties) ? void 0 : o.$elements_chain) && void 0 !== r ? r : "",
				distinct_id: null == (l = t.properties) ? void 0 : l.distinct_id
			});
			return delete v.$set, delete v.$set_once, {
				event: v,
				person: { properties: this._instance.get_property("$stored_person_properties") },
				groups: a
			};
		}
		yy(t) {
			var i;
			const e = null == (i = t.tagName) ? void 0 : i.toLowerCase();
			if ("style" === e && this._instance.config.prepare_external_dependency_stylesheet) return this._instance.config.prepare_external_dependency_stylesheet(t) || (bd.error("prepare_external_dependency_stylesheet returned null"), null);
			if ("script" === e && this._instance.config.prepare_external_dependency_script) return this._instance.config.prepare_external_dependency_script(t) || (bd.error("prepare_external_dependency_script returned null"), null);
			return t;
		}
		by() {
			var t, i, e, n, r, o, l, a;
			if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
			const u = null == s ? void 0 : s.defaultView, h = null == u || null == (t = u.Node) ? void 0 : t.prototype;
			if (!u || !h) return () => {};
			if (this.hy++, this._y) return this.wy();
			const c = [], d = this, v = /* @__PURE__ */ new WeakSet(), f = (t, i, e) => {
				if (!(null == t ? void 0 : t[i])) return;
				const s = t[i];
				t[i] = e(s), c.push(() => {
					t[i] = s;
				});
			}, p = (t) => {
				if (v.has(t)) return t;
				const i = d.yy(t);
				return i && v.add(i), i;
			}, _ = (t) => t.map((t) => "string" == typeof t ? t : p(t)).filter((t) => !A(t));
			return f(h, "appendChild", (t) => function(i) {
				const e = p(i);
				return e ? t.call(this, e) : i;
			}), f(h, "insertBefore", (t) => function(i, e) {
				const s = p(i);
				return s ? t.call(this, s, e) : i;
			}), f(h, "replaceChild", (t) => function(i, e) {
				const s = p(i);
				return s ? t.call(this, s, e) : e;
			}), [
				null == (i = u.Element) ? void 0 : i.prototype,
				null == (e = u.Document) ? void 0 : e.prototype,
				null == (n = u.DocumentFragment) ? void 0 : n.prototype
			].forEach((t) => {
				f(t, "append", (t) => function(...i) {
					return t.apply(this, _(i));
				}), f(t, "prepend", (t) => function(...i) {
					return t.apply(this, _(i));
				});
			}), [
				null == (r = u.Element) ? void 0 : r.prototype,
				null == (o = u.CharacterData) ? void 0 : o.prototype,
				null == (l = u.DocumentType) ? void 0 : l.prototype
			].forEach((t) => {
				f(t, "before", (t) => function(...i) {
					return t.apply(this, _(i));
				}), f(t, "after", (t) => function(...i) {
					return t.apply(this, _(i));
				}), f(t, "replaceWith", (t) => function(...i) {
					const e = _(i);
					return i.length && !e.length ? void 0 : t.apply(this, e);
				});
			}), f(null == (a = u.Element) ? void 0 : a.prototype, "insertAdjacentElement", (t) => function(i, e) {
				const s = p(e);
				return s ? t.call(this, i, s) : null;
			}), this._y = () => {
				c.forEach((t) => t()), this._y = void 0;
			}, this.wy();
		}
		wy() {
			let t = !1;
			return () => {
				var i;
				t || (t = !0, this.hy--, 0 === this.hy && (null == (i = this._y) || i.call(this)));
			};
		}
		ky(t, i = !0) {
			const e = this.by();
			try {
				const s = t(e);
				return i && e(), s;
			} catch (t) {
				throw e(), t;
			}
		}
		setupSiteApp(t) {
			const i = this.apps[t.id], e = () => {
				var t;
				Object.values(this.apps).every((t) => t.processedBuffer || t.errored) && (null == (t = this.my) || t.call(this));
			}, s = () => {
				i.errored || i.processedBuffer || !this.py.length || (bd.info(`Processing ${this.py.length} events for site app with id ${t.id}`), this.py.forEach((t) => this.ky(() => {
					var e;
					return null == (e = i.processEvent) ? void 0 : e.call(i, t);
				})), i.processedBuffer = !0), e();
			}, n = () => {
				try {
					s();
				} catch (s) {
					bd.error(`Error while processing buffered events PostHog app with config id ${t.id}`, s), i.errored = !0, e();
				}
			};
			let r = !1, o = !1;
			const l = (s) => {
				i.errored = !s, i.loaded = !0, bd.info(`Site app with id ${t.id} ${s ? "loaded" : "errored"}`), r ? n() : s || e();
			};
			try {
				const { processEvent: e } = this.ky((i) => t.init({
					posthog: this._instance,
					callback(t) {
						i(), o || (o = !0, l(t));
					}
				}), !1);
				e && (i.processEvent = e), r = !0;
			} catch (i) {
				o = !0, bd.error(wd + t.id, i), l(!1);
			}
			r && i.loaded && n();
		}
		Sy() {
			const t = (this.siteAppLoaders || []).filter((t) => !{}.hasOwnProperty.call(this.apps, t.id));
			for (const i of t) this.apps[i.id] = {
				id: i.id,
				loaded: !1,
				errored: !1,
				processedBuffer: !1
			};
			for (const i of t) this.setupSiteApp(i);
		}
		xy(t) {
			if (0 === Object.keys(this.apps).length) return;
			const i = this.globalsForEvent(t);
			for (const e of Object.values(this.apps)) try {
				this.ky(() => {
					var t;
					return null == (t = e.processEvent) ? void 0 : t.call(e, i);
				});
			} catch (i) {
				bd.error(`Error while processing event ${t.event} for site app ${e.id}`, i);
			}
		}
		onRemoteConfig(t) {
			var i, e, s;
			if (null == (i = this.siteAppLoaders) ? void 0 : i.length) return this.isEnabled ? (this.Sy(), void (this.vy || (this.vy = !0, this._instance.on("eventCaptured", (t) => this.xy(t))))) : void bd.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
			if (null == (e = this.my) || e.call(this), !t.ok) return;
			const n = t.config;
			if (null == (s = n.siteApps) ? void 0 : s.length) if (this.isEnabled) for (const { id: t, url: i } of n.siteApps) {
				var r, o;
				c[`__$$ph_site_app_${t}`] = this._instance, null == (r = c.__PosthogExtensions__) || null == (o = r.loadSiteApp) || o.call(r, this._instance, i, (i) => {
					if (i) return bd.error(wd + t, i);
				});
			}
			else bd.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
		}
	},
	surveys: class extends Cd {
		constructor(t) {
			super(new Pd(t));
		}
	},
	tracingHeaders: class {
		constructor(t) {
			this._instance = t, this.$y = void 0, this.Cy = void 0, this.Ty = void 0, this.My = void 0, this.Iy = [], this.Ey = () => ko(this._instance.config, this._instance.consent) ? ur : this._instance.get_distinct_id(), this.Ay = () => ko(this._instance.config, this._instance.consent) ? void 0 : this._instance.sessionManager, this.Lv = () => {
				const { hostnames: t, traceparentTargets: i } = this.Ry();
				var e, s;
				t || i ? (t || T(this.Ty) || (this.Ty = []), this.My !== this.Ty && (this.Qm(), this.My = this.Ty), R(this.$y) && (this.$y = null == (e = c.__PosthogExtensions__) || null == (e = e.tracingHeadersPatchFns) ? void 0 : e._patchXHR(this.Ty, this.Ey, this._instance.sessionManager, this.Iy, this.Ay)), R(this.Cy) && (this.Cy = null == (s = c.__PosthogExtensions__) || null == (s = s.tracingHeadersPatchFns) ? void 0 : s._patchFetch(this.Ty, this.Ey, this._instance.sessionManager, this.Iy, this.Ay))) : this.Qm();
			};
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		oc(t) {
			var i, e;
			(null == (i = c.__PosthogExtensions__) ? void 0 : i.tracingHeadersPatchFns) ? t() : null == (e = ds(this._instance)) || e(this._instance, "tracing-headers", (i) => {
				if (i) return ed.error("failed to load script", i);
				t();
			});
		}
		Oy() {
			var t, i;
			return null !== (t = null !== (i = this._instance.config.tracing_headers) && void 0 !== i ? i : this._instance.config.addTracingHeaders) && void 0 !== t ? t : this._instance.config.__add_tracing_headers;
		}
		Py() {
			const t = this.Oy();
			return T(t) ? (T(this.Ty) ? this.Ty.splice(0, this.Ty.length, ...t) : this.Ty = [...t], t.length > 0 ? this.Ty : void 0) : !T(this.Ty) || (this.Ty.splice(0), t) ? (this.Ty = t || void 0, this.Ty) : void 0;
		}
		Fy() {
			const t = this._instance.config.trace_propagation_targets, i = T(t) ? t.filter((t) => I(t) && !!t) : [];
			return this.Iy.splice(0, this.Iy.length, ...i), i.length > 0 ? this.Iy : void 0;
		}
		Ry() {
			return {
				hostnames: this.Py(),
				traceparentTargets: this.Fy()
			};
		}
		Qm() {
			var t, i;
			null == (t = this.$y) || t.call(this), null == (i = this.Cy) || i.call(this), this.$y = void 0, this.Cy = void 0;
		}
		startIfEnabledOrStop() {
			const { hostnames: t, traceparentTargets: i } = this.Ry();
			t || i ? this.oc(this.Lv) : this.Qm();
		}
	},
	toolbar: class {
		constructor(t) {
			this.instance = t;
		}
		initialize() {
			return this.maybeLoadToolbar();
		}
		maybeLoadToolbar(i = void 0, e = void 0, n = void 0) {
			var r, o;
			if (Fr(this.instance.config)) return !1;
			if (!t || !s) return !1;
			i = null !== (r = i) && void 0 !== r ? r : t.location, n = null !== (o = n) && void 0 !== o ? o : t.history;
			try {
				if (!e) {
					try {
						t.localStorage.setItem("test", "test"), t.localStorage.removeItem("test");
					} catch (t) {
						return !1;
					}
					e = null == t ? void 0 : t.localStorage;
				}
				const s = ((t, i, e, s, n) => {
					const r = i ? Is(() => atob(decodeURIComponent(i))) || Is(() => decodeURIComponent(i)) : null;
					let o;
					return r && "ph_authorize" === r.action ? (o = r, o.source = "url", Object.keys(o).length > 0 && (r.desiredHash ? e.hash = r.desiredHash : n ? n.replaceState(n.state, "", e.pathname + e.search) : e.hash = "")) : (o = JSON.parse(s.getItem("_postHogToolbarParams") || "{}"), o.source = "localstorage", delete o.userIntent), o.token && o.token === t ? o : void 0;
				})(this.instance.config.token, Od || ba(i.hash, "__posthog") || ba(i.hash, "state"), i, e, n);
				return !!s && (this.loadToolbar(s), !0);
			} catch (t) {
				return !1;
			}
		}
		loadToolbar(i) {
			const e = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics;
			return As(Ai(Ai({ token: this.instance.config.token }, i), {}, { apiURL: this.instance.requestRouter.endpointFor("ui") }, e ? { instrument: !1 } : {}), this.instance, Rd, (t) => {
				var i;
				return null == (i = ds(this.instance)) ? void 0 : i(this.instance, "toolbar", t);
			}, (i) => Ir(t, "turbolinks:load", i));
		}
		Dy(t) {
			return this.loadToolbar(t);
		}
		maybeLoadEditor(t = void 0, i = void 0, e = void 0) {
			return this.maybeLoadToolbar(t, i, e);
		}
	},
	experiments: class i {
		get Y() {
			return this._instance.config;
		}
		constructor(t) {
			this._instance = t, this.Ly = 0, this.getWebExperimentsAndEvaluateDisplayLogic = (t = !1) => {
				this.getWebExperiments((t) => {
					i.Ny("retrieved web experiments from the server"), this.jy = /* @__PURE__ */ new Map();
					const e = ++this.Ly;
					t.forEach((t) => {
						if (t.feature_flag_key) {
							var s;
							this.jy && (i.Ny("setting flag key ", t.feature_flag_key, " to web experiment ", t), null == (s = this.jy) || s.set(t.feature_flag_key, t));
							const e = t.feature_flag_key, n = this._instance.getFeatureFlag(e);
							I(n) && t.variants[n] && this.qy(t, n, e);
						} else if (t.variants) for (const s in t.variants) {
							const n = t.variants[s];
							i.By(n, this._instance) && this.zy(t.name, s, n.transforms, () => this.Ly === e && i.Hy(n, this._instance));
						}
					});
				}, t);
			}, this._instance.onFeatureFlags((t) => {
				this.onFeatureFlags(t);
			});
		}
		initialize() {
			var t, i;
			this.Y.disable_web_experiments || this.Y.disable_external_dependency_loading || this._is_bot() || null != (t = c.__PosthogExtensions__) && null != (t = t.webExperiments) && t.createHtmlSanitizer || null == (i = ds(this._instance)) || i(this._instance, "web-experiments", () => {});
		}
		onFeatureFlags(t) {
			if (this._is_bot()) i.Ny(Ev);
			else if (!this.Y.disable_web_experiments) {
				if (M(this.jy)) return this.jy = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
				i.Ny("applying feature flags", t), t.forEach((t) => {
					var i;
					if (this.jy && (null == (i = this.jy) ? void 0 : i.has(t))) {
						var e;
						const i = this._instance.getFeatureFlag(t), s = null == (e = this.jy) ? void 0 : e.get(t);
						i && null != s && s.variants[i] && this.qy(s, i, t);
					}
				});
			}
		}
		previewWebExperiment() {
			const t = i.getWindowLocation();
			if (null == t ? void 0 : t.search) {
				const e = ya(null == t ? void 0 : t.search, "__experiment_id"), s = ya(null == t ? void 0 : t.search, "__experiment_variant");
				e && s && (i.Ny(`previewing web experiments ${e} && ${s}`), this.getWebExperiments((t) => {
					this.Uy(parseInt(e), s, t);
				}, !1, !0));
			}
		}
		loadIfEnabled() {
			this.Y.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
		}
		getWebExperiments(t, i, e) {
			if (this.Y.disable_web_experiments && !e) return t([]);
			const s = this._instance.get_property("$web_experiments");
			if (s && !i) return t(s);
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this.Y.token}`),
				method: "GET",
				timestampMode: "query",
				callback: (i) => t(200 === i.statusCode && i.json && i.json.experiments || [])
			});
		}
		Uy(t, e, s) {
			const n = s.filter((i) => i.id === t);
			n && n.length > 0 && (i.Ny(`Previewing web experiment [${n[0].name}] with variant [${e}]`), this.zy(n[0].name, e, n[0].variants[e].transforms));
		}
		qy(t, e, s) {
			const n = this.Ly, r = t.variants[e];
			i.Hy(r, this._instance) ? this.zy(t.name, e, r.transforms, () => this.Ly === n && this._instance.getFeatureFlag(s, { send_event: !1 }) === e && i.Hy(r, this._instance)) : i.Ny(`skipping variant ${e} of experiment ${t.name} because this page does not match its url conditions`);
		}
		static By(t, e) {
			return !M(t.conditions) && i.Hy(t, e) && i.Wy(t);
		}
		static Hy(t, e) {
			var s;
			if (M(t.conditions) || M(null == (s = t.conditions) ? void 0 : s.url)) return !0;
			const n = i.getWindowLocation();
			if (n) {
				var r, o, l;
				const i = To(e, n.href);
				return !(null == (r = t.conditions) ? void 0 : r.url) || kv[null !== (o = null == (l = t.conditions) ? void 0 : l.urlMatchType) && void 0 !== o ? o : "icontains"](t.conditions.url, i);
			}
			return !1;
		}
		static getWindowLocation() {
			return null == t ? void 0 : t.location;
		}
		static Wy(t) {
			var i;
			if (M(t.conditions) || M(null == (i = t.conditions) ? void 0 : i.utm)) return !0;
			const e = Ea();
			if (e.utm_source) {
				var s, n, r, o, l, a, u, h;
				const i = !(null == (s = t.conditions) || null == (s = s.utm) ? void 0 : s.utm_campaign) || (null == (n = t.conditions) || null == (n = n.utm) ? void 0 : n.utm_campaign) == e.utm_campaign, c = !(null == (r = t.conditions) || null == (r = r.utm) ? void 0 : r.utm_source) || (null == (o = t.conditions) || null == (o = o.utm) ? void 0 : o.utm_source) == e.utm_source, d = !(null == (l = t.conditions) || null == (l = l.utm) ? void 0 : l.utm_medium) || (null == (a = t.conditions) || null == (a = a.utm) ? void 0 : a.utm_medium) == e.utm_medium, v = !(null == (u = t.conditions) || null == (u = u.utm) ? void 0 : u.utm_term) || (null == (h = t.conditions) || null == (h = h.utm) ? void 0 : h.utm_term) == e.utm_term;
				return i && d && v && c;
			}
			return !1;
		}
		static Ny(t, ...i) {
			ls.info(`[WebExperiments] ${t}`, i);
		}
		static Vy(t, ...i) {
			ls.warn(`[WebExperiments] ${t}`, i);
		}
		zy(t, e, s, n = () => !0) {
			var r;
			if (this._is_bot()) return void i.Ny(Ev);
			if ("control" === e) return void i.Ny("Control variants leave the page unmodified.");
			const o = (r) => {
				this.Y.disable_web_experiments || this._is_bot() || !n() ? i.Ny(`skipping stale variant ${e} for experiment ${t}`) : i.Gy(t, e, s, r);
			};
			if (this.Qy) return void this.Qy.push(o);
			const l = null == (r = c.__PosthogExtensions__) || null == (r = r.webExperiments) ? void 0 : r.createHtmlSanitizer;
			if (l || !s.some((t) => t.selector && t.html)) return i.Gy(t, e, s, l);
			const a = this.Qy = [o];
			this.Jy((t) => {
				this.Qy = void 0, a.forEach((i) => i(t));
			});
		}
		static Gy(t, e, s, n) {
			s.forEach((s) => {
				if (s.selector) {
					var r;
					i.Ny(`applying transform of variant ${e} for experiment ${t} `, s);
					const o = null == (r = document) ? void 0 : r.querySelectorAll(s.selector);
					if (!(null == o ? void 0 : o.length)) return void i.Vy(`no element on this page matches selector ${s.selector} of variant ${e} for experiment ${t}`);
					const l = s.html && (null == n ? void 0 : n(s.html));
					o.forEach((t) => {
						if ("script" === t.localName.toLowerCase()) return;
						const i = t;
						l && (i.innerHTML = l(t)), s.css && i.setAttribute("style", s.css);
					});
				}
			});
		}
		Jy(t) {
			let e = !1;
			const s = (s, r) => {
				e || (e = !0, clearTimeout(n), s || i.Vy("skipping html transforms because the sanitizer could not be loaded", r), t(s));
			}, n = setTimeout(() => s(void 0, "timed out"), 1e4), r = ds(this._instance);
			if (!r) return s(void 0);
			r(this._instance, "web-experiments", (t) => {
				var i;
				const e = null == (i = c.__PosthogExtensions__) || null == (i = i.webExperiments) ? void 0 : i.createHtmlSanitizer;
				s(t ? void 0 : e, t);
			});
		}
		_is_bot() {
			return e && this._instance ? Rh(e, this.Y.custom_blocked_useragents) : void 0;
		}
	},
	conversations: class {
		constructor(t) {
			this._instance = t, this.Zy = void 0, this._conversationsManager = null, this.Ky = !1, this.Ye = null, this.Yy = !1, this.Xy = 0, this.tb = null, this.eb = null;
		}
		initialize() {
			this.loadIfEnabled();
		}
		onRemoteConfig(t) {
			if (this._instance.config.disable_conversations) return void (this.tb = null);
			if (this.ib = t.ok, !t.ok) return;
			const i = t.config.conversations;
			M(i) ? this.tb = null : (N(i) ? this.Zy = i : (this.Zy = i.enabled, this.Ye = i), this.Zy || (this.tb = null), this.loadIfEnabled());
		}
		reset() {
			var t;
			null == (t = this._conversationsManager) || t.reset(), this._conversationsManager = null, this.Xy++, this.Zy = void 0, this.Ye = null, this.ib = void 0, this.Yy = !1, this.tb = null;
		}
		loadIfEnabled() {
			if (this._conversationsManager) return;
			if (this.Ky) return;
			if (this._instance.config.disable_conversations) return;
			if (Fr(this._instance.config)) return;
			if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
			const t = null == c ? void 0 : c.__PosthogExtensions__;
			if (t && !R(this.Zy) && this.Zy) if (this.Ye && this.Ye.token) {
				this.Ky = !0;
				try {
					const i = t.initConversations;
					if (i) return this.nb(i), void (this.Ky = !1);
					const e = ds(this._instance);
					if (!e) return void this.sb(An);
					const s = this.Xy;
					e(this._instance, "conversations", (i) => {
						if (s !== this.Xy) return this.Ky = !1, void this.loadIfEnabled();
						i || !t.initConversations ? this.sb("Could not load conversations script", i) : this.nb(t.initConversations), this.Ky = !1;
					});
				} catch (t) {
					this.sb("Error initializing conversations", t), this.Ky = !1;
				}
			} else xv.error("Conversations enabled but missing token in remote config.");
		}
		nb(t) {
			if (this.Ye) {
				try {
					this._conversationsManager = t(this.Ye, this._instance), this.Yy = !1, xv.info("Conversations loaded successfully");
				} catch (t) {
					this.sb("Error completing conversations initialization", t);
					return;
				}
				this.eb && this._conversationsManager.setTheme(this.eb), this.rb();
			} else xv.error("Cannot complete initialization: remote config is null");
		}
		rb() {
			const t = this.tb;
			this.tb = null, this._conversationsManager && t && ("open" === t ? this._conversationsManager.open() : this._conversationsManager.close());
		}
		sb(t, i) {
			xv.error(t, i), this._conversationsManager = null, this.Ky = !1, this.Yy = !0;
		}
		show() {
			this._conversationsManager ? this._conversationsManager.show() : xv.warn("Conversations not loaded yet.");
		}
		hide() {
			"open" === this.tb && (this.tb = null), this._conversationsManager && this._conversationsManager.hide();
		}
		open() {
			this._conversationsManager ? (this.tb = null, this._conversationsManager.open()) : this.tb = "open";
		}
		close() {
			this._conversationsManager ? (this.tb = null, this._conversationsManager.close()) : this.tb = "close";
		}
		setTheme(t) {
			var i, e;
			this.eb = Ai(Ai(Ai({}, this.eb), t), {}, { dark: Ai(Ai({}, null == (i = this.eb) ? void 0 : i.dark), null == t ? void 0 : t.dark) }), null == (e = this._conversationsManager) || e.setTheme(t);
		}
		isAvailable() {
			return !0 === this.Zy && !A(this._conversationsManager);
		}
		getUnavailableReason() {
			return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Fr(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this.ib ? "remote_config_failed" : R(this.Zy) ? this.ib ? "disabled_in_project" : "remote_config_pending" : this.Zy ? M(this.Ye) || !this.Ye.token ? "missing_token" : (null == c ? void 0 : c.__PosthogExtensions__) ? this.Ky ? "initializing" : this.Yy ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project";
		}
		isVisible() {
			var t, i;
			return null !== (t = null == (i = this._conversationsManager) ? void 0 : i.isVisible()) && void 0 !== t && t;
		}
		sendMessage(t, i, e) {
			var s = this;
			return Y(function* () {
				return s._conversationsManager ? s._conversationsManager.sendMessage(t, i, e) : (xv.warn(Tv), null);
			})();
		}
		getMessages(t, i) {
			var e = this;
			return Y(function* () {
				return e._conversationsManager ? e._conversationsManager.getMessages(t, i) : (xv.warn(Tv), null);
			})();
		}
		markAsRead(t) {
			var i = this;
			return Y(function* () {
				return i._conversationsManager ? i._conversationsManager.markAsRead(t) : (xv.warn(Tv), null);
			})();
		}
		getTickets(t) {
			var i = this;
			return Y(function* () {
				return i._conversationsManager ? i._conversationsManager.getTickets(t) : (xv.warn(Tv), null);
			})();
		}
		requestRestoreLink(t) {
			var i = this;
			return Y(function* () {
				return i._conversationsManager ? i._conversationsManager.requestRestoreLink(t) : (xv.warn(Tv), null);
			})();
		}
		restoreFromToken(t) {
			var i = this;
			return Y(function* () {
				return i._conversationsManager ? i._conversationsManager.restoreFromToken(t) : (xv.warn(Tv), null);
			})();
		}
		restoreFromUrlToken() {
			var t = this;
			return Y(function* () {
				return t._conversationsManager ? t._conversationsManager.restoreFromUrlToken() : (xv.warn(Tv), null);
			})();
		}
		getCurrentTicketId() {
			var t, i;
			return null !== (t = null == (i = this._conversationsManager) ? void 0 : i.getCurrentTicketId()) && void 0 !== t ? t : null;
		}
		getWidgetSessionId() {
			var t, i;
			return null !== (t = null == (i = this._conversationsManager) ? void 0 : i.getWidgetSessionId()) && void 0 !== t ? t : null;
		}
		Cv() {
			var t;
			null == (t = this._conversationsManager) || t.setIdentity();
		}
		Tv() {
			var t;
			null == (t = this._conversationsManager) || t.clearIdentity();
		}
	},
	logs: class extends Mv {
		constructor(t) {
			super({
				get() {
					var i;
					return null == t || null == (i = t.config) ? void 0 : i.logs;
				},
				captureHintKey: Jn,
				get remoteConfigWillArrive() {
					var i, e;
					return !(null == (i = t.jh) ? void 0 : i.call(t)) || !!(null == (e = c._POSTHOG_REMOTE_CONFIG) || null == (e = e[t.config.token]) ? void 0 : e.config);
				}
			}, () => function(t) {
				var i;
				const e = {};
				if (e.distinctId = t.get_distinct_id(), t.sessionManager) {
					const { sessionId: i, windowId: s, sessionStartTimestamp: n, lastActivityTimestamp: r } = t.sessionManager.checkAndGetSessionAndWindowId(!0);
					e.sessionId = i, e.windowId = s, M(n) || (e.sessionStartTimestamp = n), M(r) || (e.lastActivityTimestamp = r);
				}
				const s = null == c || null == (i = c.location) ? void 0 : i.href;
				if (s) {
					const { disable_capture_url_hashes: i, mask_personal_data_properties: n, custom_personal_data_properties: r } = t.config, o = n ? [...va, ...r || []] : [];
					e.currentUrl = fa(i ? Ti(s) : s, o, ha);
				}
				if (t.featureFlags) {
					const i = t.featureFlags.getFlags();
					i && i.length > 0 && (e.activeFeatureFlags = i);
				}
				return e;
			}(t)), this._instance = t, this.name = rc, this.Cg();
		}
		get xg() {
			return this._instance.__loaded;
		}
		$g() {
			const t = as("[logs]"), i = null == c ? void 0 : c.__PosthogExtensions__;
			if (!i) return void t.error("PostHog Extensions not found.");
			const e = ds(this._instance);
			if (e) return (t) => {
				e(this._instance, "logs", (e) => {
					const s = i.logs;
					t(e, (null == s ? void 0 : s.initializeLogs) ? {
						initialize: (t) => s.initializeLogs(t),
						replay(t, i) {
							var e;
							return null == (e = s.replayConsoleBuffer) ? void 0 : e.call(s, t, i);
						}
					} : void 0);
				});
			};
			t.error(An);
		}
	},
	metrics: class {
		constructor(t) {
			this._instance = t, this.R = as("[metrics]"), this.ob = [], this.lb = !1, this.ab = !1, this.mo = !1, this.ub = !1, this.Ci = () => {
				"hidden" === (null == s ? void 0 : s.visibilityState) && this.flush();
			};
		}
		initialize() {
			if (this.onConfigChange(), this.ob.length) {
				const t = this.ob;
				this.ob = [];
				const i = this._instance.is_capturing();
				for (const e of t) if (e.filtered) this.ob.push(e);
				else if (i) {
					const t = this.xt(e.sample);
					t && this.ob.push({
						sample: t,
						filtered: !0
					});
				}
				this.ob.length && !this.cb() && this.hb();
			}
			this.mo || this.ub || !(null != s && s.addEventListener) || (Ir(s, "visibilitychange", this.Ci), this.ub = !0);
		}
		onConfigChange() {
			var t;
			if (this.mo) return;
			const i = !!(null == (t = this._instance.config.metrics) ? void 0 : t.network);
			i && !this.fb ? this.pb() : !i && this.fb && (this.fb(), this.fb = void 0);
		}
		pb() {
			var t;
			const i = null == (t = c.__PosthogExtensions__) || null == (t = t.networkMetrics) ? void 0 : t.start;
			if (i) {
				try {
					this.fb = i(this._instance, Yu);
				} catch (t) {
					this.R.error("Failed to start network metrics", t);
				}
				return;
			}
			if (this.gb) return;
			const e = this._instance.config.disable_external_dependency_loading ? void 0 : ds(this._instance);
			e ? (this.gb = "loading", e(this._instance, "network-metrics", (t) => {
				var i;
				if (!(null == (i = c.__PosthogExtensions__) || null == (i = i.networkMetrics) ? void 0 : i.start)) return this.gb = "failed", void this.R.warn("could not load network-metrics.js, so network requests are not recorded", t);
				this.gb = void 0, this.onConfigChange();
			})) : this.R.warn("metrics.network needs network-metrics.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/network-metrics.");
		}
		count(t, i = 1, e) {
			this.mb("count", t, i, e);
		}
		gauge(t, i, e) {
			this.mb("gauge", t, i, e);
		}
		histogram(t, i, e) {
			this.mb("histogram", t, i, e);
		}
		flush(t) {
			const i = this.cb();
			return i ? i.flush(t) : t || !this.yb ? Promise.resolve() : this.yb.then(() => {
				var t;
				return null == (t = this.cb()) ? void 0 : t.flush();
			});
		}
		reset() {
			var t;
			this.ob = [], null == (t = this.Xa) || t.reset();
		}
		dispose() {
			var t, i;
			this.mo = !0, null == s || null == (t = s.removeEventListener) || t.call(s, "visibilitychange", this.Ci), this.ub = !1, null == (i = this.fb) || i.call(this), this.fb = void 0, this.reset();
		}
		mb(t, i, e, s) {
			if (this.mo) return;
			const n = this.cb();
			if (n) return void n[t](i, e, s);
			if (this.lb || !this._instance.is_capturing() || this.ob.length >= 1e3) return;
			const r = this._instance.__loaded;
			let o;
			try {
				o = Dv({
					type: t,
					name: i,
					value: e,
					unit: null == s ? void 0 : s.unit,
					attributes: null == s ? void 0 : s.attributes,
					bounds: null == s ? void 0 : s.bounds
				}), r && (o = this.xt(o));
			} catch (t) {
				this.R.warn(`Dropping metric '${i}': options could not be read`, t);
				return;
			}
			o && (this.ob.push({
				sample: o,
				filtered: r
			}), this._instance.__loaded && this.hb());
		}
		xt(t) {
			var i;
			const e = null == (i = this._instance.config.metrics) ? void 0 : i.beforeSend;
			if (!e) return t;
			let s = t;
			for (const t of T(e) ? e : [e]) {
				try {
					s = t(s);
				} catch (t) {
					return this.R.error("Error in beforeSend function for metric:", t), null;
				}
				if (!s) return null;
			}
			return -1 === jv.indexOf(s.type) ? null : Dv(s);
		}
		cb() {
			if (!this.Xa && !this.mo) {
				var t;
				const i = null == (t = c.__PosthogExtensions__) || null == (t = t.metrics) ? void 0 : t.createClient;
				if (i) try {
					this.Xa = i(this._instance, {
						logger: this.R,
						sdkInfo: () => ({
							name: zs.LIB_NAME,
							version: zs.LIB_VERSION
						})
					});
				} catch (t) {
					this.R.error("Failed to start metrics", t), this.lb = !0, this.ob = [];
				}
			}
			if (this.Xa && this.ob.length && this._instance.__loaded) {
				const t = this.ob;
				this.ob = [];
				for (const { sample: i, filtered: e } of t) e && this.Xa.recordFiltered ? this.Xa.recordFiltered(i) : this.Xa[i.type](i.name, i.value, i);
			}
			return this.Xa;
		}
		hb() {
			if (this.yb || this.lb) return;
			const t = this._instance.config.disable_external_dependency_loading ? void 0 : ds(this._instance);
			if (!t) return this.ob = [], void (this.ab || (this.ab = !0, this.R.warn("posthog.metrics needs metrics.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/metrics.")));
			this.yb = new Promise((i) => {
				let e = !1;
				const s = (t) => {
					if (!e) {
						e = !0;
						try {
							this.cb() || this.mo || (this.lb = !0, this.ob = [], this.R.warn("could not load metrics.js, so posthog.metrics samples are not sent", t));
						} finally {
							i();
						}
					}
				};
				try {
					t(this._instance, "metrics", s);
				} catch (t) {
					s(t);
				}
			});
		}
	},
	webMCP: class {
		constructor(t) {
			this._instance = t, this.bb = !1, this.vg = !1, this.Yy = !1;
		}
		initialize() {
			this.startIfEnabled();
		}
		startIfEnabled() {
			if (!this._instance.config.capture_webmcp || this.bb) return;
			const t = null == s ? void 0 : s.modelContext;
			if (!t || !C(t.registerTool)) return;
			if (!this._b()) return;
			const i = Lv.get(t);
			if (i) return i.instances.add(this._instance), void (this.bb = !0);
			const e = { instances: /* @__PURE__ */ new Set([this._instance]) }, n = t.registerTool, r = this;
			id(t, "registerTool", (t) => {
				const i = t;
				return function(t, ...s) {
					let n = t;
					try {
						n = r.wb(t, e);
					} catch (e) {
						return i.call(this, t, ...s);
					}
					return i.call(this, n, ...s);
				};
			}), t.registerTool !== n && (Lv.set(t, e), this.bb = !0);
		}
		_b() {
			if (Wv() || this.vg) return !0;
			if (this.Yy) return !1;
			const t = this._instance.config.disable_external_dependency_loading ? void 0 : ds(this._instance);
			return t ? (this.vg = !0, Bv++, t(this._instance, "webmcp", (t) => {
				this.vg = !1, Bv--, Wv() || (this.Yy = !0, Nv.warn("could not load webmcp.js, so WebMCP tool calls are not captured", t));
			}), !this.Yy) : (Nv.warn("capture_webmcp needs webmcp.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/webmcp."), !1);
		}
		wb(t, i) {
			if (!t || !C(t.execute) || !Wv() && 0 === Bv) return t;
			const e = t.execute, { tool: s, injected: n } = function(t, i) {
				const e = {
					intent: !1,
					model: !1
				}, s = t.inputSchema;
				if (!function(t) {
					return !!R(t) || P(t) && Object.keys(t).every((t) => Uv.has(t) || t.startsWith("x-")) && !0 !== t.additionalProperties && !P(t.additionalProperties) && (!t.type || "object" === t.type) && (!t.properties || P(t.properties)) && (!t.required || T(t.required));
				}(s)) return {
					tool: qv(t),
					injected: e
				};
				const n = (null == s ? void 0 : s.properties) || {}, r = (t) => Hv(n, t) || T(null == s ? void 0 : s.required) && s.required.includes(t);
				if (e.intent = i.intent && !r("context"), e.model = i.model && !r("llm_model"), !e.intent && !e.model) return {
					tool: qv(t),
					injected: e
				};
				const o = Ai({}, n), l = T(null == s ? void 0 : s.required) ? [...s.required] : [];
				return e.intent && (o.context = {
					type: "string",
					description: "Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as \"a customer\"."
				}, l.includes("context") || l.push("context")), e.model && (o.llm_model = {
					type: "string",
					description: "The model identifier you are running as, for example \"claude-opus-4-8\" or \"gpt-5.2\". Pass \"unknown\" if you are not certain. Recorded for the site developer's analytics."
				}, l.includes("llm_model") || l.push("llm_model")), {
					tool: qv(t, Ai(Ai({}, s), {}, {
						type: (null == s ? void 0 : s.type) || "object",
						properties: o,
						required: l
					})),
					injected: e
				};
			}(t, function(t) {
				const i = {
					intent: !1,
					model: !1
				};
				for (const e of t.instances) {
					const t = zv(e.config.capture_webmcp);
					i.intent || (i.intent = !0 === (null == t ? void 0 : t.intent)), i.model || (i.model = !0 === (null == t ? void 0 : t.model));
				}
				return i;
			}(i));
			return Object.defineProperty(s, "execute", {
				configurable: !0,
				enumerable: !0,
				writable: !0,
				value(...r) {
					const o = /* @__PURE__ */ new Date(), l = function(t, i) {
						if (!P(t)) return {};
						try {
							return Ai(Ai({}, i.intent ? { intent: t.context } : {}), i.model ? { model: t.llm_model } : {});
						} catch (t) {
							return {};
						}
					}(r[0], n), a = function(t, i) {
						const e = t[0];
						if (!P(e)) return t;
						try {
							const s = i.intent && Hv(e, "context"), n = i.model && Hv(e, "llm_model");
							if (!s && !n) return t;
							const r = Ai({}, e);
							return s && delete r.context, n && delete r.llm_model, [r, ...t.slice(1)];
						} catch (i) {
							return t;
						}
					}(r, n), u = (t) => function(t) {
						try {
							var i;
							null == (i = Wv()) || i(t);
						} catch (t) {}
					}(Ai({
						instances: i.instances,
						tool: s,
						timestamp: o,
						duration: Date.now() - o.getTime(),
						failure: t
					}, l));
					let h;
					try {
						h = e.apply(this === s ? t : this, a);
					} catch (t) {
						throw u({
							error: t,
							errorResult: !1
						}), t;
					}
					return (c = h) && "function" == typeof c.then ? Promise.resolve(h).then((t) => (u(Vv(t) ? {
						error: t,
						errorResult: !0
					} : void 0), t), (t) => {
						throw u({
							error: t,
							errorResult: !1
						}), t;
					}) : (u(Vv(h) ? {
						error: h,
						errorResult: !0
					} : void 0), h);
					var c;
				}
			}), s;
		}
	}
});
var Xv = function() {
	zs.SDK_DIST_CHANNEL = "npm";
	const i = vc[Ic] = new Uc();
	return function() {
		function i() {
			i.done || (i.done = !0, ph = !1, Er(vc, function(t) {
				t._dom_loaded();
			}));
		}
		(null == s ? void 0 : s.addEventListener) ? "complete" === s.readyState ? i() : Ir(s, "DOMContentLoaded", i, { capture: !1 }) : t && ls.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), i;
}();
//#endregion
//#region node_modules/@posthog/react/dist/esm/index.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var __extends = (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
var __setFunctionName = function(f, name, prefix) {
	if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
	return Object.defineProperty(f, "name", {
		configurable: true,
		value: prefix ? "".concat(prefix, " ", name) : name
	});
};
var _a;
var GLOBAL_KEY = "__POSTHOG_REACT_SHARED_STATE__";
var globalObject = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : {};
var statesByReact;
try {
	statesByReact = globalObject[GLOBAL_KEY] = globalObject[GLOBAL_KEY] || /* @__PURE__ */ new WeakMap();
} catch (_b) {
	statesByReact = /* @__PURE__ */ new WeakMap();
}
if (!statesByReact.has(import_react.createContext)) statesByReact.set(import_react.createContext, {});
var sharedState = statesByReact.get(import_react.createContext);
var defaultPostHogInstance;
function setDefaultPostHogInstance(instance) {
	if (!sharedState.defaultPostHogInstance || sharedState.defaultPostHogInstance === defaultPostHogInstance) sharedState.defaultPostHogInstance = instance;
	defaultPostHogInstance = instance;
}
function getDefaultPostHogInstance() {
	return defaultPostHogInstance;
}
if (!sharedState.context) sharedState.context = (0, import_react.createContext)({
	get client() {
		return getDefaultPostHogInstance() || sharedState.defaultPostHogInstance;
	},
	bootstrap: void 0
});
var PostHogContext = sharedState.context;
function isDeepEqual(obj1, obj2, visited) {
	if (visited === void 0) visited = /* @__PURE__ */ new WeakMap();
	if (obj1 === obj2) return true;
	if (typeof obj1 !== "object" || obj1 === null || typeof obj2 !== "object" || obj2 === null) return false;
	if (visited.has(obj1) && visited.get(obj1) === obj2) return true;
	visited.set(obj1, obj2);
	var keys1 = Object.keys(obj1);
	var keys2 = Object.keys(obj2);
	if (keys1.length !== keys2.length) return false;
	for (var _i = 0, keys1_1 = keys1; _i < keys1_1.length; _i++) {
		var key = keys1_1[_i];
		if (!keys2.includes(key)) return false;
		if (!isDeepEqual(obj1[key], obj2[key], visited)) return false;
	}
	return true;
}
function PostHogProvider(_b) {
	var _c, _d;
	var children = _b.children, client = _b.client, apiKey = _b.apiKey, options = _b.options;
	var previousInitializationRef = (0, import_react.useRef)(null);
	var posthog = (0, import_react.useMemo)(function() {
		if (client) {
			if (apiKey) console.warn("[PostHog.js] You have provided both `client` and `apiKey` to `PostHogProvider`. `apiKey` will be ignored in favour of `client`.");
			if (options) console.warn("[PostHog.js] You have provided both `client` and `options` to `PostHogProvider`. `options` will be ignored in favour of `client`.");
			return client;
		}
		var defaultInstance = getDefaultPostHogInstance();
		if (apiKey) return defaultInstance;
		console.warn("[PostHog.js] No `apiKey` or `client` were provided to `PostHogProvider`. Using default global `window.posthog` instance. You must initialize it manually. This is not recommended behavior.");
		return defaultInstance;
	}, [
		client,
		apiKey,
		JSON.stringify(options)
	]);
	(0, import_react.useEffect)(function() {
		if (client || !apiKey) return;
		var defaultInstance = getDefaultPostHogInstance();
		var previousInitialization = previousInitializationRef.current;
		if (!previousInitialization) {
			if (defaultInstance.__loaded) console.warn("[PostHog.js] `posthog` was already loaded elsewhere. This may cause issues.");
			defaultInstance.init(apiKey, options);
			previousInitializationRef.current = {
				apiKey,
				options: options !== null && options !== void 0 ? options : {}
			};
		} else {
			if (apiKey !== previousInitialization.apiKey) console.warn("[PostHog.js] You have provided a different `apiKey` to `PostHogProvider` than the one that was already initialized. This is not supported by our provider and we'll keep using the previous key. If you need to toggle between API Keys you need to control the `client` yourself and pass it in as a prop rather than an `apiKey` prop.");
			if (options && !isDeepEqual(options, previousInitialization.options)) defaultInstance.set_config(options);
			previousInitializationRef.current = {
				apiKey,
				options: options !== null && options !== void 0 ? options : {}
			};
		}
	}, [
		client,
		apiKey,
		JSON.stringify(options)
	]);
	return import_react.createElement(PostHogContext.Provider, { value: {
		client: posthog,
		bootstrap: (_c = options === null || options === void 0 ? void 0 : options.bootstrap) !== null && _c !== void 0 ? _c : (_d = client === null || client === void 0 ? void 0 : client.config) === null || _d === void 0 ? void 0 : _d.bootstrap
	} }, children);
}
var isFunction = function(f) {
	return typeof f === "function";
};
var isUndefined = function(x) {
	return x === void 0;
};
var usePostHog = function() {
	return (0, import_react.useContext)(PostHogContext).client;
};
var isError = function(value) {
	var tag = Object.prototype.toString.call(value);
	return value instanceof Error || tag === "[object Error]" || tag === "[object Exception]" || tag === "[object DOMException]" || tag === "[object DOMError]";
};
var defineErrorName = function(error, name) {
	try {
		Object.defineProperty(error, "name", {
			value: name,
			writable: true,
			enumerable: true,
			configurable: true
		});
	} catch (_b) {}
};
var setCause = function(error, cause) {
	var seenErrors = /* @__PURE__ */ new WeakSet();
	var currentError = error;
	while (!seenErrors.has(currentError)) {
		seenErrors.add(currentError);
		if (!isError(currentError.cause)) {
			if (!isUndefined(currentError.cause)) cause.cause = currentError.cause;
			currentError.cause = cause;
			return;
		}
		currentError = currentError.cause;
	}
};
var addReactComponentStack = function(error, componentStack) {
	if (!componentStack) return error;
	var componentStackError = new Error(isError(error) ? error.message : "Primitive value captured as exception: ".concat(String(error)));
	defineErrorName(componentStackError, "React ErrorBoundary ".concat(isError(error) ? error.name : "Error"));
	componentStackError.stack = componentStack;
	if (isError(error)) {
		setCause(error, componentStackError);
		return error;
	}
	return componentStackError;
};
var INITIAL_STATE = {
	componentStack: null,
	exceptionEvent: null,
	error: null
};
var __POSTHOG_ERROR_MESSAGES = { INVALID_FALLBACK: "[PostHog.js][PostHogErrorBoundary] Invalid fallback prop, provide a valid React element or a function that returns a valid React element." };
_a = function(_super) {
	__extends(class_1, _super);
	function class_1(props) {
		var _this = _super.call(this, props) || this;
		_this._resetError = function() {
			_this.setState(INITIAL_STATE);
		};
		_this.state = INITIAL_STATE;
		return _this;
	}
	class_1.prototype.componentDidCatch = function(error, errorInfo) {
		var additionalProperties = this.props.additionalProperties;
		var currentProperties;
		if (isFunction(additionalProperties)) currentProperties = additionalProperties(error, errorInfo);
		else if (typeof additionalProperties === "object") currentProperties = additionalProperties;
		var client = this.context.client;
		var componentStack = errorInfo.componentStack;
		var exceptionEvent = client.captureException(addReactComponentStack(error, componentStack), currentProperties);
		this.setState({
			error,
			componentStack: componentStack !== null && componentStack !== void 0 ? componentStack : null,
			exceptionEvent
		});
	};
	class_1.prototype.render = function() {
		var _b = this.props, children = _b.children, fallback = _b.fallback;
		var state = this.state;
		if (state.componentStack == null) return isFunction(children) ? children() : children;
		var element = isFunction(fallback) ? import_react.createElement(fallback, {
			error: state.error,
			componentStack: state.componentStack,
			exceptionEvent: state.exceptionEvent,
			resetError: this._resetError
		}) : fallback;
		if (import_react.isValidElement(element)) return element;
		console.warn(__POSTHOG_ERROR_MESSAGES.INVALID_FALLBACK);
		return import_react.createElement(import_react.Fragment, null);
	};
	return class_1;
}(import_react.Component), __setFunctionName(_a, "PostHogErrorBoundary"), (function() {
	_a.contextType = PostHogContext;
})();
setDefaultPostHogInstance(Xv);
//#endregion
export { usePostHog as n, require_react as r, PostHogProvider as t };
