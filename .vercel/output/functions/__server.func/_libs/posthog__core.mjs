//#region node_modules/@posthog/core/dist/types.mjs
var types_PostHogPersistedProperty = /*#__PURE__*/ function(PostHogPersistedProperty) {
	PostHogPersistedProperty["AnonymousId"] = "anonymous_id";
	PostHogPersistedProperty["DistinctId"] = "distinct_id";
	PostHogPersistedProperty["Props"] = "props";
	PostHogPersistedProperty["EnablePersonProcessing"] = "enable_person_processing";
	PostHogPersistedProperty["PersonMode"] = "person_mode";
	PostHogPersistedProperty["FeatureFlagDetails"] = "feature_flag_details";
	PostHogPersistedProperty["FeatureFlags"] = "feature_flags";
	PostHogPersistedProperty["FeatureFlagPayloads"] = "feature_flag_payloads";
	PostHogPersistedProperty["BootstrapFeatureFlagDetails"] = "bootstrap_feature_flag_details";
	PostHogPersistedProperty["BootstrapFeatureFlags"] = "bootstrap_feature_flags";
	PostHogPersistedProperty["BootstrapFeatureFlagPayloads"] = "bootstrap_feature_flag_payloads";
	PostHogPersistedProperty["OverrideFeatureFlags"] = "override_feature_flags";
	PostHogPersistedProperty["Queue"] = "queue";
	PostHogPersistedProperty["AiQueue"] = "ai_queue";
	PostHogPersistedProperty["AiCaptureQueue"] = "ai_capture_queue";
	PostHogPersistedProperty["LogsQueue"] = "logs_queue";
	PostHogPersistedProperty["OptedOut"] = "opted_out";
	PostHogPersistedProperty["SessionId"] = "session_id";
	PostHogPersistedProperty["SessionStartTimestamp"] = "session_start_timestamp";
	PostHogPersistedProperty["SessionLastTimestamp"] = "session_timestamp";
	PostHogPersistedProperty["PersonProperties"] = "person_properties";
	PostHogPersistedProperty["GroupProperties"] = "group_properties";
	PostHogPersistedProperty["InstalledAppBuild"] = "installed_app_build";
	PostHogPersistedProperty["InstalledAppVersion"] = "installed_app_version";
	PostHogPersistedProperty["SessionReplay"] = "session_replay";
	PostHogPersistedProperty["PushRegistered"] = "push_registered";
	PostHogPersistedProperty["SessionReplayEventTriggerActivatedSession"] = "session_replay_event_trigger_activated_session";
	PostHogPersistedProperty["SessionReplayTriggerGroupsActivation"] = "session_replay_trigger_groups_activation";
	PostHogPersistedProperty["SurveyLastSeenDate"] = "survey_last_seen_date";
	PostHogPersistedProperty["SurveysInProgress"] = "surveys_in_progress";
	PostHogPersistedProperty["SurveysSeen"] = "surveys_seen";
	PostHogPersistedProperty["Surveys"] = "surveys";
	PostHogPersistedProperty["RemoteConfig"] = "remote_config";
	PostHogPersistedProperty["FlagsEndpointWasHit"] = "flags_endpoint_was_hit";
	PostHogPersistedProperty["DeviceId"] = "device_id";
	return PostHogPersistedProperty;
}({});
//#endregion
//#region node_modules/@posthog/core/dist/utils/string-utils.mjs
function includes(str, needle) {
	return -1 !== str.indexOf(needle);
}
function safeJsonStringify(value) {
	const ancestors = [];
	return JSON.stringify(value, function(_key, replacementValue) {
		if ("bigint" == typeof replacementValue) return replacementValue.toString();
		if ("function" == typeof replacementValue || "symbol" == typeof replacementValue) return;
		if (replacementValue instanceof Error) return {
			name: replacementValue.name,
			message: replacementValue.message,
			stack: replacementValue.stack
		};
		if (replacementValue && "object" == typeof replacementValue) {
			while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) ancestors.pop();
			if (ancestors.includes(replacementValue)) return "[Circular]";
			ancestors.push(replacementValue);
		}
		return replacementValue;
	}) ?? "null";
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/type-utils.mjs
var nativeIsArray = Array.isArray;
var ObjProto = Object.prototype;
var type_utils_hasOwnProperty = ObjProto.hasOwnProperty;
var type_utils_toString = ObjProto.toString;
var isArray = nativeIsArray || function(obj) {
	return "[object Array]" === type_utils_toString.call(obj);
};
var isObject = (x) => x === Object(x) && !isArray(x);
var isUndefined = (x) => void 0 === x;
var isString = (x) => "[object String]" == type_utils_toString.call(x);
var isEmptyString = (x) => isString(x) && 0 === x.trim().length;
var isNull = (x) => null === x;
var isNullish = (x) => isUndefined(x) || isNull(x);
var isNumber = (x) => "[object Number]" == type_utils_toString.call(x) && x === x;
var isBoolean = (x) => "[object Boolean]" === type_utils_toString.call(x);
function isPrimitive(value) {
	return null === value || "object" != typeof value;
}
function isBuiltin(candidate, className) {
	return Object.prototype.toString.call(candidate) === `[object ${className}]`;
}
function isError(candidate) {
	switch (Object.prototype.toString.call(candidate)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object DOMError]":
		case "[object WebAssembly.Exception]": return true;
		default: return isInstanceOf(candidate, Error);
	}
}
function isEvent(candidate) {
	return "u" > typeof Event && isInstanceOf(candidate, Event);
}
function isPlainObject(candidate) {
	return isBuiltin(candidate, "Object");
}
function isInstanceOf(candidate, base) {
	try {
		return candidate instanceof base;
	} catch {
		return false;
	}
}
var yesLikeValues = [
	true,
	"true",
	1,
	"1",
	"yes"
];
var isYesLike = (val) => includes(yesLikeValues, val);
var noLikeValues = [
	false,
	"false",
	0,
	"0",
	"no"
];
var isNoLike = (val) => includes(noLikeValues, val);
//#endregion
//#region node_modules/@posthog/core/dist/utils/bot-detection.mjs
var DEFAULT_BLOCKED_UA_STRS = [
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
var UA_CACHE = /* @__PURE__ */ new Map();
var MAX_CACHE_ENTRIES = 256;
function buildCacheKey(ua, custom) {
	let customEncoded = "";
	for (let i = 0; i < custom.length; i++) {
		const c = custom[i];
		customEncoded += c.length + ":" + c;
	}
	return ua.length + ":" + ua + "|" + custom.length + ":" + customEncoded;
}
var isBlockedUA = function(ua, customBlockedUserAgents = []) {
	if (!ua) return false;
	const key = buildCacheKey(ua, customBlockedUserAgents);
	const cached = UA_CACHE.get(key);
	if (void 0 !== cached) return cached;
	const uaLower = ua.toLowerCase();
	const result = DEFAULT_BLOCKED_UA_STRS.concat(customBlockedUserAgents).some((blockedUA) => -1 !== uaLower.indexOf(blockedUA.toLowerCase()));
	if (UA_CACHE.size >= MAX_CACHE_ENTRIES) UA_CACHE.clear();
	UA_CACHE.set(key, result);
	return result;
};
//#endregion
//#region node_modules/@posthog/core/dist/utils/number-utils.mjs
function clampToRange(value, min, max, logger, fallbackValue) {
	if (min > max) {
		logger.warn("min cannot be greater than max.");
		min = max;
	}
	if (isNumber(value)) if (value > max) {
		logger.warn(" cannot be  greater than max: " + max + ". Using max value instead.");
		return max;
	} else {
		if (!(value < min)) return value;
		logger.warn(" cannot be less than min: " + min + ". Using min value instead.");
		return min;
	}
	logger.warn(" must be a number. using max or fallback. max: " + max + ", fallback: " + fallbackValue);
	return clampToRange(fallbackValue ?? max, min, max, logger);
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/bucketed-rate-limiter.mjs
var ONE_DAY_IN_MS = 864e5;
function resolveExceptionRateLimiterConfig(config = {}) {
	return {
		refillRate: config.exceptionRateLimiterRefillRate ?? config.__exceptionRateLimiterRefillRate ?? 1,
		bucketSize: config.exceptionRateLimiterBucketSize ?? config.__exceptionRateLimiterBucketSize ?? 10
	};
}
var BucketedRateLimiter = class {
	constructor(options) {
		this._buckets = /* @__PURE__ */ new Map();
		this._lastRemoval = -1 / 0;
		this._onBucketRateLimited = options._onBucketRateLimited;
		this._bucketSize = clampToRange(options.bucketSize, 0, 100, options._logger);
		this._refillRate = clampToRange(options.refillRate, 0, this._bucketSize, options._logger);
		this._refillInterval = clampToRange(options.refillInterval, 0, ONE_DAY_IN_MS, options._logger);
		this._maxBuckets = options.maxBuckets ?? 1 / 0;
	}
	_applyRefill(bucket, now) {
		if (now < bucket.lastAccess) bucket.lastAccess = now;
		const elapsedMs = now - bucket.lastAccess;
		const refillIntervals = Math.floor(elapsedMs / this._refillInterval);
		if (refillIntervals > 0) {
			const tokensToAdd = refillIntervals * this._refillRate;
			bucket.tokens = Math.min(bucket.tokens + tokensToAdd, this._bucketSize);
			bucket.lastAccess = bucket.lastAccess + refillIntervals * this._refillInterval;
		}
	}
	_removeRefilledBuckets(now) {
		if (now >= this._lastRemoval && now - this._lastRemoval < this._refillInterval) return;
		this._lastRemoval = now;
		for (const [key, bucket] of this._buckets) {
			this._applyRefill(bucket, now);
			if (bucket.tokens === this._bucketSize) this._buckets.delete(key);
		}
	}
	_getBucket(key, now) {
		let bucket = this._buckets.get(key);
		if (!bucket) {
			if (this._buckets.size >= this._maxBuckets) this._removeRefilledBuckets(now);
			if (this._buckets.size >= this._maxBuckets) {
				this._overflow ??= {
					tokens: this._bucketSize,
					lastAccess: now
				};
				bucket = this._overflow;
			} else {
				bucket = {
					tokens: this._bucketSize,
					lastAccess: now
				};
				this._buckets.set(key, bucket);
			}
		}
		this._applyRefill(bucket, now);
		return bucket;
	}
	consumeRateLimit(key) {
		const bucket = this._getBucket(String(key), Date.now());
		if (0 === bucket.tokens) return true;
		bucket.tokens--;
		if (0 === bucket.tokens) this._onBucketRateLimited?.(key);
		return 0 === bucket.tokens;
	}
	stop() {
		this._buckets.clear();
		this._overflow = void 0;
		this._lastRemoval = -1 / 0;
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/utils/utf8.mjs
var cachedEncoder;
function getTextEncoder() {
	if (void 0 === cachedEncoder) cachedEncoder = "u" < typeof TextEncoder ? null : new TextEncoder();
	return cachedEncoder;
}
function utf8Length(value) {
	const encoder = getTextEncoder();
	return encoder ? encoder.encode(value).length : countUtf8Bytes(value);
}
function countUtf8Bytes(value) {
	let bytes = 0;
	for (let index = 0; index < value.length; index++) {
		const code = value.charCodeAt(index);
		if (code < 128) bytes += 1;
		else if (code < 2048) bytes += 2;
		else if (code >= 55296 && code <= 56319 && index + 1 < value.length) {
			const next = value.charCodeAt(index + 1);
			if (next >= 56320 && next <= 57343) {
				bytes += 4;
				index++;
			} else bytes += 3;
		} else bytes += 3;
	}
	return bytes;
}
//#endregion
//#region node_modules/@posthog/core/dist/vendor/uuidv7.mjs
/*! LICENSE: uuidv7.mjs.LICENSE.txt */
/**
* uuidv7: An experimental implementation of the proposed UUID Version 7
*
* @license Apache-2.0
* @copyright 2021-2023 LiosK
* @packageDocumentation
*/ var DIGITS = "0123456789abcdef";
var UUID = class UUID {
	constructor(bytes) {
		this.bytes = bytes;
	}
	static ofInner(bytes) {
		if (16 === bytes.length) return new UUID(bytes);
		throw new TypeError("not 128-bit length");
	}
	static fromFieldsV7(unixTsMs, randA, randBHi, randBLo) {
		if (!Number.isInteger(unixTsMs) || !Number.isInteger(randA) || !Number.isInteger(randBHi) || !Number.isInteger(randBLo) || unixTsMs < 0 || randA < 0 || randBHi < 0 || randBLo < 0 || unixTsMs > 0xffffffffffff || randA > 4095 || randBHi > 1073741823 || randBLo > 4294967295) throw new RangeError("invalid field value");
		const bytes = /* @__PURE__ */ new Uint8Array(16);
		bytes[0] = unixTsMs / 2 ** 40;
		bytes[1] = unixTsMs / 2 ** 32;
		bytes[2] = unixTsMs / 2 ** 24;
		bytes[3] = unixTsMs / 2 ** 16;
		bytes[4] = unixTsMs / 256;
		bytes[5] = unixTsMs;
		bytes[6] = 112 | randA >>> 8;
		bytes[7] = randA;
		bytes[8] = 128 | randBHi >>> 24;
		bytes[9] = randBHi >>> 16;
		bytes[10] = randBHi >>> 8;
		bytes[11] = randBHi;
		bytes[12] = randBLo >>> 24;
		bytes[13] = randBLo >>> 16;
		bytes[14] = randBLo >>> 8;
		bytes[15] = randBLo;
		return new UUID(bytes);
	}
	static parse(uuid) {
		let hex;
		switch (uuid.length) {
			case 32:
				hex = /^[0-9a-f]{32}$/i.exec(uuid)?.[0];
				break;
			case 36:
				hex = /^([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{12})$/i.exec(uuid)?.slice(1, 6).join("");
				break;
			case 38:
				hex = /^\{([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{12})\}$/i.exec(uuid)?.slice(1, 6).join("");
				break;
			case 45: hex = /^urn:uuid:([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{12})$/i.exec(uuid)?.slice(1, 6).join("");
		}
		if (hex) {
			const inner = /* @__PURE__ */ new Uint8Array(16);
			for (let i = 0; i < 16; i += 4) {
				const n = parseInt(hex.substring(2 * i, 2 * i + 8), 16);
				inner[i + 0] = n >>> 24;
				inner[i + 1] = n >>> 16;
				inner[i + 2] = n >>> 8;
				inner[i + 3] = n;
			}
			return new UUID(inner);
		}
		throw new SyntaxError("could not parse UUID string");
	}
	toString() {
		let text = "";
		for (let i = 0; i < this.bytes.length; i++) {
			text += DIGITS.charAt(this.bytes[i] >>> 4);
			text += DIGITS.charAt(15 & this.bytes[i]);
			if (3 === i || 5 === i || 7 === i || 9 === i) text += "-";
		}
		return text;
	}
	toHex() {
		let text = "";
		for (let i = 0; i < this.bytes.length; i++) {
			text += DIGITS.charAt(this.bytes[i] >>> 4);
			text += DIGITS.charAt(15 & this.bytes[i]);
		}
		return text;
	}
	toJSON() {
		return this.toString();
	}
	getVariant() {
		const n = this.bytes[8] >>> 4;
		if (n < 0) throw new Error("unreachable");
		if (n <= 7) return this.bytes.every((e) => 0 === e) ? "NIL" : "VAR_0";
		if (n <= 11) return "VAR_10";
		if (n <= 13) return "VAR_110";
		if (n <= 15) return this.bytes.every((e) => 255 === e) ? "MAX" : "VAR_RESERVED";
		else throw new Error("unreachable");
	}
	getVersion() {
		return "VAR_10" === this.getVariant() ? this.bytes[6] >>> 4 : void 0;
	}
	clone() {
		return new UUID(this.bytes.slice(0));
	}
	equals(other) {
		return 0 === this.compareTo(other);
	}
	compareTo(other) {
		for (let i = 0; i < 16; i++) {
			const diff = this.bytes[i] - other.bytes[i];
			if (0 !== diff) return Math.sign(diff);
		}
		return 0;
	}
};
var V7Generator = class {
	constructor(randomNumberGenerator) {
		this.timestamp = 0;
		this.counter = 0;
		this.random = randomNumberGenerator ?? getDefaultRandom();
	}
	generate() {
		return this.generateOrResetCore(Date.now(), 1e4);
	}
	generateOrAbort() {
		return this.generateOrAbortCore(Date.now(), 1e4);
	}
	generateOrResetCore(unixTsMs, rollbackAllowance) {
		let value = this.generateOrAbortCore(unixTsMs, rollbackAllowance);
		if (void 0 === value) {
			this.timestamp = 0;
			value = this.generateOrAbortCore(unixTsMs, rollbackAllowance);
		}
		return value;
	}
	generateOrAbortCore(unixTsMs, rollbackAllowance) {
		const MAX_COUNTER = 4398046511103;
		if (!Number.isInteger(unixTsMs) || unixTsMs < 1 || unixTsMs > 0xffffffffffff) throw new RangeError("`unixTsMs` must be a 48-bit positive integer");
		if (rollbackAllowance < 0 || rollbackAllowance > 0xffffffffffff) throw new RangeError("`rollbackAllowance` out of reasonable range");
		if (unixTsMs > this.timestamp) {
			this.timestamp = unixTsMs;
			this.resetCounter();
		} else {
			if (!(unixTsMs + rollbackAllowance >= this.timestamp)) return;
			this.counter++;
			if (this.counter > MAX_COUNTER) {
				this.timestamp++;
				this.resetCounter();
			}
		}
		return UUID.fromFieldsV7(this.timestamp, Math.trunc(this.counter / 2 ** 30), this.counter & 2 ** 30 - 1, this.random.nextUint32());
	}
	resetCounter() {
		this.counter = 1024 * this.random.nextUint32() + (1023 & this.random.nextUint32());
	}
	generateV4() {
		const bytes = new Uint8Array(Uint32Array.of(this.random.nextUint32(), this.random.nextUint32(), this.random.nextUint32(), this.random.nextUint32()).buffer);
		bytes[6] = 64 | bytes[6] >>> 4;
		bytes[8] = 128 | bytes[8] >>> 2;
		return UUID.ofInner(bytes);
	}
};
var getDefaultRandom = () => ({ nextUint32: () => 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random()) >>> 0 });
var defaultGenerator;
var uuidv7 = () => uuidv7obj().toString();
var uuidv7obj = () => (defaultGenerator || (defaultGenerator = new V7Generator())).generate();
//#endregion
//#region node_modules/@posthog/core/dist/utils/promise-queue.mjs
var PromiseQueue = class {
	add(promise) {
		const promiseUUID = uuidv7();
		const id = ++this.nextId;
		this.promiseByIds[promiseUUID] = {
			id,
			promise
		};
		promise.catch(() => {}).finally(() => {
			delete this.promiseByIds[promiseUUID];
		});
		return promise;
	}
	async join() {
		let promises = Object.values(this.promiseByIds).map((item) => item.promise);
		let length = promises.length;
		while (length > 0) {
			await Promise.all(promises);
			promises = Object.values(this.promiseByIds).map((item) => item.promise);
			length = promises.length;
		}
	}
	getPromises(ignoredPromises = [], maxId = this.nextId) {
		const ignoredPromiseSet = new Set(ignoredPromises);
		return Object.values(this.promiseByIds).filter((item) => item.id <= maxId && !ignoredPromiseSet.has(item.promise)).map((item) => item.promise);
	}
	get maxId() {
		return this.nextId;
	}
	get length() {
		return Object.keys(this.promiseByIds).length;
	}
	constructor() {
		this.promiseByIds = {};
		this.nextId = 0;
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/utils/logger.mjs
function createConsole(consoleLike = console) {
	return {
		log: consoleLike.log.bind(consoleLike),
		warn: consoleLike.warn.bind(consoleLike),
		error: consoleLike.error.bind(consoleLike),
		debug: consoleLike.debug.bind(consoleLike)
	};
}
var _createLogger = (prefix, maybeCall, consoleLike) => {
	function _log(level, ...args) {
		maybeCall(() => {
			const consoleMethod = consoleLike[level];
			consoleMethod(prefix, ...args);
		});
	}
	return {
		debug: (...args) => {
			_log("debug", ...args);
		},
		info: (...args) => {
			_log("log", ...args);
		},
		warn: (...args) => {
			_log("warn", ...args);
		},
		error: (...args) => {
			_log("error", ...args);
		},
		critical: (...args) => {
			consoleLike["error"](prefix, ...args);
		},
		createLogger: (additionalPrefix) => _createLogger(`${prefix} ${additionalPrefix}`, maybeCall, consoleLike)
	};
};
var passThrough = (fn) => fn();
function createLogger(prefix, maybeCall = passThrough) {
	return _createLogger(prefix, maybeCall, createConsole());
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/json-utils.mjs
var MAX_JSON_SAFE_VALUE_ITEMS = 1e3;
var MAX_JSON_SAFE_VALUE_NODES = 1e4;
var CIRCULAR_VALUE = "[Circular]";
var TRUNCATED_VALUE = "[Truncated]";
var UNSERIALIZABLE_VALUE = "[Unserializable]";
var FUNCTION_VALUE = "[Function]";
Date.prototype.getTime;
Date.prototype.toISOString;
function sanitizeString(value) {
	let output = "";
	for (let index = 0; index < value.length; index++) {
		const codeUnit = value.charCodeAt(index);
		if (codeUnit >= 55296 && codeUnit <= 56319) {
			const nextCodeUnit = value.charCodeAt(index + 1);
			if (nextCodeUnit >= 56320 && nextCodeUnit <= 57343) {
				output += value[index] + value[index + 1];
				index++;
			} else output += "�";
		} else output += codeUnit >= 56320 && codeUnit <= 57343 ? "�" : value[index];
	}
	return output;
}
function assignUserAttributes(target, source) {
	if (!source) return target;
	let keys = [];
	try {
		keys = Object.keys(source);
	} catch {
		keys = [];
	}
	for (const key of keys) {
		let value;
		try {
			value = source[key];
		} catch {
			value = UNSERIALIZABLE_VALUE;
		}
		Object.defineProperty(target, key, {
			value,
			enumerable: true,
			writable: true,
			configurable: true
		});
	}
	return target;
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/retry-after.mjs
var MAX_RETRY_AFTER_MS = 3e5;
var CLOCK_STEP_TOLERANCE_MS = 5e3;
function parseRetryAfterMs(value, now = Date.now(), maxMs = MAX_RETRY_AFTER_MS) {
	if ("string" != typeof value || !value) return;
	const raw = value.trim();
	const trimmed = /^\d+\s*,/.test(raw) ? raw.slice(0, raw.indexOf(",")).trim() : raw;
	if (/^\d+$/.test(trimmed)) {
		const ms = 1e3 * Math.min(Number(trimmed), maxMs / 1e3);
		return ms > 0 ? ms : void 0;
	}
	if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(trimmed)) return;
	const date = /^\w{3} \w{3} /.test(trimmed) ? trimmed + " GMT" : trimmed;
	const ms = Date.parse(date) - now;
	if (!Number.isFinite(ms) || ms <= 0) return;
	return Math.min(ms, maxMs);
}
var RetryAfterWindow = class {
	record(outcome) {
		if ("too-large" === outcome.kind) return;
		if ("retry-later" !== outcome.kind) return void this.reset();
		if (!outcome.retryAfterMs) return;
		const open = this.isOpen();
		const now = Date.now();
		const asked = Math.min(outcome.retryAfterMs, MAX_RETRY_AFTER_MS);
		if (!open) {
			this._installedAt = now;
			this._until = now + asked;
			return;
		}
		this._until = Math.max(this._until, Math.min(now + asked, this._installedAt + MAX_RETRY_AFTER_MS));
	}
	remainingMs() {
		const now = Date.now();
		if (now < this._installedAt - CLOCK_STEP_TOLERANCE_MS) {
			this.reset();
			return 0;
		}
		const remaining = Math.min(MAX_RETRY_AFTER_MS, Math.max(0, this._until - now));
		if (0 === remaining) this.reset();
		return remaining;
	}
	isOpen() {
		return this.remainingMs() > 0;
	}
	reset() {
		this._until = 0;
		this._installedAt = 0;
	}
	constructor() {
		this._until = 0;
		this._installedAt = 0;
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/utils/index.mjs
var STRING_FORMAT = "utf8";
var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isValidUUID(value) {
	return "string" == typeof value && UUID_REGEX.test(value);
}
function getEventUuid(uuid, generateUuid) {
	return isValidUUID(uuid) ? uuid : generateUuid();
}
function createNamedError(name, message) {
	const error = new Error(message);
	try {
		Object.defineProperty(error, "name", {
			value: name,
			writable: true,
			enumerable: true,
			configurable: true
		});
	} catch {}
	return error;
}
function removeTrailingSlash(url) {
	return url?.replace(/\/+$/, "");
}
function stripUrlHash(url) {
	if (!url) return url;
	return url.split("#")[0];
}
function retryDelay(ms, signal) {
	if (signal?.aborted) return Promise.resolve();
	return new Promise((resolve) => {
		const onAbort = () => {
			clearTimeout(timer);
			resolve();
		};
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
async function retriable(fn, props) {
	let lastError = null;
	for (let i = 0; i < props.retryCount + 1; i++) {
		if (i > 0) {
			await retryDelay(props.retryDelay, props.signal);
			if (props.signal?.aborted) break;
		}
		try {
			return await fn();
		} catch (e) {
			lastError = e;
			if (!props.retryCheck(e)) throw e;
		}
	}
	throw lastError;
}
function currentISOTime() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function safeSetTimeout(fn, timeout) {
	const t = setTimeout(fn, timeout);
	t?.unref && t?.unref();
	return t;
}
async function raceWithTimeout(promise, timeoutMs, onTimeout) {
	let timeoutHandle;
	try {
		return await Promise.race([promise, new Promise((resolve, reject) => {
			timeoutHandle = safeSetTimeout(() => {
				try {
					onTimeout?.();
					resolve();
				} catch (error) {
					reject(error);
				}
			}, timeoutMs);
		})]);
	} finally {
		clearTimeout(timeoutHandle);
	}
}
var isPromise = (obj) => obj && "function" == typeof obj.then;
function allSettled(promises) {
	return Promise.all(promises.map((p) => (p ?? Promise.resolve()).then((value) => ({
		status: "fulfilled",
		value
	}), (reason) => ({
		status: "rejected",
		reason
	}))));
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/chunk-ids.mjs
var parsedStackResults;
var lastPostHogChunkIds;
var lastNativeDebugIds;
var cachedFilenameChunkIds;
function getFilenameToChunkIdMap(stackParser) {
	const posthogChunkIds = globalThis._posthogChunkIds;
	const nativeDebugIds = globalThis._debugIds;
	if (!posthogChunkIds && !nativeDebugIds) return;
	const posthogKeys = posthogChunkIds ? Object.keys(posthogChunkIds) : [];
	const nativeKeys = nativeDebugIds ? Object.keys(nativeDebugIds) : [];
	if (cachedFilenameChunkIds && matchesSnapshot(posthogChunkIds, posthogKeys, lastPostHogChunkIds) && matchesSnapshot(nativeDebugIds, nativeKeys, lastNativeDebugIds)) return cachedFilenameChunkIds;
	lastPostHogChunkIds = posthogChunkIds ? { ...posthogChunkIds } : void 0;
	lastNativeDebugIds = nativeDebugIds ? { ...nativeDebugIds } : void 0;
	cachedFilenameChunkIds = {};
	parsedStackResults ??= {};
	const addChunkIds = (keys, chunkIds) => {
		for (const stackKey of keys) {
			const chunkId = chunkIds[stackKey];
			if (!chunkId) continue;
			const cachedFilename = parsedStackResults?.[stackKey];
			if (cachedFilename) {
				cachedFilenameChunkIds[cachedFilename] = chunkId;
				continue;
			}
			const parsedStack = stackParser(stackKey);
			for (let i = parsedStack.length - 1; i >= 0; i--) {
				const filename = parsedStack[i]?.filename;
				if (filename) {
					cachedFilenameChunkIds[filename] = chunkId;
					parsedStackResults[stackKey] = filename;
					break;
				}
			}
		}
	};
	if (nativeDebugIds) addChunkIds(nativeKeys, nativeDebugIds);
	if (posthogChunkIds) addChunkIds(posthogKeys, posthogChunkIds);
	return cachedFilenameChunkIds;
}
function matchesSnapshot(chunkIds, keys, snapshot) {
	if (!chunkIds || !snapshot) return chunkIds === snapshot;
	return keys.length === Object.keys(snapshot).length && keys.every((key) => chunkIds[key] === snapshot[key]);
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/error-properties-builder.mjs
var MAX_EXCEPTIONS = 50;
var MAX_AGGREGATE_MEMBER_INSPECTIONS = 1e3;
var MAX_ERROR_PROTOTYPE_DEPTH = 100;
var MAX_WRAPPER_RECURSION = 4;
function withoutMessage(err) {
	const stack = err.stack ?? "";
	const header = `${err.type}: ${err.value}`;
	return !err.synthetic && err.value.includes("\n") && stack.startsWith(header) ? stack.slice(header.length) : stack;
}
var ErrorPropertiesBuilder = class {
	constructor(coercers, stackParser, modifiers = []) {
		this.coercers = coercers;
		this.stackParser = stackParser;
		this.modifiers = modifiers;
	}
	buildFromUnknown(input, hint = {}) {
		const mechanism = hint && hint.mechanism || {
			handled: true,
			type: "generic"
		};
		const exceptionWithCause = this.buildCoercingContext(mechanism, hint, 0).apply(input);
		const parsingContext = this.buildParsingContext(hint);
		const exceptionWithStack = this.parseStacktrace(exceptionWithCause, parsingContext);
		return {
			$exception_list: this.convertToExceptionList(exceptionWithStack, mechanism),
			$exception_level: "error"
		};
	}
	async modifyFrames(exceptionList) {
		for (const exc of exceptionList) if (exc.stacktrace && exc.stacktrace.frames && isArray(exc.stacktrace.frames)) exc.stacktrace.frames = await this.applyModifiers(exc.stacktrace.frames);
		return exceptionList;
	}
	coerceFallback(ctx) {
		return {
			type: "Error",
			value: "Unknown error",
			stack: ctx.syntheticException?.stack,
			synthetic: true
		};
	}
	parseStacktrace(err, ctx) {
		let cause;
		if (null != err.cause) cause = this.parseStacktrace(err.cause, ctx);
		let stack;
		if ("" != err.stack && null != err.stack) try {
			stack = this.applyChunkIds(this.stackParser(withoutMessage(err), err.synthetic ? ctx.skipFirstLines : 0), ctx.chunkIdMap);
		} catch {}
		return {
			...err,
			cause,
			stack,
			errors: err.errors?.map((child) => this.parseStacktrace(child, ctx))
		};
	}
	applyChunkIds(frames, chunkIdMap) {
		return frames.map((frame) => {
			if (frame.filename && chunkIdMap) frame.chunk_id = chunkIdMap[frame.filename];
			return frame;
		});
	}
	applyCoercers(input, ctx) {
		for (const adapter of this.coercers) if (adapter.match(input)) return adapter.coerce(input, ctx);
		return this.coerceFallback(ctx);
	}
	async applyModifiers(frames) {
		let newFrames = frames;
		for (const modifier of this.modifiers) newFrames = await modifier(newFrames);
		return newFrames;
	}
	convertToExceptionList(exceptionWithStack, mechanism) {
		const exceptionList = [];
		const append = (exception, parentId, source) => {
			const exceptionId = exceptionList.length;
			const entryMechanism = void 0 === parentId ? {
				type: "string" == typeof mechanism.type && mechanism.type.length > 0 ? mechanism.type : "generic",
				..."boolean" == typeof mechanism.handled ? { handled: mechanism.handled } : void 0 === mechanism.handled ? { handled: true } : {},
				synthetic: "boolean" == typeof mechanism.synthetic ? mechanism.synthetic : exception.synthetic,
				exception_id: exceptionId
			} : {
				type: "chained",
				source,
				synthetic: exception.synthetic,
				exception_id: exceptionId,
				parent_id: parentId
			};
			const currentException = {
				type: exception.type,
				value: exception.value,
				mechanism: entryMechanism
			};
			if (exception.stack) currentException.stacktrace = {
				type: "raw",
				frames: exception.stack
			};
			exceptionList.push(currentException);
			if (exception.cause) append(exception.cause, exceptionId, "cause");
			for (const child of exception.errors ?? []) append(child, exceptionId, "member");
		};
		append(exceptionWithStack);
		return exceptionList;
	}
	buildParsingContext(hint) {
		return {
			chunkIdMap: getFilenameToChunkIdMap(this.stackParser),
			skipFirstLines: hint.skipFirstLines ?? 1
		};
	}
	getAggregateErrors(input) {
		try {
			if (isError(input)) {
				let prototype = Object.getPrototypeOf(input);
				for (let depth = 0; prototype && depth < MAX_ERROR_PROTOTYPE_DEPTH; depth++) {
					const constructor = Object.getOwnPropertyDescriptor(prototype, "constructor")?.value;
					if ("function" == typeof constructor && "AggregateError" === constructor.name) {
						const errors = input.errors;
						return isArray(errors) ? errors : void 0;
					}
					prototype = Object.getPrototypeOf(prototype);
				}
			}
		} catch {}
	}
	buildCoercingContext(mechanism, hint, depth = 0) {
		let count = 0;
		let memberInspections = 0;
		let hasAggregate = false;
		const seen = /* @__PURE__ */ new Set();
		const wrappers = [];
		const skipped = {};
		const coerce = (input, depth, wrapperDepth = 0) => {
			const ctx = createContext(depth, wrapperDepth);
			const forward = ctx.apply;
			ctx.apply = (nextInput) => {
				wrappers.push(input);
				try {
					return forward(nextInput);
				} finally {
					wrappers.pop();
				}
			};
			if (wrapperDepth > MAX_WRAPPER_RECURSION || wrapperDepth > 0 && -1 !== wrappers.indexOf(input)) return this.coerceFallback(ctx);
			const isReference = "object" == typeof input && null !== input || "function" == typeof input;
			if (0 === wrapperDepth && count >= MAX_EXCEPTIONS || isReference && seen.has(input)) return;
			if (isReference) seen.add(input);
			if (0 === wrapperDepth) count++;
			const errors = this.getAggregateErrors(input);
			hasAggregate ||= !!errors;
			let exception;
			try {
				exception = this.applyCoercers(input, ctx);
				if (!exception) throw skipped;
			} catch (error) {
				if (error === skipped) {
					if (0 === wrapperDepth) count--;
					return;
				}
				if (!hasAggregate) throw error;
				exception = this.coerceFallback(ctx);
			}
			if (!errors || count >= MAX_EXCEPTIONS) return exception;
			let length;
			try {
				length = errors.length;
			} catch {
				return exception;
			}
			if (!Number.isInteger(length) || length < 0 || length > 4294967295) return exception;
			const children = [];
			for (let index = 0; count < MAX_EXCEPTIONS && memberInspections < MAX_AGGREGATE_MEMBER_INSPECTIONS && index < length; index++) {
				memberInspections++;
				let child;
				try {
					child = ctx.next(errors[index]);
				} catch {
					count++;
					child = this.coerceFallback(createContext(depth + 1));
				}
				if (child) children.push(child);
			}
			return {
				...exception,
				errors: children
			};
		};
		const createContext = (depth, wrapperDepth = 0) => ({
			...hint,
			syntheticException: 0 == depth ? hint.syntheticException : void 0,
			mechanism: 0 == depth ? mechanism : {},
			apply: (input) => {
				const exception = coerce(input, depth, wrapperDepth + 1);
				if (!exception) throw skipped;
				return exception;
			},
			next: (input) => coerce(input, depth + 1)
		});
		const context = createContext(depth);
		return {
			...context,
			apply: (input) => coerce(input, depth) ?? this.coerceFallback(context)
		};
	}
};
var ANONYMOUS_FILENAME = "<anonymous>";
var URL_SCHEME = /^([a-z][a-z0-9.+-]+):/i;
var APP_URL_SCHEMES = [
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
function isAppFilename(filename) {
	if (!filename || filename === ANONYMOUS_FILENAME) return false;
	const scheme = URL_SCHEME.exec(filename);
	return !scheme || APP_URL_SCHEMES.includes(scheme[1].toLowerCase());
}
function createFrame(platform, filename, func, lineno, colno) {
	const frame = {
		platform,
		filename,
		function: "<anonymous>" === func ? "?" : func,
		in_app: isAppFilename(filename)
	};
	if (!isUndefined(lineno)) frame.lineno = lineno;
	if (!isUndefined(colno)) frame.colno = colno;
	return frame;
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/parsers/safari.mjs
var extractSafariExtensionDetails = (func, filename) => {
	const isSafariExtension = -1 !== func.indexOf("safari-extension");
	const isSafariWebExtension = -1 !== func.indexOf("safari-web-extension");
	return isSafariExtension || isSafariWebExtension ? [-1 !== func.indexOf("@") ? func.split("@")[0] : "?", isSafariExtension ? `safari-extension:${filename}` : `safari-web-extension:${filename}`] : [func, filename];
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/parsers/chrome.mjs
var chromeRegexNoFnName = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
var chromeRegex = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var chromeEvalRegex = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var chromeStackLineParser = (line, platform) => {
	const noFnParts = chromeRegexNoFnName.exec(line);
	if (noFnParts) {
		const [, filename, line, col] = noFnParts;
		return createFrame(platform, filename, "?", +line, +col);
	}
	const parts = chromeRegex.exec(line);
	if (parts) {
		if (parts[2] && 0 === parts[2].indexOf("eval")) {
			const subMatch = chromeEvalRegex.exec(parts[2]);
			if (subMatch) {
				parts[2] = subMatch[1];
				parts[3] = subMatch[2];
				parts[4] = subMatch[3];
			}
		}
		const [func, filename] = extractSafariExtensionDetails(parts[1] || "?", parts[2]);
		return createFrame(platform, filename, func, parts[3] ? +parts[3] : void 0, parts[4] ? +parts[4] : void 0);
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/parsers/gecko.mjs
var geckoREgex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var geckoEvalRegex = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var geckoStackLineParser = (line, platform) => {
	const parts = geckoREgex.exec(line);
	if (parts) {
		if (parts[3] && parts[3].indexOf(" > eval") > -1) {
			const subMatch = geckoEvalRegex.exec(parts[3]);
			if (subMatch) {
				parts[1] = parts[1] || "eval";
				parts[3] = subMatch[1];
				parts[4] = subMatch[2];
				parts[5] = "";
			}
		}
		let filename = parts[3];
		let func = parts[1] || "?";
		[func, filename] = extractSafariExtensionDetails(func, filename);
		return createFrame(platform, filename, func, parts[4] ? +parts[4] : void 0, parts[5] ? +parts[5] : void 0);
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/parsers/node.mjs
var FILENAME_MATCH = /^\s*[-]{4,}$/;
var FULL_MATCH = /at (?:async (?!\((?!.*\)\s+\()))?(?:(.+?)\s+\()?(?:(.+):(\d+):(\d+)?|([^)]+))\)?/;
var PROMISE_COMBINATOR = /^Promise\.(?:all|any)$/;
var PROMISE_INDEX = /^index \d+$/;
var PROMISE_FRAME_FILENAME = "node:internal/promise";
function decodeFilename(filename) {
	try {
		return decodeURI(filename);
	} catch {
		return filename;
	}
}
var nodeStackLineParser = (line, platform) => {
	const lineMatch = line.match(FULL_MATCH);
	if (lineMatch) {
		let object;
		let method;
		let functionName;
		let typeName;
		let methodName;
		if (lineMatch[1]) {
			functionName = lineMatch[1];
			let methodStart = functionName.lastIndexOf(".");
			if ("." === functionName[methodStart - 1]) methodStart--;
			if (methodStart > 0) {
				object = functionName.slice(0, methodStart);
				method = functionName.slice(methodStart + 1);
				const objectEnd = object.indexOf(".Module");
				if (objectEnd > 0) {
					functionName = functionName.slice(objectEnd + 1);
					object = object.slice(0, objectEnd);
				}
			}
			typeName = void 0;
		}
		if (method) {
			typeName = object;
			methodName = method;
		}
		if ("<anonymous>" === method) {
			methodName = void 0;
			functionName = void 0;
		}
		if (void 0 === functionName) {
			methodName = methodName || "?";
			functionName = typeName ? `${typeName}.${methodName}` : methodName;
		}
		let filename = lineMatch[2]?.startsWith("file://") ? lineMatch[2].slice(7) : lineMatch[2];
		const isNative = "native" === lineMatch[5];
		if (filename?.match(/\/[A-Z]:/)) filename = filename.slice(1);
		if (!filename && lineMatch[5] && !isNative) filename = lineMatch[5];
		if (PROMISE_COMBINATOR.test(functionName) && PROMISE_INDEX.test(filename || "")) filename = PROMISE_FRAME_FILENAME;
		return {
			filename: filename ? decodeFilename(filename) : void 0,
			module: void 0,
			function: functionName,
			lineno: _parseIntOrUndefined(lineMatch[3]),
			colno: _parseIntOrUndefined(lineMatch[4]),
			in_app: filenameIsInApp(filename || "", isNative),
			platform
		};
	}
	if (line.match(FILENAME_MATCH)) return {
		filename: line,
		platform
	};
};
function filenameIsInApp(filename, isNative = false) {
	return !(isNative || filename && !filename.startsWith("/") && !filename.match(/^[A-Z]:/) && !filename.startsWith(".") && !filename.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && void 0 !== filename && !/(?:^|[\\/])node_modules[\\/]/.test(filename);
}
function _parseIntOrUndefined(input) {
	return parseInt(input || "", 10) || void 0;
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/parsers/index.mjs
var WEBPACK_ERROR_REGEXP = /\(error: (.*)\)/;
var STACKTRACE_FRAME_LIMIT = 50;
var MAX_REPEATED_CYCLE_LENGTH = 10;
var STACKTRACE_LINE_LIMIT = 1e3;
function isSameFrame(a, b) {
	return a.filename === b.filename && a.function === b.function && a.module === b.module && a.lineno === b.lineno && a.colno === b.colno;
}
function collapseRepeatedCycle(frames) {
	for (let length = 1; length <= MAX_REPEATED_CYCLE_LENGTH; length++) {
		const start = frames.length - 2 * length;
		if (start < 0) break;
		let isCycle = true;
		for (let offset = 0; offset < length; offset++) {
			const inner = frames[start + offset];
			if (!isSameFrame(inner, frames[start + length + offset])) {
				isCycle = false;
				break;
			}
		}
		if (isCycle) {
			for (let offset = 0; offset < length; offset++) frames[start + offset] = frames[start + length + offset];
			frames.length = start + length;
			return {
				start,
				length
			};
		}
	}
}
function trimPartialCycle(frames, cycle) {
	const copyEnd = cycle.start + cycle.length;
	const partialLength = partialCycleLength(frames, cycle);
	if (partialLength) frames.splice(copyEnd + partialLength === frames.length ? copyEnd : cycle.start, partialLength);
}
function innermostPartialCycleLength(frames, cycle) {
	let partialStart = cycle.start;
	while (partialStart > 0 && isSameFrame(frames[partialStart - 1], frames[partialStart - 1 + cycle.length])) partialStart--;
	return cycle.start - partialStart;
}
function partialCycleLength(frames, cycle) {
	const copyEnd = cycle.start + cycle.length;
	let partialEnd = copyEnd;
	while (partialEnd < frames.length && isSameFrame(frames[partialEnd], frames[partialEnd - cycle.length])) partialEnd++;
	return partialEnd - copyEnd;
}
function survivingFrameCount(frames, cycles) {
	const innermostCycle = cycles[0];
	let count = frames.length - (innermostCycle ? innermostPartialCycleLength(frames, innermostCycle) : 0);
	for (const cycle of cycles) count -= partialCycleLength(frames, cycle);
	return count;
}
function canonicalizeCycleRotation(frames) {
	const keys = frames.map((frame) => `${frame.function}|${frame.filename}|${frame.lineno}|${frame.colno}|${frame.module}`);
	let first = 0;
	for (let i = 1; i < keys.length; i++) if (isSmallerRotation(keys, i, first)) first = i;
	frames.push(...frames.splice(0, first));
}
function isSmallerRotation(keys, candidate, best) {
	for (let offset = 0; offset < keys.length; offset++) {
		const left = keys[(candidate + offset) % keys.length];
		const right = keys[(best + offset) % keys.length];
		if (left !== right) return left < right;
	}
	return false;
}
function reverseAndStripFrames(stack) {
	if (!stack.length) return [];
	const localStack = Array.from(stack);
	localStack.reverse();
	return localStack.slice(0, STACKTRACE_FRAME_LIMIT).map((frame) => ({
		...frame,
		filename: frame.filename || getLastStackFrame(localStack).filename,
		function: frame.function || "?"
	}));
}
function getLastStackFrame(arr) {
	return arr[arr.length - 1] || {};
}
function createDefaultStackParser() {
	return createStackParser("web:javascript", chromeStackLineParser, geckoStackLineParser);
}
function createStackParser(platform, ...parsers) {
	return (stack, skipFirstLines = 0) => {
		const frames = [];
		const lines = stack.split("\n");
		const endLine = Math.min(lines.length, skipFirstLines + STACKTRACE_LINE_LIMIT);
		const repeatedCycles = [];
		for (let i = skipFirstLines; i < endLine; i++) {
			const line = lines[i];
			if (line.length > 1024) continue;
			const cleanedLine = WEBPACK_ERROR_REGEXP.test(line) ? line.replace(WEBPACK_ERROR_REGEXP, "$1") : line;
			if (!cleanedLine.match(/\S*Error: /)) {
				for (const parser of parsers) {
					const frame = parser(cleanedLine, platform);
					if (frame) {
						frames.push(frame);
						const cycle = collapseRepeatedCycle(frames);
						if (cycle) {
							for (let i = repeatedCycles.length - 1; i >= 0; i--) {
								const previous = repeatedCycles[i];
								if (previous.start + previous.length <= cycle.start) break;
								repeatedCycles.pop();
							}
							repeatedCycles.push(cycle);
						}
						break;
					}
				}
				if (survivingFrameCount(frames, repeatedCycles) >= STACKTRACE_FRAME_LIMIT) break;
			}
		}
		const sections = [...repeatedCycles].sort((a, b) => b.start - a.start);
		const innermostSection = sections[sections.length - 1];
		if (innermostSection) {
			const trimmed = innermostPartialCycleLength(frames, innermostSection);
			frames.splice(innermostSection.start - trimmed, trimmed);
			for (const cycle of sections) cycle.start -= trimmed;
		}
		for (const cycle of sections) trimPartialCycle(frames, cycle);
		if (repeatedCycles.some((cycle) => 0 === cycle.start && frames.length === cycle.length)) canonicalizeCycleRotation(frames);
		return reverseAndStripFrames(frames);
	};
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/error-coercer.mjs
var ErrorCoercer = class {
	match(err) {
		return isError(err);
	}
	coerce(err, ctx) {
		const stack = this.getStack(err);
		const replacementStack = void 0 === stack ? ctx.syntheticException?.stack : void 0;
		const synthetic = !!replacementStack;
		return {
			type: this.getType(err),
			value: this.getMessage(err, ctx),
			stack: stack ?? replacementStack,
			cause: err.cause ? ctx.next(err.cause) : void 0,
			synthetic
		};
	}
	getType(err) {
		return err.name || err.constructor.name;
	}
	getMessage(err, _ctx) {
		const message = err.message;
		if (message.error && "string" == typeof message.error.message) return String(message.error.message);
		return String(message);
	}
	getStack(err) {
		try {
			const stacktrace = err.stacktrace;
			if ("string" == typeof stacktrace && stacktrace.length > 0) return stacktrace;
			const stack = err.stack;
			return "string" == typeof stack && stack.length > 0 ? stack : void 0;
		} catch {
			return;
		}
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/string-coercer.mjs
var ERROR_TYPES_PATTERN = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
var StringCoercer = class {
	match(input) {
		return "string" == typeof input;
	}
	coerce(input, ctx) {
		const [type, value] = this.getInfos(input);
		return {
			type: type ?? "Error",
			value: value ?? input,
			stack: ctx.syntheticException?.stack,
			synthetic: true
		};
	}
	getInfos(candidate) {
		let type = "Error";
		let value = candidate;
		const groups = candidate.match(ERROR_TYPES_PATTERN);
		if (groups) {
			type = groups[1];
			value = groups[2];
		}
		return [type, value];
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/types.mjs
var severityLevels = [
	"fatal",
	"error",
	"warning",
	"log",
	"info",
	"debug"
];
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/utils.mjs
function extractExceptionKeysForMessage(err, maxLength = 40) {
	const keys = Object.keys(err);
	keys.sort();
	if (!keys.length) return "[object has no keys]";
	let serialized = "";
	for (const key of keys) {
		const next = serialized ? `${serialized}, ${key}` : key;
		if (next.length > maxLength) break;
		serialized = next;
	}
	return serialized;
}
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/object-coercer.mjs
var ObjectCoercer = class {
	match(candidate) {
		return "object" == typeof candidate && null !== candidate;
	}
	coerce(candidate, ctx) {
		const errorProperty = this.getErrorPropertyFromObject(candidate);
		if (errorProperty) return ctx.apply(errorProperty);
		return {
			type: this.getType(candidate),
			value: this.getValue(candidate),
			stack: this.getStack(candidate) ?? ctx.syntheticException?.stack,
			level: this.isSeverityLevel(candidate.level) ? candidate.level : "error",
			synthetic: true
		};
	}
	getType(err) {
		if (isEvent(err)) return err.constructor.name;
		const name = "name" in err ? err.name : void 0;
		return isString(name) && !isEmptyString(name) ? name : "Error";
	}
	getValue(err) {
		if ("name" in err && "string" == typeof err.name) {
			let message = `'${err.name}' captured as exception`;
			if ("message" in err && "string" == typeof err.message) message += ` with message: '${err.message}'`;
			return message;
		}
		if ("message" in err && "string" == typeof err.message) return err.message;
		const className = this.getObjectClassName(err);
		const keys = extractExceptionKeysForMessage(err);
		return `${className && "Object" !== className ? `'${className}'` : "Object"} captured as exception with keys: ${keys}`;
	}
	isSeverityLevel(x) {
		return isString(x) && !isEmptyString(x) && severityLevels.indexOf(x) >= 0;
	}
	getStack(candidate) {
		try {
			if (isString(candidate.stacktrace) && candidate.stacktrace.length > 0) return candidate.stacktrace;
			return isString(candidate.stack) && candidate.stack.length > 0 ? candidate.stack : void 0;
		} catch {
			return;
		}
	}
	getErrorPropertyFromObject(obj) {
		for (const prop in obj) if (Object.prototype.hasOwnProperty.call(obj, prop)) {
			const value = obj[prop];
			if (isError(value)) return value;
		}
	}
	getObjectClassName(obj) {
		try {
			const prototype = Object.getPrototypeOf(obj);
			return prototype ? prototype.constructor.name : void 0;
		} catch (e) {
			return;
		}
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/event-coercer.mjs
var EventCoercer = class {
	match(err) {
		return isEvent(err);
	}
	coerce(evt, ctx) {
		const constructorName = evt.constructor.name;
		return {
			type: constructorName,
			value: `${constructorName} captured as exception with keys: ${extractExceptionKeysForMessage(evt)}`,
			stack: ctx.syntheticException?.stack,
			synthetic: true
		};
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/coercers/primitive-coercer.mjs
var PrimitiveCoercer = class {
	match(candidate) {
		return isPrimitive(candidate);
	}
	coerce(value, ctx) {
		return {
			type: "Error",
			value: `Primitive value captured as exception: ${String(value)}`,
			stack: ctx.syntheticException?.stack,
			synthetic: true
		};
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/utils.mjs
var ReduceableCache = class {
	constructor(_maxSize) {
		this._maxSize = _maxSize;
		this._cache = /* @__PURE__ */ new Map();
	}
	get(key) {
		const value = this._cache.get(key);
		if (void 0 === value) return;
		this._cache.delete(key);
		this._cache.set(key, value);
		return value;
	}
	set(key, value) {
		this._cache.set(key, value);
	}
	reduce() {
		while (this._cache.size >= this._maxSize) {
			const value = this._cache.keys().next().value;
			if (value) this._cache.delete(value);
		}
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/exception-steps.mjs
var EXCEPTION_STEP_INTERNAL_FIELDS = {
	MESSAGE: "$message",
	TIMESTAMP: "$timestamp"
};
EXCEPTION_STEP_INTERNAL_FIELDS.MESSAGE, EXCEPTION_STEP_INTERNAL_FIELDS.TIMESTAMP;
//#endregion
//#region node_modules/@posthog/core/dist/error-tracking/release.mjs
function getInjectedReleaseId() {
	if ("u" > typeof process) {
		const fromEnvironment = process.env.POSTHOG_RELEASE_ID?.trim();
		if (fromEnvironment) return fromEnvironment;
	}
	const injected = globalThis._posthogReleaseId;
	return "string" == typeof injected && injected.length > 0 ? injected : void 0;
}
//#endregion
//#region node_modules/@posthog/core/dist/cookie.mjs
var COOKIE_PREFIX = "ph_";
var COOKIE_SUFFIX = "_posthog";
function cookieStoreFromHeader(cookieHeader) {
	const cookies = {};
	if (cookieHeader) for (const pair of cookieHeader.split(";")) {
		const [key, ...valueParts] = pair.trim().split("=");
		if (key) {
			const raw = valueParts.join("=").trim();
			try {
				cookies[key.trim()] = decodeURIComponent(raw);
			} catch {
				cookies[key.trim()] = raw;
			}
		}
	}
	return { get: (name) => name in cookies ? { value: cookies[name] } : void 0 };
}
function getPostHogCookieName(apiKey) {
	return `${COOKIE_PREFIX}${apiKey.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")}${COOKIE_SUFFIX}`;
}
var CONSENT_PREFIX = "__ph_opt_in_out_";
function getConsentCookieName(apiKey, config) {
	if (config?.consent_persistence_name) return config.consent_persistence_name;
	if (config?.opt_out_capturing_cookie_prefix) return config.opt_out_capturing_cookie_prefix + apiKey;
	return CONSENT_PREFIX + apiKey;
}
//#endregion
//#region node_modules/@posthog/core/dist/event-options.mjs
var EVENT_OPTION_LEGACY_PROPERTIES = {
	process_person_profile: "$process_person_profile",
	cookieless_mode: "$cookieless_mode",
	disable_skew_correction: "$ignore_sent_at",
	product_tour_id: "$product_tour_id"
};
//#endregion
//#region node_modules/@posthog/core/dist/featureFlagUtils.mjs
var normalizeFlagsResponse = (flagsResponse, decodePayload = parsePayload) => {
	if ("flags" in flagsResponse) {
		const featureFlags = getFlagValuesFromFlags(flagsResponse.flags);
		const featureFlagPayloads = getPayloadsFromFlags(flagsResponse.flags, decodePayload);
		return {
			...flagsResponse,
			featureFlags,
			featureFlagPayloads
		};
	}
	{
		const featureFlags = flagsResponse.featureFlags ?? {};
		const featureFlagPayloads = Object.fromEntries(Object.entries(flagsResponse.featureFlagPayloads || {}).map(([k, v]) => [k, decodePayload(v)]));
		const flags = Object.fromEntries(Object.entries(featureFlags).map(([key, value]) => [key, getFlagDetailFromFlagAndPayload(key, value, featureFlagPayloads[key])]));
		return {
			...flagsResponse,
			featureFlags,
			featureFlagPayloads,
			flags
		};
	}
};
function getFlagDetailFromFlagAndPayload(key, value, payload) {
	return {
		key,
		enabled: "string" == typeof value ? true : value,
		variant: "string" == typeof value ? value : void 0,
		reason: void 0,
		metadata: {
			id: void 0,
			version: void 0,
			payload: void 0 !== payload ? JSON.stringify(payload) : void 0,
			description: void 0
		}
	};
}
var getFlagValuesFromFlags = (flags) => Object.fromEntries(Object.entries(flags ?? {}).map(([key, detail]) => [key, getFeatureFlagValue(detail)]).filter(([, value]) => void 0 !== value));
var getPayloadsFromFlags = (flags, decodePayload = parsePayload) => {
	const safeFlags = flags ?? {};
	return Object.fromEntries(Object.keys(safeFlags).filter((flag) => {
		const details = safeFlags[flag];
		return !details.failed && details.enabled && details.metadata && void 0 !== details.metadata.payload;
	}).map((flag) => {
		const payload = safeFlags[flag].metadata?.payload;
		return [flag, payload ? decodePayload(payload) : void 0];
	}));
};
var getFeatureFlagValue = (detail) => void 0 === detail || true === detail.failed ? void 0 : detail.variant ?? detail.enabled;
var parsePayload = (response) => {
	if ("string" != typeof response) return response;
	try {
		return JSON.parse(response);
	} catch {
		return response;
	}
};
var MINIMAL_FLAG_CALLED_EVENT_PROPERTIES = [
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
	...[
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
		"_kx"
	],
	"$session_id",
	"$window_id",
	"$lib",
	"$lib_version",
	"$device_id",
	"$is_server",
	"$release_id"
];
var MINIMAL_FLAG_CALLED_EVENT_CLIENT_PROPERTIES = [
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
var minimalFlagCalledEventsKeepOf = (value) => {
	if (!Array.isArray(value)) return [];
	const keys = [];
	for (let i = 0; i < value.length; i++) {
		if ("string" != typeof value[i]) return [];
		keys.push(value[i]);
	}
	return keys;
};
var isMinimalFlagCalledEventsOn = (gate, keep) => true === gate || keep.length > 0;
var minimizeFlagCalledEventProperties = (properties, transportKeys = []) => {
	const minimal = {};
	const copyKey = (key) => {
		if (type_utils_hasOwnProperty.call(properties, key) && void 0 !== properties[key]) Object.defineProperty(minimal, key, {
			value: properties[key],
			enumerable: true,
			writable: true,
			configurable: true
		});
	};
	MINIMAL_FLAG_CALLED_EVENT_PROPERTIES.forEach(copyKey);
	if (true !== properties.$is_server) MINIMAL_FLAG_CALLED_EVENT_CLIENT_PROPERTIES.forEach(copyKey);
	transportKeys.forEach(copyKey);
	return minimal;
};
//#endregion
//#region node_modules/@posthog/core/dist/eventemitter.mjs
var callListener = (logger, event, listener, args) => {
	try {
		listener(...args);
	} catch (error) {
		logger.critical(`Error in "${event}" event listener`, error);
	}
};
var SimpleEventEmitter = class {
	constructor() {
		this.events = {};
		this._logger = createLogger("[PostHog]");
		this.events = {};
	}
	on(event, listener) {
		if (!this.events[event]) this.events[event] = [];
		this.events[event].push(listener);
		return () => {
			this.events[event] = this.events[event].filter((x) => x !== listener);
		};
	}
	emit(event, payload) {
		for (const listener of this.events[event] || []) callListener(this._logger, event, listener, [payload]);
		for (const listener of this.events["*"] || []) callListener(this._logger, event, listener, [event, payload]);
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/gzip.mjs
function isGzipSupported() {
	return "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
}
var NATIVE_GZIP_VALIDATION_ERROR = "NativeGzipValidationError";
var GZIP_MAGIC_FIRST_BYTE = 31;
var GZIP_MAGIC_SECOND_BYTE = 139;
var GZIP_DEFLATE_METHOD = 8;
var hasGzipMagic = (bytes) => bytes.length >= 2 && bytes[0] === GZIP_MAGIC_FIRST_BYTE && bytes[1] === GZIP_MAGIC_SECOND_BYTE;
var crc32Table;
var getCrc32Table = () => {
	if (crc32Table) return crc32Table;
	crc32Table = [];
	for (let i = 0; i < 256; i++) {
		let crc = i;
		for (let j = 0; j < 8; j++) crc = 1 & crc ? 3988292384 ^ crc >>> 1 : crc >>> 1;
		crc32Table[i] = crc >>> 0;
	}
	return crc32Table;
};
var crc32 = (bytes) => {
	const table = getCrc32Table();
	let crc = 4294967295;
	for (let i = 0; i < bytes.length; i++) crc = table[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
	return (4294967295 ^ crc) >>> 0;
};
var throwNativeGzipValidationError = (reason) => {
	throw createNamedError(NATIVE_GZIP_VALIDATION_ERROR, `Native gzip produced invalid output: ${reason}`);
};
var CRC_VALIDATED_COMPRESSIONS_BEFORE_TRUST = 3;
var crcValidatedCompressions = 0;
var crcMismatchSeen = false;
var validateNativeGzip = async (compressed, inputBytes) => {
	if (compressed.size < 18) throwNativeGzipValidationError("too-short");
	const header = new Uint8Array(await compressed.slice(0, 10).arrayBuffer());
	if (!hasGzipMagic(header) || header[2] !== GZIP_DEFLATE_METHOD) throwNativeGzipValidationError("invalid-header");
	const trailer = new DataView(await compressed.slice(compressed.size - 8).arrayBuffer());
	const inputSize = inputBytes.length >>> 0;
	if (trailer.getUint32(4, true) !== inputSize) throwNativeGzipValidationError("invalid-size");
	if (crcMismatchSeen || crcValidatedCompressions < CRC_VALIDATED_COMPRESSIONS_BEFORE_TRUST) {
		if (trailer.getUint32(0, true) !== crc32(inputBytes)) {
			crcMismatchSeen = true;
			throwNativeGzipValidationError("invalid-crc");
		}
		crcValidatedCompressions++;
	}
};
var GZIP_WRITE_CHUNK_BYTES = 65536;
async function gzipCompress(input, isDebug = true, options) {
	try {
		const inputBytes = new TextEncoder().encode(input);
		const compressedStream = new globalThis.CompressionStream("gzip");
		const writer = compressedStream.writable.getWriter();
		const writeChunks = async () => {
			for (let offset = 0; offset < inputBytes.length; offset += GZIP_WRITE_CHUNK_BYTES) await writer.write(inputBytes.subarray(offset, offset + GZIP_WRITE_CHUNK_BYTES));
			await writer.close();
		};
		const writePromise = writeChunks().catch(async (err) => {
			try {
				await writer.abort(err);
			} catch {}
			throw err;
		});
		const responsePromise = new Response(compressedStream.readable).blob();
		const [compressed] = await Promise.all([responsePromise, writePromise]);
		await validateNativeGzip(compressed, inputBytes);
		return compressed;
	} catch (error) {
		if (options?.rethrow) throw error;
		if (isDebug) console.error("Failed to gzip compress data", error);
		return null;
	}
}
//#endregion
//#region node_modules/@posthog/core/dist/posthog-core-stateless.mjs
var PostHogFetchHttpError = class extends Error {
	constructor(response, reqByteLength, responseBodyDeadline, abortController) {
		super("HTTP error while fetching PostHog: status=" + response.status + ", reqByteLength=" + reqByteLength), this.response = response, this.reqByteLength = reqByteLength, this.responseBodyDeadline = responseBodyDeadline, this.abortController = abortController, this.name = "PostHogFetchHttpError", this._bodyReadTimedOut = false;
	}
	get status() {
		return this.response.status;
	}
	get retryAfterMs() {
		try {
			return parseRetryAfterMs(this.response.headers?.get("retry-after"));
		} catch {
			return;
		}
	}
	get bodyReadTimedOut() {
		return this._bodyReadTimedOut;
	}
	get text() {
		if (!this.responseBodyTextPromise) if (Date.now() >= this.responseBodyDeadline) {
			this._bodyReadTimedOut = true;
			const timeoutError = createNamedError("AbortError", "Response body read timed out");
			this.cancelResponseBody(timeoutError);
			this.responseBodyTextPromise = Promise.reject(timeoutError);
		} else {
			const responseBodyTimeout = new Promise((_resolve, reject) => {
				this.responseBodyTimer = safeSetTimeout(() => {
					this._bodyReadTimedOut = true;
					const timeoutError = createNamedError("AbortError", "Response body read timed out");
					reject(timeoutError);
					this.cancelResponseBody(timeoutError);
				}, this.responseBodyDeadline - Date.now());
			});
			let responseBodyText;
			try {
				responseBodyText = Promise.resolve(this.response.text());
			} catch (error) {
				responseBodyText = Promise.reject(error);
			}
			this.responseBodyTextPromise = Promise.race([responseBodyText, responseBodyTimeout]).finally(() => clearTimeout(this.responseBodyTimer));
		}
		return this.responseBodyTextPromise;
	}
	get json() {
		return this.text.then((text) => JSON.parse(text));
	}
	cancelResponseBody(reason) {
		clearTimeout(this.responseBodyTimer);
		if (!this.abortController.signal.aborted) this.abortController.abort(reason);
		(async () => {
			try {
				await this.response.body?.cancel();
			} catch {}
		})();
	}
};
var PostHogFetchNetworkError = class extends Error {
	constructor(error) {
		super("Network error while fetching PostHog", error instanceof Error ? { cause: error } : {}), this.error = error, this.name = "PostHogFetchNetworkError";
	}
};
var FLAG_CALLED_OPTION_PROPERTIES = Object.values(EVENT_OPTION_LEGACY_PROPERTIES);
var applyCallerFeatureFlagOverrides = (target, callerProperties) => {
	for (const key of Object.keys(callerProperties)) if (key.startsWith("$feature/") || "$active_feature_flags" === key) target[key] = callerProperties[key];
};
async function logFlushError(err) {
	if (err instanceof PostHogFetchHttpError) {
		let text = "";
		try {
			text = await err.text;
		} catch {
			if (err.bodyReadTimedOut) text = "<response body read timed out>";
		}
		console.error(`Error while flushing PostHog: message=${err.message}, response body=${text}`, err);
	} else console.error("Error while flushing PostHog", err);
	return Promise.resolve();
}
function isPostHogFetchError(err) {
	return "object" == typeof err && (err instanceof PostHogFetchHttpError || isPostHogFetchNetworkError(err));
}
function isPostHogFetchNetworkError(err) {
	return err instanceof PostHogFetchNetworkError;
}
function isRetryableFlagsFetchError(err) {
	if (err instanceof PostHogFetchHttpError) return 502 === err.status || 504 === err.status;
	if (!(err instanceof PostHogFetchNetworkError)) return false;
	const cause = err.error;
	return "ECONNREFUSED" !== (cause?.code ?? cause?.cause?.code);
}
var OTLP_MAX_BODY_BYTES = 10485760;
function byteLengthOf(body) {
	try {
		if ("string" != typeof body) return body instanceof Uint8Array ? body.byteLength : body.size;
		if ("u" > typeof Buffer) return Buffer.byteLength(body, STRING_FORMAT);
		return new TextEncoder().encode(body).length;
	} catch {
		return 0;
	}
}
function isPostHogFetchContentTooLargeError(err) {
	return "object" == typeof err && err instanceof PostHogFetchHttpError && 413 === err.status;
}
function isPostHogFetchRetryableError(err) {
	if (err instanceof PostHogFetchHttpError) return 408 === err.status || 429 === err.status || err.status >= 500;
	return isPostHogFetchNetworkError(err);
}
function isPostHogEventProperties(value) {
	return null !== value && "object" == typeof value && !Array.isArray(value);
}
function isWellFormedQueueItem(item) {
	if ("object" != typeof item || null === item || Array.isArray(item)) return false;
	return isPostHogEventProperties(item.message);
}
var DEFAULT_QUEUE_ROUTE = "default";
var PostHogCoreStateless = class {
	getErrorPropertiesBuilder() {
		if (!this._errorPropertiesBuilder) this._errorPropertiesBuilder = this.createErrorPropertiesBuilder();
		return this._errorPropertiesBuilder;
	}
	createErrorPropertiesBuilder() {
		return new ErrorPropertiesBuilder([
			new ErrorCoercer(),
			new ObjectCoercer(),
			new StringCoercer(),
			new PrimitiveCoercer()
		], createDefaultStackParser());
	}
	getEvaluationRuntime() {}
	getFlagsResponseFormat() {
		return {
			version: 2,
			read: (body) => normalizeFlagsResponse(body)
		};
	}
	get apiKey() {
		return this.projectToken;
	}
	constructor(projectToken, options = {}) {
		this.flushPromise = null;
		this.pendingFlushPromise = null;
		this.flushPromises = /* @__PURE__ */ new Set();
		this._dequeuedMessagesCount = 0;
		this.shutdownPromise = null;
		this._otlpSendsController = new AbortController();
		this.otlpBatchesSent = 0;
		this.promiseQueue = new PromiseQueue();
		this._events = new SimpleEventEmitter();
		this._isInitialized = false;
		const normalizedProjectToken = "string" == typeof projectToken ? projectToken.trim() : "";
		const normalizedHost = "string" == typeof options.host ? options.host.trim() : "";
		const missingProjectToken = !normalizedProjectToken;
		this._logger = createLogger("[PostHog]", this.logMsgIfDebug.bind(this));
		if (missingProjectToken) this._logger.error("You must pass your PostHog project token. The client will be disabled.");
		this.projectToken = normalizedProjectToken;
		this.host = removeTrailingSlash(normalizedHost || "https://us.i.posthog.com");
		this.flushAt = options.flushAt ? Math.max(options.flushAt, 1) : 20;
		this.maxBatchSize = Math.max(this.flushAt, options.maxBatchSize ?? 100);
		this.maxQueueSize = Math.max(this.flushAt, options.maxQueueSize ?? 1e3);
		this.flushInterval = options.flushInterval ?? 1e4;
		this.preloadFeatureFlags = options.preloadFeatureFlags ?? true;
		this.defaultOptIn = options.defaultOptIn ?? true;
		this.disableSurveys = options.disableSurveys ?? false;
		this._retryOptions = {
			retryCount: options.fetchRetryCount ?? 3,
			retryDelay: options.fetchRetryDelay ?? 3e3,
			retryCheck: isPostHogFetchRetryableError
		};
		this.requestTimeout = options.requestTimeout ?? 1e4;
		this.featureFlagsRequestTimeoutMs = options.featureFlagsRequestTimeoutMs ?? 3e3;
		this.featureFlagsRequestMaxRetries = options.featureFlagsRequestMaxRetries ?? 1;
		this.remoteConfigRequestTimeoutMs = options.remoteConfigRequestTimeoutMs ?? 3e3;
		this.disableGeoip = options.disableGeoip ?? true;
		this.disabled = (options.disabled ?? false) || missingProjectToken;
		this.historicalMigration = options?.historicalMigration ?? false;
		this._initPromise = Promise.resolve();
		this._isInitialized = true;
		this.evaluationContexts = options?.evaluationContexts ?? options?.evaluationEnvironments;
		if (options?.evaluationEnvironments && !options?.evaluationContexts) this._logger.warn("evaluationEnvironments is deprecated. Use evaluationContexts instead. This property will be removed in a future version.");
		this.disableCompression = !this.isCompressionAvailable() || (options?.disableCompression ?? false);
	}
	logMsgIfDebug(fn) {
		if (this.isDebug) fn();
	}
	wrap(fn) {
		if (this.disabled) return void this._logger.warn("The client is disabled");
		if (this._isInitialized) return fn();
		this._initPromise.then(() => fn());
	}
	getCommonEventProperties() {
		return {
			$lib: this.getLibraryId(),
			$lib_version: this.getLibraryVersion()
		};
	}
	get optedOut() {
		return this.getPersistedProperty(types_PostHogPersistedProperty.OptedOut) ?? !this.defaultOptIn;
	}
	async optIn() {
		this.wrap(() => {
			this.setPersistedProperty(types_PostHogPersistedProperty.OptedOut, false);
		});
	}
	async optOut() {
		this.wrap(() => {
			this.setPersistedProperty(types_PostHogPersistedProperty.OptedOut, true);
		});
	}
	on(event, cb) {
		return this._events.on(event, cb);
	}
	debug(enabled = true) {
		this.removeDebugCallback?.();
		if (enabled) {
			const removeDebugCallback = this.on("*", (event, payload) => this._logger.info(event, this.describeDebugPayload(payload)));
			this.removeDebugCallback = () => {
				removeDebugCallback();
				this.removeDebugCallback = void 0;
			};
		}
	}
	get isDebug() {
		return !!this.removeDebugCallback;
	}
	describeDebugPayload(payload) {
		return payload;
	}
	get isDisabled() {
		return this.disabled;
	}
	buildPayload(payload) {
		const userProperties = payload.properties || {};
		let properties = this.mergeCommonEventProperties(userProperties);
		applyCallerFeatureFlagOverrides(properties, userProperties);
		if ("$feature_flag_called" === payload.event && false === properties.$feature_flag_has_experiment && this.isMinimalFlagCalledEventsEnabled()) properties = minimizeFlagCalledEventProperties(properties, FLAG_CALLED_OPTION_PROPERTIES.concat(this.getMinimalFlagCalledEventsKeep()));
		return {
			distinct_id: payload.distinct_id,
			event: payload.event,
			properties
		};
	}
	mergeCommonEventProperties(properties) {
		return {
			...properties,
			...this.getCommonEventProperties()
		};
	}
	isMinimalFlagCalledEventsEnabled() {
		return false;
	}
	getMinimalFlagCalledEventsKeep() {
		return [];
	}
	addPendingPromise(promise) {
		return this.promiseQueue.add(promise);
	}
	identifyStateless(distinctId, properties, options) {
		this.wrap(() => {
			const payload = { ...this.buildPayload({
				distinct_id: distinctId,
				event: "$identify",
				properties
			}) };
			this.enqueue("identify", payload, options);
		});
	}
	async identifyStatelessImmediate(distinctId, properties, options) {
		const payload = { ...this.buildPayload({
			distinct_id: distinctId,
			event: "$identify",
			properties
		}) };
		await this.sendImmediate("identify", payload, options);
	}
	captureStateless(distinctId, event, properties, options) {
		this.wrap(() => {
			const payload = this.buildPayload({
				distinct_id: distinctId,
				event,
				properties
			});
			this.enqueue("capture", payload, options);
		});
	}
	async captureStatelessImmediate(distinctId, event, properties, options) {
		const payload = this.buildPayload({
			distinct_id: distinctId,
			event,
			properties
		});
		await this.sendImmediate("capture", payload, options);
	}
	aliasStateless(alias, distinctId, properties, options) {
		this.wrap(() => {
			const payload = this.buildPayload({
				event: "$create_alias",
				distinct_id: distinctId,
				properties: {
					...properties || {},
					distinct_id: distinctId,
					alias
				}
			});
			this.enqueue("alias", payload, options);
		});
	}
	async aliasStatelessImmediate(alias, distinctId, properties, options) {
		const payload = this.buildPayload({
			event: "$create_alias",
			distinct_id: distinctId,
			properties: {
				...properties || {},
				distinct_id: distinctId,
				alias
			}
		});
		await this.sendImmediate("alias", payload, options);
	}
	groupIdentifyStateless(groupType, groupKey, groupProperties, options, distinctId, eventProperties) {
		this.wrap(() => {
			const payload = this.buildPayload({
				distinct_id: distinctId || `$${groupType}_${groupKey}`,
				event: "$groupidentify",
				properties: {
					$group_type: groupType,
					$group_key: groupKey,
					$group_set: groupProperties || {},
					...eventProperties || {}
				}
			});
			this.enqueue("capture", payload, options);
		});
	}
	async groupIdentifyStatelessImmediate(groupType, groupKey, groupProperties, options, distinctId, eventProperties) {
		const payload = this.buildPayload({
			distinct_id: distinctId || `$${groupType}_${groupKey}`,
			event: "$groupidentify",
			properties: {
				$group_type: groupType,
				$group_key: groupKey,
				$group_set: groupProperties || {},
				...eventProperties || {}
			}
		});
		await this.sendImmediate("capture", payload, options);
	}
	async getRemoteConfig() {
		await this._initPromise;
		let host = this.host;
		if ("https://us.i.posthog.com" === host) host = "https://us-assets.i.posthog.com";
		else if ("https://eu.i.posthog.com" === host) host = "https://eu-assets.i.posthog.com";
		const url = `${host}/array/${this.projectToken}/config`;
		const fetchOptions = {
			method: "GET",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json"
			}
		};
		return this.fetchWithRetry(url, fetchOptions, {
			type: "required",
			consume: (response) => response.json()
		}, { retryCount: 0 }, this.remoteConfigRequestTimeoutMs).catch((error) => {
			this._logger.error("Remote config could not be loaded", error);
			this._events.emit("error", error);
		});
	}
	async getFlags(distinctId, groups = {}, personProperties = {}, groupProperties = {}, extraPayload = {}, fetchConfig = false) {
		await this._initPromise;
		const responseFormat = this.getFlagsResponseFormat();
		const configParam = fetchConfig ? "&config=true" : "";
		const url = `${this.host}/flags/?v=${responseFormat.version}${configParam}`;
		const requestData = {
			token: this.projectToken,
			distinct_id: distinctId,
			groups,
			person_properties: personProperties,
			group_properties: groupProperties,
			...extraPayload
		};
		if (personProperties.$device_id) requestData.$device_id = personProperties.$device_id;
		if (this.evaluationContexts && this.evaluationContexts.length > 0) requestData.evaluation_contexts = this.evaluationContexts;
		const evaluationRuntime = this.getEvaluationRuntime();
		if (evaluationRuntime) requestData.evaluation_runtime = evaluationRuntime;
		const fetchOptions = {
			method: "POST",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json"
			},
			body: JSON.stringify(requestData)
		};
		this._logger.info("Flags URL", url);
		return this.fetchWithRetry(url, fetchOptions, {
			type: "required",
			consume: (response) => response.json()
		}, {
			retryCount: this.featureFlagsRequestMaxRetries,
			retryCheck: isRetryableFlagsFetchError
		}, this.featureFlagsRequestTimeoutMs).then((response) => ({
			success: true,
			response: responseFormat.read(response)
		})).catch((error) => {
			this._events.emit("error", error);
			return {
				success: false,
				error: this.categorizeRequestError(error)
			};
		});
	}
	categorizeRequestError(error) {
		if (error instanceof PostHogFetchHttpError) return {
			type: "api_error",
			statusCode: error.status
		};
		if (error instanceof PostHogFetchNetworkError) {
			const cause = error.error;
			if (cause instanceof Error && ("AbortError" === cause.name || "TimeoutError" === cause.name)) return { type: "timeout" };
			return { type: "connection_error" };
		}
		return { type: "unknown_error" };
	}
	async getFeatureFlagStateless(key, distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip) {
		await this._initPromise;
		const flagDetailResponse = await this.getFeatureFlagDetailStateless(key, distinctId, groups, personProperties, groupProperties, disableGeoip);
		if (void 0 === flagDetailResponse) return {
			response: void 0,
			requestId: void 0
		};
		let response = getFeatureFlagValue(flagDetailResponse.response);
		if (void 0 === response) response = false;
		return {
			response,
			requestId: flagDetailResponse.requestId
		};
	}
	async getFeatureFlagDetailStateless(key, distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip) {
		await this._initPromise;
		const flagsResponse = await this.getFeatureFlagDetailsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, [key]);
		if (void 0 === flagsResponse) return;
		return {
			response: flagsResponse.flags[key],
			requestId: flagsResponse.requestId,
			evaluatedAt: flagsResponse.evaluatedAt
		};
	}
	async getFeatureFlagPayloadStateless(key, distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip) {
		await this._initPromise;
		const payloads = await this.getFeatureFlagPayloadsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, [key]);
		if (!payloads) return;
		const response = payloads[key];
		if (void 0 === response) return null;
		return response;
	}
	async getFeatureFlagPayloadsStateless(distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip, flagKeysToEvaluate) {
		await this._initPromise;
		return (await this.getFeatureFlagsAndPayloadsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, flagKeysToEvaluate)).payloads;
	}
	async getFeatureFlagsStateless(distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys) {
		await this._initPromise;
		return await this.getFeatureFlagsAndPayloadsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys);
	}
	async getFeatureFlagsAndPayloadsStateless(distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys) {
		await this._initPromise;
		const featureFlagDetails = await this.getFeatureFlagDetailsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys);
		if (!featureFlagDetails) return {
			flags: void 0,
			payloads: void 0,
			requestId: void 0
		};
		return {
			flags: featureFlagDetails.featureFlags,
			payloads: featureFlagDetails.featureFlagPayloads,
			requestId: featureFlagDetails.requestId
		};
	}
	async getFeatureFlagDetailsStateless(distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys) {
		await this._initPromise;
		const extraPayload = { geoip_disable: disableGeoip ?? this.disableGeoip };
		if (flagKeysToEvaluate) extraPayload["flag_keys_to_evaluate"] = flagKeysToEvaluate;
		const personKeysKnownAbsent = knownAbsentPropertyKeys?.personPropertyKeysKnownAbsent;
		if (personKeysKnownAbsent && personKeysKnownAbsent.length > 0) extraPayload["person_property_keys_known_absent"] = [...personKeysKnownAbsent];
		const groupKeysKnownAbsent = Object.fromEntries(Object.entries(knownAbsentPropertyKeys?.groupPropertyKeysKnownAbsent ?? {}).filter(([, keys]) => keys && keys.length > 0).map(([groupType, keys]) => [groupType, [...keys]]));
		if (Object.keys(groupKeysKnownAbsent).length > 0) extraPayload["group_property_keys_known_absent"] = groupKeysKnownAbsent;
		const result = await this.getFlags(distinctId, groups, personProperties, groupProperties, extraPayload);
		if (!result.success) return;
		const flagsResponse = result.response;
		if (flagsResponse.errorsWhileComputingFlags) console.error("[FEATURE FLAGS] Error while computing feature flags, some flags may be missing or incorrect. Learn more at https://posthog.com/docs/feature-flags/best-practices");
		if (flagsResponse.quotaLimited?.includes("feature_flags")) {
			console.warn("[FEATURE FLAGS] Feature flags quota limit exceeded - feature flags unavailable. Learn more about billing limits at https://posthog.com/docs/billing/limits-alerts");
			return {
				flags: {},
				featureFlags: {},
				featureFlagPayloads: {},
				requestId: flagsResponse?.requestId,
				quotaLimited: flagsResponse.quotaLimited
			};
		}
		return flagsResponse;
	}
	async getSurveysStateless() {
		await this._initPromise;
		if (this.disabled) return [];
		if (true === this.disableSurveys) {
			this._logger.info("Loading surveys is disabled.");
			return [];
		}
		const url = `${this.host}/api/surveys/?token=${this.projectToken}`;
		const fetchOptions = {
			method: "GET",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json"
			}
		};
		const newSurveys = (await this.fetchWithRetry(url, fetchOptions, {
			type: "required",
			consume: (response) => {
				if (200 !== response.status || !response.json) {
					const msg = `Surveys API could not be loaded: ${response.status}`;
					const error = new Error(msg);
					this._logger.error(error);
					this._events.emit("error", new Error(msg));
					return Promise.resolve(void 0);
				}
				return response.json();
			}
		}).catch((error) => {
			this._logger.error("Surveys API could not be loaded", error);
			this._events.emit("error", error);
		}))?.surveys;
		if (newSurveys) this._logger.info("Surveys fetched from API: ", JSON.stringify(newSurveys));
		return newSurveys ?? [];
	}
	get props() {
		if (!this._props) this._props = this.getPersistedProperty(types_PostHogPersistedProperty.Props);
		return this._props || {};
	}
	set props(val) {
		this._props = val;
	}
	async register(properties) {
		this.wrap(() => {
			this.props = {
				...this.props,
				...properties
			};
			this.setPersistedProperty(types_PostHogPersistedProperty.Props, this.props);
		});
	}
	async unregister(property) {
		this.wrap(() => {
			delete this.props[property];
			this.setPersistedProperty(types_PostHogPersistedProperty.Props, this.props);
		});
	}
	processBeforeEnqueue(message) {
		return message;
	}
	async flushStorage() {}
	getQueueRouteKey(_message) {
		return DEFAULT_QUEUE_ROUTE;
	}
	persistedQueueKeyForRoute(_route) {
		return types_PostHogPersistedProperty.Queue;
	}
	getActiveQueueRoutes() {
		return [DEFAULT_QUEUE_ROUTE];
	}
	getRouteQueue(route) {
		return this.getPersistedProperty(this.persistedQueueKeyForRoute(route)) || [];
	}
	enqueue(type, _message, options, explicitRoute) {
		this.wrap(() => {
			if (this.optedOut) return void this._events.emit(type, "Library is disabled. Not sending event. To re-enable, call posthog.optIn()");
			let message = this.prepareMessage(_message, options);
			message = this.processBeforeEnqueue(message);
			if (null === message) return;
			message = this.normalizeMessage(message);
			const queueKey = this.persistedQueueKeyForRoute(explicitRoute ?? this.getQueueRouteKey(message));
			const queue = this.getPersistedProperty(queueKey) || [];
			if (queue.length >= this.maxQueueSize) {
				queue.shift();
				this._logger.warn("Queue is full, the oldest event is dropped.");
			}
			queue.push({ message });
			this.setPersistedProperty(queueKey, queue);
			this._events.emit(type, message);
			if (queue.length >= this.flushAt) this.flushBackground();
			if (this.flushInterval && !this._flushTimer) this._flushTimer = safeSetTimeout(() => this.flushBackground(), this.flushInterval);
		});
	}
	async sendImmediate(type, _message, options, explicitRoute) {
		if (this.disabled) return void this._logger.warn("The client is disabled");
		if (!this._isInitialized) await this._initPromise;
		if (this.optedOut) return void this._events.emit(type, "Library is disabled. Not sending event. To re-enable, call posthog.optIn()");
		let message = this.prepareMessage(_message, options);
		message = this.processBeforeEnqueue(message);
		if (null === message) return;
		message = this.normalizeMessage(message);
		try {
			await this.sendBatch([message], void 0, explicitRoute ?? this.getQueueRouteKey(message));
		} catch (err) {
			this._events.emit("error", err);
		}
	}
	batchByteTarget() {}
	batchEventBytes(_message) {
		return 0;
	}
	resendBatchSize(_messages) {}
	countWithinBatchByteTarget(messages) {
		const target = this.batchByteTarget();
		if (void 0 === target) return messages.length;
		let total = 0;
		for (let index = 0; index < messages.length; index++) {
			const message = messages[index];
			const bytes = void 0 === message ? 0 : this.batchEventBytes(message);
			if (index > 0 && total + bytes > target) return index;
			total += bytes;
		}
		return messages.length;
	}
	normalizeMessage(message) {
		const { type: _type, library, library_version, ...sanitizedMessage } = message;
		let properties = isPostHogEventProperties(sanitizedMessage.properties) ? sanitizedMessage.properties : void 0;
		if (void 0 !== library && properties?.$lib === void 0) properties = {
			...properties || {},
			$lib: library
		};
		if (void 0 !== library_version && properties?.$lib_version === void 0) properties = {
			...properties || {},
			$lib_version: library_version
		};
		if (properties) sanitizedMessage.properties = properties;
		sanitizedMessage.uuid = getEventUuid(sanitizedMessage.uuid, () => this.generateEventUuid());
		return sanitizedMessage;
	}
	normalizeTimestampForWire(timestamp) {
		const parsedTimestamp = timestamp instanceof Date ? timestamp : "string" == typeof timestamp ? new Date(timestamp) : null;
		if (!parsedTimestamp || Number.isNaN(parsedTimestamp.getTime())) return timestamp;
		const normalized = parsedTimestamp.toISOString();
		const fractionalSeconds = "string" == typeof timestamp ? timestamp.match(/\.(\d+)(?:Z|[+-]\d{2}:?\d{2})?$/i)?.[1] : void 0;
		return fractionalSeconds && fractionalSeconds.length > 3 ? normalized.replace(/\.\d{3}Z$/, `.${fractionalSeconds}Z`) : normalized;
	}
	generateEventUuid() {
		return uuidv7();
	}
	prepareMessage(_message, options) {
		const message = {
			..._message,
			timestamp: options?.timestamp ? options?.timestamp : currentISOTime(),
			uuid: getEventUuid(options?.uuid, () => this.generateEventUuid())
		};
		if (options?.disableGeoip ?? this.disableGeoip) {
			if (!isPostHogEventProperties(message.properties)) message.properties = {};
			message.properties["$geoip_disable"] = true;
		}
		if (message.distinctId) {
			message.distinct_id = message.distinctId;
			delete message.distinctId;
		}
		return message;
	}
	clearFlushTimer() {
		if (this._flushTimer) {
			clearTimeout(this._flushTimer);
			this._flushTimer = void 0;
		}
	}
	flushBackground() {
		if (this.pendingFlushPromise) return;
		this.flushAutomatic().catch(async (err) => {
			await logFlushError(err);
		});
	}
	flushAutomatic() {
		return this.flush();
	}
	flushHoldMs() {
		return 0;
	}
	async waitForPendingPromises(maxPromiseId, ignoredPromises = []) {
		const ignoredPendingPromises = ignoredPromises.filter((promise) => !!promise);
		let iteration = 0;
		while (true) {
			const promises = this.promiseQueue.getPromises([...ignoredPendingPromises, ...this.flushPromises], maxPromiseId);
			if (0 === promises.length) return;
			if (iteration > 0) this._logger.debug(`flush() re-checking ${promises.length} pending promise(s) before flushing`);
			await Promise.all(promises.map((promise) => promise.catch(() => {})));
			iteration++;
		}
	}
	flushWithPendingPromises() {
		return this.flushInternal(true);
	}
	flush() {
		return this.flushInternal(false);
	}
	flushInternal(waitForPendingPromises) {
		if (this.disabled) return Promise.resolve();
		if (!waitForPendingPromises && this.pendingFlushPromise) return this.pendingFlushPromise;
		const previousFlushPromise = this.flushPromise;
		const maxPromiseId = this.promiseQueue.maxId;
		const nextFlushPromise = Promise.resolve().then(() => {
			if (waitForPendingPromises) return this.waitForPendingPromises(maxPromiseId, [previousFlushPromise, nextFlushPromise]);
		}).then(() => allSettled([previousFlushPromise])).then(() => {
			if (this.pendingFlushPromise === nextFlushPromise) this.pendingFlushPromise = null;
			if (this.flushHoldMs() > 0) return;
			return this._flush();
		});
		this.pendingFlushPromise = nextFlushPromise;
		this.flushPromise = nextFlushPromise;
		this.flushPromises.add(nextFlushPromise);
		this.addPendingPromise(nextFlushPromise);
		allSettled([nextFlushPromise]).then(() => {
			this.flushPromises.delete(nextFlushPromise);
			if (this.pendingFlushPromise === nextFlushPromise) this.pendingFlushPromise = null;
			if (this.flushPromise === nextFlushPromise) this.flushPromise = null;
		});
		return nextFlushPromise;
	}
	getCustomHeaders() {
		const customUserAgent = this.getCustomUserAgent();
		const headers = {};
		if (customUserAgent && "" !== customUserAgent) headers["User-Agent"] = customUserAgent;
		return headers;
	}
	isCompressionAvailable() {
		return isGzipSupported();
	}
	compressPayload(payload) {
		return gzipCompress(payload, this.isDebug);
	}
	getBatchEndpointPath(_route) {
		return "/batch/";
	}
	async sendBatch(batchMessages, retryOptions, route = DEFAULT_QUEUE_ROUTE) {
		const data = {
			api_key: this.projectToken,
			batch: batchMessages.map((message) => {
				if (!message) return message;
				const timestamp = this.normalizeTimestampForWire(message.timestamp);
				return timestamp === message.timestamp ? message : {
					...message,
					timestamp
				};
			}),
			sent_at: currentISOTime()
		};
		if (this.historicalMigration) data.historical_migration = true;
		const payload = safeJsonStringify(data);
		const url = `${this.host}${this.getBatchEndpointPath(route)}`;
		const gzippedPayload = this.disableCompression ? null : await this.compressPayload(payload);
		const fetchOptions = {
			method: "POST",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json",
				...null !== gzippedPayload && { "Content-Encoding": "gzip" }
			},
			body: gzippedPayload || payload
		};
		await this.fetchWithRetry(url, fetchOptions, { type: "successful-write" }, retryOptions);
	}
	async _flush() {
		this.clearFlushTimer();
		await this._initPromise;
		const routes = this.getActiveQueueRoutes();
		if (!routes.some((route) => this.getRouteQueue(route).length > 0)) return;
		const sentMessages = [];
		let firstError;
		for (const route of routes) try {
			await this._flushRoute(route, sentMessages);
		} catch (err) {
			if (void 0 === firstError) firstError = err;
		}
		if (void 0 !== firstError) throw firstError;
		if (sentMessages.length > 0) this._events.emit("flush", sentMessages);
	}
	shouldRetainBatchOnError(error) {
		return error instanceof PostHogFetchNetworkError;
	}
	async _flushRoute(route, sentMessages) {
		const queueKey = this.persistedQueueKeyForRoute(route);
		let queue = this.getPersistedProperty(queueKey) || [];
		const wellFormedQueue = queue.filter(isWellFormedQueueItem);
		if (wellFormedQueue.length < queue.length) {
			const dropped = queue.length - wellFormedQueue.length;
			this._logger.warn(`Dropped ${dropped} malformed event(s) from the stored queue.`);
			this.setPersistedProperty(queueKey, wellFormedQueue);
			this._dequeuedMessagesCount += dropped;
			queue = wellFormedQueue;
			if (!queue.length) return void await this.flushStorage();
		}
		if (!queue.length) return;
		const originalQueueLength = queue.length;
		let sentFromRoute = 0;
		while (queue.length > 0 && sentFromRoute < originalQueueLength) {
			const countItems = queue.slice(0, this.maxBatchSize);
			const countMessages = countItems.map((item) => void 0 === item.message ? item.message : this.normalizeMessage(item.message));
			const batchSize = Math.min(this.countWithinBatchByteTarget(countMessages), this.resendBatchSize(countMessages) ?? countMessages.length);
			const batchItems = countItems.slice(0, batchSize);
			const batchMessages = countMessages.slice(0, batchSize);
			const persistQueueChange = async (keepIndices) => {
				const removedBatchItems = keepIndices ? batchItems.filter((_, index) => !keepIndices.has(index)) : batchItems;
				if (0 === removedBatchItems.length) return void await this.flushStorage();
				const refreshedQueue = this.getPersistedProperty(queueKey) || [];
				const removedQueueIndices = /* @__PURE__ */ new Set();
				const findQueueIndex = (matches) => refreshedQueue.findIndex((item, index) => !removedQueueIndices.has(index) && matches(item));
				for (const batchItem of removedBatchItems) {
					let queueIndex = findQueueIndex((item) => item === batchItem);
					const uuid = batchItem.message?.uuid;
					if (-1 === queueIndex && "string" == typeof uuid && uuid.length > 0) queueIndex = findQueueIndex((item) => item.message?.uuid === uuid);
					if (-1 !== queueIndex) removedQueueIndices.add(queueIndex);
				}
				const newQueue = refreshedQueue.filter((_, index) => !removedQueueIndices.has(index));
				this.setPersistedProperty(queueKey, newQueue);
				queue = newQueue;
				this._dequeuedMessagesCount += removedBatchItems.length;
				await this.flushStorage();
			};
			const retryOptions = { retryCheck: (err) => {
				if (isPostHogFetchContentTooLargeError(err)) return false;
				return isPostHogFetchRetryableError(err);
			} };
			let outcome;
			try {
				outcome = await this.sendBatch(batchMessages, retryOptions, route);
			} catch (err) {
				if (isPostHogFetchContentTooLargeError(err) && batchMessages.length > 1) {
					this.maxBatchSize = Math.max(1, Math.floor(batchMessages.length / 2));
					this.batchSizeBeforeTimeout = void 0;
					this._logger.warn(`Received 413 when sending batch of size ${batchMessages.length}, reducing batch size to ${this.maxBatchSize}`);
					continue;
				}
				if (!this.shouldRetainBatchOnError(err)) await persistQueueChange();
				this._events.emit("error", err);
				throw err;
			}
			const keepIndices = outcome ? new Set(outcome.keepIndices) : void 0;
			if (outcome?.tooLarge && keepIndices && keepIndices.size > 1) {
				if (keepIndices.size < batchMessages.length) await persistQueueChange(keepIndices);
				this.maxBatchSize = Math.max(1, Math.floor(keepIndices.size / 2));
				this.batchSizeBeforeTimeout = void 0;
				this._logger.warn(`Received 413 when sending batch of size ${keepIndices.size}, reducing batch size to ${this.maxBatchSize}`);
				continue;
			}
			if (keepIndices && keepIndices.size > 0) {
				if (outcome?.timedOut && keepIndices.size > 1) {
					this.batchSizeBeforeTimeout ??= this.maxBatchSize;
					this.maxBatchSize = Math.max(1, Math.floor(keepIndices.size / 2));
					this._logger.warn(`Request timed out when sending batch of size ${keepIndices.size}, reducing batch size to ${this.maxBatchSize}`);
				}
				await persistQueueChange(keepIndices);
				sentMessages.push(...batchMessages.filter((_, index) => !keepIndices.has(index)));
				return;
			}
			await persistQueueChange();
			sentMessages.push(...batchMessages);
			sentFromRoute += batchMessages.length;
			if (void 0 !== this.batchSizeBeforeTimeout) {
				this.maxBatchSize = Math.min(this.batchSizeBeforeTimeout, 2 * this.maxBatchSize);
				if (this.maxBatchSize >= this.batchSizeBeforeTimeout) this.batchSizeBeforeTimeout = void 0;
			}
		}
	}
	async _sendOtlpBatch({ path, auth, payload }) {
		if (this.disabled) return {
			kind: "fatal",
			error: /* @__PURE__ */ new Error("The client is disabled")
		};
		const signal = this._otlpSendsController.signal;
		let serialized;
		try {
			serialized = JSON.stringify(payload);
		} catch (error) {
			this.logMsgIfDebug(() => console.warn(`[PostHog] Could not serialize a ${path} batch; reporting it as too large`, error));
			return {
				kind: "too-large",
				measuredLocally: true
			};
		}
		const payloadBytes = byteLengthOf(serialized);
		if (payloadBytes > OTLP_MAX_BODY_BYTES) {
			this.logMsgIfDebug(() => console.warn(`[PostHog] Not sending a ${path} batch of ${payloadBytes} bytes: the endpoint accepts at most ${OTLP_MAX_BODY_BYTES}`));
			return {
				kind: "too-large",
				measuredLocally: true
			};
		}
		const url = "bearer" === auth ? `${this.host}/i/v1/${path}` : `${this.host}/i/v1/${path}?token=${encodeURIComponent(this.projectToken)}`;
		const gzippedPayload = this.disableCompression ? null : await this.compressPayload(serialized);
		const body = gzippedPayload || serialized;
		const fetchOptions = {
			method: "POST",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json",
				..."bearer" === auth && { Authorization: `Bearer ${this.projectToken}` },
				...null !== gzippedPayload && { "Content-Encoding": "gzip" }
			},
			body
		};
		try {
			await this.fetchWithRetry(url, fetchOptions, { type: "successful-write" }, {
				signal,
				retryCheck: (err) => {
					if (isPostHogFetchContentTooLargeError(err)) return false;
					if (err instanceof PostHogFetchHttpError && void 0 !== err.retryAfterMs) return false;
					return isPostHogFetchRetryableError(err);
				}
			});
			this.otlpBatchesSent++;
			return { kind: "ok" };
		} catch (err) {
			if (isPostHogFetchContentTooLargeError(err)) return { kind: "too-large" };
			if (isPostHogFetchRetryableError(err)) {
				const retryAfterMs = err instanceof PostHogFetchHttpError ? err.retryAfterMs : void 0;
				return {
					kind: "retry-later",
					error: err,
					...void 0 !== retryAfterMs && { retryAfterMs },
					...signal.aborted && { cancelled: true }
				};
			}
			return {
				kind: "fatal",
				error: err
			};
		}
	}
	cancelOtlpSends(reason) {
		this._otlpSendsController.abort(reason);
	}
	resumeOtlpSends() {
		if (this._otlpSendsController.signal.aborted) this._otlpSendsController = new AbortController();
	}
	async _sendLogsBatch(payload) {
		return this._sendOtlpBatch({
			path: "logs",
			auth: "query-token",
			payload
		});
	}
	async _sendMetricsBatch(payload) {
		return this._sendOtlpBatch({
			path: "metrics",
			auth: "query-token",
			payload
		});
	}
	async _sendTracesBatch(payload) {
		return this._sendOtlpBatch({
			path: "traces",
			auth: "bearer",
			payload
		});
	}
	async fetchWithRetry(url, options, responseHandling, retryOptions, requestTimeout) {
		const reqByteLength = byteLengthOf(options.body ? options.body : "");
		const retriableOptions = {
			...this._retryOptions,
			...retryOptions
		};
		let attempt = 0;
		const { signal } = retriableOptions;
		return await retriable(async () => {
			attempt++;
			if (signal?.aborted) throw new PostHogFetchNetworkError(signal.reason);
			const ctrl = new AbortController();
			const timeoutMs = requestTimeout ?? this.requestTimeout;
			const requestDeadline = Date.now() + timeoutMs;
			let timer;
			let onCancel;
			const deadline = new Promise((_resolve, reject) => {
				timer = safeSetTimeout(() => {
					const timeoutError = createNamedError("AbortError", `Request timed out after ${timeoutMs}ms`);
					reject(timeoutError);
					ctrl.abort(timeoutError);
				}, timeoutMs);
				onCancel = () => {
					reject(signal?.reason);
					ctrl.abort(signal?.reason);
				};
				signal?.addEventListener("abort", onCancel, { once: true });
			});
			let res;
			let responseAccepted = false;
			let cancellation;
			const cancelBody = () => cancellation ??= (async () => {
				try {
					await res?.body?.cancel();
				} catch {}
			})();
			try {
				let fetchPromise;
				try {
					fetchPromise = this.fetch(url, {
						signal: ctrl.signal,
						...options
					});
				} catch (e) {
					throw new PostHogFetchNetworkError(e);
				}
				fetchPromise.then((lateResponse) => {
					if (ctrl.signal.aborted && !responseAccepted) Promise.resolve(lateResponse.body?.cancel()).catch(() => {});
				}).catch(() => {});
				try {
					res = await Promise.race([fetchPromise, deadline]);
					responseAccepted = true;
				} catch (e) {
					throw new PostHogFetchNetworkError(e);
				}
				const isNoCors = "no-cors" === options.mode;
				const maxSuccessStatus = "successful-write" === responseHandling.type ? 300 : 400;
				if (!isNoCors && (res.status < 200 || res.status >= maxSuccessStatus)) throw new PostHogFetchHttpError(res, reqByteLength, requestDeadline, ctrl);
				if ("successful-write" === responseHandling.type) {
					try {
						await Promise.race([cancelBody(), deadline]);
					} catch {}
					return;
				}
				try {
					return await Promise.race([responseHandling.consume(res), deadline]);
				} catch (e) {
					if (ctrl.signal.aborted) throw new PostHogFetchNetworkError(e);
					throw e;
				}
			} finally {
				clearTimeout(timer);
				if (onCancel) signal?.removeEventListener("abort", onCancel);
				if (ctrl.signal.aborted && res) cancelBody();
			}
		}, {
			...retriableOptions,
			retryCheck: (error) => {
				const shouldRetry = !signal?.aborted && retriableOptions.retryCheck(error);
				if (shouldRetry && attempt <= retriableOptions.retryCount && error instanceof PostHogFetchHttpError) error.cancelResponseBody();
				return shouldRetry;
			}
		});
	}
	async _shutdown(shutdownTimeoutMs = 3e4) {
		await this._initPromise;
		let hasTimedOut = false;
		const deadline = Date.now() + shutdownTimeoutMs;
		this.clearFlushTimer();
		if (this.disabled) return;
		const doShutdown = async () => {
			try {
				await this.promiseQueue.join();
				while (true) {
					if (!this.getActiveQueueRoutes().some((route) => this.getRouteQueue(route).length > 0)) break;
					const holdMs = this.flushHoldMs();
					if (holdMs > 0) {
						if (Date.now() + holdMs >= deadline) {
							this._logger.warn("Shutdown stopped draining: the endpoint asked to wait past the shutdown timeout.");
							break;
						}
						await new Promise((resolve) => safeSetTimeout(resolve, holdMs));
						if (hasTimedOut) break;
						continue;
					}
					const dequeuedBeforeFlush = this._dequeuedMessagesCount;
					await this.flush();
					if (hasTimedOut) break;
					if (this._dequeuedMessagesCount === dequeuedBeforeFlush) {
						this._logger.warn("Shutdown flush completed but did not send any queued events. Stopping drain to avoid a loop.");
						break;
					}
				}
			} catch (e) {
				if (!isPostHogFetchError(e)) throw e;
				await logFlushError(e);
			}
		};
		return raceWithTimeout(doShutdown(), shutdownTimeoutMs, () => {
			this._logger.critical("Timeout while shutting down PostHog. Some events may not have been sent.", { shutdownTimeoutMs });
			hasTimedOut = true;
		});
	}
	async shutdown(shutdownTimeoutMs = 3e4) {
		if (this.shutdownPromise) this._logger.warn("shutdown() called while already shutting down. shutdown() is meant to be called once before process exit - use flush() for per-request cleanup");
		else this.shutdownPromise = this._shutdown(shutdownTimeoutMs).finally(() => {
			this.shutdownPromise = null;
		});
		return this.shutdownPromise;
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/featureFlagLocalEvaluation.mjs
var NULL_VALUES_ALLOWED_OPERATORS = [
	"exact",
	"is_not",
	"icontains",
	"not_icontains",
	"starts_with",
	"not_starts_with",
	"ends_with",
	"not_ends_with",
	"regex",
	"not_regex"
];
var KNOWN_ABSENT_MATCHING_OPERATORS = [
	"is_not_set",
	"is_not",
	"not_icontains",
	"not_starts_with",
	"not_ends_with",
	"not_regex"
];
var LOCALLY_SUPPORTED_OPERATORS = [
	...KNOWN_ABSENT_MATCHING_OPERATORS,
	"is_set",
	"exact",
	"icontains",
	"starts_with",
	"ends_with",
	"regex",
	"gt",
	"gte",
	"lt",
	"lte",
	"is_date_after",
	"is_date_before",
	"semver_eq",
	"semver_neq",
	"semver_gt",
	"semver_gte",
	"semver_lt",
	"semver_lte",
	"semver_tilde",
	"semver_caret",
	"semver_wildcard"
];
var LONG_SCALE = 0x1000000000000000;
var InconclusiveMatchError = class InconclusiveMatchError extends Error {
	constructor(message, reason = "unsupported_definition") {
		super(message);
		this.name = this.constructor.name;
		this.reason = reason;
		Object.setPrototypeOf(this, InconclusiveMatchError.prototype);
	}
};
function readContextValue(read) {
	try {
		return read();
	} catch (e) {
		if (e instanceof InconclusiveMatchError) throw new InconclusiveMatchError(e.message, "missing_context");
		throw e;
	}
}
function isTruthyOrFalsyPropertyValue(value) {
	if ("boolean" == typeof value) return true;
	if ("string" == typeof value) {
		const lowercaseValue = value.toLowerCase();
		return "true" === lowercaseValue || "false" === lowercaseValue;
	}
	if (!Array.isArray(value)) return false;
	for (let index = 0; index < value.length; index++) if (!isTruthyOrFalsyPropertyValue(index in value ? value[index] : null)) return false;
	return true;
}
function isTruthyPropertyValue(value) {
	if ("boolean" == typeof value) return value;
	if ("string" == typeof value) return "true" === value.toLowerCase();
	if (!Array.isArray(value)) return false;
	for (let index = 0; index < value.length; index++) if (!isTruthyPropertyValue(index in value ? value[index] : null)) return false;
	return true;
}
function assertUnicodeScalarString(value) {
	for (let index = 0; index < value.length; index++) {
		const unit = value.charCodeAt(index);
		if (unit >= 55296 && unit <= 56319) {
			const next = value.charCodeAt(index + 1);
			if (index + 1 >= value.length || next < 56320 || next > 57343) throw new InconclusiveMatchError("Cannot stringify an unpaired surrogate like the flags service");
			index++;
		} else if (unit >= 56320 && unit <= 57343) throw new InconclusiveMatchError("Cannot stringify an unpaired surrogate like the flags service");
	}
}
function assertJsonRepresentable(value, seen = /* @__PURE__ */ new Set()) {
	if (null === value || "boolean" == typeof value) return;
	if ("string" == typeof value) return void assertUnicodeScalarString(value);
	if ("number" == typeof value) {
		if (!Number.isFinite(value)) throw new InconclusiveMatchError(`Cannot represent non-finite number ${value} like the flags service`);
		return;
	}
	if (Array.isArray(value)) {
		if (seen.has(value)) throw new InconclusiveMatchError("Cannot represent a circular array during local evaluation");
		seen.add(value);
		try {
			for (let index = 0; index < value.length; index++) if (index in value) assertJsonRepresentable(value[index], seen);
		} finally {
			seen.delete(value);
		}
		return;
	}
	if ("object" == typeof value) {
		const prototype = Object.getPrototypeOf(value);
		if (prototype !== Object.prototype && null !== prototype) throw new InconclusiveMatchError("Cannot represent a non-JSON object like the flags service");
		if (seen.has(value)) throw new InconclusiveMatchError("Cannot represent a circular object during local evaluation");
		seen.add(value);
		try {
			for (const key of Object.keys(value)) {
				assertUnicodeScalarString(key);
				assertJsonRepresentable(value[key], seen);
			}
		} finally {
			seen.delete(value);
		}
		return;
	}
	throw new InconclusiveMatchError(`Cannot represent ${typeof value} like the flags service`);
}
function compareJsonObjectKeys(left, right) {
	let leftIndex = 0;
	let rightIndex = 0;
	while (leftIndex < left.length && rightIndex < right.length) {
		const leftUnit = left.charCodeAt(leftIndex);
		const rightUnit = right.charCodeAt(rightIndex);
		const leftIsHighSurrogate = leftUnit >= 55296 && leftUnit <= 56319;
		const rightIsHighSurrogate = rightUnit >= 55296 && rightUnit <= 56319;
		const leftNext = leftIsHighSurrogate ? left.charCodeAt(leftIndex + 1) : 0;
		const rightNext = rightIsHighSurrogate ? right.charCodeAt(rightIndex + 1) : 0;
		const leftCodePoint = leftIsHighSurrogate ? (leftUnit - 55296) * 1024 + leftNext - 56320 + 65536 : leftUnit;
		const rightCodePoint = rightIsHighSurrogate ? (rightUnit - 55296) * 1024 + rightNext - 56320 + 65536 : rightUnit;
		if (leftCodePoint !== rightCodePoint) return leftCodePoint - rightCodePoint;
		leftIndex += leftIsHighSurrogate ? 2 : 1;
		rightIndex += rightIsHighSurrogate ? 2 : 1;
	}
	return left.length - right.length;
}
function serializeJsonValue(value, seen = /* @__PURE__ */ new Set()) {
	if (null === value) return "null";
	if ("string" == typeof value) {
		assertUnicodeScalarString(value);
		return JSON.stringify(value);
	}
	if ("boolean" == typeof value) return value ? "true" : "false";
	if ("number" == typeof value) {
		if (!Number.isFinite(value)) throw new InconclusiveMatchError(`Cannot stringify non-finite number ${value} like the flags service`);
		if (Number.isInteger(value)) throw new InconclusiveMatchError(`Cannot distinguish integer ${value} from an integral JSON float during local evaluation`);
		return String(value);
	}
	if (Array.isArray(value)) {
		if (seen.has(value)) throw new InconclusiveMatchError("Cannot stringify a circular array during local evaluation");
		seen.add(value);
		try {
			const items = [];
			for (let index = 0; index < value.length; index++) items.push(index in value ? serializeJsonValue(value[index], seen) : "null");
			return `[${items.join(",")}]`;
		} finally {
			seen.delete(value);
		}
	}
	if ("object" == typeof value) {
		const prototype = Object.getPrototypeOf(value);
		if (prototype !== Object.prototype && null !== prototype) throw new InconclusiveMatchError("Cannot stringify a non-JSON object like the flags service");
		if (seen.has(value)) throw new InconclusiveMatchError("Cannot stringify a circular object during local evaluation");
		seen.add(value);
		try {
			const keys = Object.keys(value);
			keys.forEach(assertUnicodeScalarString);
			return `{${keys.sort(compareJsonObjectKeys).map((key) => `${JSON.stringify(key)}:${serializeJsonValue(value[key], seen)}`).join(",")}}`;
		} finally {
			seen.delete(value);
		}
	}
	throw new InconclusiveMatchError(`Cannot stringify ${typeof value} like the flags service`);
}
function exactMatchString(value) {
	if ("string" == typeof value) {
		assertUnicodeScalarString(value);
		return value;
	}
	return serializeJsonValue(value);
}
var LITERAL_ESCAPED_PUNCTUATION = /[\x20-\x2f:;=?@\x5b-\x60\x7b-\x7e]/;
var MAX_UNICODE_CLASS_COPIES = 100;
var MAX_ATOM_COPIES = 1e4;
var MAX_GROUP_DEPTH = 32;
function newRegexTerm(atoms, unicodeClasses, consumes) {
	return {
		atoms,
		unicodeClasses,
		consumes,
		variable: false,
		zeroWidthPart: false
	};
}
function addRegexTerm(group, term, copies = 1) {
	group.atoms += term.atoms * copies;
	group.unicodeClasses += term.unicodeClasses * copies;
	group.consumes ||= term.consumes;
	group.variable ||= term.variable;
	group.zeroWidthPart ||= term.zeroWidthPart;
	return group.atoms <= MAX_ATOM_COPIES && group.unicodeClasses <= MAX_UNICODE_CLASS_COPIES;
}
function readRegexRepetition(pattern, index) {
	const character = pattern[index];
	if ("*" === character) return {
		length: 1,
		min: 0,
		max: 1 / 0
	};
	if ("+" === character) return {
		length: 1,
		min: 1,
		max: 1 / 0
	};
	if ("?" === character) return {
		length: 1,
		min: 0,
		max: 1
	};
	const counts = /^\{(\d+)(?:,(\d*))?\}/.exec(pattern.slice(index));
	if (!counts || counts.slice(1).some((count) => Number(count) > 4294967295)) return null;
	const min = Number(counts[1]);
	const max = void 0 === counts[2] ? min : "" === counts[2] ? 1 / 0 : Number(counts[2]);
	return {
		length: counts[0].length,
		min,
		max
	};
}
function getPortableRegexClasses(pattern) {
	const classes = [];
	const groups = [newRegexTerm(0, 0, false)];
	let term = null;
	let classStart = -1;
	let classHasUnicode = false;
	for (let index = 0; index < pattern.length; index++) {
		const character = pattern[index];
		if (character.charCodeAt(0) > 127) return null;
		const group = groups[groups.length - 1];
		if ("\\" === character) {
			const escaped = pattern[++index];
			if (void 0 === escaped) break;
			if ("x" === escaped) {
				if (!/^[\da-f]{2}$/i.test(pattern.slice(index + 1, index + 3))) return null;
				index += 2;
			} else if (!"dDsSwWbBfnrtv".includes(escaped) && !LITERAL_ESCAPED_PUNCTUATION.test(escaped)) return null;
			const isUnicodeClass = "dDsSwW".includes(escaped);
			if (-1 !== classStart) {
				classHasUnicode ||= isUnicodeClass;
				continue;
			}
			if ("bB".includes(escaped)) return null;
			term = newRegexTerm(1, isUnicodeClass ? 1 : 0, true);
			if (!addRegexTerm(group, term)) return null;
			continue;
		}
		if (-1 !== classStart) {
			if ("[" === character) return null;
			if ("]" === character) {
				const contentStart = classStart + ("^" === pattern[classStart + 1] ? 2 : 1);
				if (index === contentStart) return null;
				classes.push(pattern.slice(classStart, index + 1));
				classStart = -1;
				term = newRegexTerm(1, classHasUnicode ? 1 : 0, true);
				if (!addRegexTerm(group, term)) return null;
			} else if ([
				"&&",
				"--",
				"~~"
			].includes(pattern.slice(index, index + 2))) return null;
			continue;
		}
		if ("[" === character) {
			classStart = index;
			classHasUnicode = "^" === pattern[index + 1];
		} else if ("(" === character) {
			if ("?" === pattern[index + 1]) {
				if (":" !== pattern[index + 2]) return null;
				index += 2;
			}
			if (groups.length > MAX_GROUP_DEPTH) return null;
			groups.push(newRegexTerm(0, 0, false));
			term = null;
		} else if (")" === character) {
			if (groups.length > 1) {
				term = groups.pop();
				term.zeroWidthPart ||= !term.consumes;
				if (!addRegexTerm(groups[groups.length - 1], term)) return null;
			} else if (null === term || !term.zeroWidthPart) term = newRegexTerm(0, 0, true);
		} else if ("|" === character) term = null;
		else if ("*+?{".includes(character)) {
			const repetition = readRegexRepetition(pattern, index);
			if (!repetition) return null;
			if ("+" === pattern[index + repetition.length] || "{" === pattern[index + repetition.length]) return null;
			index += repetition.length - 1;
			if (null === term) {
				if ("{" === character) return null;
				continue;
			}
			if (term.zeroWidthPart) return null;
			if (repetition.max > 1 && term.variable) return null;
			const copies = 1 / 0 === repetition.max ? repetition.min + 1 : repetition.max;
			if (!addRegexTerm(group, term, Math.max(copies, 1) - 1)) return null;
			group.variable ||= repetition.min !== repetition.max;
			term = null;
		} else if ("^" === character || "$" === character) {
			term = newRegexTerm(0, 0, false);
			term.zeroWidthPart = true;
			addRegexTerm(group, term);
		} else {
			if ("}" === character && ("+" === pattern[index + 1] || "{" === pattern[index + 1])) return null;
			term = newRegexTerm(1, "." === character ? 1 : 0, true);
			if (!addRegexTerm(group, term)) return null;
		}
	}
	const total = newRegexTerm(0, 0, false);
	return groups.every((group) => addRegexTerm(total, group)) ? classes : null;
}
function regexRequiresServerEvaluation(message) {
	const error = new InconclusiveMatchError(message);
	Object.defineProperty(error, Symbol.for("posthog.requiresServerRegexEvaluation"), { value: true });
	return error;
}
function matchFeatureFlagRegex(pattern, value) {
	if ("" === pattern) return true;
	const characterClasses = getPortableRegexClasses(pattern);
	if (null === characterClasses) throw regexRequiresServerEvaluation("Regex syntax requires server evaluation");
	let regex;
	try {
		regex = new RegExp(pattern);
	} catch (error) {
		if (error instanceof SyntaxError) return null;
		throw regexRequiresServerEvaluation("Regex compilation requires server evaluation");
	}
	for (const characterClass of characterClasses) try {
		new RegExp(characterClass, "u");
	} catch {
		throw regexRequiresServerEvaluation("Regex character class syntax requires server evaluation");
	}
	for (let index = 0; index < value.length; index++) {
		const character = value[index];
		if (character.charCodeAt(0) > 127 || "\r" === character) throw regexRequiresServerEvaluation("Regex matching for Unicode or carriage returns requires server evaluation");
	}
	try {
		return regex.test(value);
	} catch {
		throw regexRequiresServerEvaluation("Regex execution requires server evaluation");
	}
}
function asciiLowercase(value) {
	return String(value).replace(/[A-Z]/g, (character) => character.toLowerCase());
}
function parseSemverNumericIdentifier(part, raw, parsingPolicy) {
	if (!/^\d+$/.test(part) || "strict" === parsingPolicy && part.length > 1 && "0" === part[0]) throw new InconclusiveMatchError(`Invalid semver: ${raw}`);
	return parseInt(part, 10);
}
function parseFeatureFlagSemver(value, parsingPolicy = "strict") {
	const baseVersion = String(value).trim().replace(/^[vV]/, "").split("-")[0].split("+")[0];
	if (!baseVersion || baseVersion.startsWith(".")) throw new InconclusiveMatchError(`Invalid semver: ${value}`);
	const parts = baseVersion.split(".");
	const parsePart = (part) => {
		if (void 0 === part || "" === part) return 0;
		return parseSemverNumericIdentifier(part, value, parsingPolicy);
	};
	return [
		parsePart(parts[0]),
		parsePart(parts[1]),
		parsePart(parts[2])
	];
}
function compareSemverTuples(a, b) {
	for (let i = 0; i < 3; i++) {
		if (a[i] < b[i]) return -1;
		if (a[i] > b[i]) return 1;
	}
	return 0;
}
function computeTildeBounds(value, parsingPolicy) {
	const parsed = parseFeatureFlagSemver(value, parsingPolicy);
	return {
		lower: [
			parsed[0],
			parsed[1],
			parsed[2]
		],
		upper: [
			parsed[0],
			parsed[1] + 1,
			0
		]
	};
}
function computeCaretBounds(value, parsingPolicy) {
	const [major, minor, patch] = parseFeatureFlagSemver(value, parsingPolicy);
	const lower = [
		major,
		minor,
		patch
	];
	let upper;
	upper = major > 0 ? [
		major + 1,
		0,
		0
	] : minor > 0 ? [
		0,
		minor + 1,
		0
	] : [
		0,
		0,
		patch + 1
	];
	return {
		lower,
		upper
	};
}
function computeWildcardBounds(value, parsingPolicy) {
	const cleanedText = String(value).trim().replace(/^[vV]/, "").replace(/\.\*$/, "").replace(/\*$/, "");
	if (!cleanedText) throw new InconclusiveMatchError(`Invalid wildcard semver: ${value}`);
	const parts = cleanedText.split(".");
	const parseWildcardPart = (part) => {
		if ("legacy-permissive" === parsingPolicy) {
			const parsed = parseInt(part, 10);
			if (!isNaN(parsed)) return parsed;
		} else try {
			return parseSemverNumericIdentifier(part, value, parsingPolicy);
		} catch {}
		throw new InconclusiveMatchError(`Invalid wildcard semver: ${value}`);
	};
	const major = parseWildcardPart(parts[0]);
	if (1 === parts.length) return {
		lower: [
			major,
			0,
			0
		],
		upper: [
			major + 1,
			0,
			0
		]
	};
	const minor = parseWildcardPart(parts[1]);
	return {
		lower: [
			major,
			minor,
			0
		],
		upper: [
			major,
			minor + 1,
			0
		]
	};
}
function convertToDateTime(value) {
	if (value instanceof Date) return value;
	if ("string" == typeof value || "number" == typeof value) {
		const date = new Date(value);
		if (!isNaN(date.valueOf())) return date;
		throw new InconclusiveMatchError(`${value} is in an invalid date format`);
	}
	throw new InconclusiveMatchError(`The date provided ${value} must be a string, number, or date object`);
}
function relativeDateParseForFeatureFlagMatching(value) {
	const match = value.match(/^-?(?<number>[0-9]+)(?<interval>[a-z])$/);
	const parsedDt = new Date((/* @__PURE__ */ new Date()).toISOString());
	if (!match || !match.groups) return null;
	const number = parseInt(match.groups["number"]);
	if (number >= 1e4) return null;
	const interval = match.groups["interval"];
	if ("h" === interval) parsedDt.setUTCHours(parsedDt.getUTCHours() - number);
	else if ("d" === interval) parsedDt.setUTCDate(parsedDt.getUTCDate() - number);
	else if ("w" === interval) parsedDt.setUTCDate(parsedDt.getUTCDate() - 7 * number);
	else if ("m" === interval) subtractUTCMonths(parsedDt, number);
	else {
		if ("y" !== interval) return null;
		subtractUTCYears(parsedDt, number);
	}
	return parsedDt;
}
function subtractUTCMonths(date, months) {
	const year = date.getUTCFullYear();
	const month = date.getUTCMonth();
	let day = date.getUTCDate();
	for (let step = 1; step <= months && day > 28; step++) {
		const lastDayOfMonth = new Date(Date.UTC(year, month - step + 1, 0)).getUTCDate();
		day = Math.min(day, lastDayOfMonth);
	}
	date.setUTCFullYear(year, month - months, day);
}
function subtractUTCYears(date, years) {
	const month = date.getUTCMonth();
	const day = years > 0 && 1 === month && 29 === date.getUTCDate() ? 28 : date.getUTCDate();
	date.setUTCFullYear(date.getUTCFullYear() - years, month, day);
}
function parseDateFilter(value) {
	if ("boolean" == typeof value) throw new InconclusiveMatchError("Date operations cannot be performed on boolean values");
	return relativeDateParseForFeatureFlagMatching(String(value)) ?? convertToDateTime(value);
}
function assertFeatureFlagFilterSupported(property, options = {}) {
	const value = property.value;
	const parsingPolicy = options.semverParsingPolicy ?? "strict";
	switch (property.operator || "exact") {
		case "exact":
		case "is_not":
			for (const item of Array.isArray(value) ? value : [value]) exactMatchString(item);
			return;
		case "is_set":
		case "is_not_set":
		case "icontains":
		case "not_icontains":
		case "starts_with":
		case "not_starts_with":
		case "ends_with":
		case "not_ends_with":
		case "regex":
		case "not_regex":
		case "gt":
		case "gte":
		case "lt":
		case "lte": return;
		case "is_date_after":
		case "is_date_before":
			parseDateFilter(value);
			return;
		case "semver_eq":
		case "semver_neq":
		case "semver_gt":
		case "semver_gte":
		case "semver_lt":
		case "semver_lte":
			parseFeatureFlagSemver(String(value), parsingPolicy);
			return;
		case "semver_tilde":
			computeTildeBounds(String(value), parsingPolicy);
			return;
		case "semver_caret":
			computeCaretBounds(String(value), parsingPolicy);
			return;
		case "semver_wildcard":
			computeWildcardBounds(String(value), parsingPolicy);
			return;
		default: throw new InconclusiveMatchError(`Unknown operator: ${property.operator}`);
	}
}
function matchFeatureFlagProperty(property, propertyValues, options = {}) {
	if (options.knownAbsentKeys?.has(property.key)) {
		const operator = property.operator || "exact";
		if (null == property.value && "is_set" !== operator && "is_not_set" !== operator) throw new InconclusiveMatchError(`Operator ${operator} requires a condition value`);
		if (!LOCALLY_SUPPORTED_OPERATORS.includes(operator)) throw new InconclusiveMatchError(`Unknown operator: ${property.operator}`);
		return KNOWN_ABSENT_MATCHING_OPERATORS.includes(operator);
	}
	try {
		return matchPropertyValue(property, propertyValues, options);
	} catch (e) {
		if (e instanceof InconclusiveMatchError && "missing_context" === e.reason) assertFeatureFlagFilterSupported(property, options);
		throw e;
	}
}
function matchPropertyValue(property, propertyValues, options) {
	const key = property.key;
	const value = property.value;
	const operator = property.operator || "exact";
	const parsingPolicy = options.semverParsingPolicy ?? "strict";
	if (Object.prototype.hasOwnProperty.call(propertyValues, key)) {
		if ("is_not_set" === operator) return false;
		else if ("is_set" === operator) return true;
	} else throw new InconclusiveMatchError(`Property ${key} not found in propertyValues`, "missing_context");
	const overrideValue = propertyValues[key];
	if (void 0 === overrideValue) {
		options.warnFunction?.(`Property ${key} cannot have a value of undefined with the ${operator} operator`);
		throw new InconclusiveMatchError(`Property ${key} is undefined in propertyValues`);
	}
	if (null === overrideValue && !NULL_VALUES_ALLOWED_OPERATORS.includes(operator)) {
		options.warnFunction?.(`Property ${key} cannot have a value of null with the ${operator} operator`);
		return false;
	}
	const computeExactMatch = (target, actual) => {
		if (2 !== options.propertyMatchingVersion && isTruthyOrFalsyPropertyValue(target) || Array.isArray(target) && 0 === target.length) {
			readContextValue(() => assertJsonRepresentable(actual));
			return isTruthyPropertyValue(target) === isTruthyPropertyValue(actual);
		}
		if (2 === options.propertyMatchingVersion && "number" == typeof actual && isTruthyOrFalsyPropertyValue(target)) {
			readContextValue(() => assertJsonRepresentable(actual));
			return false;
		}
		if (Array.isArray(target)) {
			const actualString = readContextValue(() => exactMatchString(actual)).toLowerCase();
			return target.some((item) => exactMatchString(item).toLowerCase() === actualString);
		}
		return exactMatchString(target).toLowerCase() === readContextValue(() => exactMatchString(actual)).toLowerCase();
	};
	const compare = (lhs, rhs, comparisonOperator) => {
		if ("gt" === comparisonOperator) return lhs > rhs;
		if ("gte" === comparisonOperator) return lhs >= rhs;
		if ("lt" === comparisonOperator) return lhs < rhs;
		if ("lte" === comparisonOperator) return lhs <= rhs;
		throw new Error(`Invalid operator: ${comparisonOperator}`);
	};
	const parseContextSemver = () => readContextValue(() => parseFeatureFlagSemver(String(overrideValue), parsingPolicy));
	const compareContextSemverToFilter = () => {
		const filterParsed = parseFeatureFlagSemver(String(value), parsingPolicy);
		return compareSemverTuples(parseContextSemver(), filterParsed);
	};
	const isContextSemverWithin = ({ lower, upper }) => {
		const overrideParsed = parseContextSemver();
		return compareSemverTuples(overrideParsed, lower) >= 0 && compareSemverTuples(overrideParsed, upper) < 0;
	};
	switch (operator) {
		case "exact": return computeExactMatch(value, overrideValue);
		case "is_not": return !computeExactMatch(value, overrideValue);
		case "is_set": return true;
		case "icontains": return asciiLowercase(overrideValue).includes(asciiLowercase(value));
		case "not_icontains": return !asciiLowercase(overrideValue).includes(asciiLowercase(value));
		case "starts_with": return asciiLowercase(overrideValue).startsWith(asciiLowercase(value));
		case "not_starts_with": return !asciiLowercase(overrideValue).startsWith(asciiLowercase(value));
		case "ends_with": return asciiLowercase(overrideValue).endsWith(asciiLowercase(value));
		case "not_ends_with": return !asciiLowercase(overrideValue).endsWith(asciiLowercase(value));
		case "regex":
		case "not_regex": {
			const matched = matchFeatureFlagRegex(String(value), String(overrideValue));
			if (null === matched) return false;
			return "regex" === operator ? matched : !matched;
		}
		case "gt":
		case "gte":
		case "lt":
		case "lte": {
			const parsedValue = "number" == typeof value ? value : parseFloat(String(value));
			const parsedOverride = "number" == typeof overrideValue ? overrideValue : null != overrideValue ? parseFloat(String(overrideValue)) : NaN;
			if (Number.isFinite(parsedValue) && Number.isFinite(parsedOverride)) return compare(parsedOverride, parsedValue, operator);
			return compare(String(overrideValue), String(value), operator);
		}
		case "is_date_after":
		case "is_date_before": {
			const parsedDate = parseDateFilter(value);
			const overrideDate = readContextValue(() => convertToDateTime(overrideValue));
			return "is_date_before" === operator ? overrideDate < parsedDate : overrideDate > parsedDate;
		}
		case "semver_eq": return 0 === compareContextSemverToFilter();
		case "semver_neq": return 0 !== compareContextSemverToFilter();
		case "semver_gt": return compareContextSemverToFilter() > 0;
		case "semver_gte": return compareContextSemverToFilter() >= 0;
		case "semver_lt": return compareContextSemverToFilter() < 0;
		case "semver_lte": return compareContextSemverToFilter() <= 0;
		case "semver_tilde": return isContextSemverWithin(computeTildeBounds(String(value), parsingPolicy));
		case "semver_caret": return isContextSemverWithin(computeCaretBounds(String(value), parsingPolicy));
		case "semver_wildcard": return isContextSemverWithin(computeWildcardBounds(String(value), parsingPolicy));
		default: throw new InconclusiveMatchError(`Unknown operator: ${operator}`);
	}
}
async function hashSHA1(text) {
	const subtle = globalThis.crypto?.subtle;
	if (!subtle) throw new Error("SubtleCrypto API not available");
	const hashBuffer = await subtle.digest("SHA-1", new TextEncoder().encode(text));
	return Array.from(new Uint8Array(hashBuffer)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function getFeatureFlagHash(key, bucketingValue, salt = "", separator = ".") {
	const hashString = await hashSHA1(`${key}${separator}${bucketingValue}${salt}`);
	return parseInt(hashString.slice(0, 15), 16) / LONG_SCALE;
}
async function getHoldoutVariant(holdout, bucketingValue) {
	if (null == holdout || null == holdout.id || null == holdout.exclusion_percentage) return;
	const rawPercentage = Number(holdout.exclusion_percentage);
	if (!Number.isFinite(rawPercentage)) return;
	const percentage = Math.min(Math.max(rawPercentage, 0), 100);
	if (100 !== percentage) {
		if (await getFeatureFlagHash("holdout", bucketingValue, "", "-") > percentage / 100) return;
	}
	return `holdout-${holdout.id}`;
}
function getFeatureFlagVariantLookupTable(variants) {
	const table = [];
	let valueMin = 0;
	for (const variant of variants) {
		const valueMax = valueMin + variant.rollout_percentage / 100;
		table.push({
			valueMin,
			valueMax,
			key: variant.key
		});
		valueMin = valueMax;
	}
	return table;
}
async function getFeatureFlagVariant(key, bucketingValue, variants) {
	const hashValue = await getFeatureFlagHash(key, bucketingValue, "variant");
	return getFeatureFlagVariantLookupTable(variants).find((variant) => hashValue >= variant.valueMin && hashValue < variant.valueMax)?.key;
}
function resolveFeatureFlagPayload(payloads, flagValue) {
	if (false === flagValue || null == flagValue || !payloads) return null;
	const payload = payloads["boolean" == typeof flagValue ? flagValue.toString() : flagValue] || null;
	return null == payload ? null : parsePayload(payload);
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/otlp-any-value.mjs
var INT64_RANGE_LIMIT = 0x8000000000000000;
var INT64_RANGE_LIMIT_DECIMAL = "9223372036854775808";
var propertyIsEnumerable = Object.prototype.propertyIsEnumerable;
function newState() {
	return {
		ancestors: /* @__PURE__ */ new WeakSet(),
		remainingNodes: MAX_JSON_SAFE_VALUE_NODES
	};
}
function toOtlpKeyValueList(attrs, logger) {
	try {
		return encodeKeyValueList(attrs, logger, newState(), 0);
	} catch {
		return [];
	}
}
function encodeBigInt(value, logger) {
	const decimal = value.toString();
	const limit = BigInt(INT64_RANGE_LIMIT_DECIMAL);
	if (value >= limit || value < -limit) {
		logger?.debug(`Attribute ${decimal} is outside the int64 range; encoding it as a string`);
		return { stringValue: decimal };
	}
	return { intValue: decimal };
}
function encodeAnyValue(value, logger, state, depth) {
	if (state.remainingNodes <= 0) return { stringValue: TRUNCATED_VALUE };
	state.remainingNodes--;
	if (isBoolean(value)) return { boolValue: value };
	if ("bigint" == typeof value) return encodeBigInt(value, logger);
	if ("number" == typeof value) {
		if (!Number.isFinite(value)) return { stringValue: String(value) };
		if (Number.isInteger(value)) {
			if (Number.isSafeInteger(value)) return { intValue: String(value) };
			if ("u" < typeof BigInt) return { stringValue: String(value) };
			const decimal = BigInt(value).toString();
			if (value >= INT64_RANGE_LIMIT || value < -0x8000000000000000) {
				logger?.debug(`Attribute ${decimal} is outside the int64 range; encoding it as a string`);
				return { stringValue: decimal };
			}
			return { intValue: decimal };
		}
		return { doubleValue: value };
	}
	if ("string" == typeof value) return { stringValue: sanitizeString(value) };
	if ("function" == typeof value) return { stringValue: FUNCTION_VALUE };
	if ("symbol" == typeof value) return { stringValue: String(value) };
	if ("object" == typeof value && null !== value) {
		if (state.ancestors.has(value)) return { stringValue: CIRCULAR_VALUE };
		if (depth >= 20) return { stringValue: TRUNCATED_VALUE };
		if (value instanceof Date) {
			const time = value.getTime();
			const iso = Number.isFinite(time) ? value.toISOString() : String(value);
			return { stringValue: "string" == typeof iso ? sanitizeString(iso) : String(iso) };
		}
		state.ancestors.add(value);
		try {
			try {
				const toJSON = value.toJSON;
				if ("function" == typeof toJSON) return encodeAnyValue(toJSON.call(value), logger, state, depth + 1);
			} catch {}
			if (isArray(value)) return { arrayValue: { values: encodeArrayValues(value, logger, state, depth + 1) } };
			return { kvlistValue: { values: encodeKeyValueList(value, logger, state, depth + 1) } };
		} finally {
			state.ancestors.delete(value);
		}
	}
	return { stringValue: sanitizeString(String(value)) };
}
function encodeArrayValues(values, logger, state, depth) {
	const result = [];
	const itemCount = Math.min(values.length, MAX_JSON_SAFE_VALUE_ITEMS);
	let index = 0;
	for (; index < itemCount && state.remainingNodes > 0; index++) try {
		const element = index in values ? values[index] : void 0;
		if (isNullish(element)) continue;
		result.push(encodeAnyValue(element, logger, state, depth));
	} catch {
		result.push({ stringValue: UNSERIALIZABLE_VALUE });
	}
	if (values.length > index) result.push({ stringValue: TRUNCATED_VALUE });
	return result;
}
function encodeKeyValueList(attrs, logger, state, depth) {
	const result = [];
	for (const key in attrs) if (propertyIsEnumerable.call(attrs, key)) {
		if (!key) {
			logger?.debug("Dropping an attribute with an empty key");
			continue;
		}
		if (result.length >= 1e3 || state.remainingNodes <= 0) {
			logger?.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
			break;
		}
		try {
			const value = attrs[key];
			if (isNull(value) || isUndefined(value)) continue;
			result.push({
				key: sanitizeString(key),
				value: encodeAnyValue(value, logger, state, depth)
			});
		} catch {
			result.push({
				key: sanitizeString(key),
				value: { stringValue: UNSERIALIZABLE_VALUE }
			});
		}
	}
	return result;
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/otlp-resource.mjs
function buildOtlpResourceAttributes(config, sdkName, sdkVersion) {
	return {
		...assignUserAttributes({}, config.resourceAttributes),
		"service.name": config.serviceName || "unknown_service",
		...config.environment && { "deployment.environment": config.environment },
		...config.serviceVersion && { "service.version": config.serviceVersion },
		"telemetry.sdk.name": sdkName,
		"telemetry.sdk.version": sdkVersion
	};
}
var SDK_RESOURCE_KEYS = [
	"service.name",
	"deployment.environment",
	"service.version",
	"telemetry.sdk.name",
	"telemetry.sdk.version"
];
function toOtlpResourceKeyValueList(attributes, logger) {
	const user = assignUserAttributes({}, attributes);
	const sdk = {};
	for (const key of SDK_RESOURCE_KEYS) if (Object.prototype.hasOwnProperty.call(user, key)) {
		sdk[key] = user[key];
		delete user[key];
	}
	return [...toOtlpKeyValueList(user, logger), ...toOtlpKeyValueList(sdk, logger)];
}
var OS_NAMES = {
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
function normalizeOsName(name) {
	if (!name) return;
	return Object.prototype.hasOwnProperty.call(OS_NAMES, name) ? OS_NAMES[name] : name;
}
function osResourceAttributes(name, version) {
	const osName = normalizeOsName(name);
	return {
		...osName ? { "os.name": osName } : {},
		...version ? { "os.version": version } : {}
	};
}
//#endregion
//#region node_modules/@posthog/core/dist/logs/logs-utils.mjs
var DEFAULT_OTLP_SEVERITY = {
	text: "INFO",
	number: 9
};
var OTLP_SEVERITY_MAP = {
	trace: {
		text: "TRACE",
		number: 1
	},
	debug: {
		text: "DEBUG",
		number: 5
	},
	info: DEFAULT_OTLP_SEVERITY,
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
function timestampToUnixNano(timestampMs = Date.now()) {
	return String(timestampMs) + "000000";
}
function encodeBody(body) {
	try {
		return sanitizeString(String(body));
	} catch {
		return UNSERIALIZABLE_VALUE;
	}
}
function buildOtlpLogRecord(options, sdkContext, logger, occurredAtMs) {
	const { text: severityText, number: severityNumber } = OTLP_SEVERITY_MAP[options.level || "info"] || DEFAULT_OTLP_SEVERITY;
	const eventTimeNano = timestampToUnixNano(isNumber(occurredAtMs) ? occurredAtMs : void 0);
	const autoAttributes = {};
	if (sdkContext.distinctId) autoAttributes.posthogDistinctId = sdkContext.distinctId;
	if (sdkContext.sessionId) autoAttributes.sessionId = sdkContext.sessionId;
	if (sdkContext.windowId) autoAttributes["window.id"] = sdkContext.windowId;
	if (!isNullish(sdkContext.sessionStartTimestamp)) autoAttributes.sessionStartTimestamp = String(sdkContext.sessionStartTimestamp);
	if (!isNullish(sdkContext.lastActivityTimestamp)) autoAttributes.lastActivityTimestamp = String(sdkContext.lastActivityTimestamp);
	if (sdkContext.currentUrl) autoAttributes["url.full"] = sdkContext.currentUrl;
	if (sdkContext.screenName) autoAttributes["screen.name"] = sdkContext.screenName;
	if (sdkContext.appState) autoAttributes["app.state"] = sdkContext.appState;
	if (sdkContext.activeFeatureFlags && sdkContext.activeFeatureFlags.length > 0) autoAttributes.feature_flags = sdkContext.activeFeatureFlags;
	const mergedAttributes = { ...autoAttributes };
	const userAttributes = options.attributes;
	if (userAttributes) {
		let keys = [];
		try {
			keys = Object.keys(userAttributes);
		} catch {
			keys = [];
		}
		for (const key of keys) {
			let value;
			try {
				value = userAttributes[key];
			} catch {
				value = UNSERIALIZABLE_VALUE;
			}
			Object.defineProperty(mergedAttributes, key, {
				value,
				enumerable: true,
				writable: true,
				configurable: true
			});
		}
	}
	const record = {
		timeUnixNano: eventTimeNano,
		observedTimeUnixNano: eventTimeNano,
		severityNumber,
		severityText,
		body: { stringValue: encodeBody(options.body) },
		attributes: toOtlpKeyValueList(mergedAttributes, logger)
	};
	if (options.trace_id) record.traceId = options.trace_id;
	if (options.span_id) record.spanId = options.span_id;
	if (!isUndefined(options.trace_flags)) record.flags = options.trace_flags;
	return record;
}
function buildResourceAttributes(config, sdkName, sdkVersion) {
	return buildOtlpResourceAttributes(config, sdkName, sdkVersion);
}
function buildOtlpLogsPayload(logRecords, resourceAttributes, scopeName, scopeVersion) {
	return { resourceLogs: [{
		resource: { attributes: toOtlpResourceKeyValueList(resourceAttributes) },
		scopeLogs: [{
			scope: {
				name: scopeName,
				version: scopeVersion
			},
			logRecords
		}]
	}] };
}
//#endregion
//#region node_modules/@posthog/core/dist/utils/flush-timer.mjs
var FlushTimer = class {
	constructor(_onFire) {
		this._onFire = _onFire;
		this._firesAt = 0;
	}
	get pending() {
		return !!this._timer;
	}
	arm(delayMs) {
		this.clear();
		this._firesAt = Date.now() + delayMs;
		this._timer = safeSetTimeout(() => {
			this._timer = void 0;
			this._onFire();
		}, delayMs);
	}
	armNoEarlierThan(delayMs) {
		if (this._timer && Date.now() + delayMs <= this._firesAt) return;
		this.arm(delayMs);
	}
	clear() {
		if (this._timer) {
			clearTimeout(this._timer);
			this._timer = void 0;
		}
	}
};
var MAX_FLUSH_BACKOFF_MS = 3e4;
var JITTER = .25;
function drawJitter() {
	return .75 + Math.random() * JITTER * 2;
}
function backoffDelayMs(baseMs, failures, jitter, maxMs) {
	const delay = baseMs * 2 ** Math.min(Math.max(0, failures - 1), 6);
	return Math.round((void 0 === maxMs ? delay : Math.min(delay, Math.max(maxMs, baseMs))) * jitter);
}
//#endregion
//#region node_modules/@posthog/core/dist/logs/index.mjs
var LOGS_QUEUE_KEY = "logs_queue";
var PostHogLogs = class {
	constructor(_instance, _config, _logger, _getContext, _onReady, _waitForStoragePersist = () => Promise.resolve(), _scopeName, _isConsentWithdrawn = () => false) {
		this._instance = _instance;
		this._config = _config;
		this._logger = _logger;
		this._getContext = _getContext;
		this._onReady = _onReady;
		this._waitForStoragePersist = _waitForStoragePersist;
		this._scopeName = _scopeName;
		this._isConsentWithdrawn = _isConsentWithdrawn;
		this._flushTimer = new FlushTimer(() => this._flushInBackground());
		this._flushPromise = null;
		this._evictedSinceAdvance = 0;
		this._queueGeneration = 0;
		this._backgroundFlushPromise = null;
		this._retryAfter = new RetryAfterWindow();
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._intervalWindowStart = 0;
		this._intervalLogCount = 0;
		this._droppedWarned = false;
		this._maxBufferSize = _config.maxBufferSize;
		this._maxQueueSize = Math.max(_config.maxQueueSize ?? _config.maxBufferSize, _config.maxBufferSize);
		this._flushIntervalMs = _config.flushIntervalMs;
		this._maxBatchRecordsPerPost = _config.maxBatchRecordsPerPost;
		this._rateCapWindowMs = _config.rateCapWindowMs;
		this._maxLogsPerInterval = _config.maxLogsPerInterval;
	}
	clearQueue() {
		this._queueGeneration++;
		this._instance.setPersistedProperty(LOGS_QUEUE_KEY, []);
	}
	get _pendingCount() {
		return this._instance.getPersistedProperty(LOGS_QUEUE_KEY)?.length ?? 0;
	}
	get throttled() {
		return this._retryAfter.isOpen();
	}
	reset() {
		this._flushTimer.clear();
		this._intervalWindowStart = 0;
		this._intervalLogCount = 0;
		this._droppedWarned = false;
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._retryAfter.reset();
		this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost;
	}
	onReconnect() {
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		if (this._retryAfter.isOpen()) {
			if (this._hasQueuedRecords()) this._armFlushTimer();
			return;
		}
		this._flushInBackground();
	}
	captureLog(options, capturedAt) {
		if (this._instance.isDisabled) return;
		if (this._instance.optedOut) return;
		if (!options?.body) return;
		const filtered = this._runBeforeSend(options);
		if (null === filtered) return;
		if (!filtered.body) return void this._logger.info("Log was rejected in beforeSend function");
		if (!this._checkRateLimit()) return;
		const entry = { record: buildOtlpLogRecord(filtered, capturedAt?.context ?? this._getContext(), this._logger, capturedAt?.occurredAtMs) };
		this._onReady(() => this._enqueue(entry));
	}
	_runBeforeSend(options) {
		const beforeSend = this._config.beforeSend;
		if (!beforeSend) return options;
		const fns = isArray(beforeSend) ? beforeSend : [beforeSend];
		let result = options;
		for (const fn of fns) try {
			const next = fn(result);
			if (!next) {
				this._logger.info("Log was rejected in beforeSend function");
				return null;
			}
			result = next;
		} catch (e) {
			this._logger.error("Error in beforeSend function for log:", e);
			return null;
		}
		return result;
	}
	_checkRateLimit() {
		if (void 0 === this._maxLogsPerInterval) return true;
		const now = Date.now();
		const elapsed = now - this._intervalWindowStart;
		if (elapsed >= this._rateCapWindowMs || elapsed < 0) {
			this._intervalWindowStart = now;
			this._intervalLogCount = 0;
			this._droppedWarned = false;
		}
		if (this._intervalLogCount >= this._maxLogsPerInterval) {
			if (!this._droppedWarned) {
				this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`);
				this._droppedWarned = true;
			}
			return false;
		}
		this._intervalLogCount++;
		return true;
	}
	async flush() {
		if (this._instance.isDisabled) return;
		if (this._flushPromise) return this._flushPromise;
		this._flushPromise = this._flushInner().finally(() => {
			this._flushPromise = null;
		});
		return this._flushPromise;
	}
	async _flushInner() {
		this._flushTimer.clear();
		if (this._discardQueueIfConsentWithdrawn()) return;
		let queue = this._instance.getPersistedProperty(LOGS_QUEUE_KEY) ?? [];
		if (0 === queue.length) return;
		const originalQueueLength = queue.length;
		let sentCount = 0;
		while (queue.length > 0 && sentCount < originalQueueLength) {
			if (this._discardQueueIfConsentWithdrawn()) return;
			const generation = this._queueGeneration;
			this._evictedSinceAdvance = 0;
			const batchSize = Math.min(queue.length, this._maxBatchRecordsPerPost);
			const batch = queue.slice(0, batchSize);
			const payload = buildOtlpLogsPayload(batch.map((e) => e.record), this._buildResourceAttributes(), this._scopeName ?? this._instance.getLibraryId(), this._instance.getLibraryVersion());
			const outcome = await this._instance._sendLogsBatch(payload);
			if (this._queueGeneration !== generation) return;
			if ("too-large" === outcome.kind && batch.length > 1) {
				this._maxBatchRecordsPerPost = Math.max(1, Math.floor(batch.length / 2));
				this._logger.warn(`Logs batch of size ${batch.length} was too large for the ingestion endpoint, reducing batch size to ${this._maxBatchRecordsPerPost}`);
				continue;
			}
			this._retryAfter.record(outcome);
			if (this._flushTimer.pending) this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()));
			if ("retry-later" === outcome.kind) throw outcome.error;
			if ("too-large" === outcome.kind) this._logger.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.");
			else if ("ok" === outcome.kind && this._maxBatchRecordsPerPost < this._config.maxBatchRecordsPerPost) this._maxBatchRecordsPerPost = Math.min(this._config.maxBatchRecordsPerPost, this._maxBatchRecordsPerPost + 1);
			await this._persistQueueAdvance(batch.length);
			queue = this._instance.getPersistedProperty(LOGS_QUEUE_KEY) ?? [];
			sentCount += batch.length;
			if ("fatal" === outcome.kind) throw outcome.error;
		}
	}
	_discardQueueIfConsentWithdrawn() {
		if (!this._isConsentWithdrawn()) return false;
		if (this._hasQueuedRecords()) this.clearQueue();
		return true;
	}
	async _persistQueueAdvance(consumed) {
		const evicted = this._evictedSinceAdvance;
		const drop = Math.max(0, consumed - evicted);
		const refreshed = this._instance.getPersistedProperty(LOGS_QUEUE_KEY) ?? [];
		this._instance.setPersistedProperty(LOGS_QUEUE_KEY, refreshed.slice(drop));
		await this._waitForStoragePersist();
	}
	_buildResourceAttributes() {
		return buildResourceAttributes(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	_enqueue(entry) {
		if (this._instance.optedOut) return;
		const queue = this._instance.getPersistedProperty(LOGS_QUEUE_KEY) ?? [];
		if (queue.length >= this._maxQueueSize) {
			queue.shift();
			this._evictedSinceAdvance++;
			this._logger.info("Logs queue is full, dropping oldest record.");
		}
		queue.push(entry);
		this._instance.setPersistedProperty(LOGS_QUEUE_KEY, queue);
		if (queue.length >= this._maxBufferSize && !this._retryAfter.isOpen()) return void this._flushInBackground();
		this._armFlushTimer();
	}
	_armFlushTimer() {
		if (this._flushTimer.pending) return;
		this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()));
	}
	_nextFlushDelay() {
		return Math.max(backoffDelayMs(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, MAX_FLUSH_BACKOFF_MS), this._retryAfter.remainingMs());
	}
	_hasQueuedRecords() {
		const queue = this._instance.getPersistedProperty(LOGS_QUEUE_KEY);
		return !!queue && queue.length > 0;
	}
	async shutdown(timeoutMs) {
		this._flushTimer.clear();
		const flushPromise = this.flush().catch(() => {});
		if (void 0 === timeoutMs) return void await flushPromise;
		await raceWithTimeout(flushPromise, timeoutMs);
	}
	async flushWithTimeout(timeoutMs) {
		const flushPromise = this.flush();
		await raceWithTimeout(flushPromise, timeoutMs, () => {
			flushPromise.catch(() => {});
		});
	}
	flushInBackground() {
		if (this._backgroundFlushPromise) return this._backgroundFlushPromise;
		const promise = this.flush().then(() => {
			this._consecutiveFlushFailures = 0;
			this._flushJitter = 1;
		}, (err) => {
			this._consecutiveFlushFailures++;
			this._flushJitter = drawJitter();
			this._logger.error("PostHog logs flush failed:", err);
		}).finally(() => {
			if (this._backgroundFlushPromise === promise) this._backgroundFlushPromise = null;
			if (!this._instance.isDisabled && this._hasQueuedRecords()) this._flushTimer.armNoEarlierThan(this._nextFlushDelay());
		});
		this._backgroundFlushPromise = promise;
		return promise;
	}
	_flushInBackground() {
		this.flushInBackground();
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/traces/ids.mjs
var TRACE_ID_BYTES = 16;
var SPAN_ID_BYTES = 8;
var TRACE_ID_HEX = 32;
var SPAN_ID_HEX = 16;
var INVALID_SPAN_ID = "0000000000000000";
var INVALID_TRACE_ID = INVALID_SPAN_ID + INVALID_SPAN_ID;
var HEX_RE = /^[0-9a-f]+$/;
function getRandomBytes(byteLength) {
	const bytes = new Uint8Array(byteLength);
	const cryptoLike = globalThis.crypto;
	if (cryptoLike && "function" == typeof cryptoLike.getRandomValues) try {
		cryptoLike.getRandomValues(bytes);
		return bytes;
	} catch {}
	for (let i = 0; i < byteLength; i++) bytes[i] = Math.floor(256 * Math.random());
	return bytes;
}
function bytesToHex(bytes) {
	let hex = "";
	for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, "0");
	return hex;
}
function randomHexId(byteLength) {
	const hex = bytesToHex(getRandomBytes(byteLength));
	return /[^0]/.test(hex) ? hex : hex.slice(0, -1) + "1";
}
function newTraceId() {
	return randomHexId(TRACE_ID_BYTES);
}
function newSpanId() {
	return randomHexId(SPAN_ID_BYTES);
}
function isValidHexId(value, length, invalid) {
	return "string" == typeof value && value.length === length && value !== invalid && HEX_RE.test(value);
}
function isValidTraceId(value) {
	return isValidHexId(value, TRACE_ID_HEX, INVALID_TRACE_ID);
}
function isValidSpanId(value) {
	return isValidHexId(value, SPAN_ID_HEX, INVALID_SPAN_ID);
}
//#endregion
//#region node_modules/@posthog/core/dist/traces/traceparent.mjs
var TRACEPARENT_RE = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/;
function parseTraceparent(value) {
	const fields = matchTraceparent(value);
	return fields && {
		traceId: fields.traceId,
		spanId: fields.spanId,
		flags: definedFlags(fields.flags)
	};
}
function definedFlags(flags) {
	return 1 & parseInt(flags, 16) ? "01" : TRACE_FLAGS_UNSAMPLED;
}
function matchTraceparent(value) {
	if ("string" != typeof value) return;
	const match = TRACEPARENT_RE.exec(value.trim());
	if (!match) return;
	const [, version, traceId, spanId, flags, trailing] = match;
	if ("ff" === version) return;
	if ("00" === version && trailing) return;
	if (!isValidTraceId(traceId) || !isValidSpanId(spanId)) return;
	return {
		version,
		traceId,
		spanId,
		flags
	};
}
function normalizeTraceparent(value) {
	return matchTraceparent(value) && value.trim();
}
function traceparentHeader(value) {
	return Array.isArray(value) && 1 === value.length ? value[0] : value;
}
var TRACE_FLAGS_UNSAMPLED = "00";
function formatTraceparent(traceId, spanId, flags = "01") {
	return `00-${traceId}-${spanId}-${flags}`;
}
var TRACESTATE_MAX_MEMBERS = 32;
var TRACESTATE_MAX_LENGTH = 512;
function sanitizeTracestate(value) {
	if ("string" != typeof value) return;
	const trimmed = value.trim();
	if (!trimmed) return;
	if (/[^\x20-\x7e\t]/.test(trimmed)) return;
	const members = trimmed.split(",");
	if (members.length > TRACESTATE_MAX_MEMBERS) return;
	for (const member of members) if (member.trim() && !member.includes("=")) return;
	if (trimmed.length <= TRACESTATE_MAX_LENGTH) return trimmed;
	return trimToLength(members);
}
var TRACESTATE_LARGE_MEMBER_LENGTH = 128;
function trimToLength(members) {
	const kept = [...members];
	const joinedLength = () => kept.reduce((total, member) => total + member.length, 0) + kept.length - 1;
	for (let index = kept.length - 1; index >= 0 && joinedLength() > TRACESTATE_MAX_LENGTH; index--) if (kept[index].length > TRACESTATE_LARGE_MEMBER_LENGTH) kept.splice(index, 1);
	while (kept.length && joinedLength() > TRACESTATE_MAX_LENGTH) kept.pop();
	return kept.length ? kept.join(",") : void 0;
}
//#endregion
//#region node_modules/@posthog/core/dist/metrics/metrics-utils.mjs
var DEFAULT_HISTOGRAM_BOUNDS = [
	0,
	5,
	10,
	25,
	50,
	75,
	100,
	250,
	500,
	750,
	1e3,
	2500,
	5e3,
	7500,
	1e4
];
function msToUnixNano(ms) {
	return String(ms) + "000000";
}
function seriesKey(type, name, unit, attributes) {
	let attrsKey = "";
	if (attributes) attrsKey = Object.keys(attributes).sort().map((k) => `${JSON.stringify(k)}:${JSON.stringify(attributes[k])}`).join(",");
	return `${type}\u0000${name}\u0000${unit ?? ""}\u0000${attrsKey}`;
}
function bucketIndexFor(value, bounds) {
	for (let i = 0; i < bounds.length; i++) if (value <= bounds[i]) return i;
	return bounds.length;
}
function buildMetricsResourceAttributes(config, scopeName, scopeVersion) {
	return buildOtlpResourceAttributes(config, scopeName, scopeVersion);
}
function buildOtlpMetricsPayload(metrics, resourceAttributes, scopeName, scopeVersion) {
	return { resourceMetrics: [{
		resource: { attributes: toOtlpResourceKeyValueList(resourceAttributes) },
		scopeMetrics: [{
			scope: {
				name: scopeName,
				version: scopeVersion
			},
			metrics
		}]
	}] };
}
//#endregion
//#region node_modules/@posthog/core/dist/metrics/config.mjs
var DEFAULT_FLUSH_INTERVAL_MS$1 = 1e4;
var DEFAULT_MAX_SERIES_PER_FLUSH = 1e3;
function resolveMetricsConfig(config) {
	const resourceAttributes = config?.resourceAttributes;
	return {
		serviceName: resourceAttributes?.["service.name"] ?? config?.serviceName,
		serviceVersion: resourceAttributes?.["service.version"] ?? config?.serviceVersion,
		environment: resourceAttributes?.["deployment.environment"] ?? config?.environment,
		resourceAttributes,
		beforeSend: config?.beforeSend,
		flushIntervalMs: config?.flushIntervalMs ?? DEFAULT_FLUSH_INTERVAL_MS$1,
		maxSeriesPerFlush: config?.maxSeriesPerFlush ?? DEFAULT_MAX_SERIES_PER_FLUSH
	};
}
//#endregion
//#region node_modules/@posthog/core/dist/metrics/index.mjs
var OTLP_TEMPORALITY_DELTA = 1;
var PostHogMetrics = class {
	constructor(_instance, _config, _logger) {
		this._instance = _instance;
		this._config = _config;
		this._logger = _logger;
		this._series = /* @__PURE__ */ new Map();
		this._flushTimer = new FlushTimer(() => this.flush().catch((e) => {
			this._logger.error("Metrics flush failed:", e);
		}));
		this._flushPromise = null;
		this._queuedFlush = null;
		this._seriesCapWarned = false;
		this._typeByName = /* @__PURE__ */ new Map();
		this._typeCollisionWarned = /* @__PURE__ */ new Set();
		this._boundsByHistogram = /* @__PURE__ */ new Map();
		this._boundsConflictWarned = /* @__PURE__ */ new Set();
		this._boundsCapWarned = false;
		this._retryAfter = new RetryAfterWindow();
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._generation = 0;
	}
	count(name, value = 1, options) {
		this._capture({
			name,
			type: "count",
			value,
			unit: options?.unit,
			attributes: options?.attributes
		});
	}
	gauge(name, value, options) {
		this._capture({
			name,
			type: "gauge",
			value,
			unit: options?.unit,
			attributes: options?.attributes
		});
	}
	histogram(name, value, options) {
		this._capture({
			name,
			type: "histogram",
			value,
			unit: options?.unit,
			attributes: options?.attributes,
			bounds: isArray(options?.bounds) ? options.bounds.slice() : options?.bounds
		});
	}
	_captureFiltered(sample) {
		this._capture(sample, true);
	}
	get _pendingCount() {
		return this._series.size;
	}
	flush() {
		const prev = this._flushPromise;
		const run = async () => {
			if (prev) await prev.catch(() => {});
			await this._doFlush();
		};
		const p = run().finally(() => {
			if (this._flushPromise === p) this._flushPromise = null;
		});
		this._flushPromise = p;
		return p;
	}
	flushCoalesced() {
		if (this._isBackingOff()) return this._flushPromise ?? Promise.resolve();
		if (!this._queuedFlush) this._queuedFlush = (this._flushPromise ?? Promise.resolve()).catch(() => {}).then(() => {
			this._queuedFlush = null;
			return this._isBackingOff() ? void 0 : this.flush();
		});
		return this._queuedFlush;
	}
	_isBackingOff() {
		return this._consecutiveFlushFailures > 0 || this._retryAfter.remainingMs() > 0;
	}
	drainWindow() {
		if (0 === this._series.size) return null;
		const window = this._series;
		this._startWindow();
		return this._buildPayload(window);
	}
	reset() {
		this._generation++;
		this._retryAfter.reset();
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._flushTimer.clear();
		this._flushPromise = null;
		this._queuedFlush = null;
		this._startWindow();
		this._boundsByHistogram = /* @__PURE__ */ new Map();
		this._boundsCapWarned = false;
	}
	_startWindow() {
		this._series = /* @__PURE__ */ new Map();
		this._seriesCapWarned = false;
		this._typeByName = /* @__PURE__ */ new Map();
		this._typeCollisionWarned = /* @__PURE__ */ new Set();
		this._boundsConflictWarned = /* @__PURE__ */ new Set();
	}
	_capture(sample, alreadyFiltered = false) {
		if (this._instance.isDisabled || this._instance.optedOut) return;
		const filtered = alreadyFiltered ? sample : this._runBeforeSend(sample);
		if (null === filtered) return;
		if (!filtered.name || "string" != typeof filtered.name) return void this._logger.warn("Dropping metric with empty name");
		if ("number" != typeof filtered.value || !Number.isFinite(filtered.value)) return void this._logger.warn(`Dropping metric '${filtered.name}': value must be a finite number`);
		if ("count" !== filtered.type && "gauge" !== filtered.type && "histogram" !== filtered.type) return void this._logger.warn(`Dropping metric '${filtered.name}': unknown type '${String(filtered.type)}'`);
		if ("count" === filtered.type && filtered.value < 0) return void this._logger.warn(`Dropping count '${filtered.name}': counters are monotonic, value must be >= 0`);
		let attributes;
		let key;
		try {
			attributes = filtered.attributes ? { ...filtered.attributes } : void 0;
			key = seriesKey(filtered.type, filtered.name, filtered.unit, attributes);
		} catch (e) {
			this._logger.warn(`Dropping metric '${filtered.name}': attributes could not be serialized`, e);
			return;
		}
		let state = this._series.get(key);
		if (!state && !this._admitNewSeries()) return;
		let bounds;
		if ("histogram" === filtered.type) {
			bounds = this._histogramBounds(filtered.name, filtered.unit, filtered.bounds);
			if (!bounds) return;
		}
		if (!state) {
			state = {
				name: filtered.name,
				type: filtered.type,
				unit: filtered.unit,
				attributes,
				windowStartMs: Date.now(),
				hist: bounds && emptyHistogram(bounds)
			};
			this._series.set(key, state);
		}
		const seenType = this._typeByName.get(filtered.name);
		if (void 0 === seenType) this._typeByName.set(filtered.name, filtered.type);
		else if (seenType !== filtered.type && !this._typeCollisionWarned.has(filtered.name)) {
			this._typeCollisionWarned.add(filtered.name);
			this._logger.warn(`Metric name '${filtered.name}' is already used as a ${seenType}; recording it as a ${filtered.type} too will blend both series in charts. Use a distinct name.`);
		}
		this._fold(state, filtered.value);
		const traceContext = this._activeTraceContext();
		if (traceContext) state.exemplar = {
			...traceContext,
			value: filtered.value,
			timeMs: Date.now()
		};
		this._armFlushTimer();
	}
	_activeTraceContext() {
		try {
			const parsed = parseTraceparent(this._instance.getActiveSpan?.()?.traceparent());
			if (parsed && parsed.flags === "01") return {
				traceId: parsed.traceId,
				spanId: parsed.spanId
			};
		} catch {}
	}
	_admitNewSeries() {
		if (this._series.size < this._config.maxSeriesPerFlush) return true;
		if (!this._seriesCapWarned) {
			this._seriesCapWarned = true;
			this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`);
		}
		return false;
	}
	_histogramBounds(name, unit, requested) {
		if (void 0 !== requested && !isValidBounds(requested)) return void this._logger.warn(`Dropping histogram '${name}': bounds must be a non-empty array of finite, strictly increasing numbers`);
		const histogramKey = seriesKey("histogram", name, unit, void 0);
		const fixed = this._boundsByHistogram.get(histogramKey);
		if (fixed) {
			this._warnOnBoundsConflict(name, histogramKey, fixed, requested);
			return fixed;
		}
		if (this._boundsByHistogram.size >= this._config.maxSeriesPerFlush) {
			if (!this._boundsCapWarned) {
				this._boundsCapWarned = true;
				this._logger.warn(`Histogram bounds limit reached (${this._config.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`);
			}
			if (requested && !sameBounds(requested, DEFAULT_HISTOGRAM_BOUNDS)) return;
			return DEFAULT_HISTOGRAM_BOUNDS;
		}
		const bounds = requested ? requested.slice() : DEFAULT_HISTOGRAM_BOUNDS;
		this._boundsByHistogram.set(histogramKey, bounds);
		return bounds;
	}
	_warnOnBoundsConflict(name, histogramKey, fixed, requested) {
		if (sameBounds(fixed, requested ?? DEFAULT_HISTOGRAM_BOUNDS) || this._boundsConflictWarned.has(histogramKey)) return;
		this._boundsConflictWarned.add(histogramKey);
		this._logger.warn(`Histogram '${name}' already uses the bounds [${fixed.join(", ")}]; samples that pass different bounds are recorded in those buckets.`);
	}
	_fold(state, value) {
		switch (state.type) {
			case "count":
				state.total = (state.total ?? 0) + value;
				break;
			case "gauge":
				state.last = value;
				break;
			case "histogram": {
				const hist = state.hist;
				hist.count += 1;
				hist.sum += value;
				hist.min = Math.min(hist.min, value);
				hist.max = Math.max(hist.max, value);
				hist.bucketCounts[bucketIndexFor(value, hist.bounds)] += 1;
				break;
			}
		}
	}
	_runBeforeSend(sample) {
		const beforeSend = this._config.beforeSend;
		if (!beforeSend) return sample;
		const fns = isArray(beforeSend) ? beforeSend : [beforeSend];
		let result = sample;
		for (const fn of fns) try {
			const next = fn(result);
			if (!next) {
				this._logger.info("Metric was rejected in beforeSend function");
				return null;
			}
			result = next;
		} catch (e) {
			this._logger.error("Error in beforeSend function for metric:", e);
			return null;
		}
		return result;
	}
	_armFlushTimer() {
		if (this._flushTimer.pending) return;
		this._flushTimer.arm(this._nextFlushDelay());
	}
	_nextFlushDelay() {
		return Math.max(backoffDelayMs(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, MAX_FLUSH_BACKOFF_MS), this._retryAfter.remainingMs());
	}
	async _doFlush() {
		this._flushTimer.clear();
		if (0 === this._series.size) return;
		const window = this._series;
		this._startWindow();
		const generation = this._generation;
		const outcome = await this._instance._sendMetricsBatch(this._buildPayload(window));
		if (generation !== this._generation) return;
		this._retryAfter.record(outcome);
		if ("retry-later" === outcome.kind) {
			this._consecutiveFlushFailures++;
			this._flushJitter = drawJitter();
		} else {
			this._consecutiveFlushFailures = 0;
			this._flushJitter = 1;
		}
		if (this._flushTimer.pending) this._flushTimer.arm(this._nextFlushDelay());
		switch (outcome.kind) {
			case "ok": return;
			case "retry-later":
				this._mergeWindowBack(window);
				this._flushTimer.armNoEarlierThan(this._nextFlushDelay());
				return;
			case "too-large":
				this._logger.warn("Metrics batch exceeded the server size limit and was dropped");
				return;
			case "fatal":
				this._logger.error("Failed to send metrics batch:", outcome.error);
				return;
		}
	}
	_buildPayload(window) {
		return buildOtlpMetricsPayload(this._buildMetrics(window), buildMetricsResourceAttributes(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	_buildMetrics(window) {
		const nowNano = msToUnixNano(Date.now());
		const byMetric = /* @__PURE__ */ new Map();
		for (const state of window.values()) {
			const metricKey = seriesKey(state.type, state.name, state.unit, void 0);
			let metric = byMetric.get(metricKey);
			if (!metric) {
				metric = {
					name: state.name,
					...state.unit && { unit: state.unit }
				};
				if ("count" === state.type) metric.sum = {
					aggregationTemporality: OTLP_TEMPORALITY_DELTA,
					isMonotonic: true,
					dataPoints: []
				};
				else if ("gauge" === state.type) metric.gauge = { dataPoints: [] };
				else metric.histogram = {
					aggregationTemporality: OTLP_TEMPORALITY_DELTA,
					dataPoints: []
				};
				byMetric.set(metricKey, metric);
			}
			const attributes = toOtlpKeyValueList(state.attributes ?? {}, this._logger);
			const startNano = msToUnixNano(state.windowStartMs);
			const exemplars = toOtlpExemplars(state.exemplar);
			if ("count" === state.type) {
				const dp = {
					attributes,
					startTimeUnixNano: startNano,
					timeUnixNano: nowNano,
					asDouble: state.total ?? 0,
					...exemplars
				};
				metric.sum.dataPoints.push(dp);
			} else if ("gauge" === state.type) {
				const dp = {
					attributes,
					timeUnixNano: nowNano,
					asDouble: state.last ?? 0,
					...exemplars
				};
				metric.gauge.dataPoints.push(dp);
			} else {
				const hist = state.hist;
				const dp = {
					attributes,
					startTimeUnixNano: startNano,
					timeUnixNano: nowNano,
					count: hist.count,
					sum: hist.sum,
					min: hist.min,
					max: hist.max,
					bucketCounts: hist.bucketCounts,
					explicitBounds: hist.bounds,
					...exemplars
				};
				metric.histogram.dataPoints.push(dp);
			}
		}
		return Array.from(byMetric.values());
	}
	_mergeWindowBack(window) {
		for (const [key, old] of window) {
			const current = this._series.get(key);
			if (!current) {
				if (this._admitNewSeries()) this._series.set(key, old);
				continue;
			}
			current.windowStartMs = Math.min(current.windowStartMs, old.windowStartMs);
			current.exemplar = current.exemplar ?? old.exemplar;
			switch (current.type) {
				case "count":
					current.total = (current.total ?? 0) + (old.total ?? 0);
					break;
				case "gauge": break;
				case "histogram": {
					const hist = current.hist;
					const oldHist = old.hist;
					hist.count += oldHist.count;
					hist.sum += oldHist.sum;
					hist.min = Math.min(hist.min, oldHist.min);
					hist.max = Math.max(hist.max, oldHist.max);
					for (let i = 0; i < hist.bucketCounts.length; i++) hist.bucketCounts[i] += oldHist.bucketCounts[i];
					break;
				}
			}
		}
	}
};
function isValidBounds(bounds) {
	if (!isArray(bounds) || 0 === bounds.length) return false;
	for (let i = 0; i < bounds.length; i++) if (!Number.isFinite(bounds[i]) || i > 0 && bounds[i] <= bounds[i - 1]) return false;
	return true;
}
function sameBounds(a, b) {
	if (a === b) return true;
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
	return true;
}
function emptyHistogram(bounds) {
	return {
		bounds,
		count: 0,
		sum: 0,
		min: 1 / 0,
		max: -1 / 0,
		bucketCounts: new Array(bounds.length + 1).fill(0)
	};
}
function toOtlpExemplars(exemplar) {
	if (!exemplar) return {};
	return { exemplars: [{
		filteredAttributes: [],
		timeUnixNano: msToUnixNano(exemplar.timeMs),
		asDouble: exemplar.value,
		traceId: exemplar.traceId,
		spanId: exemplar.spanId
	}] };
}
//#endregion
//#region node_modules/@posthog/core/dist/traces/sanitize.mjs
var FALLBACK_SPAN_NAME = "unknown";
var MAX_TIMESTAMP_MS = 9223372036854;
var MIN_TIMESTAMP_MS = 0;
var DEEP_BACKDATE_WARNING_MS = 864e5;
function sanitizeName(name, label, maxLength, logger) {
	if ("string" == typeof name && name.trim()) return name.length > maxLength ? name.slice(0, maxLength) : name;
	logger?.debug(`${label} must be a non-empty string; using "${FALLBACK_SPAN_NAME}"`);
	return FALLBACK_SPAN_NAME;
}
function toEpochMs(value) {
	if (null == value) return;
	let ms = value;
	if (value instanceof Date) try {
		ms = value.getTime();
	} catch {
		return;
	}
	if ("number" != typeof ms || !Number.isFinite(ms)) return;
	if (ms < MIN_TIMESTAMP_MS || ms > MAX_TIMESTAMP_MS) return;
	return ms;
}
function resolveStartTime(value, now, logger) {
	const supplied = toEpochMs(value);
	if (void 0 === supplied) {
		if (void 0 !== value) logger?.debug("Span startTime is out of range or not a valid time; using the current time");
		return now;
	}
	if (now - supplied > DEEP_BACKDATE_WARNING_MS) logger?.debug("Span startTime is more than 24 hours in the past; the server will clamp it to receive time and keep the original in $originalTimestamp");
	else if (supplied > now) logger?.debug("Span startTime is in the future; the span may export with a zero duration");
	return supplied;
}
function clampEndTime(endTime, startTime) {
	return endTime < startTime ? startTime : endTime;
}
function resolveSuppliedTime(value, derived, label, logger) {
	const supplied = toEpochMs(value);
	if (void 0 === supplied) {
		if (void 0 !== value) logger?.debug(`Span ${label} is out of range or not a valid time; using the derived time`);
		return derived;
	}
	return supplied;
}
//#endregion
//#region node_modules/@posthog/core/dist/traces/span.mjs
function monotonicNow() {
	const perf = globalThis.performance;
	return "function" == typeof perf?.now ? perf.now() : void 0;
}
var PostHogSpan = class {
	constructor(init, _onEnd, _logger) {
		this._onEnd = _onEnd;
		this._logger = _logger;
		this._events = [];
		this._ended = false;
		this._userAttributeCount = 0;
		this._userEventCount = 0;
		this._droppedAttributes = 0;
		this._droppedEvents = 0;
		this._traceId = init.traceId;
		this._spanId = init.spanId;
		this._parentSpanId = init.parentSpanId;
		this._traceState = init.traceState;
		this._traceFlags = init.traceFlags ?? "01";
		this._parentIsRemote = init.parentIsRemote ?? false;
		this._name = init.name;
		this._kind = init.kind;
		this._autoKeys = new Set(init.autoAttributeKeys);
		this._maxAttributes = init.maxAttributes;
		this._maxEvents = init.maxEvents;
		this._maxAttributesPerEvent = init.maxAttributesPerEvent;
		this._maxAttributeValueLength = init.maxAttributeValueLength;
		this._attributes = Object.create(null);
		for (const key of Object.keys(init.attributes)) this._writeAttribute(key, init.attributes[key]);
		this._startMono = init.backdated ? void 0 : monotonicNow();
		this._startTime = init.clockAnchor && void 0 !== this._startMono ? init.clockAnchor.wall + (this._startMono - init.clockAnchor.mono) : init.startTime;
		if (void 0 !== this._startMono) this._clockAnchor = init.clockAnchor ?? {
			wall: this._startTime,
			mono: this._startMono
		};
	}
	_now() {
		if (void 0 !== this._startMono) {
			const mono = monotonicNow();
			if (void 0 !== mono) return this._startTime + Math.max(0, mono - this._startMono);
		}
		return Date.now();
	}
	_mutable(operation) {
		if (this._ended) {
			this._logger?.debug(`Ignoring ${operation} on a span that has already ended`);
			return false;
		}
		return true;
	}
	_writeAttribute(key, value) {
		if (isNullish(value)) {
			if (key in this._attributes && !this._autoKeys.has(key)) this._userAttributeCount--;
			delete this._attributes[key];
			return;
		}
		if (!this._autoKeys.has(key) && !(key in this._attributes)) {
			if (this._userAttributeCount >= this._maxAttributes) return void this._droppedAttributes++;
			this._userAttributeCount++;
		}
		this._attributes[key] = truncateAttributeValue(value, this._maxAttributeValueLength);
	}
	setAttribute(key, value) {
		if (this._mutable("setAttribute")) this._writeAttribute(key, value);
		return this;
	}
	setAttributes(attributes) {
		if (this._mutable("setAttributes")) {
			const safe = assignUserAttributes({}, attributes);
			for (const key of Object.keys(safe)) this._writeAttribute(key, safe[key]);
		}
		return this;
	}
	addEvent(name, attributes, timestamp) {
		if (this._mutable("addEvent")) {
			if (this._userEventCount >= this._maxEvents) {
				this._droppedEvents++;
				return this;
			}
			this._userEventCount++;
			const bounded = attributes && boundAttributes(attributes, this._maxAttributesPerEvent, this._maxAttributeValueLength);
			this._events.push({
				name: sanitizeName(name, "Span event name", this._maxAttributeValueLength, this._logger),
				timestamp: resolveSuppliedTime(timestamp, this._now(), "event timestamp", this._logger),
				...bounded && {
					attributes: bounded.attributes,
					...bounded.dropped && { droppedAttributesCount: bounded.dropped }
				}
			});
		}
		return this;
	}
	setStatus(status, message) {
		if (this._mutable("setStatus")) {
			if ("ok" !== status && "error" !== status) {
				this._logger?.debug(`Ignoring unknown span status "${String(status)}"; expected "ok" or "error"`);
				return this;
			}
			this._status = {
				code: status,
				...message && { message: truncateString(message, this._maxAttributeValueLength) }
			};
		}
		return this;
	}
	get statusIsExplicitlyOk() {
		return this._status?.code === "ok";
	}
	recordException(error) {
		if (!this._mutable("recordException")) return this;
		const { type, message, stack } = describeError(error);
		this.addEvent(EXCEPTION_EVENT_NAME, {
			"exception.type": type,
			"exception.message": message,
			...stack && { "exception.stacktrace": stack }
		});
		return this.setStatus("error", message);
	}
	updateName(name) {
		if (this._mutable("updateName")) this._name = sanitizeName(name, "Span name", this._maxAttributeValueLength, this._logger);
		return this;
	}
	traceparent() {
		return formatTraceparent(this._traceId, this._spanId, this._traceFlags);
	}
	get traceId() {
		return this._traceId;
	}
	get spanId() {
		return this._spanId;
	}
	tracestate() {
		return this._traceState ?? null;
	}
	childContext() {
		return {
			traceId: this._traceId,
			parentSpanId: this._spanId,
			traceState: this._traceState,
			traceFlags: this._traceFlags,
			clockAnchor: this._clockAnchor
		};
	}
	end(endTime) {
		if (this._ended) return void this._logger?.debug("Ignoring end() on a span that has already ended");
		this._ended = true;
		const resolved = resolveSuppliedTime(endTime, this._now(), "end time", this._logger);
		this._onEnd({
			traceId: this._traceId,
			spanId: this._spanId,
			...this._parentSpanId && { parentSpanId: this._parentSpanId },
			...this._traceState && { traceState: this._traceState },
			traceFlags: this._traceFlags,
			parentIsRemote: this._parentIsRemote,
			name: this._name,
			kind: this._kind,
			...this._status && { status: this._status },
			attributes: { ...this._attributes },
			events: this._events,
			startTime: this._startTime,
			endTime: clampEndTime(resolved, this._startTime),
			...this._droppedAttributes && { droppedAttributesCount: this._droppedAttributes },
			...this._droppedEvents && { droppedEventsCount: this._droppedEvents }
		}, this._autoKeys);
	}
};
var EXCEPTION_EVENT_NAME = "exception";
var MAX_UINT32 = 4294967295;
function safeString(value) {
	try {
		return "string" == typeof value ? value : String(value);
	} catch {
		return UNSERIALIZABLE_VALUE;
	}
}
function nonNegativeCount(value) {
	if ("number" != typeof value || !Number.isFinite(value) || value <= 0) return 0;
	return Math.min(Math.floor(value), MAX_UINT32);
}
function orderedKeys(attributes, keysBeforeHook) {
	if (!keysBeforeHook.length) return Object.keys(attributes);
	const beforeHook = keysBeforeHook.filter((key) => Object.prototype.propertyIsEnumerable.call(attributes, key));
	const seen = new Set(beforeHook);
	return [...beforeHook, ...Object.keys(attributes).filter((key) => !seen.has(key))];
}
function applySpanLimits(record, autoKeys, maxAttributes, maxEvents, maxAttributesPerEvent, maxAttributeValueLength, keysBeforeHook = []) {
	let kept = 0;
	let droppedAttributes = 0;
	const attributes = {};
	for (const key of orderedKeys(record.attributes, keysBeforeHook)) {
		const value = record.attributes[key];
		if (!isNullish(value)) {
			if (!autoKeys.has(key)) {
				if (kept >= maxAttributes) {
					droppedAttributes++;
					continue;
				}
				kept++;
			}
			Object.defineProperty(attributes, key, {
				value: truncateAttributeValue(value, maxAttributeValueLength),
				enumerable: true,
				writable: true,
				configurable: true
			});
		}
	}
	record.attributes = attributes;
	if (droppedAttributes) record.droppedAttributesCount = nonNegativeCount(record.droppedAttributesCount) + droppedAttributes;
	let keptEvents = 0;
	let droppedEvents = 0;
	const events = [];
	for (const event of record.events) {
		if (keptEvents >= maxEvents) {
			droppedEvents++;
			continue;
		}
		keptEvents++;
		if (event.attributes) {
			const bounded = boundAttributes(event.attributes, maxAttributesPerEvent, maxAttributeValueLength);
			event.attributes = bounded.attributes;
			if (bounded.dropped) event.droppedAttributesCount = nonNegativeCount(event.droppedAttributesCount) + bounded.dropped;
		}
		events.push(event);
	}
	record.events = events;
	if (droppedEvents) record.droppedEventsCount = nonNegativeCount(record.droppedEventsCount) + droppedEvents;
	if (record.status?.message) record.status = {
		...record.status,
		message: truncateString(safeString(record.status.message), maxAttributeValueLength)
	};
}
var NoopSpan = class {
	setAttribute() {
		return this;
	}
	setAttributes() {
		return this;
	}
	addEvent() {
		return this;
	}
	setStatus() {
		return this;
	}
	recordException() {
		return this;
	}
	updateName() {
		return this;
	}
	traceparent() {
		return null;
	}
	get traceId() {
		return null;
	}
	get spanId() {
		return null;
	}
	tracestate() {
		return null;
	}
	end() {}
};
var NOOP_SPAN = /* @__PURE__ */ new NoopSpan();
var PassThroughSpan = class extends NoopSpan {
	constructor(_traceparent, _tracestate) {
		super(), this._traceparent = _traceparent, this._tracestate = _tracestate;
	}
	traceparent() {
		return this._traceparent;
	}
	get traceId() {
		return this._traceparent.split("-")[1] ?? null;
	}
	get spanId() {
		return this._traceparent.split("-")[2] ?? null;
	}
	tracestate() {
		return this._tracestate ?? null;
	}
};
function readStack(error) {
	try {
		const stack = error.stack;
		return "string" == typeof stack && stack ? { stack } : {};
	} catch {
		return {};
	}
}
function inertSpan(options, active) {
	const parent = traceparentHeader(options?.parent) ?? active;
	const traceparent = normalizeTraceparent("string" == typeof parent || null == parent ? parent : readHandle(parent, "traceparent"));
	if (!traceparent) return NOOP_SPAN;
	return new PassThroughSpan(traceparent, sanitizeTracestate("string" == typeof parent || null == parent ? options?.tracestate : readHandle(parent, "tracestate")));
}
function readHandle(parent, method) {
	try {
		const fn = parent[method];
		return "function" == typeof fn ? fn.call(parent) : void 0;
	} catch {
		return;
	}
}
function truncateString(value, maxLength) {
	return value.length > maxLength ? value.slice(0, maxLength) : value;
}
function truncateAttributeValue(value, maxLength) {
	return truncateValue(value, maxLength, {
		ancestors: /* @__PURE__ */ new WeakSet(),
		remainingNodes: MAX_JSON_SAFE_VALUE_NODES
	}, 0);
}
function truncateValue(value, maxLength, state, depth) {
	if (null === value || "object" != typeof value) {
		if (isNullish(value)) return value;
		if (state.remainingNodes <= 0) return value;
		state.remainingNodes--;
		return "string" == typeof value ? truncateString(value, maxLength) : value;
	}
	if (state.ancestors.has(value)) return CIRCULAR_VALUE;
	if (state.remainingNodes <= 0 || depth >= 20) return value;
	state.remainingNodes--;
	state.ancestors.add(value);
	try {
		if (value instanceof Date) return value;
		const resolved = resolveToJson(value);
		if (resolved.selfDescribed) return isNullish(resolved.value) ? String(resolved.value) : truncateValue(resolved.value, maxLength, state, depth + 1);
		if (isArray(value)) {
			const walked = Math.min(value.length, MAX_JSON_SAFE_VALUE_ITEMS);
			const boundedItems = [];
			for (let index = 0; index < walked; index++) try {
				boundedItems.push(truncateValue(value[index], maxLength, state, depth + 1));
			} catch {
				boundedItems.push(UNSERIALIZABLE_VALUE);
			}
			if (value.length > walked) boundedItems.length = value.length;
			return boundedItems;
		}
		const bounded = {};
		let emittable = 0;
		for (const key of Object.keys(value)) {
			if (emittable >= 1e3) break;
			let boundedItem;
			try {
				boundedItem = truncateValue(value[key], maxLength, state, depth + 1);
			} catch {
				boundedItem = UNSERIALIZABLE_VALUE;
			}
			if (key && !isNullish(boundedItem)) emittable++;
			Object.defineProperty(bounded, key, {
				value: boundedItem,
				enumerable: true,
				writable: true,
				configurable: true
			});
		}
		return bounded;
	} catch {
		return value;
	} finally {
		state.ancestors.delete(value);
	}
}
function resolveToJson(value) {
	try {
		const toJSON = value.toJSON;
		if ("function" == typeof toJSON) return {
			selfDescribed: true,
			value: toJSON.call(value)
		};
	} catch {}
	return { selfDescribed: false };
}
function boundAttributes(source, max, maxLength) {
	let keys;
	try {
		keys = Object.keys(source);
	} catch {
		return {
			attributes: {},
			dropped: 0
		};
	}
	const attributes = {};
	let kept = 0;
	let dropped = 0;
	for (const key of keys) {
		if (kept >= max) {
			dropped++;
			continue;
		}
		let value;
		try {
			value = truncateAttributeValue(source[key], maxLength);
		} catch {
			value = UNSERIALIZABLE_VALUE;
		}
		if (!isNullish(value)) {
			kept++;
			Object.defineProperty(attributes, key, {
				value,
				enumerable: true,
				writable: true,
				configurable: true
			});
		}
	}
	return {
		attributes,
		dropped
	};
}
function truncateAttributes(attributes, maxLength) {
	for (const key of Object.keys(attributes)) attributes[key] = truncateAttributeValue(attributes[key], maxLength);
	return attributes;
}
function runWithActiveSpan(contextManager, span, fn) {
	return span === NOOP_SPAN ? fn(span) : contextManager.with(span, () => fn(span));
}
function describeError(error) {
	try {
		const stack = readStack(error);
		if (isError(error)) return {
			type: error.name || "Error",
			message: error.message || "",
			...stack
		};
		if ("string" == typeof error) return {
			type: "string",
			message: error
		};
		if (error && "object" == typeof error) {
			const maybe = error;
			if ("string" == typeof maybe.message) return {
				type: "string" == typeof maybe.name ? maybe.name : "Object",
				message: maybe.message,
				...stack
			};
		}
		return {
			type: typeof error,
			message: String(error)
		};
	} catch {
		return {
			type: typeof error,
			message: ""
		};
	}
}
//#endregion
//#region node_modules/@posthog/core/dist/traces/otlp.mjs
var SPAN_KIND_TO_OTLP = {
	internal: 1,
	server: 2,
	client: 3,
	producer: 4,
	consumer: 5
};
var SPAN_STATUS_TO_OTLP = {
	ok: 1,
	error: 2
};
var TRACE_FLAGS_SAMPLED = 1;
var SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE = 256;
var SPAN_FLAGS_CONTEXT_IS_REMOTE = 512;
function spanFlags(record) {
	const traceFlags = parseInt(record.traceFlags, 16);
	return (Number.isFinite(traceFlags) ? 255 & traceFlags : TRACE_FLAGS_SAMPLED) | SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE | (record.parentIsRemote ? SPAN_FLAGS_CONTEXT_IS_REMOTE : 0);
}
function wireString(value) {
	if ("string" == typeof value) return sanitizeString(value);
	try {
		return sanitizeString(String(value));
	} catch {
		return UNSERIALIZABLE_VALUE;
	}
}
function spanKindToOtlp(kind) {
	if (kind && Object.prototype.hasOwnProperty.call(SPAN_KIND_TO_OTLP, kind)) return SPAN_KIND_TO_OTLP[kind];
	return SPAN_KIND_TO_OTLP.internal;
}
function msToUnixNanoString(ms) {
	let whole = Math.floor(ms);
	let fractionalNanos = Math.round((ms - whole) * 1e6);
	if (fractionalNanos >= 1e6) {
		whole += 1;
		fractionalNanos = 0;
	}
	return String(whole) + String(fractionalNanos).padStart(6, "0");
}
function toOtlpEvent(event, logger) {
	const encoded = {
		name: wireString(event.name),
		timeUnixNano: msToUnixNanoString(event.timestamp)
	};
	if (event.attributes) {
		const attributes = toOtlpKeyValueList(event.attributes, logger);
		if (attributes.length) encoded.attributes = attributes;
	}
	const dropped = nonNegativeCount(event.droppedAttributesCount);
	if (dropped) encoded.droppedAttributesCount = dropped;
	return encoded;
}
function buildOtlpSpan(record, logger) {
	const span = {
		traceId: record.traceId,
		spanId: record.spanId,
		name: wireString(record.name),
		kind: spanKindToOtlp(record.kind),
		startTimeUnixNano: msToUnixNanoString(record.startTime),
		endTimeUnixNano: msToUnixNanoString(record.endTime),
		flags: spanFlags(record)
	};
	if (record.parentSpanId) span.parentSpanId = record.parentSpanId;
	if (record.traceState) span.traceState = wireString(record.traceState);
	const attributes = toOtlpKeyValueList(record.attributes, logger);
	if (attributes.length) span.attributes = attributes;
	if (record.events.length) span.events = record.events.map((event) => toOtlpEvent(event, logger));
	const droppedAttributes = nonNegativeCount(record.droppedAttributesCount);
	if (droppedAttributes) span.droppedAttributesCount = droppedAttributes;
	const droppedEvents = nonNegativeCount(record.droppedEventsCount);
	if (droppedEvents) span.droppedEventsCount = droppedEvents;
	if (record.status) span.status = {
		code: SPAN_STATUS_TO_OTLP[record.status.code],
		...record.status.message && { message: wireString(record.status.message) }
	};
	return span;
}
function buildTracesResourceAttributes(config, sdkName, sdkVersion) {
	return buildOtlpResourceAttributes(config, sdkName, sdkVersion);
}
function buildOtlpTracesPayload(spans, resourceAttributes, scopeName, scopeVersion, logger) {
	return { resourceSpans: [{
		resource: { attributes: toOtlpResourceKeyValueList(resourceAttributes, logger) },
		scopeSpans: [{
			scope: {
				name: scopeName,
				version: scopeVersion
			},
			spans
		}]
	}] };
}
//#endregion
//#region node_modules/@posthog/core/dist/traces/index.mjs
var MAX_RETRIES_PER_BATCH = 8;
function clockNow() {
	return monotonicNow() ?? Date.now();
}
function isOwnSpan(value) {
	try {
		return value instanceof PostHogSpan;
	} catch {
		return false;
	}
}
function remoteContext(header, tracestate) {
	const remote = parseTraceparent(header);
	if (!remote) return;
	return {
		traceId: remote.traceId,
		parentSpanId: remote.spanId,
		traceState: sanitizeTracestate(tracestate),
		traceFlags: remote.flags,
		isRemote: true
	};
}
function looksLikeSpan(value) {
	try {
		return "function" == typeof value.traceparent;
	} catch {
		return false;
	}
}
function isSpanRecordShape(record) {
	return !!record.attributes && "object" == typeof record.attributes && !Array.isArray(record.attributes) && Array.isArray(record.events) && void 0 !== record.name && void 0 !== record.kind && void 0 !== record.startTime && void 0 !== record.endTime;
}
function restoreField(record, field, value) {
	if (record[field] !== value) record[field] = value;
}
function withRestoredIdentity(hooked, original) {
	try {
		const descriptors = Object.getOwnPropertyDescriptors(hooked);
		for (const field of [
			"traceId",
			"spanId",
			"parentSpanId",
			"traceState"
		]) descriptors[field] = {
			value: original[field],
			enumerable: true,
			writable: true,
			configurable: true
		};
		return Object.create(Object.getPrototypeOf(hooked), descriptors);
	} catch {
		return hooked;
	}
}
var PostHogTraces = class {
	constructor(_instance, _config, _logger, _getContext, _contextManager, _onSpanQueued) {
		this._instance = _instance;
		this._config = _config;
		this._logger = _logger;
		this._getContext = _getContext;
		this._contextManager = _contextManager;
		this._onSpanQueued = _onSpanQueued;
		this._queue = [];
		this._flushTimer = new FlushTimer(() => this._flushInBackground());
		this._flushPromise = null;
		this._droppedSinceWarning = 0;
		this._lastDropWarningAt = 0;
		this._dropReasons = /* @__PURE__ */ new Set();
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._retryAfter = new RetryAfterWindow();
		this._headBatchFailures = 0;
		this._headBatchSize = 0;
		this._headBatchChargeableAt = 0;
		this._generation = 0;
		this._liveSpans = /* @__PURE__ */ new Map();
		this._maxExportBatchSize = _config.maxExportBatchSize;
	}
	startSpan(name, options) {
		if (this._instance.isDisabled || this._instance.optedOut) return inertSpan(options, this._contextManager.active());
		const explicitParent = traceparentHeader(options?.parent);
		if (explicitParent && "string" != typeof explicitParent && !isOwnSpan(explicitParent)) {
			if (looksLikeSpan(explicitParent)) {
				this._logger.debug("Span parent is not a span from this SDK; returning an inert span");
				return inertSpan(options, this._contextManager.active());
			}
			this._logger.debug("Ignoring an unusable span parent");
		}
		const parent = this._resolveParent(explicitParent, options);
		if (this._liveSpans.size >= this._config.maxLiveSpans) this._evictAgedSpans();
		if (this._liveSpans.size >= this._config.maxLiveSpans) {
			this._recordDrop(1, `the live-span limit (${this._config.maxLiveSpans}) was reached — spans are being started and never ended`);
			return inertSpan(options, this._contextManager.active());
		}
		const now = Date.now();
		const startTime = resolveStartTime(options?.startTime, now, this._logger);
		const spanId = newSpanId();
		this._liveSpans.set(spanId, clockNow());
		const autoAttributes = this._autoContextAttributes();
		return new PostHogSpan({
			traceId: parent?.traceId ?? newTraceId(),
			spanId,
			parentSpanId: parent?.parentSpanId,
			traceState: parent?.traceState,
			traceFlags: parent?.traceFlags,
			parentIsRemote: parent?.isRemote,
			name: sanitizeName(name, "Span name", this._config.maxAttributeValueLength, this._logger),
			kind: options?.kind ?? "internal",
			attributes: assignUserAttributes({ ...autoAttributes }, options?.attributes),
			autoAttributeKeys: Object.keys(autoAttributes),
			maxAttributes: this._config.maxAttributesPerSpan,
			maxEvents: this._config.maxEventsPerSpan,
			maxAttributesPerEvent: this._config.maxAttributesPerEvent,
			maxAttributeValueLength: this._config.maxAttributeValueLength,
			startTime,
			backdated: startTime !== now,
			clockAnchor: void 0 === toEpochMs(options?.startTime) ? parent?.clockAnchor : void 0
		}, (record, autoKeys) => this._onSpanEnd(record, autoKeys), this._logger);
	}
	withSpan(name, optionsOrFn, maybeFn) {
		const options = "function" == typeof optionsOrFn ? void 0 : optionsOrFn;
		const fn = "function" == typeof optionsOrFn ? optionsOrFn : maybeFn;
		const span = this.startSpan(name, options);
		try {
			const result = runWithActiveSpan(this._contextManager, span, fn);
			if (isPromise(result)) return result.then((value) => {
				span.end();
				return value;
			}, (error) => {
				this._recordCallbackError(span, error);
				span.end();
				throw error;
			});
			span.end();
			return result;
		} catch (error) {
			this._recordCallbackError(span, error);
			span.end();
			throw error;
		}
	}
	getActiveSpan() {
		return this._contextManager.active() ?? null;
	}
	get _pendingCount() {
		return this._queue.length;
	}
	get throttled() {
		return this._retryAfter.isOpen();
	}
	async flush() {
		for (;;) {
			if (!this._queue.length) return;
			if (!await (this._flushPromise ?? this._startFlush())) return;
		}
	}
	_startFlush() {
		this._flushTimer.clear();
		const startedAtGeneration = this._generation;
		const promise = Promise.resolve().then(() => startedAtGeneration === this._generation ? this._flushInner() : 0).finally(() => {
			if (this._flushPromise === promise) this._flushPromise = null;
			this._armFlushTimerIfQueuedNoEarlierThan();
		});
		this._flushPromise = promise;
		return promise;
	}
	reset() {
		this._flushTimer.clear();
		if (this._queue.length) this._logger.critical(`Discarding ${this._queue.length} span(s) that were still queued when tracing was shut down. Raise the shutdown timeout or flush earlier if they matter.`);
		this._queue = [];
		this._liveSpans.clear();
		this._flushPromise = null;
		this._generation++;
		this._maxExportBatchSize = this._config.maxExportBatchSize;
		this._droppedSinceWarning = 0;
		this._dropReasons.clear();
		this._lastDropWarningAt = 0;
		this._consecutiveFlushFailures = 0;
		this._flushJitter = 1;
		this._retryAfter.reset();
		this._resetHeadBatchBudget();
	}
	_resetHeadBatchBudget() {
		this._headBatchFailures = 0;
		this._headBatchChargeableAt = 0;
	}
	_resolveParent(explicit, options) {
		if ("string" == typeof explicit) {
			const remote = remoteContext(explicit, options?.tracestate);
			if (!remote) this._logger.debug("Ignoring malformed traceparent; starting a new trace");
			return remote;
		}
		if (isOwnSpan(explicit)) return explicit.childContext();
		const active = this._contextManager.active();
		if (isOwnSpan(active)) return active.childContext();
		if (active instanceof PassThroughSpan) return remoteContext(active.traceparent(), active.tracestate() ?? void 0);
	}
	_autoContextAttributes() {
		let context;
		try {
			context = this._getContext();
		} catch (error) {
			this._logger.debug("Failed to read tracing context; span will carry no PostHog attributes", error);
			return {};
		}
		const attributes = {};
		if (context.distinctId) attributes.posthogDistinctId = context.distinctId;
		if (context.sessionId) attributes.sessionId = context.sessionId;
		if (context.currentUrl) attributes["url.full"] = context.currentUrl;
		if (context.screenName) attributes["screen.name"] = context.screenName;
		if (context.appState) attributes["app.state"] = context.appState;
		return attributes;
	}
	_recordCallbackError(span, error) {
		if (!(span instanceof PostHogSpan)) return;
		const { type, message, stack } = describeError(error);
		span.addEvent("exception", {
			"exception.type": type,
			"exception.message": message,
			...stack && { "exception.stacktrace": stack }
		});
		if (!span.statusIsExplicitlyOk) span.setStatus("error", message);
	}
	_evictAgedSpans() {
		const cutoff = clockNow() - this._config.maxSpanAgeMs;
		let evicted = 0;
		for (const [spanId, startedAt] of this._liveSpans) {
			if (startedAt > cutoff) break;
			this._liveSpans.delete(spanId);
			evicted++;
		}
		if (evicted) this._recordDrop(evicted, `they were still live after ${this._config.maxSpanAgeMs}ms`);
	}
	_onSpanEnd(incoming, autoKeys) {
		if (!this._liveSpans.delete(incoming.spanId)) return;
		if (this._instance.isDisabled || this._instance.optedOut) return void this._recordDrop(1, "the user has opted out");
		const record = this._runBeforeSpanSend(incoming, autoKeys);
		if (!record) return;
		this._reportLimitDrops(record);
		if (this._queue.length >= this._config.maxQueueSize) return void this._recordDrop(1, `the queue is full (${this._config.maxQueueSize}) — raise the flush frequency or reduce span volume`);
		this._queue.push(record);
		try {
			this._onSpanQueued?.();
		} catch (error) {
			this._logger.debug("Span queue notification failed", error);
		}
		if (!(this._queue.length >= this._maxExportBatchSize) || this._consecutiveFlushFailures || this._retryAfter.isOpen()) this._armFlushTimerIfQueued();
		else this._flushInBackground();
	}
	_reportLimitDrops(record) {
		const attributes = record.droppedAttributesCount ?? 0;
		const events = record.droppedEventsCount ?? 0;
		let eventAttributes = 0;
		for (const event of record.events) eventAttributes += event.droppedAttributesCount ?? 0;
		if (attributes || events || eventAttributes) this._logger.debug(`Span limits discarded data from "${record.name}": ${attributes} attributes, ${events} events, ${eventAttributes} event attributes`);
	}
	_runBeforeSpanSend(record, autoKeys) {
		if (!this._config.beforeSpanSend.length) return record;
		const identity = {
			traceId: record.traceId,
			spanId: record.spanId,
			parentSpanId: record.parentSpanId,
			traceState: record.traceState
		};
		const originalTimes = {
			startTime: record.startTime,
			endTime: record.endTime
		};
		const originalDropped = {
			attributes: record.droppedAttributesCount,
			events: record.droppedEventsCount
		};
		const keysBeforeHook = Object.keys(record.attributes);
		const originalPropagation = {
			traceFlags: record.traceFlags,
			parentIsRemote: record.parentIsRemote
		};
		const originalStatus = record.status && { ...record.status };
		let hooked = record;
		let current = record;
		try {
			for (const hook of this._config.beforeSpanSend) {
				const result = hook(hooked);
				if (!result) {
					this._recordDrop(1, "beforeSpanSend dropped it");
					return null;
				}
				hooked = this._keepSpanIdentity(result, identity);
			}
			current = {
				traceId: identity.traceId,
				spanId: identity.spanId,
				parentSpanId: identity.parentSpanId,
				traceState: identity.traceState,
				name: hooked.name,
				kind: hooked.kind,
				status: hooked.status,
				attributes: hooked.attributes,
				events: hooked.events,
				startTime: hooked.startTime,
				endTime: hooked.endTime,
				traceFlags: originalPropagation.traceFlags,
				parentIsRemote: originalPropagation.parentIsRemote,
				droppedAttributesCount: originalDropped.attributes,
				droppedEventsCount: originalDropped.events
			};
			if (!isSpanRecordShape(current)) {
				this._logger.debug("beforeSpanSend did not return a span record; dropping the span");
				this._recordDrop(1, "beforeSpanSend returned an unusable record");
				return null;
			}
			current.name = sanitizeName(current.name, "Span name", this._config.maxAttributeValueLength, this._logger);
			if (current.status && "ok" !== current.status.code && "error" !== current.status.code) {
				this._logger.debug("beforeSpanSend set an unknown span status; keeping the original");
				current.status = originalStatus;
			}
			current.startTime = toEpochMs(current.startTime) ?? originalTimes.startTime;
			current.endTime = clampEndTime(toEpochMs(current.endTime) ?? originalTimes.endTime, current.startTime);
			const sanitizedEvents = [];
			for (const event of current.events) try {
				sanitizedEvents.push({
					...event,
					name: sanitizeName(event.name, "Span event name", this._config.maxAttributeValueLength, this._logger),
					timestamp: resolveSuppliedTime(event.timestamp, current.startTime, "event timestamp", this._logger)
				});
			} catch {
				this._logger.debug("beforeSpanSend left an unreadable span event; dropping it");
			}
			current.events = sanitizedEvents;
			applySpanLimits(current, autoKeys, this._config.maxAttributesPerSpan, this._config.maxEventsPerSpan, this._config.maxAttributesPerEvent, this._config.maxAttributeValueLength, keysBeforeHook);
			return current;
		} catch (error) {
			this._logger.debug("beforeSpanSend failed; dropping the span rather than exporting it unscrubbed", error);
			this._recordDrop(1, "beforeSpanSend failed");
			return null;
		}
	}
	_keepSpanIdentity(hooked, original) {
		if (hooked.traceId !== original.traceId || hooked.spanId !== original.spanId || hooked.parentSpanId !== original.parentSpanId) this._logger.debug("beforeSpanSend changed a span identity field; keeping the original ids");
		try {
			restoreField(hooked, "traceId", original.traceId);
			restoreField(hooked, "spanId", original.spanId);
			restoreField(hooked, "parentSpanId", original.parentSpanId);
			restoreField(hooked, "traceState", original.traceState);
		} catch {
			return withRestoredIdentity(hooked, original);
		}
		return hooked;
	}
	_recordDrop(count, reason) {
		this._droppedSinceWarning += count;
		this._dropReasons.add(reason);
		if (Date.now() - this._lastDropWarningAt >= this._config.flushIntervalMs) this._warnAboutDrops();
	}
	_warnAboutDrops() {
		if (!this._droppedSinceWarning) return;
		this._lastDropWarningAt = Date.now();
		this._logger.warn(`Dropping ${this._droppedSinceWarning} span(s): ${[...this._dropReasons].join("; ")}`);
		this._droppedSinceWarning = 0;
		this._dropReasons.clear();
	}
	_encodeBatch(batch) {
		const encoded = [];
		for (const record of batch) try {
			encoded.push(buildOtlpSpan(record, this._logger));
		} catch (error) {
			this._logger.debug("Failed to encode a span; dropping it", error);
			this._recordDrop(1, "its attributes could not be encoded");
		}
		return encoded;
	}
	_discardQueueIfConsentWithdrawn() {
		if (!this._instance.isDisabled && !this._instance.optedOut) return 0;
		const discarded = this._queue.length;
		this._queue = [];
		this._resetHeadBatchBudget();
		this._recordDrop(discarded, "the user has opted out");
		this._warnAboutDrops();
		return discarded;
	}
	async _flushInner() {
		if (!this._queue.length) return 0;
		const discardedBeforeDrain = this._discardQueueIfConsentWithdrawn();
		if (discardedBeforeDrain) return discardedBeforeDrain;
		const resourceAttributes = truncateAttributes(buildTracesResourceAttributes(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), this._config.maxAttributeValueLength);
		const scopeName = this._instance.getLibraryId();
		const scopeVersion = this._instance.getLibraryVersion();
		let remaining = this._queue.length;
		let removed = 0;
		let localCap = 1 / 0;
		const generation = this._generation;
		try {
			while (remaining > 0 && this._queue.length > 0) {
				const discardedMidDrain = this._discardQueueIfConsentWithdrawn();
				if (discardedMidDrain) return removed + discardedMidDrain;
				const cap = this._headBatchFailures > 0 ? Math.min(this._maxExportBatchSize, this._headBatchSize) : this._maxExportBatchSize;
				const size = Math.max(1, Math.min(cap, localCap, remaining, this._queue.length));
				const batch = this._queue.slice(0, size);
				const spans = this._encodeBatch(batch);
				if (!spans.length) {
					this._queue.splice(0, size);
					remaining -= size;
					removed += size;
					this._resetHeadBatchBudget();
					continue;
				}
				const chargeable = clockNow() >= this._headBatchChargeableAt && !this._retryAfter.isOpen();
				const outcome = await this._instance._sendTracesBatch(buildOtlpTracesPayload(spans, resourceAttributes, scopeName, scopeVersion, this._logger));
				if (generation !== this._generation) break;
				this._retryAfter.record(outcome);
				if ("ok" === outcome.kind) {
					this._consecutiveFlushFailures = 0;
					this._flushJitter = 1;
					this._resetHeadBatchBudget();
					this._queue.splice(0, size);
					remaining -= size;
					removed += size;
					if (this._maxExportBatchSize < this._config.maxExportBatchSize) this._maxExportBatchSize++;
					continue;
				}
				if ("too-large" === outcome.kind) {
					if (1 === size) {
						this._queue.splice(0, 1);
						remaining -= 1;
						removed += 1;
						this._recordDrop(1, "it is too large for the ingestion endpoint");
						this._consecutiveFlushFailures = 0;
						this._flushJitter = 1;
						this._resetHeadBatchBudget();
						continue;
					}
					const halved = Math.max(1, Math.floor(size / 2));
					if (outcome.measuredLocally) localCap = halved;
					else this._maxExportBatchSize = halved;
					this._resetHeadBatchBudget();
					this._logger.debug(`Batch too large; retrying the same spans in batches of ${halved}`);
					continue;
				}
				if ("retry-later" === outcome.kind && outcome.cancelled) break;
				if ("retry-later" === outcome.kind) {
					this._consecutiveFlushFailures++;
					this._flushJitter = drawJitter();
					this._headBatchSize = size;
					if (chargeable) {
						this._headBatchFailures++;
						this._headBatchChargeableAt = clockNow() + this._nextFlushDelay();
					}
					if (this._headBatchFailures < MAX_RETRIES_PER_BATCH) {
						this._logger.debug("Span export failed; retrying on the next flush", outcome.error);
						return removed;
					}
					this._queue.splice(0, size);
					remaining -= size;
					removed += size;
					this._consecutiveFlushFailures = 0;
					this._flushJitter = 1;
					this._resetHeadBatchBudget();
					this._recordDrop(size, `the ingestion endpoint failed ${MAX_RETRIES_PER_BATCH} times in a row`);
					if (this._retryAfter.isOpen()) return removed;
					continue;
				}
				this._logger.debug("Dropping a span batch the ingestion endpoint rejected", outcome.error);
				this._queue.splice(0, size);
				remaining -= size;
				removed += size;
				this._consecutiveFlushFailures = 0;
				this._flushJitter = 1;
				this._resetHeadBatchBudget();
				this._recordDrop(size, "the ingestion endpoint rejected the batch");
			}
			return removed;
		} finally {
			this._warnAboutDrops();
		}
	}
	_flushInBackground() {
		if (this._backgroundFlush) return;
		this._backgroundFlush = this.flush().catch((error) => {
			this._logger.debug("Background span flush failed", error);
		}).finally(() => {
			this._backgroundFlush = void 0;
			this._armFlushTimerIfQueuedNoEarlierThan();
		});
	}
	_armFlushTimerIfQueued() {
		if (this._flushTimer.pending || !this._queue.length) return;
		this._flushTimer.arm(this._nextFlushDelay());
	}
	_armFlushTimerIfQueuedNoEarlierThan() {
		if (!this._queue.length) return;
		this._flushTimer.armNoEarlierThan(this._nextFlushDelay());
	}
	_nextFlushDelay() {
		return Math.max(backoffDelayMs(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, MAX_FLUSH_BACKOFF_MS), this._retryAfter.remainingMs());
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/traces/context.mjs
var SyncSpanContextManager = class {
	active() {
		return this._active;
	}
	with(span, fn) {
		const previous = this._active;
		this._active = span;
		try {
			return fn();
		} finally {
			this._active = previous;
		}
	}
};
//#endregion
//#region node_modules/@posthog/core/dist/traces/config.mjs
var DEFAULT_FLUSH_INTERVAL_MS = 5e3;
var DEFAULT_MAX_EXPORT_BATCH_SIZE = 512;
var DEFAULT_MAX_QUEUE_SIZE = 2048;
var DEFAULT_MAX_ATTRIBUTES_PER_SPAN = 128;
var DEFAULT_MAX_EVENTS_PER_SPAN = 128;
var DEFAULT_MAX_ATTRIBUTES_PER_EVENT = 128;
var DEFAULT_MAX_ATTRIBUTE_VALUE_LENGTH = 8192;
var DEFAULT_MAX_LIVE_SPANS = 1e4;
var DEFAULT_MAX_SPAN_AGE_MS = 36e5;
function positiveInteger(value, fallback) {
	return "number" == typeof value && Number.isInteger(value) && value >= 1 ? value : fallback;
}
var IDENTITY_KEYS = [
	"service.name",
	"service.version",
	"deployment.environment"
];
function withUsableIdentityKeys(attributes) {
	if (!attributes || "object" != typeof attributes || Array.isArray(attributes)) return;
	try {
		if (IDENTITY_KEYS.every((key) => !(key in attributes) || "string" == typeof attributes[key])) return attributes;
		const usable = { ...attributes };
		for (const key of IDENTITY_KEYS) if (key in usable && "string" != typeof usable[key]) delete usable[key];
		return usable;
	} catch {
		return;
	}
}
function resolveBeforeSpanSend(beforeSpanSend, logger) {
	if (!beforeSpanSend) return [];
	const supplied = [beforeSpanSend].flat().filter((hook) => Boolean(hook));
	const hooks = supplied.filter((hook) => "function" == typeof hook);
	if (hooks.length !== supplied.length) logger?.critical(`beforeSpanSend: ignoring ${supplied.length - hooks.length} of ${supplied.length} entries that are not functions. Spans export without them, so whatever they were redacting is not redacted.`);
	return hooks;
}
function resolveTracesConfig(config, hostResourceAttributes, logger) {
	const resourceAttributes = assignUserAttributes({ ...hostResourceAttributes }, withUsableIdentityKeys(config?.resourceAttributes));
	const maxExportBatchSize = positiveInteger(config?.maxExportBatchSize, DEFAULT_MAX_EXPORT_BATCH_SIZE);
	return {
		serviceName: resourceAttributes?.["service.name"] ?? config?.serviceName,
		serviceVersion: resourceAttributes?.["service.version"] ?? config?.serviceVersion,
		environment: resourceAttributes?.["deployment.environment"] ?? config?.environment,
		resourceAttributes,
		beforeSpanSend: resolveBeforeSpanSend(config?.beforeSpanSend, logger),
		maxAttributesPerSpan: positiveInteger(config?.maxAttributesPerSpan, DEFAULT_MAX_ATTRIBUTES_PER_SPAN),
		maxEventsPerSpan: positiveInteger(config?.maxEventsPerSpan, DEFAULT_MAX_EVENTS_PER_SPAN),
		maxAttributesPerEvent: DEFAULT_MAX_ATTRIBUTES_PER_EVENT,
		maxAttributeValueLength: positiveInteger(config?.maxAttributeValueLength, DEFAULT_MAX_ATTRIBUTE_VALUE_LENGTH),
		flushIntervalMs: positiveInteger(config?.flushIntervalMs, DEFAULT_FLUSH_INTERVAL_MS),
		maxExportBatchSize,
		maxQueueSize: Math.max(positiveInteger(config?.maxQueueSize, DEFAULT_MAX_QUEUE_SIZE), maxExportBatchSize),
		maxLiveSpans: positiveInteger(config?.maxLiveSpans, DEFAULT_MAX_LIVE_SPANS),
		maxSpanAgeMs: positiveInteger(config?.maxSpanAgeMs, DEFAULT_MAX_SPAN_AGE_MS)
	};
}
var AI_MAX_EVENT_BYTES_CEILING = 48e6;
var AI_MIN_LEARNED_MAX_EVENT_BYTES = 1e6;
var MAX_EVENT_BYTES_HEADER = "PostHog-Max-Event-Bytes";
var AiEventCap = class {
	constructor(configured, warn) {
		this.warned = false;
		this.configured = configured;
		this.warn = warn;
	}
	get learned() {
		return this.learnedCap;
	}
	observe(value) {
		const cap = parseCap(value);
		if (void 0 === cap) return;
		this.learnedCap = cap;
		if (!this.warned && void 0 !== this.configured && cap < this.configured) {
			this.warned = true;
			this.warn(`captureAiMaxEventBytes is ${this.configured} bytes but this project's cap is ${cap}; larger AI events lose their content`);
		}
	}
	limit() {
		if (void 0 === this.learnedCap) return this.configured ?? 12e6;
		return Math.min(this.configured ?? this.learnedCap, this.learnedCap);
	}
};
function resolveAiMaxEventBytes(value, log) {
	if (null == value) return;
	const range = `captureAiMaxEventBytes must be an integer from 1 to ${AI_MAX_EVENT_BYTES_CEILING}`;
	if ("number" != typeof value || !(value >= 1)) return void log(`${range}; using the default.`);
	if (value > 48e6) {
		log(`${range}; using ${AI_MAX_EVENT_BYTES_CEILING}.`);
		return AI_MAX_EVENT_BYTES_CEILING;
	}
	return Math.floor(value);
}
function parseCap(value) {
	const cap = "number" == typeof value ? value : "string" == typeof value && /^\d+$/.test(value) ? Number(value) : NaN;
	return Number.isSafeInteger(cap) && cap >= AI_MIN_LEARNED_MAX_EVENT_BYTES && cap <= 48e6 ? cap : void 0;
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/ai-content-removal.mjs
var AI_CONTENT_PROPERTIES = [
	"$ai_input",
	"$ai_output",
	"$ai_output_choices",
	"$ai_input_state",
	"$ai_output_state",
	"$ai_tools"
];
var CONTENT_REMOVAL_REASON_PROPERTY = "$ai_content_removal_reason";
var BYTES_BEFORE_REMOVAL_PROPERTY = "$ai_event_bytes_before_removal";
var EVENT_TOO_LARGE = "event_too_large";
function removeAiContent(message, bytesBeforeRemoval) {
	const properties = message.properties;
	if ("object" != typeof properties || null === properties) return;
	if (!AI_CONTENT_PROPERTIES.some((name) => name in properties)) return;
	const kept = Object.fromEntries(Object.entries(properties).filter(([name]) => !AI_CONTENT_PROPERTIES.includes(name)));
	return {
		...message,
		properties: {
			...kept,
			[CONTENT_REMOVAL_REASON_PROPERTY]: EVENT_TOO_LARGE,
			[BYTES_BEFORE_REMOVAL_PROPERTY]: bytesBeforeRemoval
		}
	};
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/compression.mjs
var CAPTURE_COMPRESSIONS = [
	"none",
	"gzip",
	"deflate",
	"zstd"
];
var webCompressor = {
	supports: (codec) => "zstd" !== codec && isGzipSupported(),
	async compress(payload, codec) {
		if ("gzip" === codec) {
			const compressed = await gzipCompress(payload, false);
			return compressed && new Uint8Array(await compressed.arrayBuffer());
		}
		if ("deflate" !== codec) return null;
		const stream = new Response(payload).body.pipeThrough(new globalThis.CompressionStream("deflate"));
		return new Uint8Array(await new Response(stream).arrayBuffer());
	}
};
function resolveCaptureCodec(requested, compressor, onZstdUnavailable) {
	if ("none" === requested || compressor.supports(requested)) return requested;
	const fallback = compressor.supports("gzip") ? "gzip" : "none";
	if ("zstd" === requested) onZstdUnavailable(fallback);
	return fallback;
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/errors.mjs
var CaptureError = class CaptureError extends Error {
	constructor({ endpoint, requestId, drops, retryExhausted, cause }) {
		super(CaptureError.buildMessage(endpoint, requestId, drops, retryExhausted, cause)), this.name = "CaptureError";
		this.endpoint = endpoint;
		this.requestId = requestId;
		this.drops = drops;
		this.retryExhausted = retryExhausted;
		this.cause = cause;
	}
	static buildMessage(endpoint, requestId, drops, retryExhausted, cause) {
		let message = `Capture batch ${requestId} to ${endpoint} did not fully deliver: ${drops.length} dropped, ${retryExhausted.length} undelivered`;
		if (cause instanceof Error) message += ` (${cause.message})`;
		return message;
	}
};
var CaptureLossTally = class {
	add(cause, count) {
		if (count > 0) this.counts.set(cause, (this.counts.get(cause) ?? 0) + count);
	}
	get total() {
		let total = 0;
		for (const count of this.counts.values()) total += count;
		return total;
	}
	entries() {
		return [...this.counts];
	}
	constructor() {
		this.counts = /* @__PURE__ */ new Map();
	}
};
function describeCaptureLoss(endpoint, loss) {
	const causes = loss.entries().map(([cause, count]) => `${count} ${cause}`);
	return `${loss.total} event(s) were not delivered to ${endpoint}: ${causes.join(", ")}`;
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/transform.mjs
var TOPLEVEL_SENTINELS = [{
	property: "$session_id",
	field: "session_id"
}, {
	property: "$window_id",
	field: "window_id"
}];
function isRecord(value) {
	return "object" == typeof value && null !== value && !Array.isArray(value);
}
function jsonTypeName(value) {
	return Array.isArray(value) ? "array" : typeof value;
}
function readEventOptions(value) {
	if (null == value) return;
	if (isRecord(value)) return { ...value };
	console.error(`[PostHog] options must be an object, got ${jsonTypeName(value)}; sending the event without its options`);
}
function replaceUnparseableTimestamp() {
	console.warn("[PostHog] replacing an unparseable event timestamp with the current time");
	return (/* @__PURE__ */ new Date()).toISOString();
}
function toRfc3339(timestamp) {
	if ("string" == typeof timestamp) {
		const asDate = new Date(timestamp);
		if (Number.isNaN(asDate.getTime())) return replaceUnparseableTimestamp();
		const normalized = asDate.toISOString();
		const fractionalSeconds = timestamp.match(/\.(\d+)(?:Z|[+-]\d{2}:?\d{2})?$/i)?.[1];
		return fractionalSeconds && fractionalSeconds.length > 3 ? normalized.replace(/\.\d{3}Z$/, `.${fractionalSeconds}Z`) : normalized;
	}
	if (timestamp instanceof Date) return Number.isNaN(timestamp.getTime()) ? replaceUnparseableTimestamp() : timestamp.toISOString();
	const asDate = null == timestamp ? /* @__PURE__ */ new Date() : new Date(timestamp);
	return Number.isNaN(asDate.getTime()) ? (/* @__PURE__ */ new Date()).toISOString() : asDate.toISOString();
}
function relocateInto(properties, key, value) {
	if (void 0 !== value && !(key in properties)) properties[key] = value;
}
function buildV1Event(message) {
	const properties = { ...isRecord(message.properties) ? message.properties : {} };
	const options = readEventOptions(message.options) ?? {};
	for (const [optionKey, property] of Object.entries(EVENT_OPTION_LEGACY_PROPERTIES)) {
		if (!(property in properties)) continue;
		const legacyValue = properties[property];
		delete properties[property];
		if (null == options[optionKey] && void 0 !== legacyValue) options[optionKey] = legacyValue;
	}
	const topLevel = {};
	for (const { property, field } of TOPLEVEL_SENTINELS) {
		if (!(property in properties)) continue;
		const value = properties[property];
		delete properties[property];
		if ("string" == typeof value) topLevel[field] = value;
		else if (null != value) console.warn(`[PostHog] dropping ${property}: a ${jsonTypeName(value)} value is not a string`);
	}
	relocateInto(properties, "$set", message.$set);
	relocateInto(properties, "$set_once", message.$set_once);
	return {
		event: String(message.event ?? ""),
		uuid: String(message.uuid ?? ""),
		distinct_id: String(message.distinct_id ?? ""),
		timestamp: toRfc3339(message.timestamp),
		...topLevel,
		options,
		properties
	};
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/serialize.mjs
var PROPERTIES_KEY = ",\"properties\":";
var PROPERTIES_KEY_BYTES = utf8Length(PROPERTIES_KEY);
var LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/;
var LONE_SURROGATE_ESCAPE = /\\\\|\\u[dD][89a-fA-F][0-9a-fA-F]{2}/g;
function wireProblem(message) {
	const { event, distinct_id: distinctId, properties } = message;
	if ("string" != typeof event || "" === event) return "event name is missing, empty or not a string";
	if ("string" != typeof distinctId) return "distinct id is missing or not a string";
	const props = properties ?? {};
	if ([
		event,
		distinctId,
		props.$session_id,
		props.$window_id
	].some((value) => "string" == typeof value && LONE_SURROGATE.test(value))) return "event name or id is not well-formed Unicode";
}
function repairLoneSurrogates(json) {
	return json.includes("\\ud") || json.includes("\\uD") ? json.replace(LONE_SURROGATE_ESCAPE, (match) => 2 === match.length ? match : "\\ufffd") : json;
}
function serializeV1Event(message) {
	return serializeBuiltV1Event(buildV1Event(message));
}
function serializeBuiltV1Event(event) {
	const { properties, ...rest } = event;
	const restJson = repairLoneSurrogates(safeJsonStringify(rest));
	const propertiesJson = repairLoneSurrogates(safeJsonStringify(properties));
	const propertiesBytes = utf8Length(propertiesJson);
	return {
		uuid: rest.uuid,
		json: `${restJson.slice(0, -1)}${PROPERTIES_KEY}${propertiesJson}}`,
		bytes: utf8Length(restJson) + PROPERTIES_KEY_BYTES + propertiesBytes,
		propertiesBytes
	};
}
function buildV1Body(events, { createdAt, historicalMigration }) {
	const migration = historicalMigration ? ",\"historical_migration\":true" : "";
	return `{"created_at":${JSON.stringify(createdAt)}${migration},"batch":[${events.map((event) => event.json).join(",")}]}`;
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/uuid.mjs
var HYPHENATED = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var HEX_32 = /^[0-9a-f]{32}$/i;
var URN_PREFIX = "urn:uuid:";
function canonicalizeUuid(value) {
	let hyphenated = value;
	if (38 === value.length && value.startsWith("{") && value.endsWith("}")) hyphenated = value.slice(1, -1);
	else if (45 === value.length && value.slice(0, 9).toLowerCase() === URN_PREFIX) hyphenated = value.slice(9);
	else if (HEX_32.test(value)) hyphenated = `${value.slice(0, 8)}-${value.slice(8, 12)}-${value.slice(12, 16)}-${value.slice(16, 20)}-${value.slice(20)}`;
	return HYPHENATED.test(hyphenated) ? hyphenated.toLowerCase() : void 0;
}
var CryptoRandom = class {
	constructor(crypto) {
		this.crypto = crypto;
		this.words = /* @__PURE__ */ new Uint32Array(8);
		this.cursor = this.words.length;
	}
	nextUint32() {
		if (this.cursor >= this.words.length) {
			this.crypto.getRandomValues(this.words);
			this.cursor = 0;
		}
		return this.words[this.cursor++];
	}
};
function cryptoRandom() {
	const crypto = globalThis.crypto;
	return "function" == typeof crypto?.getRandomValues ? new CryptoRandom(crypto) : void 0;
}
var generator = new V7Generator(cryptoRandom());
function eventUuidv7() {
	return generator.generate().toString();
}
var MAX_RETRY_DELAY_MS = 3e4;
async function raceAbort(work, signal) {
	if (!signal) return work;
	let onAbort;
	const aborted = new Promise((_resolve, reject) => {
		onAbort = () => {
			const abortError = /* @__PURE__ */ new Error("Capture V1 request aborted while compressing the body");
			abortError.name = "AbortError";
			abortError.cause = signal.reason;
			reject(abortError);
		};
		if (signal.aborted) onAbort();
		else signal.addEventListener("abort", onAbort, { once: true });
	});
	try {
		return await Promise.race([work, aborted]);
	} finally {
		signal.removeEventListener("abort", onAbort);
	}
}
var COMPRESSION_TIMED_OUT = Symbol("compression timed out");
function abortableSleep(ms, signal) {
	return new Promise((resolve) => {
		const onAbort = () => {
			clearTimeout(timer);
			resolve();
		};
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
var RETRYABLE_STATUSES = /* @__PURE__ */ new Set([
	404,
	408,
	429,
	500,
	502,
	503,
	504
]);
var FOLLOWED_REDIRECT_STATUSES = /* @__PURE__ */ new Set([307, 308]);
var MAX_REDIRECTS = 5;
var timeoutErrors = /* @__PURE__ */ new WeakSet();
var DUPLICATE_EVENT_UUID = "duplicate_event_uuid";
var V1CaptureSender = class {
	constructor(config, hooks) {
		this.config = config;
		this.hostOrigin = originOf(config.host);
		this.fetchFn = hooks.fetch;
		this.onError = hooks.onError;
		this.now = hooks.now ?? Date.now;
		this.sleep = hooks.sleep ?? abortableSleep;
		this.generateRequestId = hooks.generateRequestId ?? uuidv7;
		this.random = hooks.random ?? Math.random;
		this.compress = hooks.compress ?? webCompressor.compress;
		this.onMaxEventBytes = hooks.onMaxEventBytes;
	}
	async send(events, options = {}) {
		if (0 === events.length) return [];
		const { signal, keepUnsent = false, onDeferred, retryOf, stripAiContent, onAccepted } = options;
		const requestId = retryOf?.requestId ?? this.generateRequestId();
		const createdAt = retryOf?.createdAt ?? new Date(this.now()).toISOString();
		const attemptsBefore = retryOf?.attempt ?? 0;
		let lastAttempt = attemptsBefore;
		const url = `${this.config.host}${this.config.path}`;
		const drops = [];
		const loss = new CaptureLossTally();
		const exhausted = [];
		let pending = events;
		const resentForSize = /* @__PURE__ */ new Set();
		const stripForResend = (event, limit) => {
			if (!stripAiContent || resentForSize.has(event.uuid)) return;
			resentForSize.add(event.uuid);
			return stripAiContent(event, limit);
		};
		const unsent = (cause, failure) => {
			if (keepUnsent) {
				this.surfacePartialDrops(requestId, drops, loss, exhausted);
				const timedOut = cause instanceof Error && timeoutErrors.has(cause);
				onDeferred?.({
					reason: failure,
					tooLarge: false,
					...timedOut ? { timedOut } : {},
					request: {
						requestId,
						createdAt,
						attempt: lastAttempt
					}
				});
				return pending;
			}
			this.surfaceBatchFailure(requestId, drops, exhausted, pending, cause, loss, failure);
			return [];
		};
		const deferred = (kept, deferral) => {
			this.surfacePartialDrops(requestId, drops, loss, exhausted);
			onDeferred?.({
				...deferral,
				request: {
					requestId,
					createdAt,
					attempt: lastAttempt
				}
			});
			return kept;
		};
		const { maxRetries } = this.config;
		let maxAttempts = (Number.isInteger(maxRetries) && maxRetries > 0 ? maxRetries : 0) + 1;
		let retries = 0;
		for (let attempt = 1; attempt <= maxAttempts; attempt++) {
			if (signal?.aborted) return unsent(signal.reason, "not sent: aborted");
			const isLastAttempt = attempt === maxAttempts;
			const payload = buildV1Body(pending, {
				createdAt,
				historicalMigration: this.config.historicalMigration
			});
			let captureAttempt;
			let retryDelayMs;
			try {
				lastAttempt = attemptsBefore + attempt;
				captureAttempt = await this.sendOnce(url, payload, lastAttempt, requestId, signal);
				const { response, signal: attemptSignal, redirectFailure } = captureAttempt;
				const { status } = response;
				this.onMaxEventBytes?.(response.headers?.get(MAX_EVENT_BYTES_HEADER));
				if (void 0 !== redirectFailure) {
					await captureAttempt.waitFor(captureAttempt.cancelBody()).catch(() => {});
					const failure = `failed on a redirect it does not follow (HTTP ${status})`;
					this.surfaceBatchFailure(requestId, drops, exhausted, pending, new Error(redirectFailure), loss, failure);
					return [];
				}
				if (status < 200 || status >= 300) {
					const tooLarge = 413 === status && pending.length > 1;
					const stripped = 413 === status && 1 === pending.length ? stripForResend(pending[0]) : void 0;
					if (stripped) {
						await captureAttempt.waitFor(captureAttempt.cancelBody()).catch(() => {});
						pending = [stripped];
						maxAttempts++;
					} else if (onDeferred && (tooLarge || isLastAttempt && RETRYABLE_STATUSES.has(status))) {
						const retryAfterMs = this.parseRetryAfter(response);
						await captureAttempt.waitFor(captureAttempt.cancelBody()).catch(() => {});
						return deferred(pending, {
							reason: `HTTP ${status}`,
							retryAfterMs,
							tooLarge
						});
					} else if (!isLastAttempt && RETRYABLE_STATUSES.has(status)) {
						const retryAfterMs = this.parseRetryAfter(response);
						await captureAttempt.waitFor(captureAttempt.cancelBody()).catch(() => {});
						retryDelayMs = this.backoffDelay(++retries, retryAfterMs);
					} else {
						const httpError = await this.buildHttpError(response, status, captureAttempt.waitFor);
						const failure = `failed with HTTP ${status}`;
						this.surfaceBatchFailure(requestId, drops, exhausted, pending, httpError, loss, failure);
						return [];
					}
				} else {
					let parsed;
					try {
						parsed = await captureAttempt.waitFor(this.parseResponse(response));
					} catch (error) {
						if (attemptSignal.aborted) throw error;
						this.surfaceBatchFailure(requestId, drops, exhausted, pending, /* @__PURE__ */ new Error(`Capture V1 returned an unparseable ${status} response body`), loss, `failed with an unreadable response (HTTP ${status})`);
						return [];
					}
					const dropsBefore = drops.length;
					const { retryable, resend } = this.classify(pending, parsed, drops, stripForResend);
					const accepted = pending.length - (drops.length - dropsBefore) - retryable.length - resend.length;
					if (accepted > 0) onAccepted?.(accepted);
					for (const drop of drops.slice(dropsBefore)) {
						const cause = drop.details === "duplicate_event_uuid" ? "dropped as duplicate uuids" : "dropped by the server";
						loss.add(`${cause} (HTTP ${status})`, 1);
					}
					if (isLastAttempt && retryable.length > 0) {
						if (onDeferred) return deferred([...retryable, ...resend], {
							reason: "the server asked to retry them",
							retryAfterMs: this.parseRetryAfter(response),
							tooLarge: false
						});
						loss.add(`still marked for retry after ${maxAttempts} attempt(s) (HTTP ${status})`, retryable.length);
						exhausted.push(...uuidsOf(retryable));
					}
					const next = isLastAttempt ? resend : [...retryable, ...resend];
					if (0 === next.length) {
						this.surfacePartialDrops(requestId, drops, loss, exhausted);
						return [];
					}
					pending = next;
					if (isLastAttempt || 0 === retryable.length) maxAttempts++;
					else {
						const retryAfterMs = this.parseRetryAfter(response);
						retryDelayMs = this.backoffDelay(++retries, retryAfterMs);
					}
				}
			} catch (transportError) {
				if (captureAttempt && !captureAttempt.signal.aborted) throw transportError;
				if (isLastAttempt || signal?.aborted) return unsent(transportError, this.describeTransportFailure(transportError, signal));
				retryDelayMs = this.backoffDelay(++retries);
			} finally {
				captureAttempt?.cleanup();
			}
			if (void 0 !== retryDelayMs) await this.sleepUnlessAborted(retryDelayMs, signal);
		}
		return [];
	}
	async sleepUnlessAborted(ms, signal) {
		if (!signal) return this.sleep(ms);
		if (signal.aborted) return;
		let onAbort;
		const aborted = new Promise((resolve) => {
			onAbort = resolve;
			signal.addEventListener("abort", onAbort, { once: true });
		});
		try {
			await Promise.race([this.sleep(ms, signal), aborted]);
		} finally {
			signal.removeEventListener("abort", onAbort);
		}
	}
	async sendOnce(url, payload, attempt, requestId, externalSignal) {
		const { body, contentEncoding } = await this.encodeBody(payload, externalSignal);
		const headers = this.buildHeaders(attempt, requestId);
		if (contentEncoding) headers["Content-Encoding"] = contentEncoding;
		const controller = new AbortController();
		let timeoutPhase = "waiting for response headers";
		let timer;
		let onExternalAbort;
		const stopListening = () => {
			if (onExternalAbort) externalSignal?.removeEventListener("abort", onExternalAbort);
		};
		const deadline = new Promise((_resolve, reject) => {
			const abortWith = (error) => {
				reject(error);
				controller.abort(error);
			};
			timer = setTimeout(() => {
				const timeoutError = /* @__PURE__ */ new Error(`Capture V1 request timed out ${timeoutPhase} after ${this.config.requestTimeoutMs}ms`);
				timeoutError.name = "AbortError";
				timeoutErrors.add(timeoutError);
				abortWith(timeoutError);
			}, this.config.requestTimeoutMs);
			if (externalSignal) {
				onExternalAbort = () => {
					const abortError = /* @__PURE__ */ new Error(`Capture V1 request aborted ${timeoutPhase}`);
					abortError.name = "AbortError";
					abortError.cause = externalSignal.reason;
					abortWith(abortError);
				};
				if (externalSignal.aborted) onExternalAbort();
				else externalSignal.addEventListener("abort", onExternalAbort, { once: true });
			}
		});
		deadline.catch(() => {});
		try {
			const fetchPromise = this.fetchFollowingRedirects(url, headers, body, controller.signal);
			let responseAccepted = false;
			fetchPromise.then((late) => {
				if (controller.signal.aborted && !responseAccepted) this.cancelBody(late.response);
			}).catch(() => {});
			const { response, redirectFailure } = await Promise.race([fetchPromise, deadline]);
			responseAccepted = true;
			timeoutPhase = "while reading the response body";
			let cleanedUp = false;
			let cancellation;
			const cancelBody = () => cancellation ??= this.cancelBody(response);
			return {
				response,
				redirectFailure,
				signal: controller.signal,
				waitFor: (operation) => Promise.race([operation, deadline]),
				cancelBody,
				cleanup: () => {
					if (cleanedUp) return;
					cleanedUp = true;
					clearTimeout(timer);
					stopListening();
					if (controller.signal.aborted) cancelBody();
				}
			};
		} catch (error) {
			clearTimeout(timer);
			stopListening();
			throw error;
		}
	}
	async fetchFollowingRedirects(url, headers, body, signal) {
		let target = url;
		for (let redirects = 0;; redirects++) {
			const response = await this.fetchFn(target, {
				method: "POST",
				headers,
				body: "string" == typeof body ? body : body.slice(),
				signal,
				redirect: "manual"
			});
			const { status } = response;
			if (status < 300 || status >= 400) return { response };
			if (!FOLLOWED_REDIRECT_STATUSES.has(status)) return {
				response,
				redirectFailure: `Capture V1 request got an HTTP ${status} redirect, which it does not follow`
			};
			if (redirects === MAX_REDIRECTS) return {
				response,
				redirectFailure: `Capture V1 request was redirected more than ${MAX_REDIRECTS} times`
			};
			const next = resolveLocation(response.headers?.get("Location"), target);
			if (void 0 === next || originOf(next) !== this.hostOrigin) return {
				response,
				redirectFailure: `Capture V1 request got an HTTP ${status} redirect away from the configured host`
			};
			this.cancelBody(response);
			if (signal.aborted) throw signal.reason;
			target = next;
		}
	}
	async encodeBody(payload, signal) {
		const codec = this.config.compression;
		if ("none" === codec) return { body: payload };
		let timer;
		try {
			const compression = this.compress(payload, codec);
			compression.catch(() => {});
			const timedOut = new Promise((resolve) => {
				timer = setTimeout(() => resolve(COMPRESSION_TIMED_OUT), this.config.requestTimeoutMs);
			});
			const compressed = await raceAbort(Promise.race([compression, timedOut]), signal);
			if (compressed === COMPRESSION_TIMED_OUT) {
				if (this.config.isDebug) console.error(`Capture request body ${codec} compression took over ${this.config.requestTimeoutMs}ms, sending it uncompressed`);
			} else if (null !== compressed) return {
				body: compressed,
				contentEncoding: codec
			};
		} catch (error) {
			if (signal?.aborted) throw error;
			if (this.config.isDebug) console.error(`Failed to ${codec} compress the capture request body`, error);
		} finally {
			clearTimeout(timer);
		}
		return { body: payload };
	}
	buildHeaders(attempt, requestId) {
		const sdkInfo = `${this.config.libraryId}/${this.config.libraryVersion}`;
		const headers = {
			"Content-Type": "application/json",
			Authorization: `Bearer ${this.config.projectToken ?? this.config.apiKey}`,
			"PostHog-Sdk-Info": sdkInfo,
			"PostHog-Attempt": String(attempt),
			"PostHog-Request-Id": requestId,
			"PostHog-Request-Timestamp": new Date(this.now()).toISOString()
		};
		if (this.config.userAgent) headers["User-Agent"] = this.config.userAgent;
		const extraHeaders = this.config.extraHeaders;
		if (extraHeaders) {
			const reserved = /* @__PURE__ */ new Set([
				"user-agent",
				"content-encoding",
				...Object.keys(headers).map((name) => name.toLowerCase())
			]);
			for (const [name, value] of Object.entries(extraHeaders)) if (!reserved.has(name.toLowerCase())) headers[name] = value;
		}
		return headers;
	}
	classify(pending, parsed, drops, stripForResend) {
		const results = /* @__PURE__ */ new Map();
		for (const [uuid, result] of Object.entries(parsed.results)) results.set(canonicalizeUuid(uuid) ?? uuid, result);
		const retryable = [];
		const resend = [];
		let copiesSeen;
		for (const event of pending) {
			const result = results.get(event.uuid);
			if (!result) continue;
			const duplicates = result.duplicates_dropped;
			if ("number" == typeof duplicates && Number.isSafeInteger(duplicates) && duplicates > 0) {
				copiesSeen ??= /* @__PURE__ */ new Map();
				const copy = copiesSeen.get(event.uuid) ?? 0;
				copiesSeen.set(event.uuid, copy + 1);
				if (copy >= 1 && copy <= duplicates) {
					drops.push({
						uuid: event.uuid,
						details: DUPLICATE_EVENT_UUID
					});
					continue;
				}
			}
			if ("drop" === result.result && result.details === "ai_event_too_big") {
				this.onMaxEventBytes?.(result.limit);
				const stripped = stripForResend(event, "number" == typeof result.limit ? result.limit : void 0);
				if (stripped) {
					resend.push(stripped);
					continue;
				}
			}
			if ("drop" === result.result) drops.push({
				uuid: event.uuid,
				details: result.details ?? void 0
			});
			else if ("retry" === result.result) retryable.push(event);
		}
		return {
			retryable,
			resend
		};
	}
	backoffDelay(retry, retryAfterMs) {
		const jitter = .75 + .5 * this.random();
		const backoff = Math.min(100 * 2 ** (retry - 1) * jitter, MAX_RETRY_DELAY_MS);
		if (void 0 === retryAfterMs) return backoff;
		return Math.max(backoff, Math.min(retryAfterMs, MAX_RETRY_DELAY_MS));
	}
	parseRetryAfter(response) {
		const raw = response.headers?.get("Retry-After");
		if (!raw) return;
		const trimmed = raw.trim();
		if (/^\d+$/.test(trimmed)) {
			const seconds = parseInt(trimmed, 10);
			return Number.isFinite(seconds) && seconds > 0 ? 1e3 * seconds : void 0;
		}
		const dateMs = Date.parse(trimmed);
		if (Number.isNaN(dateMs)) return;
		const delta = dateMs - this.now();
		return delta > 0 ? delta : void 0;
	}
	async parseResponse(response) {
		const text = await response.text();
		const parsed = JSON.parse(text);
		if ("object" != typeof parsed || null === parsed || Array.isArray(parsed)) throw new Error("unexpected response shape");
		const results = parsed.results;
		if ("object" != typeof results || null === results || Array.isArray(results)) throw new Error("unexpected results shape");
		return { results };
	}
	async buildHttpError(response, status, waitFor) {
		let bodyText = "";
		try {
			bodyText = (await waitFor(response.text())).slice(0, 512);
		} catch {}
		const suffix = bodyText ? `: ${bodyText}` : "";
		return /* @__PURE__ */ new Error(`Capture V1 request failed with HTTP ${status}${suffix}`);
	}
	surfaceBatchFailure(requestId, drops, exhausted, pending, cause, loss, failure) {
		loss.add(failure, pending.length);
		const retryExhausted = [...exhausted, ...uuidsOf(pending)];
		this.report(this.captureError({
			requestId,
			drops,
			retryExhausted,
			cause
		}), loss);
	}
	surfacePartialDrops(requestId, drops, loss, exhausted) {
		if (drops.length > 0 || exhausted.length > 0) this.report(this.captureError({
			requestId,
			drops,
			retryExhausted: exhausted
		}), loss);
	}
	report(error, loss) {
		this.onError(error, describeCaptureLoss(this.config.path, loss));
	}
	describeTransportFailure(error, signal) {
		if (error instanceof Error && timeoutErrors.has(error)) return "failed: request timed out";
		if (signal?.aborted) return "failed: request aborted";
		return `failed with a network error (${error instanceof Error && /^\w{1,64}$/.test(error.name) ? error.name : "unknown"})`;
	}
	captureError(params) {
		return new CaptureError({
			endpoint: this.config.path,
			...params
		});
	}
	async cancelBody(response) {
		try {
			await response.body?.cancel();
		} catch {}
	}
};
function uuidsOf(events) {
	return events.map((event) => event.uuid);
}
function originOf(url) {
	try {
		return new URL(url).origin;
	} catch {
		return;
	}
}
function resolveLocation(location, base) {
	if (!location) return;
	try {
		return new URL(location, base).href;
	} catch {
		return;
	}
}
//#endregion
//#region node_modules/@posthog/core/dist/capture-v1/types.mjs
var ANALYTICS_CAPTURE_ENDPOINT = "/i/v1/analytics/events";
var AI_CAPTURE_ENDPOINT = "/i/v1/ai/events";
//#endregion
export { nodeStackLineParser as $, getFeatureFlagHash as A, minimizeFlagCalledEventProperties as B, runWithActiveSpan as C, osResourceAttributes as D, PostHogLogs as E, matchFeatureFlagProperty as F, getInjectedReleaseId as G, cookieStoreFromHeader as H, resolveFeatureFlagPayload as I, EventCoercer as J, ReduceableCache as K, PostHogCoreStateless as L, getFeatureFlagVariantLookupTable as M, getHoldoutVariant as N, InconclusiveMatchError as O, hashSHA1 as P, createStackParser as Q, isMinimalFlagCalledEventsOn as R, inertSpan as S, types_PostHogPersistedProperty as St, resolveMetricsConfig as T, getConsentCookieName as U, EVENT_OPTION_LEGACY_PROPERTIES as V, getPostHogCookieName as W, StringCoercer as X, ObjectCoercer as Y, ErrorCoercer as Z, AiEventCap as _, isPlainObject as _t, eventUuidv7 as a, safeSetTimeout as at, SyncSpanContextManager as b, type_utils_hasOwnProperty as bt, wireProblem as c, BucketedRateLimiter as ct, CaptureLossTally as d, isBoolean as dt, ErrorPropertiesBuilder as et, describeCaptureLoss as f, isNoLike as ft, removeAiContent as g, isObject as gt, webCompressor as h, isNumber as ht, canonicalizeUuid as i, removeTrailingSlash as it, getFeatureFlagVariant as j, assertFeatureFlagFilterSupported as k, readEventOptions as l, resolveExceptionRateLimiterConfig as lt, resolveCaptureCodec as m, isNullish as mt, ANALYTICS_CAPTURE_ENDPOINT as n, isPromise as nt, serializeBuiltV1Event as o, stripUrlHash as ot, CAPTURE_COMPRESSIONS as p, isNull as pt, PrimitiveCoercer as q, V1CaptureSender as r, raceWithTimeout as rt, serializeV1Event as s, parseRetryAfterMs as st, AI_CAPTURE_ENDPOINT as t, allSettled as tt, CaptureError as u, isBlockedUA as ut, resolveAiMaxEventBytes as v, isString as vt, PostHogMetrics as w, PostHogTraces as x, safeJsonStringify as xt, resolveTracesConfig as y, isYesLike as yt, minimalFlagCalledEventsKeepOf as z };
