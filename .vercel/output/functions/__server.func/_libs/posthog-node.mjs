import { $ as nodeStackLineParser, A as getFeatureFlagHash, B as minimizeFlagCalledEventProperties, C as runWithActiveSpan, D as osResourceAttributes, E as PostHogLogs, F as matchFeatureFlagProperty, G as getInjectedReleaseId, H as cookieStoreFromHeader, I as resolveFeatureFlagPayload, J as EventCoercer, K as ReduceableCache, L as PostHogCoreStateless, M as getFeatureFlagVariantLookupTable, N as getHoldoutVariant, O as InconclusiveMatchError, P as hashSHA1, Q as createStackParser, R as isMinimalFlagCalledEventsOn, S as inertSpan, St as types_PostHogPersistedProperty, T as resolveMetricsConfig, U as getConsentCookieName, V as EVENT_OPTION_LEGACY_PROPERTIES, W as getPostHogCookieName, X as StringCoercer, Y as ObjectCoercer, Z as ErrorCoercer, _ as AiEventCap, _t as isPlainObject$1, a as eventUuidv7, at as safeSetTimeout, b as SyncSpanContextManager, bt as type_utils_hasOwnProperty, c as wireProblem, ct as BucketedRateLimiter, d as CaptureLossTally, dt as isBoolean, et as ErrorPropertiesBuilder, f as describeCaptureLoss, ft as isNoLike, g as removeAiContent, gt as isObject, h as webCompressor, ht as isNumber$1, i as canonicalizeUuid, it as removeTrailingSlash, j as getFeatureFlagVariant, k as assertFeatureFlagFilterSupported, l as readEventOptions, lt as resolveExceptionRateLimiterConfig, m as resolveCaptureCodec, mt as isNullish, n as ANALYTICS_CAPTURE_ENDPOINT, nt as isPromise, o as serializeBuiltV1Event, ot as stripUrlHash, p as CAPTURE_COMPRESSIONS, pt as isNull, q as PrimitiveCoercer, r as V1CaptureSender, rt as raceWithTimeout, s as serializeV1Event, st as parseRetryAfterMs, t as AI_CAPTURE_ENDPOINT, tt as allSettled, u as CaptureError, ut as isBlockedUA, v as resolveAiMaxEventBytes, vt as isString, w as PostHogMetrics, x as PostHogTraces, xt as safeJsonStringify, y as resolveTracesConfig, yt as isYesLike, z as minimalFlagCalledEventsKeepOf } from "./posthog__core.mjs";
import { constants } from "node:fs";
import { isAbsolute } from "node:path";
import { dirname, isAbsolute as isAbsolute$1, posix, relative, sep } from "path";
import { open } from "node:fs/promises";
import { createInterface } from "node:readline";
import { AsyncLocalStorage } from "node:async_hooks";
import * as __rspack_external_node_zlib_95aae9d4 from "node:zlib";
import { gzip } from "node:zlib";
import { promisify } from "node:util";
import { platform, release } from "node:os";
//#region node_modules/posthog-node/dist/extensions/error-tracking/modifiers/module.node.mjs
function createModulerModifier() {
	const getModuleFromFileName = createGetModuleFromFilename();
	return async (frames) => {
		for (const frame of frames) frame.module = getModuleFromFileName(frame.filename);
		return frames;
	};
}
function createGetModuleFromFilename(basePath = process.argv[1] ? dirname(process.argv[1]) : process.cwd(), isWindows = "\\" === sep) {
	const normalizedBase = isWindows ? normalizeWindowsPath(basePath) : basePath;
	return (filename) => {
		if (!filename) return;
		const normalizedFilename = isWindows ? normalizeWindowsPath(filename) : filename;
		let { dir, base: file, ext } = posix.parse(normalizedFilename);
		if (".js" === ext || ".mjs" === ext || ".cjs" === ext) file = file.slice(0, -1 * ext.length);
		let decodedFile = file;
		try {
			decodedFile = decodeURIComponent(file);
		} catch {}
		if (!dir) dir = ".";
		const n = dir.lastIndexOf("/node_modules");
		if (n > -1) return `${dir.slice(n + 14).replace(/\//g, ".")}:${decodedFile}`;
		if (dir.startsWith(normalizedBase)) {
			const moduleName = dir.slice(normalizedBase.length + 1).replace(/\//g, ".");
			return moduleName ? `${moduleName}:${decodedFile}` : decodedFile;
		}
		return decodedFile;
	};
}
function normalizeWindowsPath(path) {
	return path.replace(/^[A-Z]:/, "").replace(/\\/g, "/");
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/modifiers/context-lines.node.mjs
var LRU_FILE_CONTENTS_CACHE = new ReduceableCache(25);
var LRU_FILE_CONTENTS_FS_READ_FAILED = new ReduceableCache(20);
var DEFAULT_LINES_OF_CONTEXT = 7;
var MAX_CONTEXTLINES_FILE_SIZE = 10485760;
async function addSourceContext(frames, openSourceFile = open, logger) {
	const filesToLines = {};
	let basePath;
	try {
		basePath = process.cwd();
	} catch {}
	for (let i = frames.length - 1; i >= 0; i--) {
		const frame = frames[i];
		const filename = frame?.filename;
		if (!frame || "string" != typeof filename || "number" != typeof frame.lineno || shouldSkipContextLinesForFile(filename) || shouldSkipContextLinesForFrame(frame)) continue;
		if (!isAbsolute(filename) && void 0 === basePath) continue;
		if (!filesToLines[filename]) filesToLines[filename] = [];
		filesToLines[filename].push(frame.lineno);
	}
	const files = Object.keys(filesToLines);
	if (0 == files.length) return frames;
	const readlinePromises = [];
	for (const file of files) {
		const cacheKey = makeSourceCacheKey(file, basePath);
		if (void 0 === cacheKey) continue;
		if (LRU_FILE_CONTENTS_FS_READ_FAILED.get(cacheKey)) continue;
		const filesToLineRanges = filesToLines[file];
		if (!filesToLineRanges) continue;
		filesToLineRanges.sort((a, b) => a - b);
		const ranges = makeLineReaderRanges(filesToLineRanges);
		if (ranges.every((r) => rangeExistsInContentCache(cacheKey, r))) continue;
		const cache = emplace(LRU_FILE_CONTENTS_CACHE, cacheKey, {});
		readlinePromises.push(getContextLinesFromFile(file, ranges, cache, cacheKey, openSourceFile, logger));
	}
	await Promise.all(readlinePromises).catch(() => {});
	if (frames && frames.length > 0) addSourceContextToFrames(frames, LRU_FILE_CONTENTS_CACHE, basePath);
	LRU_FILE_CONTENTS_CACHE.reduce();
	return frames;
}
async function openRegularSourceFile(path, openSourceFile, logger) {
	let fileHandle;
	let isValid = false;
	try {
		fileHandle = await openSourceFile(path, constants.O_RDONLY | constants.O_NONBLOCK);
		const fileStat = await fileHandle.stat();
		if (!fileStat.isFile()) return;
		if (fileStat.size > 10485760) return void logger?.debug(`Skipping source context for oversized file ${path}: ${fileStat.size} bytes exceeds ${MAX_CONTEXTLINES_FILE_SIZE}`);
		isValid = true;
		return fileHandle;
	} catch {
		return;
	} finally {
		if (fileHandle && !isValid) await fileHandle.close().catch(() => {});
	}
}
async function getContextLinesFromFile(path, ranges, output, cacheKey, openSourceFile, logger) {
	const fileHandle = await openRegularSourceFile(path, openSourceFile, logger);
	if (void 0 === fileHandle) return void LRU_FILE_CONTENTS_FS_READ_FAILED.set(cacheKey, 1);
	const openedFileHandle = fileHandle;
	return new Promise((resolve) => {
		let finished = false;
		function destroyStreamAndResolve(stream) {
			if (finished) return;
			finished = true;
			stream?.destroy();
			openedFileHandle.close().then(resolve, resolve);
		}
		let stream;
		try {
			stream = openedFileHandle.createReadStream({
				autoClose: false,
				start: 0,
				end: 10485759
			});
		} catch {
			LRU_FILE_CONTENTS_FS_READ_FAILED.set(cacheKey, 1);
			destroyStreamAndResolve();
			return;
		}
		let lineReaded;
		try {
			lineReaded = createInterface({ input: stream });
		} catch {
			LRU_FILE_CONTENTS_FS_READ_FAILED.set(cacheKey, 1);
			destroyStreamAndResolve(stream);
			return;
		}
		let lineNumber = 0;
		let currentRangeIndex = 0;
		const range = ranges[currentRangeIndex];
		if (void 0 === range) return void destroyStreamAndResolve(stream);
		let rangeStart = range[0];
		let rangeEnd = range[1];
		function onStreamError() {
			LRU_FILE_CONTENTS_FS_READ_FAILED.set(cacheKey, 1);
			lineReaded.close();
			lineReaded.removeAllListeners();
			destroyStreamAndResolve(stream);
		}
		stream.on("error", onStreamError);
		lineReaded.on("error", onStreamError);
		lineReaded.on("close", () => destroyStreamAndResolve(stream));
		lineReaded.on("line", (line) => {
			lineNumber++;
			if (lineNumber < rangeStart) return;
			output[lineNumber] = snipLine(line, 0);
			if (lineNumber >= rangeEnd) {
				if (currentRangeIndex === ranges.length - 1) {
					lineReaded.close();
					lineReaded.removeAllListeners();
					return;
				}
				currentRangeIndex++;
				const range = ranges[currentRangeIndex];
				if (void 0 === range) {
					lineReaded.close();
					lineReaded.removeAllListeners();
					return;
				}
				rangeStart = range[0];
				rangeEnd = range[1];
			}
		});
	});
}
function addSourceContextToFrames(frames, cache, basePath) {
	for (const frame of frames) if (frame.filename && void 0 === frame.context_line && "number" == typeof frame.lineno) {
		const cacheKey = makeSourceCacheKey(frame.filename, basePath);
		const contents = void 0 === cacheKey ? void 0 : cache.get(cacheKey);
		if (void 0 === contents) continue;
		addContextToFrame(frame.lineno, frame, contents);
	}
}
function addContextToFrame(lineno, frame, contents) {
	if (void 0 === frame.lineno || void 0 === contents) return;
	frame.pre_context = [];
	for (let i = makeRangeStart(lineno); i < lineno; i++) {
		const line = contents[i];
		if (void 0 === line) return void clearLineContext(frame);
		frame.pre_context.push(line);
	}
	if (void 0 === contents[lineno]) return void clearLineContext(frame);
	frame.context_line = contents[lineno];
	const end = makeRangeEnd(lineno);
	frame.post_context = [];
	for (let i = lineno + 1; i <= end; i++) {
		const line = contents[i];
		if (void 0 === line) break;
		frame.post_context.push(line);
	}
}
function clearLineContext(frame) {
	delete frame.pre_context;
	delete frame.context_line;
	delete frame.post_context;
}
function shouldSkipContextLinesForFile(path) {
	return path.startsWith("node:") || path.endsWith(".min.js") || path.endsWith(".min.cjs") || path.endsWith(".min.mjs") || path.startsWith("data:");
}
function shouldSkipContextLinesForFrame(frame) {
	if (void 0 !== frame.lineno && frame.lineno > 1e4) return true;
	if (void 0 !== frame.colno && frame.colno > 1e3) return true;
	return false;
}
function makeSourceCacheKey(path, basePath) {
	if (isAbsolute(path)) return JSON.stringify([null, path]);
	return void 0 === basePath ? void 0 : JSON.stringify([basePath, path]);
}
function rangeExistsInContentCache(cacheKey, range) {
	const contents = LRU_FILE_CONTENTS_CACHE.get(cacheKey);
	if (void 0 === contents) return false;
	for (let i = range[0]; i <= range[1]; i++) if (void 0 === contents[i]) return false;
	return true;
}
function makeLineReaderRanges(lines) {
	if (!lines.length) return [];
	let i = 0;
	const line = lines[0];
	if ("number" != typeof line) return [];
	let current = makeContextRange(line);
	const out = [];
	while (true) {
		if (i === lines.length - 1) {
			out.push(current);
			break;
		}
		const next = lines[i + 1];
		if ("number" != typeof next) break;
		if (next <= current[1]) current[1] = next + DEFAULT_LINES_OF_CONTEXT;
		else {
			out.push(current);
			current = makeContextRange(next);
		}
		i++;
	}
	return out;
}
function makeContextRange(line) {
	return [makeRangeStart(line), makeRangeEnd(line)];
}
function makeRangeStart(line) {
	return Math.max(1, line - DEFAULT_LINES_OF_CONTEXT);
}
function makeRangeEnd(line) {
	return line + DEFAULT_LINES_OF_CONTEXT;
}
function emplace(map, key, contents) {
	const value = map.get(key);
	if (void 0 === value) {
		map.set(key, contents);
		return contents;
	}
	return value;
}
function snipLine(line, colno) {
	let newLine = line;
	const lineLength = newLine.length;
	if (lineLength <= 150) return newLine;
	if (colno > lineLength) colno = lineLength;
	let start = Math.max(colno - 60, 0);
	if (start < 5) start = 0;
	let end = Math.min(start + 140, lineLength);
	if (end > lineLength - 5) end = lineLength;
	if (end === lineLength) start = Math.max(end - 140, 0);
	newLine = newLine.slice(start, end);
	if (start > 0) newLine = `...${newLine}`;
	if (end < lineLength) newLine += "...";
	return newLine;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/modifiers/bun-debug-ids.node.mjs
var TRAILER_BYTES = 4096;
var MAX_CACHED_BUNDLES = 100;
var BUNDLE_FILENAME = /\.[cm]?js$/;
var DEPENDENCY_PATH = /node_modules[\\/]/;
var ID_COMMENT = /^\/\/# (chunkId|debugId)=(\S+)\s*$/;
var BUN_VIRTUAL_PATH = /^(?:\/\$bunfs\/|B:[\\/]~BUN[\\/])/;
var BUN_RUNTIME_FILENAME = /^(?:native|unknown|\[native code\]|:.*|(?:bun|node):.*)?$/;
function isBunVirtualPath(path) {
	return BUN_VIRTUAL_PATH.test(path);
}
function createBunDebugIdModifier(mainModule = process.argv[1], readMainModuleTail = readVirtualFileTail) {
	const bundleIds = new ReduceableCache(MAX_CACHED_BUNDLES);
	const compiledEntry = void 0 !== mainModule && isBunVirtualPath(mainModule) ? mainModule : void 0;
	let compiledId;
	return async (frames) => {
		for (const frame of frames) {
			const filename = frame.filename;
			if (void 0 !== filename) {
				if (isAbsolute(filename)) {
					if (void 0 === frame.chunk_id && BUNDLE_FILENAME.test(filename) && !DEPENDENCY_PATH.test(filename)) {
						let bundleId = bundleIds.get(filename);
						if (void 0 === bundleId) {
							bundleId = readBundleId(filename);
							bundleIds.set(filename, bundleId);
						}
						const id = await bundleId;
						if (void 0 !== id) frame.chunk_id = id;
					}
				} else if (void 0 !== compiledEntry && !BUN_RUNTIME_FILENAME.test(filename)) {
					compiledId ??= readMainModuleId(compiledEntry, readMainModuleTail);
					const id = await compiledId;
					if (void 0 !== id) frame.mapped_chunk_id = id;
					frame.in_app = !DEPENDENCY_PATH.test(filename);
				}
			}
		}
		bundleIds.reduce();
		return frames;
	};
}
async function readBundleId(path) {
	let file;
	try {
		file = await open(path, constants.O_RDONLY | constants.O_NONBLOCK);
		const stats = await file.stat();
		if (!stats.isFile()) return;
		const length = Math.min(stats.size, TRAILER_BYTES);
		const tail = Buffer.alloc(length);
		const { bytesRead } = await file.read(tail, 0, length, stats.size - length);
		return parseTrailerId(tail.toString("utf8", 0, bytesRead));
	} catch {
		return;
	} finally {
		await file?.close().catch(() => {});
	}
}
async function readVirtualFileTail(path, bytes) {
	const file = globalThis.Bun?.file?.(path);
	return file ? file.slice(Math.max(0, file.size - bytes)).text() : "";
}
async function readMainModuleId(path, readTail) {
	try {
		return parseTrailerId(await readTail(path, TRAILER_BYTES));
	} catch {
		return;
	}
}
function parseTrailerId(trailer) {
	const lines = trailer.split("\n");
	let debugId;
	for (let i = lines.length - 1; i >= 0; i--) {
		const [, kind, id] = ID_COMMENT.exec(lines[i]) ?? [];
		if ("chunkId" === kind) return id;
		debugId ??= id;
	}
	return debugId;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/modifiers/relative-path.node.mjs
function createRelativePathModifier(basePath = process.cwd()) {
	const isWindows = "\\" === sep;
	const toUnix = (p) => isWindows ? p.replace(/\\/g, "/") : p;
	const normalizedBase = toUnix(basePath);
	return async (frames) => {
		for (const frame of frames) if (!(!frame.filename || frame.filename.startsWith("node:") || frame.filename.startsWith("data:") || isBunVirtualPath(frame.filename))) {
			if (isAbsolute$1(frame.filename)) frame.filename = toUnix(relative(normalizedBase, toUnix(frame.filename)));
		}
		return frames;
	};
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/autocapture.mjs
var UNHANDLED_REJECTION_OPTION_NAMES = ["--unhandled-rejections", "--unhandled_rejections"];
var UNHANDLED_REJECTION_MODES = /* @__PURE__ */ new Set([
	"throw",
	"strict",
	"warn",
	"warn-with-error-code",
	"none"
]);
var STARTUP_EXEC_ARGV = [...globalThis.process?.execArgv ?? []];
var STARTUP_NODE_OPTIONS = globalThis.process?.env?.NODE_OPTIONS;
function splitNodeOptions(nodeOptions) {
	const args = [];
	let current = "";
	let isInString = false;
	for (let index = 0; index < nodeOptions.length; index++) {
		const character = nodeOptions[index];
		if ("\\" === character && isInString && index + 1 < nodeOptions.length) current += nodeOptions[++index];
		else if (" " !== character || isInString) if ("\"" === character) isInString = !isInString;
		else current += character;
		else if (current) {
			args.push(current);
			current = "";
		}
	}
	if (current) args.push(current);
	return args;
}
function findUnhandledRejectionMode(args) {
	let mode;
	for (let index = 0; index < args.length; index++) {
		const argument = args[index];
		const optionName = UNHANDLED_REJECTION_OPTION_NAMES.find((name) => argument === name || argument.startsWith(`${name}=`));
		if (!optionName) continue;
		const value = argument === optionName ? args[++index] : argument.slice(optionName.length + 1);
		if (UNHANDLED_REJECTION_MODES.has(value)) mode = value;
	}
	return mode;
}
function getUnhandledRejectionMode(execArgv = STARTUP_EXEC_ARGV, nodeOptions = STARTUP_NODE_OPTIONS) {
	return findUnhandledRejectionMode(execArgv) ?? findUnhandledRejectionMode(splitNodeOptions(nodeOptions ?? "")) ?? "throw";
}
var STARTUP_UNHANDLED_REJECTION_MODE = getUnhandledRejectionMode();
function snapshotAsyncContext() {
	try {
		const snapshot = (globalThis.process?.getBuiltinModule?.("node:async_hooks"))?.AsyncLocalStorage?.snapshot?.();
		if (snapshot) return snapshot;
	} catch {}
	return (run) => run();
}
var UNHANDLED_REJECTION_HINT = { mechanism: {
	type: "onunhandledrejection",
	handled: false
} };
var UNCAUGHT_EXCEPTION_HINT = { mechanism: {
	type: "onuncaughtexception",
	handled: false
} };
var CONTROL_FLOW_DIGESTS = /* @__PURE__ */ new Set([
	"HANGING_PROMISE_REJECTION",
	"NEXT_PRERENDER_INTERRUPTED",
	"DYNAMIC_SERVER_USAGE",
	"BAILOUT_TO_CLIENT_SIDE_RENDERING"
]);
var REACT_POSTPONE = Symbol.for("react.postpone");
var NEXT_REJECTION_FILTER = Symbol.for("next.unhandledRejectionFilter");
var NEXT_LISTENER_EVENT = "Next.UnhandledRejectionFilter.MacguffinEvent";
var STATE_KEY$1 = Symbol.for("posthog-node.exception-autocapture.v1");
var posthogGlobal = globalThis;
function isPostHogListener(listener) {
	return "function" == typeof listener && true === listener._posthogErrorHandler;
}
function isWeakKey(value) {
	return "object" == typeof value && null !== value || "function" == typeof value;
}
function markListener(listener) {
	return Object.assign(listener, { _posthogErrorHandler: true });
}
function hasHostUnhandledRejectionListener(process) {
	return process.listeners("unhandledRejection").some((listener) => !isPostHogListener(listener));
}
function isFrameworkControlFlow(reason, depth = 0) {
	try {
		if (!isWeakKey(reason)) return false;
		const candidate = reason;
		if (candidate.$$typeof === REACT_POSTPONE) return true;
		if ("string" == typeof candidate.digest && CONTROL_FLOW_DIGESTS.has(candidate.digest)) return true;
		return depth < 5 && isFrameworkControlFlow(candidate.cause, depth + 1);
	} catch {
		return false;
	}
}
function isAbortError(reason) {
	try {
		return isWeakKey(reason) && "AbortError" === reason.name;
	} catch {
		return false;
	}
}
function isIgnored(exception, origin) {
	return isFrameworkControlFlow(exception) || "unhandledRejection" === origin && isAbortError(exception);
}
function captureTargets(state) {
	const targets = /* @__PURE__ */ new Map();
	for (const client of state.clients) {
		const chosen = targets.get(client.key);
		if (!chosen || void 0 === chosen.getContext() && void 0 !== client.getContext()) targets.set(client.key, client);
	}
	for (const [key, client] of state.retired) if (!targets.has(key)) targets.set(key, client);
	return [...targets.values()];
}
function nextTurn(callback) {
	if ("function" == typeof globalThis.setImmediate) setImmediate(callback);
	else setTimeout(callback, 0);
}
function scheduleTurnReset(state) {
	if (state.turnResetScheduled) return;
	state.turnResetScheduled = true;
	nextTurn(() => {
		nextTurn(() => {
			state.capturedThisTurn.clear();
			state.turnResetScheduled = false;
		});
	});
}
function recordCapture(state, exception, key, source) {
	const captured = state.capturedThisTurn.get(exception) ?? /* @__PURE__ */ new Map();
	if (!captured.has(key)) captured.set(key, source);
	state.capturedThisTurn.set(exception, captured);
	scheduleTurnReset(state);
}
function wasCapturedThisTurn(state, exception) {
	const captured = state.capturedThisTurn.get(exception);
	return void 0 !== captured && captureTargets(state).every((client) => captured.has(client.key));
}
function dispatch(state, exception, hint, skipKeys) {
	const captured = state.capturedThisTurn.get(exception);
	const owners = [];
	for (const client of captureTargets(state)) if (!(captured?.has(client.key) || skipKeys?.has(client.key))) {
		recordCapture(state, exception, client.key, "autocapture");
		client.capture(exception, hint);
		owners.push(client);
	}
	return owners;
}
function captureDeferred(state, deferred) {
	if (state.deferred.get(deferred.exception) !== deferred) return [];
	state.deferred.delete(deferred.exception);
	return deferred.runInContext(() => dispatch(state, deferred.exception, deferred.hint, deferred.skipKeys));
}
function deferCapture(state, exception, hint) {
	if (wasCapturedThisTurn(state, exception) || state.deferred.has(exception)) return;
	const deferred = {
		exception,
		hint,
		skipKeys: new Set(state.capturedThisTurn.get(exception)?.keys()),
		runInContext: snapshotAsyncContext()
	};
	state.deferred.set(exception, deferred);
	nextTurn(() => captureDeferred(state, deferred));
}
async function exitAfterFatalError(state, error) {
	try {
		console.error(error);
	} catch {}
	capturePendingExceptions();
	const clients = /* @__PURE__ */ new Set([...state.clients, ...state.retired.values()]);
	await Promise.all([...clients].map((client) => client.shutdown().catch(() => void 0)));
	globalThis.process.exit(1);
}
function captureUncaughtException(state, error, origin, fatal) {
	const hint = "unhandledRejection" === origin ? UNHANDLED_REJECTION_HINT : UNCAUGHT_EXCEPTION_HINT;
	if (!fatal) {
		if (!isIgnored(error, origin)) deferCapture(state, error, hint);
		return;
	}
	const deferred = state.deferred.get(error);
	if (deferred) captureDeferred(state, deferred);
	else dispatch(state, error, hint);
}
function makeUncaughtExceptionHandler(state) {
	return markListener((error, origin) => {
		const fatal = 0 === globalThis.process.listeners("uncaughtException").filter((listener) => "domainUncaughtExceptionClear" !== listener.name && !isPostHogListener(listener)).length;
		captureUncaughtException(state, error, origin, fatal);
		if (fatal && !state.calledFatalError) {
			state.calledFatalError = true;
			exitAfterFatalError(state, error);
		}
	});
}
function describeReason(reason) {
	try {
		return String(reason);
	} catch {
		return typeof reason;
	}
}
function toUnhandledRejectionError(reason) {
	if (reason instanceof Error) return reason;
	const error = /* @__PURE__ */ new Error(`This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason "${describeReason(reason)}".`);
	return Object.assign(error, {
		name: "UnhandledPromiseRejection",
		code: "ERR_UNHANDLED_REJECTION"
	});
}
function applyDefaultRejectionHandling(state, reason) {
	const process = globalThis.process;
	if ("warn-with-error-code" === state.mode) {
		process.emitWarning(`Unhandled promise rejection: ${describeReason(reason)}`, "UnhandledPromiseRejectionWarning");
		process.exitCode = 1;
		if (!isIgnored(reason, "unhandledRejection")) dispatch(state, reason, UNHANDLED_REJECTION_HINT);
		return;
	}
	if (process.versions?.bun) {
		process.exitCode = 1;
		dispatch(state, reason, UNHANDLED_REJECTION_HINT);
		if (!state.calledFatalError) {
			state.calledFatalError = true;
			exitAfterFatalError(state, reason);
		}
		return;
	}
	const escalated = toUnhandledRejectionError(reason);
	const emit = process.emit;
	emit.call(process, "uncaughtExceptionMonitor", escalated, "unhandledRejection");
	emit.call(process, "uncaughtException", escalated, "unhandledRejection");
}
function makeUnhandledRejectionHandler(state, replacesDefaultHandling, isInstalled) {
	return markListener((reason) => {
		if (replacesDefaultHandling && !hasHostUnhandledRejectionListener(globalThis.process) && isInstalled()) return void applyDefaultRejectionHandling(state, reason);
		if (!isIgnored(reason, "unhandledRejection")) deferCapture(state, reason, UNHANDLED_REJECTION_HINT);
	});
}
function joinHostRejectionQueue(listener) {
	const process = globalThis.process;
	if (!posthogGlobal[NEXT_REJECTION_FILTER] || "function" != typeof process.rawListeners) return;
	if (!process.rawListeners("unhandledRejection").includes(listener)) return;
	Object.getPrototypeOf(process).removeListener.call(process, "unhandledRejection", listener);
	if (!process.listeners("unhandledRejection").includes(listener)) process.prependListener("unhandledRejection", listener);
}
function installListeners(state) {
	const process = globalThis.process;
	const removals = [];
	const listen = (event, listener) => {
		process.on(event, listener);
		removals.push(() => process.removeListener(event, listener));
	};
	const remove = () => removals.forEach((removal) => removal());
	if ("strict" === state.mode) {
		const monitor = (error, origin) => captureUncaughtException(state, error, origin, true);
		listen("uncaughtExceptionMonitor", monitor);
		return {
			remove,
			areInstalled: () => process.listeners("uncaughtExceptionMonitor").includes(monitor)
		};
	}
	const uncaughtExceptionHandler = makeUncaughtExceptionHandler(state);
	listen("uncaughtException", uncaughtExceptionHandler);
	const replacesDefaultHandling = "throw" === state.mode || "warn-with-error-code" === state.mode;
	const followsHostListeners = replacesDefaultHandling && !process.versions?.bun;
	const isInstalled = () => process.listeners("unhandledRejection").includes(listener);
	const listener = makeUnhandledRejectionHandler(state, replacesDefaultHandling, isInstalled);
	const keepFirst = () => {
		const raw = "function" == typeof process.rawListeners ? process.rawListeners("unhandledRejection") : [];
		if (raw.includes(listener) && raw[0] !== listener) {
			process.removeListener("unhandledRejection", listener);
			process.prependListener("unhandledRejection", listener);
		}
	};
	listen("newListener", markListener((event, added) => {
		if (isPostHogListener(added)) return;
		if ("unhandledRejection" === event) {
			if (!isInstalled()) process.prependListener("unhandledRejection", listener);
			queueMicrotask(() => {
				keepFirst();
				joinHostRejectionQueue(listener);
			});
		} else if (event === NEXT_LISTENER_EVENT) queueMicrotask(() => {
			if (!isInstalled()) process.prependListener("unhandledRejection", listener);
		});
	}));
	if (followsHostListeners) {
		listen("removeListener", markListener((event) => {
			if ("unhandledRejection" === event && isInstalled() && !hasHostUnhandledRejectionListener(process)) process.removeListener("unhandledRejection", listener);
		}));
		if (hasHostUnhandledRejectionListener(process)) process.prependListener("unhandledRejection", listener);
	} else process.prependListener("unhandledRejection", listener);
	joinHostRejectionQueue(listener);
	removals.push(() => {
		process.removeListener("unhandledRejection", listener);
		if ("function" == typeof process.rawListeners && process.rawListeners("unhandledRejection").includes(listener)) Object.getPrototypeOf(process).removeListener.call(process, "unhandledRejection", listener);
	});
	return {
		remove,
		areInstalled: () => process.listeners("uncaughtException").includes(uncaughtExceptionHandler) && (followsHostListeners || isInstalled())
	};
}
function startExceptionAutocapture(client, mode = STARTUP_UNHANDLED_REJECTION_MODE) {
	if (!globalThis.process?.on) return () => void 0;
	let state = posthogGlobal[STATE_KEY$1];
	if (state) {
		if (!state.listeners.areInstalled()) {
			state.listeners.remove();
			state.listeners = installListeners(state);
		}
	} else {
		const created = {
			mode,
			clients: /* @__PURE__ */ new Set(),
			retired: /* @__PURE__ */ new Map(),
			capturedThisTurn: /* @__PURE__ */ new Map(),
			deferred: /* @__PURE__ */ new Map(),
			turnResetScheduled: false,
			calledFatalError: false,
			listeners: {
				remove: () => void 0,
				areInstalled: () => true
			}
		};
		created.listeners = installListeners(created);
		posthogGlobal[STATE_KEY$1] = created;
		state = created;
	}
	state.clients.add(client);
	state.retired.delete(client.key);
	const activeState = state;
	return () => {
		if (!activeState.clients.delete(client)) return;
		if (![...activeState.clients].some((other) => other.key === client.key)) activeState.retired.set(client.key, client);
	};
}
function claimExplicitCapture(error, key) {
	const state = posthogGlobal[STATE_KEY$1];
	if (!state) return true;
	if (state.capturedThisTurn.get(error)?.get(key) === "autocapture") return false;
	recordCapture(state, error, key, "app");
	state.deferred.get(error)?.skipKeys.add(key);
	return true;
}
function claimIntegrationAutocapture(error, key) {
	const state = posthogGlobal[STATE_KEY$1];
	if (!state) return true;
	if (state.capturedThisTurn.get(error)?.get(key) === "app") return false;
	recordCapture(state, error, key, "autocapture");
	return true;
}
function releaseIntegrationAutocapture(error, key) {
	const captured = posthogGlobal[STATE_KEY$1]?.capturedThisTurn.get(error);
	if (captured?.get(key) === "autocapture") captured.delete(key);
}
function wasAutocaptured(error, key) {
	return posthogGlobal[STATE_KEY$1]?.capturedThisTurn.get(error)?.get(key) === "autocapture";
}
function appCapturedProjects(error) {
	const captured = posthogGlobal[STATE_KEY$1]?.capturedThisTurn.get(error);
	return void 0 === captured ? [] : [...captured].filter(([, source]) => "app" === source).map(([key]) => key);
}
function capturePendingExceptions() {
	const owners = /* @__PURE__ */ new Set();
	const state = posthogGlobal[STATE_KEY$1];
	if (state) for (const deferred of [...state.deferred.values()]) captureDeferred(state, deferred).forEach((owner) => owners.add(owner));
	return owners;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/context/event-context.mjs
var capturedContext = Symbol("capturedContext");
function snapshotEventContext(context) {
	const snapshot = context ? {
		...context,
		properties: { ...context.properties },
		options: { ...context.options }
	} : null;
	return (event) => Object.assign(event, { [capturedContext]: snapshot });
}
function getEventContext(event, fallback) {
	return capturedContext in event ? event[capturedContext] ?? void 0 : fallback;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/index.mjs
var SHUTDOWN_TIMEOUT = 2e3;
var MAX_RATE_LIMITED_TYPES = 1e3;
var MAX_RATE_LIMITED_TYPE_LENGTH = 200;
var LONG_TYPE_KEY = "$long_exception_type";
var REQUEST_ERRORS_BUCKET_SIZE = 100;
var ALL_REQUEST_ERRORS_KEY = "$request_errors";
function withoutNullObjectProperties(value) {
	const copies = /* @__PURE__ */ new WeakMap();
	const pending = [];
	const copyValue = (source, inArray = false) => {
		if (!Array.isArray(source) && (null === source || "object" != typeof source || Object.getPrototypeOf(source) !== Object.prototype && null !== Object.getPrototypeOf(source))) return source;
		if (copies.has(source)) return copies.get(source);
		const toJSON = source.toJSON;
		if ("function" == typeof toJSON) return { toJSON(key) {
			const representation = JSON.parse(safeJsonStringify({ [key]: { toJSON: toJSON.bind(source) } }))[key];
			if (null === representation && !inArray) return;
			return withoutNullObjectProperties(representation);
		} };
		const array = Array.isArray(source);
		const target = array ? new Array(source.length) : {};
		copies.set(source, target);
		pending.push({
			source,
			target,
			array
		});
		return target;
	};
	const root = copyValue(value);
	while (pending.length) {
		const { source, target, array } = pending.pop();
		const keys = array ? Array.prototype.keys.call(target) : Object.keys(source);
		for (const key of keys) {
			if (array && !(key in source)) continue;
			const entry = source[key];
			if (null !== entry || array) Object.defineProperty(target, key, {
				value: copyValue(entry, array),
				enumerable: true,
				configurable: true,
				writable: true
			});
		}
	}
	return root;
}
function isReservedExceptionProperty(key) {
	return key.startsWith("$exception_") && "$exception_fingerprint" !== key || "$debug_images" === key || "$cymbal_errors" === key;
}
var EXCEPTION_LEVELS = /* @__PURE__ */ new Map([
	["fatal", "fatal"],
	["critical", "fatal"],
	["alert", "fatal"],
	["emergency", "fatal"],
	["error", "error"],
	["warning", "warning"],
	["warn", "warning"],
	["log", "log"],
	["notice", "info"],
	["info", "info"],
	["trace", "debug"],
	["debug", "debug"]
]);
var ErrorTracking = class ErrorTracking {
	constructor(client, options, _logger) {
		this.client = client;
		this._exceptionAutocaptureEnabled = options.enableExceptionAutocapture || false;
		this._logger = _logger;
		const createRateLimiter = () => new BucketedRateLimiter({
			...resolveExceptionRateLimiterConfig(options),
			refillInterval: 1e4,
			maxBuckets: MAX_RATE_LIMITED_TYPES,
			_logger: this._logger
		});
		this._rateLimiter = createRateLimiter();
		this._requestRateLimiter = createRateLimiter();
		this._allRequestErrorsLimiter = new BucketedRateLimiter({
			bucketSize: REQUEST_ERRORS_BUCKET_SIZE,
			refillRate: REQUEST_ERRORS_BUCKET_SIZE,
			refillInterval: 1e4,
			_logger: this._logger
		});
		this.startAutocaptureIfEnabled();
	}
	static isPreviouslyCapturedError(x) {
		return isObject(x) && "__posthog_previously_captured_error" in x && true === x.__posthog_previously_captured_error;
	}
	static prepareEventProperties(properties) {
		const entries = Object.entries(properties);
		return {
			...Object.fromEntries(entries.filter(([key]) => isReservedExceptionProperty(key))),
			...withoutNullObjectProperties(Object.fromEntries(entries.filter(([key]) => !isReservedExceptionProperty(key))))
		};
	}
	static async buildEventMessage(builder, error, hint, distinctId, additionalProperties, level, context) {
		const applyContextSnapshot = snapshotEventContext(context);
		return ErrorTracking.completeEventMessage(builder, builder.buildFromUnknown(error, hint), applyContextSnapshot, distinctId, additionalProperties, level);
	}
	static async buildAdmittedEventMessage(admit, builder, error, hint, distinctId, additionalProperties, context) {
		const applyContextSnapshot = snapshotEventContext(context);
		const exceptionProperties = builder.buildFromUnknown(error, hint);
		if (!admit(exceptionProperties)) return;
		return ErrorTracking.completeEventMessage(builder, exceptionProperties, applyContextSnapshot, distinctId, additionalProperties);
	}
	static async completeEventMessage(builder, exceptionProperties, applyContextSnapshot, distinctId, additionalProperties, level) {
		const properties = Object.fromEntries(Object.keys(additionalProperties ?? {}).filter((key) => !isReservedExceptionProperty(key)).map((key) => [key, additionalProperties[key]]));
		exceptionProperties.$exception_list = await builder.modifyFrames(exceptionProperties.$exception_list);
		const exceptionLevel = "string" == typeof level ? EXCEPTION_LEVELS.get(level.toLowerCase()) : void 0;
		if (void 0 !== exceptionLevel) exceptionProperties.$exception_level = exceptionLevel;
		return applyContextSnapshot({
			event: "$exception",
			distinctId,
			properties: {
				...exceptionProperties,
				...properties
			},
			_originatedFromCaptureException: true
		});
	}
	get destinationKey() {
		return `${this.client.apiKey}@${this.client.host}`;
	}
	startAutocaptureIfEnabled() {
		if (this.isEnabled()) {
			this._autocaptureClient = {
				key: this.destinationKey,
				capture: (exception, hint) => this.onException(exception, hint),
				getContext: () => this.client.getContext(),
				flush: () => this.client.flush(),
				shutdown: () => this.client.shutdown(SHUTDOWN_TIMEOUT)
			};
			this._stopAutocapture = startExceptionAutocapture(this._autocaptureClient);
			this._runtimeCapture = this.client._startRuntimeExceptionCapture();
		}
	}
	claimExplicitCapture(error) {
		if (!claimExplicitCapture(error, this.destinationKey)) return false;
		this.client._noteExplicitCapture(error);
		return true;
	}
	claimAutocapture(error) {
		return claimIntegrationAutocapture(error, this.destinationKey);
	}
	releaseAutocapture(error) {
		releaseIntegrationAutocapture(error, this.destinationKey);
	}
	isAutocaptured(error) {
		return wasAutocaptured(error, this.destinationKey);
	}
	capturePendingExceptions(force = false) {
		for (const owner of capturePendingExceptions()) if (owner !== this._autocaptureClient) this.client.addPendingPromise(owner.flush().catch(() => void 0));
		for (const flush of this._runtimeCapture?.capturePending(force) ?? []) this.client.addPendingPromise(flush().catch(() => void 0));
	}
	isRateLimited(eventMessage, forRequest = false) {
		const exceptionType = eventMessage.properties?.$exception_list?.[0]?.type ?? "Exception";
		const isRateLimited = (forRequest ? this._requestRateLimiter : this._rateLimiter).consumeRateLimit(exceptionType.length > MAX_RATE_LIMITED_TYPE_LENGTH ? LONG_TYPE_KEY : exceptionType) || forRequest && this._allRequestErrorsLimiter.consumeRateLimit(ALL_REQUEST_ERRORS_KEY);
		if (isRateLimited) this._logger.info("Skipping exception capture because of client rate limiting.", { exception: forRequest ? "request exception" : exceptionType });
		return isRateLimited;
	}
	onException(exception, hint) {
		this.client.addPendingPromise((async () => {
			if (!ErrorTracking.isPreviouslyCapturedError(exception)) {
				const eventMessage = await ErrorTracking.buildEventMessage(this.client.getErrorPropertiesBuilder(), exception, hint, void 0, void 0, void 0, this.client.getContext());
				if (this.isRateLimited(eventMessage)) return;
				return this.client._capturePreparedEvent(eventMessage, false);
			}
		})().catch((error) => {
			this._logger.error("Failed to capture an exception:", error);
		}));
	}
	isEnabled() {
		return !this.client.isDisabled && this._exceptionAutocaptureEnabled;
	}
	shutdown() {
		this._rateLimiter.stop();
		this._requestRateLimiter.stop();
		this._allRequestErrorsLimiter.stop();
		this.capturePendingExceptions(true);
		this._stopAutocapture?.();
		this._stopAutocapture = void 0;
		this._runtimeCapture?.stop();
		this._runtimeCapture = void 0;
	}
};
//#endregion
//#region node_modules/posthog-node/dist/extensions/tracing-headers.mjs
var TRACING_HEADER_MAX_LENGTH = 1e3;
var COOKIE_SESSION_IDLE_TIMEOUT_MS = 18e5;
var COOKIE_SESSION_MAX_LENGTH_MS = 864e5;
var MIN_SESSION_IDLE_TIMEOUT_SECONDS = 60;
var MAX_SESSION_IDLE_TIMEOUT_SECONDS = 36e3;
var TRACING_HEADER_CONTROL_CHARS_REGEX = /[\x00-\x1f\x7f-\x9f]/g;
var POSTHOG_TRACING_HEADERS = {
	sessionId: "x-posthog-session-id",
	distinctId: "x-posthog-distinct-id"
};
function getPostHogCookieReadOptions(posthog) {
	const option = posthog.options.readPostHogCookie;
	if (true === option) return { apiKey: posthog.apiKey };
	if (option && "object" == typeof option) return {
		apiKey: posthog.apiKey,
		sessionIdleTimeoutSeconds: option.sessionIdleTimeoutSeconds,
		optOutCapturingByDefault: option.optOutCapturingByDefault
	};
	return null;
}
function addProperty(properties, key, value) {
	if (null != value && "" !== value) properties[key] = value;
}
function sanitizeTracingHeaderValue(value) {
	if (Array.isArray(value)) {
		for (const item of value) {
			const sanitized = sanitizeTracingHeaderValue(item);
			if (void 0 !== sanitized) return sanitized;
		}
		return;
	}
	if ("string" != typeof value) return;
	const sanitized = value.replace(TRACING_HEADER_CONTROL_CHARS_REGEX, "").trim();
	if (!sanitized) return;
	return sanitized.length > TRACING_HEADER_MAX_LENGTH ? sanitized.slice(0, TRACING_HEADER_MAX_LENGTH) : sanitized;
}
function isRecent(timestamp, now, maxAgeMs) {
	return "number" == typeof timestamp && Number.isFinite(timestamp) && Math.abs(now - timestamp) <= maxAgeMs;
}
function getPostHogCookieValues(cookieHeader, apiKey, now = Date.now(), sessionIdleTimeoutMs = COOKIE_SESSION_IDLE_TIMEOUT_MS, optOutCapturingByDefault = false, includeAnonymousDistinctId = false) {
	try {
		if ("string" != typeof cookieHeader) return {};
		const cookies = readCookieStore(cookieHeader);
		const raw = cookies.get(getPostHogCookieName(apiKey))?.value;
		if (!raw || isOptedOutByCookie(cookies, apiKey, optOutCapturingByDefault)) return {};
		const data = JSON.parse(raw);
		if (!data || "object" != typeof data) return {};
		const identified = "identified" === data.$user_state;
		const distinctId = identified || includeAnonymousDistinctId ? sanitizeTracingHeaderValue(data.distinct_id) : void 0;
		let sessionId;
		const session = data.$sesid;
		if (Array.isArray(session) && (2 === session.length || 3 === session.length)) {
			const [lastActivity, candidate, sessionStart = lastActivity] = session;
			if (isRecent(lastActivity, now, sessionIdleTimeoutMs) && isRecent(sessionStart, now, COOKIE_SESSION_MAX_LENGTH_MS)) sessionId = sanitizeTracingHeaderValue(candidate);
		}
		return {
			...void 0 !== sessionId ? { sessionId } : {},
			...void 0 !== distinctId ? { distinctId } : {},
			...void 0 !== distinctId && !identified ? { anonymous: true } : {}
		};
	} catch {
		return {};
	}
}
function readCookieStore(cookieHeader) {
	return cookieStoreFromHeader(cookieHeader.split(";").reverse().join(";"));
}
function isOptedOutByCookie(cookies, apiKey, optOutCapturingByDefault) {
	const consent = cookies.get(getConsentCookieName(apiKey))?.value ?? "";
	return isNoLike(consent) || optOutCapturingByDefault && !isYesLike(consent);
}
function isPostHogCookieOptedOut(cookieHeader, apiKey, optOutCapturingByDefault = false) {
	try {
		return isOptedOutByCookie(readCookieStore("string" == typeof cookieHeader ? cookieHeader : ""), apiKey, optOutCapturingByDefault);
	} catch {
		return false;
	}
}
function getSessionIdleTimeoutMs(cookie) {
	const seconds = cookie.sessionIdleTimeoutSeconds;
	if ("number" != typeof seconds || !Number.isFinite(seconds) || 0 === seconds) return COOKIE_SESSION_IDLE_TIMEOUT_MS;
	return 1e3 * Math.min(Math.max(seconds, MIN_SESSION_IDLE_TIMEOUT_SECONDS), MAX_SESSION_IDLE_TIMEOUT_SECONDS);
}
function readCookieValues(headers, cookie, includeAnonymousDistinctId) {
	return getPostHogCookieValues(headers.cookie, cookie.apiKey, Date.now(), getSessionIdleTimeoutMs(cookie), true === cookie.optOutCapturingByDefault, includeAnonymousDistinctId);
}
function readPostHogTracingHeaders(options, headers, cookie, includeAnonymousDistinctId = false) {
	if (false !== options.captureTracingHeaders) return getPostHogTracingHeaderValues(headers, cookie, includeAnonymousDistinctId);
	return headers && cookie ? readCookieValues(headers, cookie, includeAnonymousDistinctId) : {};
}
function getPostHogTracingHeaderValues(headers, cookie, includeAnonymousDistinctId = false) {
	if (!headers) return {};
	const headerSessionId = sanitizeTracingHeaderValue(headers[POSTHOG_TRACING_HEADERS.sessionId]);
	const headerDistinctId = sanitizeTracingHeaderValue(headers[POSTHOG_TRACING_HEADERS.distinctId]);
	const { sessionId, distinctId, anonymous } = void 0 === headerSessionId && void 0 === headerDistinctId && cookie ? readCookieValues(headers, cookie, includeAnonymousDistinctId) : {
		sessionId: headerSessionId,
		distinctId: headerDistinctId
	};
	return {
		...void 0 !== sessionId ? { sessionId } : {},
		...void 0 !== distinctId ? { distinctId } : {},
		...anonymous ? { anonymous } : {}
	};
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/url-utils.mjs
function normalizeRequestPath(path, disableCaptureUrlHashes) {
	const pathWithoutSearch = stripUrlSearch(path);
	return disableCaptureUrlHashes ? stripUrlHash(pathWithoutSearch) : pathWithoutSearch;
}
function stripUrlSearch(url) {
	if (!url) return url;
	const searchIndex = url.indexOf("?");
	const hashIndex = url.indexOf("#");
	if (-1 === searchIndex || -1 !== hashIndex && hashIndex < searchIndex) return url;
	return `${url.slice(0, searchIndex)}${-1 === hashIndex ? "" : url.slice(hashIndex)}`;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/request-exception.mjs
var capturedByRequest = /* @__PURE__ */ new WeakMap();
function claimRequestCapture(posthog, error, request) {
	if (ErrorTracking.isPreviouslyCapturedError(error)) return false;
	if (("object" != typeof error || null === error) && "function" != typeof error) return true;
	const byProject = capturedByRequest.get(request) ?? /* @__PURE__ */ new Map();
	capturedByRequest.set(request, byProject);
	const project = `${posthog.apiKey}@${posthog.host}`;
	const captured = byProject.get(project) ?? /* @__PURE__ */ new WeakSet();
	byProject.set(project, captured);
	if (captured.has(error)) return false;
	captured.add(error);
	return true;
}
function parseUrl(value) {
	try {
		return new URL(value);
	} catch {
		return;
	}
}
function captureRequestException(posthog, error, request, options) {
	try {
		if (!claimRequestCapture(posthog, error, request)) return Promise.resolve();
		const cookieOptions = getPostHogCookieReadOptions(posthog);
		const isOptedOut = (cookie) => isPostHogCookieOptedOut(cookie, posthog.apiKey, cookieOptions?.optOutCapturingByDefault === true);
		const optedOut = isOptedOut(request.headers.get("cookie") ?? void 0) || void 0 !== options.receivedCookie && isOptedOut(options.receivedCookie);
		const context = optedOut ? void 0 : posthog.getContext();
		const properties = {};
		let distinctId;
		let personless = optedOut;
		if (!optedOut) {
			const ids = readPostHogTracingHeaders(posthog.options, Object.fromEntries(request.headers), cookieOptions, true);
			distinctId = context?.distinctId ?? ids.distinctId;
			personless = distinctId === ids.distinctId && true === ids.anonymous;
			addProperty(properties, "$session_id", context?.sessionId ?? ids.sessionId);
			addProperty(properties, "$user_agent", request.headers.get("user-agent") ?? void 0);
		}
		const url = parseUrl(options.url ?? request.url);
		addProperty(properties, "$current_url", url ? `${url.origin}${url.pathname}` : void 0);
		addProperty(properties, "$request_method", request.method);
		addProperty(properties, "$request_path", url ? normalizeRequestPath(url.pathname, true === posthog.options.disableCaptureUrlHashes) : void 0);
		const hint = {
			mechanism: {
				type: "middleware",
				handled: false
			},
			syntheticException: /* @__PURE__ */ new Error("PostHog syntheticException")
		};
		const queued = posthog._captureIntegrationException(error, (admit) => ErrorTracking.buildAdmittedEventMessage(admit, posthog.getErrorPropertiesBuilder(), error, hint, distinctId, properties, context).then((msg) => msg && {
			...msg,
			properties: {
				...msg.properties,
				$exception_source: options.source
			},
			...personless ? { options: {
				...msg.options,
				process_person_profile: false
			} } : {}
		}), {
			forOptedOutVisitor: optedOut,
			automatic: true === options.autocapture
		});
		const waitUntil = posthog.options.waitUntil;
		if (waitUntil) try {
			waitUntil(queued);
		} catch {}
		return queued;
	} catch {
		return Promise.resolve();
	}
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/bun-serve.mjs
var SOURCE = "bun.serve";
var PATCHED = Symbol.for("posthog-node.bun-serve.patched");
var REGISTRY_KEY$2 = Symbol.for("posthog-node.bun-serve.v1");
var NO_CAPTURE = {
	stop: () => void 0,
	capturePending: () => []
};
function getRegistry() {
	const global = globalThis;
	global[REGISTRY_KEY$2] ??= {
		captures: /* @__PURE__ */ new Set(),
		pending: /* @__PURE__ */ new Set(),
		held: /* @__PURE__ */ new Map(),
		warnedAboutProjects: false
	};
	return global[REGISTRY_KEY$2];
}
function projectKey(client) {
	return `${client.apiKey}@${client.host}`;
}
function captureTarget(registry) {
	let target;
	for (const capture of registry.captures) {
		if (target && capture.key !== target.key) {
			if (!registry.warnedAboutProjects) {
				registry.warnedAboutProjects = true;
				console.warn("[PostHog] Errors in Bun.serve handlers are not captured automatically, because clients for more than one project have exception autocapture on. Capture them with captureException in the error handler of each server.");
			}
			return;
		}
		if (!target || void 0 === target.getContext() && void 0 !== capture.getContext()) target = capture;
	}
	return target;
}
function capturePendingError(registry, pending) {
	registry.held.delete(pending);
	if (!registry.pending.delete(pending)) return;
	return pending.runInContext(() => {
		const target = captureTarget(registry);
		if (void 0 === target || pending.capturedByApp.has(target.key)) return;
		target.capture(pending.error, pending.request, pending.cookie);
		return target;
	});
}
function isStalled(registry, pending, now) {
	const since = registry.held.get(pending);
	return void 0 !== since && now - since >= 6e4;
}
function report(registry, error, request, cookie) {
	if (!(request instanceof Request)) return;
	const pending = {
		error,
		request,
		cookie,
		runInContext: snapshotAsyncContext(),
		capturedByApp: new Set(appCapturedProjects(error))
	};
	registry.pending.add(pending);
	nextTurn(() => {
		pending.turnPassed = true;
		if (!registry.held.has(pending)) capturePendingError(registry, pending);
	});
}
function hold(registry, error) {
	const now = Date.now();
	if (registry.held.size >= 1e3) {
		for (const pending of [...registry.held.keys()]) if (isStalled(registry, pending, now)) capturePendingError(registry, pending);
		if (registry.held.size >= 1e3) return [];
	}
	const held = [...registry.pending].filter((pending) => pending.error === error && !registry.held.has(pending));
	for (const pending of held) registry.held.set(pending, now);
	return held;
}
function isThenable(value) {
	return ("object" == typeof value || "function" == typeof value) && null !== value && "function" == typeof value.then;
}
function wrapErrorHandler(registry, handler) {
	if ("function" != typeof handler) return handler;
	return function(error, ...rest) {
		const held = hold(registry, error);
		const release = (always) => {
			for (const pending of held) {
				registry.held.delete(pending);
				if (always || pending.turnPassed) capturePendingError(registry, pending);
			}
		};
		let result;
		try {
			result = handler.call(this, error, ...rest);
		} catch (thrown) {
			release(false);
			throw thrown;
		}
		if (!isThenable(result)) {
			release(false);
			return result;
		}
		return result.then((value) => {
			release(true);
			return value;
		}, (reason) => {
			release(true);
			throw reason;
		});
	};
}
function receivedCookie(request) {
	try {
		return request instanceof Request ? request.headers.get("cookie") ?? "" : void 0;
	} catch {
		return;
	}
}
function wrapHandler(registry, handler) {
	if ("function" != typeof handler) return handler;
	return function(request, ...rest) {
		const cookie = receivedCookie(request);
		let result;
		try {
			result = handler.call(this, request, ...rest);
		} catch (error) {
			report(registry, error, request, cookie);
			throw error;
		}
		if (result instanceof Promise) return result.catch((error) => {
			report(registry, error, request, cookie);
			throw error;
		});
		return result;
	};
}
function isPlainObject(value) {
	return "object" == typeof value && null !== value && Object.getPrototypeOf(value) === Object.prototype;
}
function copyWrapping(source, wrap) {
	const copy = Object.create(Object.getPrototypeOf(source));
	for (const key of Reflect.ownKeys(source)) {
		const descriptor = Object.getOwnPropertyDescriptor(source, key);
		if (void 0 === descriptor) continue;
		if ("value" in descriptor) descriptor.value = wrap(descriptor.value);
		const { get, set } = descriptor;
		if (void 0 !== get) descriptor.get = () => wrap(Reflect.apply(get, source, []));
		if (void 0 !== set) descriptor.set = (value) => Reflect.apply(set, source, [value]);
		Object.defineProperty(copy, key, descriptor);
	}
	return copy;
}
function wrapRoute(registry, route) {
	if ("function" == typeof route) return wrapHandler(registry, route);
	if (isPlainObject(route)) return copyWrapping(route, (handler) => wrapHandler(registry, handler));
	return route;
}
function wrapOptions(registry, options) {
	if ("object" != typeof options || null === options) return options;
	const source = options;
	const fetch = "function" == typeof source.fetch ? wrapHandler(registry, source.fetch) : void 0;
	const errorHandler = "function" == typeof source.error ? wrapErrorHandler(registry, source.error) : void 0;
	const routes = isPlainObject(source.routes) ? copyWrapping(source.routes, (route) => wrapRoute(registry, route)) : void 0;
	if (void 0 === fetch && void 0 === routes && void 0 === errorHandler) return options;
	return new Proxy(source, { get(target, key) {
		if ("fetch" === key && void 0 !== fetch) return fetch;
		if ("error" === key && void 0 !== errorHandler) return errorHandler;
		if ("routes" === key && void 0 !== routes) return routes;
		return Reflect.get(target, key);
	} });
}
function patchServe(bun, registry) {
	const original = bun.serve;
	const serve = function(options) {
		const server = original.call(this, wrapOptions(registry, options));
		const reload = server?.reload;
		if ("function" == typeof reload) try {
			server.reload = function(next) {
				return reload.call(this, wrapOptions(registry, next));
			};
		} catch {}
		return server;
	};
	serve[PATCHED] = true;
	bun.serve = serve;
}
function instrumentBunServe(client) {
	const bun = globalThis.Bun;
	if ("function" != typeof bun?.serve) return NO_CAPTURE;
	const registry = getRegistry();
	const own = {
		key: projectKey(client),
		getContext: () => client.getContext(),
		capture: (error, request, cookie) => {
			captureRequestException(client, error, request, {
				source: SOURCE,
				autocapture: true,
				receivedCookie: cookie
			});
		},
		flush: () => client.flush()
	};
	registry.captures.add(own);
	if (!bun.serve[PATCHED]) patchServe(bun, registry);
	return {
		stop: () => {
			registry.captures.delete(own);
		},
		capturePending: (force = false) => {
			const now = Date.now();
			const owners = /* @__PURE__ */ new Set();
			for (const pending of [...registry.pending]) {
				if (!force && registry.held.has(pending) && !isStalled(registry, pending, now)) continue;
				const owner = capturePendingError(registry, pending);
				if (owner && owner !== own) owners.add(owner);
			}
			return [...owners].map((owner) => owner.flush);
		}
	};
}
function noteAppCapture(client, error) {
	const registry = globalThis[REGISTRY_KEY$2];
	if (void 0 === registry) return;
	const key = projectKey(client);
	for (const pending of registry.pending) if (pending.error === error) pending.capturedByApp.add(key);
}
//#endregion
//#region node_modules/posthog-node/dist/version.mjs
var version = "6.15.0";
//#endregion
//#region node_modules/posthog-node/dist/types.mjs
var FeatureFlagError = {
	ERRORS_WHILE_COMPUTING: "errors_while_computing_flags",
	FLAG_MISSING: "flag_missing",
	EVALUATION_FAILED: "evaluation_failed",
	LOCAL_EVALUATION_INCONCLUSIVE: "local_evaluation_inconclusive",
	QUOTA_LIMITED: "quota_limited",
	UNKNOWN_ERROR: "unknown_error"
};
//#endregion
//#region node_modules/posthog-node/dist/flags-response.mjs
var FLAGS_RESPONSE_WITHOUT_TYPED_VALUES_MESSAGE = "[FEATURE FLAGS] The /flags response has no typed flag values, so the server may not support /flags?v=4. Its flags are read as config version 1.";
var parsedRecords = /* @__PURE__ */ new WeakMap();
var UnreadableField = class extends Error {
	constructor(field) {
		super(field);
		this.field = field;
	}
};
function readFlagRecords(body) {
	if (!isPlainObject$1(body)) return {
		body,
		withoutTypedValues: false
	};
	const flags = body.flags;
	if (!isPlainObject$1(flags)) {
		const featureFlags = body.featureFlags;
		return {
			body,
			withoutTypedValues: isPlainObject$1(featureFlags) && Object.keys(featureFlags).length > 0
		};
	}
	let withoutTypedValues = false;
	const rendered = Object.fromEntries(Object.entries(flags).map(([key, raw]) => {
		if (isPlainObject$1(raw) && !type_utils_hasOwnProperty.call(raw, "value")) withoutTypedValues = true;
		const { detail, record } = readRecord(key, raw);
		parsedRecords.set(detail, record);
		return [key, detail];
	}));
	return {
		body: {
			...body,
			flags: rendered
		},
		withoutTypedValues
	};
}
function parsedFlagRecordOf(detail) {
	const record = parsedRecords.get(detail);
	if (record) return record;
	return {
		value: detail.variant ?? detail.enabled ?? null,
		failed: true === detail.failed,
		reason: detail.reason && {
			code: detail.reason.code,
			conditionIndex: detail.reason.condition_index,
			description: detail.reason.description
		},
		metadata: {
			id: detail.metadata?.id,
			version: detail.metadata?.version,
			configVersion: 1,
			description: detail.metadata?.description,
			hasExperiment: detail.metadata?.has_experiment
		}
	};
}
function isServerFailedFlagRecord(record) {
	return record.failed && void 0 === record.unreadableField;
}
function isUnreadableFlagRecord(detail) {
	return parsedRecords.get(detail)?.unreadableField !== void 0;
}
function readRecord(key, raw) {
	try {
		if (isPlainObject$1(raw) && !type_utils_hasOwnProperty.call(raw, "value")) return readOlderRecord(raw);
		return readTypedRecord(key, raw);
	} catch (error) {
		if (error instanceof UnreadableField) return unreadableRecord(key, error.field);
		if (error instanceof RangeError) return unreadableRecord(key, "value");
		throw error;
	}
}
function readTypedRecord(key, raw) {
	if (!isPlainObject$1(raw)) throw new UnreadableField("record");
	readRecordKey(raw);
	const sentValue = readValue(raw.value);
	const failed = true === optional$1(raw.failed, "failed", isBoolean);
	const reason = readReason(raw.reason);
	const rawMetadata = optional$1(raw.metadata, "metadata", isPlainObject$1);
	const metadata = {
		...readMetadata(rawMetadata),
		configVersion: optionalInteger(rawMetadata?.config_version, "metadata.config_version"),
		ruleType: optional$1(rawMetadata?.rule_type, "metadata.rule_type", isString),
		ruleId: optional$1(rawMetadata?.rule_id, "metadata.rule_id", isString),
		variantKey: optional$1(rawMetadata?.variant_key, "metadata.variant_key", isString),
		forcedVariant: optional$1(rawMetadata?.forced_variant, "metadata.forced_variant", isBoolean)
	};
	optionalInteger(rawMetadata?.experiment_id, "metadata.experiment_id");
	const value = failed ? null : sentValue;
	const { enabled, variant, payload } = renderValue(value);
	const detail = {
		key,
		enabled,
		variant,
		reason: reason && {
			code: reason.code,
			condition_index: reason.conditionIndex,
			description: reason.description
		},
		metadata: rawMetadata || void 0 !== payload ? {
			id: metadata.id,
			version: metadata.version,
			description: metadata.description,
			payload: failed ? null : payload ?? rawMetadata?.payload,
			has_experiment: metadata.hasExperiment
		} : void 0
	};
	if (failed) detail.failed = true;
	return {
		detail,
		record: {
			value,
			failed,
			reason,
			metadata
		}
	};
}
function readOlderRecord(raw) {
	readRecordKey(raw);
	const enabled = optional$1(raw.enabled, "enabled", isBoolean);
	const variant = optional$1(raw.variant, "variant", isString);
	const failed = true === optional$1(raw.failed, "failed", isBoolean);
	const reason = readReason(raw.reason);
	const metadata = readMetadata(optional$1(raw.metadata, "metadata", isPlainObject$1));
	return {
		detail: raw,
		record: {
			value: variant ?? enabled ?? null,
			failed,
			reason,
			metadata: {
				...metadata,
				configVersion: 1
			}
		}
	};
}
function unreadableRecord(key, field) {
	return {
		detail: {
			key,
			enabled: false,
			variant: void 0,
			reason: void 0,
			metadata: void 0,
			failed: true
		},
		record: {
			value: null,
			failed: true,
			unreadableField: field,
			metadata: {}
		}
	};
}
function renderValue(value) {
	if (isNull(value) || isBoolean(value)) return {
		enabled: true === value,
		variant: void 0,
		payload: void 0
	};
	if (isString(value)) return {
		enabled: true,
		variant: value,
		payload: void 0
	};
	return {
		enabled: true,
		variant: void 0,
		payload: JSON.stringify(value)
	};
}
function readValue(value) {
	if (isNull(value) || isBoolean(value) || isString(value) || isPlainObject$1(value)) return value;
	if (isNumber$1(value) && Number.isFinite(value)) return value;
	throw new UnreadableField("value");
}
function readRecordKey(raw) {
	optional$1(raw.key, "key", isString);
}
function readReason(raw) {
	const reason = optional$1(raw, "reason", isPlainObject$1);
	if (void 0 === reason) return;
	return {
		code: optional$1(reason.code, "reason.code", isString),
		conditionIndex: optionalInteger(reason.condition_index, "reason.condition_index"),
		description: optional$1(reason.description, "reason.description", isString)
	};
}
function readMetadata(metadata) {
	return {
		id: optionalInteger(metadata?.id, "metadata.id"),
		version: optionalInteger(metadata?.version, "metadata.version"),
		description: optional$1(metadata?.description, "metadata.description", isString),
		hasExperiment: optional$1(metadata?.has_experiment, "metadata.has_experiment", isBoolean)
	};
}
function optional$1(value, field, is) {
	if (isNullish(value)) return;
	if (is(value)) return value;
	throw new UnreadableField(field);
}
function optionalInteger(value, field) {
	return optional$1(value, field, (candidate) => isNumber$1(candidate) && Number.isInteger(candidate));
}
//#endregion
//#region node_modules/posthog-node/dist/feature-flag-evaluations.mjs
var FeatureFlagEvaluations = class FeatureFlagEvaluations {
	constructor(init) {
		this._host = init.host;
		this._distinctId = init.distinctId;
		this._groups = init.groups;
		this._disableGeoip = init.disableGeoip;
		this._flags = Object.create(null);
		this._failedFlags = Object.create(null);
		for (const [key, flag] of Object.entries(init.flags)) if (flag.parsed && isServerFailedFlagRecord(flag.parsed)) this._failedFlags[key] = flag;
		else this._flags[key] = flag;
		this._unresolvedFlags = Object.freeze({ ...init.unresolvedFlags });
		this._requestId = init.requestId;
		this._evaluatedAt = init.evaluatedAt;
		this._flagDefinitionsLoadedAt = init.flagDefinitionsLoadedAt;
		this._errorsWhileComputing = init.errorsWhileComputing ?? false;
		this._quotaLimited = init.quotaLimited ?? false;
		this._accessed = init.accessed ?? /* @__PURE__ */ new Set();
		this._isSlice = init.isSlice ?? false;
	}
	isEnabled(key, options = {}) {
		const flag = this._flags[key];
		this._recordAccess(key, options.sendFeatureFlagEvents);
		return flag?.enabled ?? options.defaultValue ?? false;
	}
	getFlag(key, options = {}) {
		const flag = this._flags[key];
		this._recordAccess(key, options.sendFeatureFlagEvents);
		if (!flag) return;
		if (!flag.enabled) return false;
		return flag.variant ?? true;
	}
	getFlagPayload(key) {
		return this._flags[key]?.payload;
	}
	onlyAccessed() {
		const filtered = Object.create(null);
		for (const key of this._accessed) {
			const flag = this._flags[key] ?? this._failedFlags[key];
			if (flag) filtered[key] = flag;
		}
		return this._cloneWith(filtered);
	}
	only(keys) {
		const filtered = Object.create(null);
		const missing = [];
		for (const key of keys) {
			const flag = this._flags[key] ?? this._failedFlags[key];
			if (flag) filtered[key] = flag;
			else missing.push(key);
		}
		if (missing.length > 0) this._host.logWarning(`FeatureFlagEvaluations.only() was called with flag keys that are not in the evaluation set and will be dropped: ${missing.join(", ")}`);
		return this._cloneWith(filtered);
	}
	get keys() {
		return Object.keys(this._flags);
	}
	get unresolvedFlags() {
		return this._unresolvedFlags;
	}
	_getEventProperties() {
		const properties = {};
		const activeFlags = [];
		for (const [key, flag] of Object.entries(this._flags)) {
			const value = false === flag.enabled ? false : flag.variant ?? true;
			properties[`$feature/${key}`] = value;
			if (flag.enabled) activeFlags.push(key);
		}
		if (activeFlags.length > 0) {
			activeFlags.sort();
			properties["$active_feature_flags"] = activeFlags;
		}
		return properties;
	}
	_cloneWith(flags) {
		return new FeatureFlagEvaluations({
			host: this._host,
			distinctId: this._distinctId,
			groups: this._groups,
			disableGeoip: this._disableGeoip,
			flags,
			requestId: this._requestId,
			evaluatedAt: this._evaluatedAt,
			flagDefinitionsLoadedAt: this._flagDefinitionsLoadedAt,
			errorsWhileComputing: this._errorsWhileComputing,
			quotaLimited: this._quotaLimited,
			accessed: new Set(this._accessed),
			isSlice: true
		});
	}
	_recordAccess(key, sendFeatureFlagEvents) {
		this._accessed.add(key);
		if (!this._host.resolveSendFeatureFlagEvents(sendFeatureFlagEvents)) return;
		if ("" === this._distinctId) return;
		if (this._isSlice && !(key in this._flags) && !(key in this._failedFlags)) return;
		const failed = key in this._failedFlags;
		const flag = this._flags[key] ?? this._failedFlags[key];
		const response = void 0 === flag || failed ? void 0 : false === flag.enabled ? false : flag.variant ?? true;
		const properties = {
			$feature_flag: key,
			$feature_flag_response: response,
			$feature_flag_id: flag?.id,
			$feature_flag_version: flag?.version,
			$feature_flag_reason: flag?.reason,
			locally_evaluated: flag?.locallyEvaluated ?? false,
			[`$feature/${key}`]: response,
			$feature_flag_request_id: this._requestId,
			$feature_flag_evaluated_at: flag?.locallyEvaluated ? Date.now() : this._evaluatedAt
		};
		if (flag?.hasExperiment !== void 0) properties.$feature_flag_has_experiment = flag.hasExperiment;
		if (flag?.locallyEvaluated && void 0 !== this._flagDefinitionsLoadedAt) properties.$feature_flag_definitions_loaded_at = this._flagDefinitionsLoadedAt;
		const errors = [];
		if (this._errorsWhileComputing) errors.push(FeatureFlagError.ERRORS_WHILE_COMPUTING);
		if (this._quotaLimited) errors.push(FeatureFlagError.QUOTA_LIMITED);
		if (failed) errors.push(FeatureFlagError.EVALUATION_FAILED);
		if (Object.prototype.hasOwnProperty.call(this._unresolvedFlags, key)) errors.push(FeatureFlagError.LOCAL_EVALUATION_INCONCLUSIVE);
		else if (void 0 === flag) errors.push(FeatureFlagError.FLAG_MISSING);
		if (errors.length > 0) properties.$feature_flag_error = errors.join(",");
		this._host.captureFlagCalledEventIfNeeded({
			distinctId: this._distinctId,
			key,
			response,
			groups: this._groups,
			disableGeoip: this._disableGeoip,
			properties,
			record: flag?.parsed
		});
	}
};
//#endregion
//#region node_modules/posthog-node/dist/ai-trace-sampling.mjs
var AI_TRACE_SAMPLE_RATE_ENV_VAR = "POSTHOG_AI_TRACE_SAMPLE_RATE";
async function keepsAiTrace(traceId, rate) {
	return await getFeatureFlagHash("ai_trace", traceId) < rate;
}
var DECIMAL_NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;
function readEnvRate() {
	const value = "u" > typeof process ? process.env?.[AI_TRACE_SAMPLE_RATE_ENV_VAR] : void 0;
	return void 0 === value || "" === value.trim() ? void 0 : value;
}
function resolveAiTraceSampleRate(option, warn) {
	let source = "aiTraceSampleRate";
	let rate = option;
	if (null == option) {
		const envValue = readEnvRate();
		if (void 0 === envValue) return;
		source = AI_TRACE_SAMPLE_RATE_ENV_VAR;
		const trimmed = envValue.trim();
		rate = DECIMAL_NUMBER.test(trimmed) ? Number(trimmed) : NaN;
	}
	if ("number" != typeof rate || !Number.isFinite(rate) || rate < 0 || rate > 1) return void warn(`${source} must be a number from 0 to 1; AI trace sampling is off.`);
	return 1 === rate ? void 0 : rate;
}
function traceIdOf(properties) {
	const value = properties.$ai_trace_id;
	return "string" == typeof value && "" !== value.trim() ? value : void 0;
}
async function sampleAiTraceEvent(event, properties, rate) {
	if (void 0 === rate || "string" != typeof event || !event.startsWith("$ai_")) return true;
	const traceId = traceIdOf(properties);
	if (void 0 === traceId) return true;
	if (!await keepsAiTrace(traceId, rate)) return false;
	properties.$ai_trace_sample_rate = rate;
	return true;
}
//#endregion
//#region node_modules/posthog-node/dist/flag-events.mjs
var FEATURE_FLAG_CALLED_EVENT = "$feature_flag_called";
var EXPERIMENT_EXPOSURE_EVENT = "$experiment_exposure";
var EXPERIMENT_SPLIT_REASON = "experiment_split";
var EXPERIMENT_RULE_TYPE = "experiment";
var RULE_TYPES_BY_REASON_CODE = /* @__PURE__ */ new Map([
	["targeting_match", /* @__PURE__ */ new Set(["targeted_release", "percentage_rollout"])],
	[EXPERIMENT_SPLIT_REASON, /* @__PURE__ */ new Set([EXPERIMENT_RULE_TYPE])],
	["rollout_miss", /* @__PURE__ */ new Set(["percentage_rollout", EXPERIMENT_RULE_TYPE])],
	["experiment_paused", /* @__PURE__ */ new Set([EXPERIMENT_RULE_TYPE])],
	["holdout", /* @__PURE__ */ new Set([EXPERIMENT_RULE_TYPE])]
]);
var CONFIG_VERSION_2_ATTRIBUTION_PROPERTIES = [
	"$feature_flag_config_version",
	"$feature_flag_reason_code",
	"$feature_flag_rule_id",
	"$feature_flag_rule_type",
	"$feature_flag_variant_key"
];
var CONFIG_VERSION_2_FLAG_CALLED_REMOVED = /* @__PURE__ */ new Set([
	...CONFIG_VERSION_2_ATTRIBUTION_PROPERTIES,
	"$feature_flag_reason",
	"$feature_flag_forced_variant",
	"$feature_flag_experiment_id"
]);
var EXPOSURE_REMOVED = /* @__PURE__ */ new Set([
	"$feature_flag_config_version",
	"$feature_flag_reason_code",
	"$feature_flag_rule_type",
	"$experiment_exposure_source",
	"$feature_flag_experiment_id",
	"$feature_flag_forced_variant"
]);
var EXPOSURE_PROPERTIES_FROM_FLAG_CALLED = [
	"$feature_flag_id",
	"$feature_flag_version",
	"$feature_flag_request_id",
	"$feature_flag_evaluated_at",
	"$feature_flag_definitions_loaded_at"
];
var UUID_PATTERN$1 = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
function ruleAttribution(record) {
	if (void 0 === record || void 0 !== record.unreadableField || 2 !== record.metadata.configVersion) return;
	const reasonCode = record.reason?.code || void 0;
	const noRule = {
		reasonCode,
		ruleId: void 0,
		ruleType: void 0,
		variantKey: void 0
	};
	const allowedRuleTypes = void 0 === reasonCode ? void 0 : RULE_TYPES_BY_REASON_CODE.get(reasonCode);
	if (record.failed || void 0 === allowedRuleTypes) return noRule;
	const { ruleId, ruleType, variantKey } = record.metadata;
	if (void 0 === ruleId || !UUID_PATTERN$1.test(ruleId) || void 0 === ruleType || !allowedRuleTypes.has(ruleType)) return noRule;
	if (reasonCode !== EXPERIMENT_SPLIT_REASON) return {
		...noRule,
		ruleId,
		ruleType
	};
	if (void 0 === variantKey) return noRule;
	return {
		reasonCode,
		ruleId,
		ruleType,
		variantKey
	};
}
function applyFlagEventCapture(properties, capture) {
	return {
		...Object.fromEntries(Object.entries(properties).filter(([name]) => !capture.removed.has(name))),
		...capture.pinned
	};
}
function minimizeConfigVersion2FlagCalledProperties(properties, transportKeys = []) {
	const minimal = minimizeFlagCalledEventProperties(properties, transportKeys);
	for (const name of CONFIG_VERSION_2_ATTRIBUTION_PROPERTIES) if (void 0 !== properties[name]) minimal[name] = properties[name];
	return minimal;
}
function buildConfigVersion2FlagEvents(params) {
	const { key, response, groups, record } = params;
	const attribution = ruleAttribution(record);
	if (void 0 === attribution) return;
	const { reasonCode, ruleId, ruleType, variantKey } = attribution;
	const groupEntries = Object.entries(groups ?? {}).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
	const attributionProperties = { $feature_flag_config_version: 2 };
	if (void 0 !== reasonCode) attributionProperties.$feature_flag_reason_code = reasonCode;
	if (void 0 !== ruleId) {
		attributionProperties.$feature_flag_rule_id = ruleId;
		attributionProperties.$feature_flag_rule_type = ruleType;
	}
	if (void 0 !== variantKey) attributionProperties.$feature_flag_variant_key = variantKey;
	const { $feature_flag_reason: _reason, ...flagCalledProperties } = params.properties;
	Object.assign(flagCalledProperties, attributionProperties);
	const flagCalled = {
		event: FEATURE_FLAG_CALLED_EVENT,
		dedupeKey: JSON.stringify([
			key,
			response ?? null,
			groupEntries,
			2,
			reasonCode ?? null,
			ruleId ?? null,
			ruleType ?? null,
			variantKey ?? null
		]),
		properties: flagCalledProperties,
		capture: {
			removed: CONFIG_VERSION_2_FLAG_CALLED_REMOVED,
			pinned: attributionProperties
		}
	};
	if (void 0 === variantKey) return {
		flagCalled,
		exposure: void 0
	};
	const exposureIdentity = {
		$feature_flag: key,
		$feature_flag_response: response,
		$feature_flag_variant_key: variantKey,
		$feature_flag_rule_id: ruleId,
		locally_evaluated: true === flagCalledProperties.locally_evaluated
	};
	const exposureProperties = {};
	for (const name of EXPOSURE_PROPERTIES_FROM_FLAG_CALLED) if (void 0 !== flagCalledProperties[name]) exposureProperties[name] = flagCalledProperties[name];
	Object.assign(exposureProperties, exposureIdentity);
	return {
		flagCalled,
		exposure: {
			event: EXPERIMENT_EXPOSURE_EVENT,
			dedupeKey: JSON.stringify([
				key,
				groupEntries,
				2,
				ruleId,
				variantKey
			]),
			properties: exposureProperties,
			capture: {
				removed: EXPOSURE_REMOVED,
				pinned: exposureIdentity
			}
		}
	};
}
//#endregion
//#region node_modules/posthog-node/dist/workload-identity/errors.mjs
var WorkloadIdentityError = class extends Error {
	constructor(params) {
		super(params.message), this.name = "WorkloadIdentityError";
		this.code = params.code;
		this.terminal = params.terminal ?? false;
		this.statusCode = params.statusCode;
		this.details = params.details ?? {};
	}
};
//#endregion
//#region node_modules/posthog-node/dist/json-reply.mjs
function parseJson(text) {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
function json_reply_text(value) {
	return "string" == typeof value && value ? value : void 0;
}
function isRecord(value) {
	return null !== value && "object" == typeof value && !Array.isArray(value);
}
function replyFields(payload) {
	return isRecord(payload) ? payload : {};
}
//#endregion
//#region node_modules/posthog-node/dist/workload-identity/subject-tokens.mjs
var SubjectTokenUnavailableError = class extends Error {};
//#endregion
//#region node_modules/posthog-node/dist/workload-identity/token-source.mjs
var GRANT_TYPE = "urn:ietf:params:oauth:grant-type:token-exchange";
var SUBJECT_TOKEN_TYPE = "urn:ietf:params:oauth:token-type:jwt";
var MINUTE_MS = 6e4;
var REFRESH_FRACTION = .2;
var MIN_REFRESH_MARGIN_MS = MINUTE_MS;
var REFRESH_JITTER = .1;
var BACKOFF_BASE_MS = 1e3;
var BACKOFF_JITTER = .25;
var MAX_BACKOFF_MS = 5 * MINUTE_MS;
var TERMINAL_RETRY_MS = 5 * MINUTE_MS;
var MAX_RETRY_AFTER_MS = 60 * MINUTE_MS;
var UNAUTHORIZED_EXCHANGE_INTERVAL_MS = 5 * MINUTE_MS;
var MAX_EXCHANGE_TIMEOUT_MS = 1e4;
var WorkloadTokenSource = class {
	constructor(identity, options) {
		this.identity = identity;
		this.options = options;
		this.refreshAt = 0;
		this.retryAt = 0;
		this.transientFailures = 0;
		this.unauthorizedExchangeAt = -1 / 0;
		this.hasExchanged = false;
		const { timeoutMs } = options;
		this.timeoutMs = timeoutMs && timeoutMs > 0 ? Math.min(timeoutMs, MAX_EXCHANGE_TIMEOUT_MS) : MAX_EXCHANGE_TIMEOUT_MS;
	}
	async send(request, waitForExchange) {
		const token = await this.accessToken(waitForExchange);
		if (void 0 === token) return;
		const response = await request(token);
		if (401 !== response.status) return response;
		const now = Date.now();
		const cached = this.validToken(now);
		if (void 0 !== cached && cached !== token) {
			releaseBody(response);
			return request(cached);
		}
		if (!this.inflight && now - this.unauthorizedExchangeAt < UNAUTHORIZED_EXCHANGE_INTERVAL_MS) return response;
		this.issued = void 0;
		if (!this.inflight && now < this.retryAt) return response;
		releaseBody(response);
		if (!this.inflight) {
			this.unauthorizedExchangeAt = now;
			this.startExchange();
		}
		const newToken = await this.tokenFromExchange(waitForExchange);
		return void 0 === newToken ? void 0 : request(newToken);
	}
	hasNoTokenForNow() {
		const now = Date.now();
		return void 0 === this.validToken(now) && (void 0 !== this.inflight || now < this.retryAt);
	}
	validToken(now) {
		return this.issued && now < this.issued.expiresAt ? this.issued.token : void 0;
	}
	async accessToken(waitForExchange) {
		const now = Date.now();
		const token = this.validToken(now);
		if (void 0 !== token && now < this.refreshAt) return token;
		if (!this.inflight && now >= this.retryAt) this.startExchange();
		return this.tokenFromExchange(waitForExchange);
	}
	async tokenFromExchange(waitForExchange) {
		if (waitForExchange && this.inflight) {
			if (this.hasExchanged) this.options.onWaitForLaterExchange();
			await this.inflight;
		}
		const token = this.validToken(Date.now());
		if (void 0 === token && waitForExchange && this.lastError && !this.options.stopSignal.aborted) throw this.lastError;
		return token;
	}
	startExchange() {
		if (!this.options.stopSignal.aborted) this.inflight = this.runExchange();
	}
	async runExchange() {
		const outcome = await this.attemptExchange();
		this.inflight = void 0;
		if (this.options.stopSignal.aborted) return;
		this.hasExchanged = true;
		if ("error" in outcome) this.recordFailure(outcome);
		else this.recordSuccess(outcome);
	}
	recordSuccess(issued) {
		const { lifetimeMs, expiresAt } = issued;
		const threshold = Math.max(REFRESH_FRACTION * lifetimeMs, MIN_REFRESH_MARGIN_MS) + Math.random() * REFRESH_JITTER * lifetimeMs;
		this.issued = issued;
		this.refreshAt = expiresAt - threshold;
		this.retryAt = 0;
		this.lastError = void 0;
		this.transientFailures = 0;
		this.loggedCode = void 0;
		this.notify({ expiresAt: new Date(expiresAt) });
	}
	recordFailure({ error, retryAfterMs }) {
		if (!error.terminal) this.transientFailures += 1;
		this.retryAt = Date.now() + (error.terminal ? TERMINAL_RETRY_MS : retryAfterMs ?? this.backoffMs());
		this.lastError = error;
		const nextRetry = new Date(this.retryAt);
		this.logFailure(error, nextRetry);
		this.notify({
			error,
			nextRetry
		});
	}
	backoffMs() {
		const jitter = 1 + BACKOFF_JITTER * (2 * Math.random() - 1);
		return Math.min(BACKOFF_BASE_MS * 2 ** (this.transientFailures - 1) * jitter, MAX_BACKOFF_MS);
	}
	logFailure(error, nextRetry) {
		const when = error.terminal ? "every 5 minutes" : `after ${nextRetry.toISOString()}`;
		const details = Object.keys(error.details).length > 0 ? ` (details: ${JSON.stringify(error.details)})` : "";
		const line = `[PostHog] [FEATURE FLAGS] Workload identity token exchange failed, retrying ${when}: ${error.code}: ${error.message}${details}`;
		if (error.terminal || "subject_token_unavailable" === error.code) {
			if (error.code !== this.loggedCode) {
				this.loggedCode = error.code;
				console.error(line);
			}
		} else console.warn(line);
	}
	notify(event) {
		const logThrown = (error) => console.error(`[PostHog] [FEATURE FLAGS] workloadIdentity.onExchange threw ${errorName(error)}; the exchange result is unchanged`);
		try {
			const result = this.identity.onExchange?.(event);
			if (isPromise(result)) result.then(void 0, logThrown);
		} catch (error) {
			logThrown(error);
		}
	}
	async attemptExchange() {
		const { stopSignal } = this.options;
		const controller = new AbortController();
		let sourceReturned = false;
		let onStop;
		const stopped = new Promise((_, reject) => {
			onStop = () => {
				controller.abort();
				reject(/* @__PURE__ */ new Error("the client is shutting down"));
			};
		});
		stopSignal.addEventListener("abort", onStop);
		const exchange = async () => {
			const subjectToken = await this.callSubjectToken(controller.signal);
			sourceReturned = true;
			controller.signal.throwIfAborted();
			return this.requestToken(subjectToken, controller.signal);
		};
		try {
			return await raceWithTimeout(Promise.race([exchange(), stopped]), this.timeoutMs, () => {
				controller.abort();
				throw sourceReturned ? networkError(`the token exchange request did not complete within ${this.timeoutMs}ms`) : subjectTokenUnavailable(`the subject token source did not return within ${this.timeoutMs}ms`);
			});
		} catch (error) {
			return { error: error instanceof WorkloadIdentityError ? error : networkError(`the token exchange request failed (${errorName(error)})`) };
		} finally {
			stopSignal.removeEventListener("abort", onStop);
		}
	}
	async callSubjectToken(signal) {
		let value;
		try {
			value = await this.identity.subjectToken(this.identity.exchangeHost, signal);
		} catch (error) {
			throw subjectTokenUnavailable(error instanceof SubjectTokenUnavailableError ? error.message : `the subject token source threw ${errorName(error)}`);
		}
		if ("string" != typeof value) throw subjectTokenUnavailable(`the subject token source returned ${typeof value}, not a string`);
		const token = value.trim();
		if (!token) throw subjectTokenUnavailable("the subject token source returned an empty token");
		return token;
	}
	async requestToken(subjectToken, signal) {
		const { exchangeHost, projectId } = this.identity;
		const { fetch, headers } = this.options;
		const sentAt = Date.now();
		const response = await fetch(`${exchangeHost}/oauth/token`, {
			method: "POST",
			headers: {
				...headers,
				"Content-Type": "application/x-www-form-urlencoded",
				Accept: "application/json"
			},
			body: new URLSearchParams({
				grant_type: GRANT_TYPE,
				subject_token: subjectToken,
				subject_token_type: SUBJECT_TOKEN_TYPE,
				resource: `${exchangeHost}/api/projects/${projectId}`
			}).toString(),
			redirect: "manual",
			signal
		});
		const fields = replyFields(parseJson(await response.text()));
		return 200 === response.status ? readIssuedToken(fields, sentAt) : readRefusal(response, fields, subjectToken);
	}
};
function releaseBody(response) {
	Promise.resolve(response.body?.cancel()).catch(() => {});
}
var TOKEN_FIELDS = /* @__PURE__ */ new Set([
	"access_token",
	"refresh_token",
	"id_token",
	"subject_token"
]);
var REDACTED = "[redacted]";
function withoutTokens(value, subjectToken) {
	if ("string" == typeof value) return value.split(subjectToken).join(REDACTED);
	if (Array.isArray(value)) return value.map((item) => withoutTokens(item, subjectToken));
	if (!isRecord(value)) return value;
	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, TOKEN_FIELDS.has(key) ? REDACTED : withoutTokens(item, subjectToken)]));
}
function subjectTokenUnavailable(message) {
	return new WorkloadIdentityError({
		code: "subject_token_unavailable",
		message
	});
}
function networkError(message) {
	return new WorkloadIdentityError({
		code: "network_error",
		message
	});
}
function errorName(error) {
	if (!(error instanceof Error)) return typeof error;
	const { code, cause } = error;
	const detail = [code, cause?.code].find((candidate) => "string" == typeof candidate);
	return detail ? `${error.name}: ${detail}` : error.name;
}
function readIssuedToken(fields, sentAt) {
	const { access_token: token, expires_in: expiresIn } = fields;
	const lifetimeMs = "number" == typeof expiresIn ? 1e3 * expiresIn : NaN;
	const expiresAt = sentAt + lifetimeMs;
	if ("string" != typeof token || !token || !(lifetimeMs > 0) || Number.isNaN(new Date(expiresAt).getTime())) throw new WorkloadIdentityError({
		code: "server_error",
		message: "the token exchange response has no access_token or no valid expires_in",
		statusCode: 200
	});
	return {
		token,
		lifetimeMs,
		expiresAt
	};
}
function readRefusal(response, fields, subjectToken) {
	const { status } = response;
	const { error, error_code: errorCode, error_description: description, ...details } = fields;
	const rateLimited = 429 === status;
	const serverError = status >= 500;
	const fallbackCode = rateLimited ? "rate_limited" : serverError ? "server_error" : "exchange_rejected";
	return {
		error: new WorkloadIdentityError({
			code: json_reply_text(errorCode) ?? json_reply_text(error) ?? fallbackCode,
			message: json_reply_text(withoutTokens(description, subjectToken)) ?? `the token exchange returned HTTP ${status}`,
			terminal: !rateLimited && !serverError,
			statusCode: status,
			details: replyFields(withoutTokens(details, subjectToken))
		}),
		retryAfterMs: rateLimited ? parseRetryAfterMs(response.headers?.get("retry-after"), Date.now(), MAX_RETRY_AFTER_MS) : void 0
	};
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/feature-flags/feature-flags-v2.mjs
var CONFIG_VERSION = 2;
var ASSIGNMENT_ALGORITHM = "sha1_60_v1";
var HASH_SCALE = 0x1000000000000000;
var MAX_IDENTIFIER_LENGTH = 200;
var MAX_RULES = 100;
var MAX_PREDICATES = 100;
var MIN_VARIANTS = 2;
var MAX_VARIANTS = 20;
var MAX_SEED_LENGTH = 400;
var MAX_OBJECT_DEPTH = 20;
var MAX_JSON_DEPTH = 127;
var MAX_U64 = BigInt("18446744073709551615");
var CONFIG_FIELDS = /* @__PURE__ */ new Set([
	"version",
	"return_type",
	"default_value",
	"rules",
	"aggregation_group_type_index"
]);
var RULE_FIELDS = [
	"id",
	"rule_type",
	"targeting",
	"description",
	"metadata"
];
var ROLLOUT_FIELDS = [
	"rollout_percentage",
	"on_rollout_miss",
	"assignment_algorithm",
	"seed",
	"assign_by"
];
var FIELDS_BY_RULE_TYPE = {
	targeted_release: /* @__PURE__ */ new Set([...RULE_FIELDS, "value"]),
	percentage_rollout: /* @__PURE__ */ new Set([
		...RULE_FIELDS,
		...ROLLOUT_FIELDS,
		"value"
	]),
	experiment: /* @__PURE__ */ new Set([
		...RULE_FIELDS,
		...ROLLOUT_FIELDS,
		"paused",
		"variants",
		"holdout"
	])
};
var VARIANT_FIELDS = /* @__PURE__ */ new Set([
	"key",
	"weight",
	"value"
]);
var HOLDOUT_FIELDS = /* @__PURE__ */ new Set(["seed", "exclusion_percentage"]);
var TARGETING_FIELDS = /* @__PURE__ */ new Set(["properties"]);
var PROPERTY_FIELDS = /* @__PURE__ */ new Set([
	"key",
	"type",
	"value",
	"operator",
	"negation",
	"group_type_index",
	"cohort_name",
	"group_key_names",
	"label"
]);
var UNSUPPORTED_PROPERTY_TYPES = /* @__PURE__ */ new Set([
	"cohort",
	"group",
	"flag"
]);
var EXACT_OPERATORS = /* @__PURE__ */ new Set(["exact", "is_not"]);
var PRESENCE_OPERATORS = /* @__PURE__ */ new Set(["is_set", "is_not_set"]);
var TEXT_OPERATORS = /* @__PURE__ */ new Set([
	"icontains",
	"not_icontains",
	"starts_with",
	"not_starts_with",
	"ends_with",
	"not_ends_with"
]);
var MULTI_TEXT_OPERATORS = /* @__PURE__ */ new Set(["icontains_multi", "not_icontains_multi"]);
var REGEX_OPERATORS = /* @__PURE__ */ new Set(["regex", "not_regex"]);
var NUMBER_OPERATORS = /* @__PURE__ */ new Set([
	"gt",
	"gte",
	"lt",
	"lte"
]);
var SEMVER_COMPARISON_OPERATORS = /* @__PURE__ */ new Set([
	"semver_eq",
	"semver_neq",
	"semver_gt",
	"semver_gte",
	"semver_lt",
	"semver_lte"
]);
var SEMVER_RANGE_OPERATORS = /* @__PURE__ */ new Set([
	"semver_tilde",
	"semver_caret",
	"semver_wildcard"
]);
var DATE_OPERATORS = /* @__PURE__ */ new Set([
	"is_date_exact",
	"is_date_after",
	"is_date_before"
]);
var OPERATORS = /* @__PURE__ */ new Set([
	...EXACT_OPERATORS,
	...PRESENCE_OPERATORS,
	...TEXT_OPERATORS,
	...MULTI_TEXT_OPERATORS,
	...REGEX_OPERATORS,
	...NUMBER_OPERATORS,
	...SEMVER_COMPARISON_OPERATORS,
	...SEMVER_RANGE_OPERATORS,
	...DATE_OPERATORS
]);
var OPERATORS_MATCHING_ABSENCE = /* @__PURE__ */ new Set([
	"is_not",
	"not_icontains",
	"not_starts_with",
	"not_ends_with",
	"not_icontains_multi",
	"not_regex"
]);
var Halt = class extends Error {
	constructor(result) {
		super(result.detail), this.result = result;
	}
};
function unusableContext(detail) {
	return new Halt({
		outcome: "inconclusive",
		reason: "missing_context",
		detail
	});
}
function invalidProperty(detail) {
	return new Halt({
		outcome: "error",
		kind: "invalid_property",
		detail
	});
}
var Rejected = class extends Error {
	constructor(kind, field) {
		super(field), this.kind = kind, this.field = field;
	}
};
var malformed = (field) => new Rejected("malformed", field);
var unsupported = (field) => new Rejected("unsupported", field);
function parseConfigV2(filters) {
	try {
		return readConfig(filters);
	} catch (error) {
		if (error instanceof Rejected) return {
			outcome: "unsupported",
			kind: error.kind,
			field: error.field
		};
		throw error;
	}
}
function isConfigV2Unsupported(config) {
	return "outcome" in config;
}
var hasOwn = (target, field) => Object.prototype.hasOwnProperty.call(target, field);
function readConfig(filters) {
	const document = object(filters, "filters");
	const version = optional(document, "version");
	if (!isNumber(version) || version !== CONFIG_VERSION) throw unsupported("version");
	checkJson(document);
	checkClosed(document, CONFIG_FIELDS, "filters");
	const returnType = string(document, "return_type");
	if (!hasOwn(VALUE_CHECKS, returnType)) throw malformed("return_type");
	if (hasOwn(document, "aggregation_group_type_index")) {
		const group = document.aggregation_group_type_index;
		if (!isNumber(group) || !Number.isInteger(group)) throw malformed("aggregation_group_type_index");
		throw unsupported("aggregation_group_type_index");
	}
	const defaultValue = required(document, "default_value");
	if ((null !== defaultValue || "boolean" === returnType) && !VALUE_CHECKS[returnType](defaultValue)) throw malformed("default_value");
	const rules = array(document, "rules", MAX_RULES).map((rule) => readRule(rule, returnType));
	if (new Set(rules.map((rule) => rule.id)).size !== rules.length) throw malformed("rule.id");
	return {
		defaultValue,
		rules,
		comparesDates: rules.some((rule) => rule.targeting.some((predicate) => DATE_OPERATORS.has(predicate.operator)))
	};
}
function checkJson(document) {
	const pending = [[document, 1]];
	while (pending.length > 0) {
		const [value, depth] = pending.pop();
		if (Array.isArray(value) || isJsonObject(value)) {
			if (depth > MAX_JSON_DEPTH) throw malformed("filters");
			if (Array.isArray(value)) for (let index = 0; index < value.length; index++) pending.push([value[index], depth + 1]);
			else for (const key of Object.keys(value)) {
				if (!isText(key)) throw malformed("filters");
				pending.push([value[key], depth + 1]);
			}
		} else if (!isJsonScalar(value)) throw malformed("filters");
	}
}
function isJsonScalar(value) {
	if (null === value || "boolean" == typeof value) return true;
	if ("string" == typeof value) return isText(value);
	return "number" == typeof value && Number.isFinite(value);
}
function isText(value) {
	for (let index = 0; index < value.length; index++) {
		const unit = value.charCodeAt(index);
		if (unit >= 55296 && unit <= 56319) {
			const next = value.charCodeAt(index + 1);
			if (!(next >= 56320 && next <= 57343)) return false;
			index++;
		} else if (unit >= 56320 && unit <= 57343) return false;
	}
	return true;
}
function isJsonObject(value) {
	if (null === value || "object" != typeof value || Array.isArray(value)) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || null === prototype;
}
var isNumber = (value) => "number" == typeof value && !Number.isNaN(value);
function object(value, field) {
	if (!isJsonObject(value)) throw malformed(field);
	return value;
}
function required(mapping, field) {
	if (!hasOwn(mapping, field)) throw malformed(field);
	return mapping[field];
}
function optional(mapping, field) {
	return hasOwn(mapping, field) ? mapping[field] : void 0;
}
function string(mapping, field) {
	const value = required(mapping, field);
	if ("string" != typeof value) throw malformed(field);
	return value;
}
function array(mapping, field, limit) {
	const value = required(mapping, field);
	if (!Array.isArray(value) || value.length > limit) throw malformed(field);
	return value;
}
function checkClosed(mapping, fields, field) {
	if (Object.keys(mapping).some((key) => !fields.has(key))) throw malformed(field);
}
var isSafeNumber = (value) => isNumber(value) && Math.abs(value) <= Number.MAX_SAFE_INTEGER;
var isObjectValue = (value) => isJsonObject(value) && isNestedValue(value, 1);
function isNestedValue(value, depth) {
	const items = Array.isArray(value) ? value : isJsonObject(value) ? Object.values(value) : void 0;
	if (void 0 !== items) return depth <= MAX_OBJECT_DEPTH && items.every((item) => isNestedValue(item, depth + 1));
	return !isNumber(value) || isSafeNumber(value);
}
var VALUE_CHECKS = {
	boolean: (value) => "boolean" == typeof value,
	string: (value) => "string" == typeof value && "" !== value,
	number: isSafeNumber,
	object: isObjectValue
};
var RULE_ID_PATTERN = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
var VARIANT_KEY_PATTERN = /^[A-Za-z0-9_-]+$/;
function readRule(value, returnType) {
	const rule = object(value, "rule");
	const ruleType = string(rule, "rule_type");
	if (!hasOwn(FIELDS_BY_RULE_TYPE, ruleType)) throw malformed("rule_type");
	checkClosed(rule, FIELDS_BY_RULE_TYPE[ruleType], "rule");
	let id = string(rule, "id");
	if (!RULE_ID_PATTERN.test(id)) throw malformed("rule.id");
	id = id.toLowerCase();
	if (hasOwn(rule, "description") && "string" != typeof rule.description) throw malformed("description");
	if (hasOwn(rule, "metadata") && !isJsonObject(rule.metadata)) throw malformed("metadata");
	const targeting = readTargeting(required(rule, "targeting"));
	if ("targeted_release" === ruleType) return {
		ruleType,
		id,
		targeting,
		value: typedValue(rule, returnType)
	};
	if ("percentage_rollout" === ruleType) {
		const rollout = readRollout(rule);
		return {
			ruleType,
			id,
			targeting,
			value: typedValue(rule, returnType),
			rollout
		};
	}
	const paused = required(rule, "paused");
	if ("boolean" != typeof paused) throw malformed("paused");
	const rollout = readRollout(rule);
	const variants = readVariants(rule, returnType);
	const holdout = hasOwn(rule, "holdout") ? readHoldout(rule.holdout) : void 0;
	return {
		ruleType: "experiment",
		id,
		targeting,
		paused,
		rollout,
		variants,
		holdout
	};
}
function typedValue(mapping, returnType) {
	const value = required(mapping, "value");
	if (!VALUE_CHECKS[returnType](value)) throw malformed("value");
	return value;
}
function readRollout(rule) {
	if (string(rule, "assignment_algorithm") !== ASSIGNMENT_ALGORITHM) throw malformed("assignment_algorithm");
	if (hasOwn(rule, "assign_by") && "person" !== rule.assign_by) throw malformed("assign_by");
	const onRolloutMiss = string(rule, "on_rollout_miss");
	if ("continue" !== onRolloutMiss && "return_default" !== onRolloutMiss) throw malformed("on_rollout_miss");
	return {
		percentage: feature_flags_v2_percentage(rule, "rollout_percentage"),
		returnDefaultOnMiss: "return_default" === onRolloutMiss,
		seed: feature_flags_v2_seed(rule)
	};
}
function feature_flags_v2_percentage(mapping, field) {
	const value = required(mapping, field);
	if (!isNumber(value) || !(value >= 0 && value <= 100) || Number(value.toFixed(2)) !== value) throw malformed(field);
	return value;
}
function feature_flags_v2_seed(mapping) {
	const value = string(mapping, "seed");
	const length = codePointLength(value);
	if (length < 1 || length > MAX_SEED_LENGTH) throw malformed("seed");
	return value;
}
function readVariants(rule, returnType) {
	const items = array(rule, "variants", MAX_VARIANTS);
	if (items.length < MIN_VARIANTS) throw malformed("variants");
	const variants = items.map((item) => readVariant(item, returnType));
	if (new Set(variants.map((variant) => variant.key)).size !== variants.length) throw malformed("variant.key");
	if (1e4 !== variants.reduce((sum, variant) => sum + Math.floor(100 * variant.weight + .5), 0)) throw malformed("variants");
	return variants;
}
function readVariant(value, returnType) {
	const variant = object(value, "variant");
	checkClosed(variant, VARIANT_FIELDS, "variant");
	const key = string(variant, "key");
	if (!VARIANT_KEY_PATTERN.test(key)) throw malformed("variant.key");
	return {
		key,
		weight: feature_flags_v2_percentage(variant, "weight"),
		value: typedValue(variant, returnType)
	};
}
function readHoldout(value) {
	const holdout = object(value, "holdout");
	checkClosed(holdout, HOLDOUT_FIELDS, "holdout");
	return {
		seed: feature_flags_v2_seed(holdout),
		exclusionPercentage: feature_flags_v2_percentage(holdout, "exclusion_percentage")
	};
}
function readTargeting(value) {
	const targeting = object(value, "targeting");
	checkClosed(targeting, TARGETING_FIELDS, "targeting");
	return array(targeting, "properties", MAX_PREDICATES).map(readPredicate);
}
function readPredicate(value) {
	const prop = object(value, "property");
	checkClosed(prop, PROPERTY_FIELDS, "property");
	const propertyType = string(prop, "type");
	if (UNSUPPORTED_PROPERTY_TYPES.has(propertyType)) throw unsupported("property.type");
	if ("person" !== propertyType) throw malformed("property.type");
	const key = string(prop, "key");
	if ("" === key) throw malformed("property.key");
	let operator = optional(prop, "operator") ?? null;
	if (null === operator) operator = "exact";
	else if ("string" != typeof operator || !OPERATORS.has(operator)) throw malformed("property.operator");
	const negation = optional(prop, "negation") ?? null;
	if (null !== negation && "boolean" != typeof negation) throw malformed("property.negation");
	checkUnreadFields(prop);
	const filterValue = optional(prop, "value") ?? null;
	return {
		key,
		operator,
		value: filterValue,
		negation: true === negation,
		operand: readOperand(operator, filterValue)
	};
}
function checkUnreadFields(prop) {
	if ((optional(prop, "group_type_index") ?? null) !== null) throw malformed("property.group_type_index");
	for (const field of ["cohort_name", "label"]) {
		const value = optional(prop, field) ?? null;
		if (null !== value && "string" != typeof value) throw malformed("property.presentation");
	}
	const names = optional(prop, "group_key_names") ?? null;
	if (null !== names && !(isJsonObject(names) && Object.values(names).every((name) => "string" == typeof name))) throw malformed("property.group_key_names");
}
function readOperand(operator, value) {
	if (NUMBER_OPERATORS.has(operator)) {
		if (isNumber(value) || "string" == typeof value && isNumberFilterText(value)) return toNumber(value);
	} else if (SEMVER_COMPARISON_OPERATORS.has(operator) || SEMVER_RANGE_OPERATORS.has(operator)) {
		if ("string" == typeof value) return readSemverFilter(operator, value);
	} else if (DATE_OPERATORS.has(operator)) {
		if ("string" == typeof value) return readDateFilter(value);
	} else if (MULTI_TEXT_OPERATORS.has(operator)) {
		if (Array.isArray(value) && value.every((item) => "string" == typeof item)) return null;
	} else if (REGEX_OPERATORS.has(operator) || TEXT_OPERATORS.has(operator)) {
		if ("string" == typeof value) return null;
	} else if (!EXACT_OPERATORS.has(operator)) return null;
	else if (isStringOrBoolean(value) || Array.isArray(value) && value.length > 0 && value.every(isStringOrBoolean)) return null;
	throw malformed("property.value");
}
var isStringOrBoolean = (value) => "string" == typeof value || "boolean" == typeof value;
function evaluateConfigV2(config, context, options = {}) {
	return evaluateConfigV2WithHash(config, context, feature_flags_v2_drawHash, options);
}
async function evaluateConfigV2WithHash(config, context, draw, { active = true } = {}) {
	if (!active) return {
		outcome: "evaluated",
		value: null,
		reason: "flag_disabled"
	};
	if (isConfigV2Unsupported(config)) return config;
	if (void 0 === context.now && config.comparesDates) context = {
		...context,
		now: /* @__PURE__ */ new Date()
	};
	const draws = new Draws(context.identifier, draw);
	try {
		for (let index = 0; index < config.rules.length; index++) {
			const rule = config.rules[index];
			if (!rule.targeting.every((predicate) => matches(predicate, context))) continue;
			const result = await applyRule(rule, index, config.defaultValue, draws);
			if (void 0 !== result) return result;
		}
	} catch (error) {
		if (error instanceof Halt) return error.result;
		if (error instanceof InconclusiveMatchError) return {
			outcome: "inconclusive",
			reason: error.reason,
			detail: error.message
		};
		throw error;
	}
	return {
		outcome: "evaluated",
		value: config.defaultValue,
		reason: "no_rule_match"
	};
}
async function applyRule(rule, index, defaultValue, draws) {
	const result = (reason, value, variantKey) => ({
		outcome: "evaluated",
		value,
		reason,
		ruleId: rule.id,
		ruleType: rule.ruleType,
		ruleIndex: index,
		...void 0 !== variantKey ? { variantKey } : {}
	});
	if ("targeted_release" === rule.ruleType) return result("targeting_match", rule.value);
	if ("experiment" === rule.ruleType) {
		if (rule.paused) return result("experiment_paused", defaultValue);
		const holdout = rule.holdout;
		if (void 0 !== holdout && await draws.includes("holdout", holdout.seed, holdout.exclusionPercentage)) return result("holdout", defaultValue);
	}
	const rollout = rule.rollout;
	if (await draws.includes("rollout", rollout.seed, rollout.percentage)) {
		if ("percentage_rollout" === rule.ruleType) return result("targeting_match", rule.value);
		const variant = selectVariant(await draws.draw("variant", rollout.seed), rule.variants);
		return result("experiment_split", variant.value, variant.key);
	}
	if (rollout.returnDefaultOnMiss) return result("rollout_miss", defaultValue);
}
async function hash01(prefix, identifier, salt) {
	const digest = await hashSHA1(prefix + identifier + salt);
	return parseInt(digest.slice(0, 15), 16) / HASH_SCALE;
}
function feature_flags_v2_drawHash(use, seed, subject) {
	if ("holdout" === use) return hash01(seed, subject, "");
	return hash01(`${seed}.`, subject, "variant" === use ? "variant" : "");
}
async function inRollout(percentage, draw) {
	return 100 === percentage || await draw() <= percentage / 100;
}
function selectVariant(hash, variants) {
	let boundary = 0;
	for (const variant of variants) {
		boundary += variant.weight / 100;
		if (hash < boundary) return variant;
	}
	return variants[variants.length - 1];
}
function truncateIdentifier(identifier) {
	return codePointLength(identifier) <= MAX_IDENTIFIER_LENGTH ? identifier : Array.from(identifier).slice(0, MAX_IDENTIFIER_LENGTH).join("");
}
function codePointLength(value) {
	let length = 0;
	for (const _ of value) length++;
	return length;
}
var Draws = class {
	constructor(identifier, drawHash) {
		this.identifier = identifier;
		this.drawHash = drawHash;
		this.subject = truncateIdentifier(identifier);
	}
	async draw(use, seed) {
		const key = `${use}\0${seed}`;
		let hash = this.hashes?.get(key);
		if (void 0 === hash) {
			if (!isText(this.identifier)) throw unusableContext("The identifier is not valid Unicode, so it cannot be hashed");
			hash = await this.drawHash(use, seed, this.subject);
			this.hashes ??= /* @__PURE__ */ new Map();
			this.hashes.set(key, hash);
		}
		return hash;
	}
	async includes(use, seed, percentage) {
		return "" !== this.subject && await inRollout(percentage, () => this.draw(use, seed));
	}
};
function matches(predicate, context) {
	const properties = context.properties;
	const knownAbsent = context.knownAbsentKeys?.has(predicate.key) === true;
	if (null == properties && !knownAbsent) throw unusableContext("No person properties were passed");
	const present = !knownAbsent && hasOwn(properties, predicate.key) && isKeptByJson(properties[predicate.key]);
	if (!present && !knownAbsent && !context.propertiesComplete) throw unusableContext(`The person property '${predicate.key}' was not passed`);
	if (REGEX_OPERATORS.has(predicate.operator) && !isValidPattern(predicate.value)) throw new Halt({
		outcome: "error",
		kind: "invalid_regex",
		detail: `The pattern for '${predicate.key}' is not valid`
	});
	return matchOperator(predicate, present, present ? properties[predicate.key] : void 0, context) !== predicate.negation;
}
function isKeptByJson(value) {
	return void 0 !== value && "function" != typeof value && "symbol" != typeof value;
}
function matchOperator(predicate, present, value, context) {
	const operator = predicate.operator;
	if (PRESENCE_OPERATORS.has(operator)) return "is_set" === operator ? present : !present;
	if (!present) return OPERATORS_MATCHING_ABSENCE.has(operator);
	if (EXACT_OPERATORS.has(operator)) {
		const matched = matchExact(predicate.value, value, context.explicitExactMatching);
		return "exact" === operator ? matched : !matched;
	}
	if (TEXT_OPERATORS.has(operator)) return matchText(operator, predicate.value, value);
	if (MULTI_TEXT_OPERATORS.has(operator)) return matchAnySubstring(predicate, value);
	if (REGEX_OPERATORS.has(operator)) {
		const found = matchPattern(predicate.value, jsonText(value));
		return "regex" === operator ? found : !found;
	}
	if (NUMBER_OPERATORS.has(operator)) return matchNumber(predicate, value);
	if (DATE_OPERATORS.has(operator)) return matchDate(predicate, value, context);
	return matchSemver(predicate, value);
}
function matchExact(filterValue, value, explicitExactMatching) {
	const valueText = jsonText(value).toLowerCase();
	if (!explicitExactMatching && isTruthyOrFalsy(filterValue)) return isTruthy(filterValue) === isTruthy(value);
	if (Array.isArray(filterValue)) return filterValue.map((candidate) => String(candidate).toLowerCase()).includes(valueText);
	return String(filterValue).toLowerCase() === valueText;
}
function isTruthyOrFalsy(value) {
	if ("boolean" == typeof value) return true;
	if ("string" == typeof value) {
		const lower = value.toLowerCase();
		return "true" === lower || "false" === lower;
	}
	return Array.isArray(value) && value.every(isTruthyOrFalsy);
}
function isTruthy(value) {
	if ("boolean" == typeof value) return value;
	if ("string" == typeof value) return "true" === value.toLowerCase();
	return Array.isArray(value) && value.every(isTruthy);
}
function matchText(operator, filterValue, value) {
	const valueText = asciiLower(jsonText(value));
	const filterText = asciiLower(filterValue);
	let matched;
	matched = "icontains" === operator || "not_icontains" === operator ? valueText.includes(filterText) : "starts_with" === operator || "not_starts_with" === operator ? valueText.startsWith(filterText) : valueText.endsWith(filterText);
	return operator.startsWith("not_") ? !matched : matched;
}
function matchAnySubstring(predicate, value) {
	const valueText = asciiLower(jsonText(value));
	let found = false;
	for (const item of predicate.value) if (valueText.includes(asciiLower(item))) {
		found = true;
		break;
	}
	return "icontains_multi" === predicate.operator ? found : !found;
}
function asciiLower(value) {
	return value.replace(/[A-Z]/g, (character) => character.toLowerCase());
}
function isValidPattern(pattern) {
	if ("" === pattern) return true;
	matchPattern(pattern, "");
	try {
		new RegExp(pattern);
		return true;
	} catch (error) {
		if (error instanceof SyntaxError) return false;
		throw new InconclusiveMatchError("Regex compilation requires server evaluation", "unsupported_definition");
	}
}
function matchPattern(pattern, text) {
	return matchFeatureFlagProperty({
		key: "value",
		value: pattern,
		operator: "regex"
	}, { value: text });
}
function matchNumber(predicate, value) {
	const number = toNumber(value);
	if (null === number) throw invalidProperty(`The person property '${predicate.key}' is not a number`);
	const operand = predicate.operand;
	switch (predicate.operator) {
		case "gt": return number > operand;
		case "gte": return number >= operand;
		case "lt": return number < operand;
		default: return number <= operand;
	}
}
var NUMBER_PATTERN = /^[+-]?(?:inf|infinity|nan|(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:e[+-]?[0-9]+)?)$/i;
function parseNumberText(text) {
	const unsigned = text.replace(/^[+-]/, "").toLowerCase();
	if ("nan" === unsigned) return NaN;
	if ("inf" === unsigned || "infinity" === unsigned) return text.startsWith("-") ? -1 / 0 : 1 / 0;
	return Number(text);
}
var NUMBER_FILTER_PATTERN = /^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;
function isNumberFilterText(text) {
	return NUMBER_FILTER_PATTERN.test(text) && Number.isFinite(Number(text));
}
function toNumber(value) {
	if ("string" == typeof value) return NUMBER_PATTERN.test(value) ? parseNumberText(value) : null;
	if ("number" != typeof value) {
		if (null === value || "boolean" == typeof value || Array.isArray(value) || isJsonObject(value)) return null;
		throw unusableContext(`A property value of type ${describeType(value)} is not a JSON value`);
	}
	if (!Number.isFinite(value)) throw unusableContext("A property value is not a finite number");
	return value;
}
function describeType(value) {
	if ("object" != typeof value || null === value) return typeof value;
	return Object.getPrototypeOf(value)?.constructor?.name ?? "object";
}
function jsonText(value) {
	if ("string" == typeof value) {
		if (!isText(value)) throw new InconclusiveMatchError("A string with a lone surrogate is not JSON text", "missing_context");
		return value;
	}
	return jsonValueText(value, 1);
}
function jsonValueText(value, depth) {
	if ((Array.isArray(value) || isJsonObject(value)) && depth > MAX_JSON_DEPTH) throw new InconclusiveMatchError("A value is nested too deeply to compare", "missing_context");
	if (null === value) return "null";
	if ("boolean" == typeof value) return value ? "true" : "false";
	if ("string" == typeof value) {
		if (!isText(value)) throw new InconclusiveMatchError("A string with a lone surrogate is not JSON text", "missing_context");
		return JSON.stringify(value);
	}
	if ("number" == typeof value) return numberText(value);
	if (Array.isArray(value)) {
		const items = [];
		for (let index = 0; index < value.length; index++) items.push(jsonValueText(value[index], depth + 1));
		return `[${items.join(",")}]`;
	}
	if (isJsonObject(value)) return `{${Object.keys(value).sort(compareCodePoints).map((key) => `${jsonValueText(key, depth + 1)}:${jsonValueText(value[key], depth + 1)}`).join(",")}}`;
	throw new InconclusiveMatchError(`A property value of type ${describeType(value)} is not a JSON value`, "missing_context");
}
function numberText(value) {
	if (!Number.isFinite(value)) throw new InconclusiveMatchError("A number that is not finite is not JSON text", "missing_context");
	if (Number.isInteger(value)) {
		if (Math.abs(value) > Number.MAX_SAFE_INTEGER) throw new InconclusiveMatchError(`The JSON text of ${value} may be an integer or a decimal, which the flags service compares differently`, "missing_context");
		return String(value);
	}
	return floatText(value);
}
function floatText(value) {
	const [mantissa, exponentText] = Math.abs(value).toExponential().split("e");
	const digits = mantissa.replace(".", "");
	const point = Number(exponentText) + 1;
	let text;
	if (point > 0 && point <= 16) text = digits.length <= point ? `${digits}${"0".repeat(point - digits.length)}.0` : `${digits.slice(0, point)}.${digits.slice(point)}`;
	else if (point > -5 && point <= 0) text = `0.${"0".repeat(-point)}${digits}`;
	else {
		const fraction = digits.length > 1 ? `.${digits.slice(1)}` : "";
		const exponent = point - 1;
		text = `${digits[0]}${fraction}e${exponent >= 0 ? "+" : ""}${exponent}`;
	}
	return value < 0 ? `-${text}` : text;
}
function compareCodePoints(left, right) {
	const leftPoints = Array.from(left);
	const rightPoints = Array.from(right);
	for (let index = 0; index < Math.min(leftPoints.length, rightPoints.length); index++) {
		const difference = leftPoints[index].codePointAt(0) - rightPoints[index].codePointAt(0);
		if (0 !== difference) return difference;
	}
	return leftPoints.length - rightPoints.length;
}
var WHITESPACE = new Set([
	9,
	10,
	11,
	12,
	13,
	32,
	133,
	160,
	5760,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8199,
	8200,
	8201,
	8202,
	8232,
	8233,
	8239,
	8287,
	12288
].map((code) => String.fromCharCode(code)));
var INTEGER = "(?:0|[1-9][0-9]*)";
var PRE_RELEASE_PART = `(?:${INTEGER}|[0-9]*[A-Za-z-][0-9A-Za-z-]*)`;
var PRE_RELEASE = `${PRE_RELEASE_PART}(?:\\.${PRE_RELEASE_PART})*`;
var BUILD = "[0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*";
var VERSION_PATTERN = new RegExp(`^(${INTEGER})\\.(${INTEGER})\\.(${INTEGER})(?:-(${PRE_RELEASE}))?(?:\\+(${BUILD}))?$`);
var REQUIREMENT_PATTERN = new RegExp(`^(?<major>${INTEGER})(?:(?<anyMinor>\\.[xX*](?:\\.[xX*])?)|\\.(?<minor>${INTEGER})(?:(?<anyPatch>\\.[xX*])|\\.(?<patch>${INTEGER})(?:-(?<pre>${PRE_RELEASE}))?(?:\\+${BUILD})?)?)?$`);
var UNSIGNED_INTEGER_PATTERN = /^\+?([0-9]+)$/;
function compareKeys(left, right) {
	for (let index = 0; index < Math.min(left.length, right.length); index++) {
		const a = left[index];
		const b = right[index];
		const difference = Array.isArray(a) && Array.isArray(b) ? compareKeys(a, b) : a < b ? -1 : a > b ? 1 : 0;
		if (0 !== difference) return difference;
	}
	return left.length - right.length;
}
function isU64(digits) {
	const significant = digits.replace(/^0+/, "");
	return significant.length <= 20 && BigInt(significant || "0") <= MAX_U64;
}
function stripWhitespace(text) {
	let start = 0;
	let end = text.length;
	while (start < end && WHITESPACE.has(text[start])) start++;
	while (end > start && WHITESPACE.has(text[end - 1])) end--;
	return text.slice(start, end);
}
function parseVersion(text) {
	const match = VERSION_PATTERN.exec(canonicalVersion(trimVersion(text)));
	if (null === match || ![
		match[1],
		match[2],
		match[3]
	].every(isU64)) return null;
	return {
		major: BigInt(match[1]),
		minor: BigInt(match[2]),
		patch: BigInt(match[3]),
		pre: match[4] ?? "",
		build: match[5] ?? ""
	};
}
function trimVersion(text) {
	return stripWhitespace(text.startsWith("v") ? text.slice(1) : text);
}
function canonicalVersion(version) {
	const suffix = version.search(/[-+]/);
	const core = -1 === suffix ? version : version.slice(0, suffix);
	const parts = core.split(".").map(stripLeadingZeros);
	while (parts.length < 3) parts.push("0");
	return parts.join(".") + version.slice(core.length);
}
function stripLeadingZeros(part) {
	if (!/^[0-9]+$/.test(part)) return part;
	return part.replace(/^0+/, "") || "0";
}
function preReleaseKey(pre) {
	if ("" === pre) return [1];
	return [0, pre.split(".").map((part) => /^[0-9]+$/.test(part) ? [
		0,
		part.length,
		part
	] : [1, part])];
}
function buildKey(build) {
	return build.split(".").map((part) => {
		if ("" === part || /^[0-9]+$/.test(part)) {
			const digits = part.replace(/^0+/, "");
			return [
				0,
				digits.length,
				digits,
				part.length
			];
		}
		return [1, part];
	});
}
function versionKey(version) {
	return [
		version.major,
		version.minor,
		version.patch,
		preReleaseKey(version.pre),
		buildKey(version.build)
	];
}
function readSemverFilter(operator, text) {
	const admitted = "semver_wildcard" === operator ? trimWildcards(text) : text;
	const parsed = parseVersion(admitted);
	const numbers = admitted.split("-")[0].split(".").slice(0, 3);
	if (null === parsed || !numbers.every(isPlainNumber)) throw malformed("property.value");
	if (SEMVER_COMPARISON_OPERATORS.has(operator)) return {
		kind: "version",
		key: versionKey(parsed)
	};
	const version = trimVersion(text);
	if ("semver_wildcard" === operator) return parseRequirement(version.split(".").map(stripLeadingZeros).join(".").replace(/\*/g, "x"), null);
	return parseRequirement(canonicalVersion(version), "semver_tilde" === operator ? "tilde" : "caret");
}
function trimWildcards(text) {
	let end = text.length;
	while (end > 0 && ("." === text[end - 1] || "*" === text[end - 1])) end--;
	return text.slice(0, end);
}
function isPlainNumber(text) {
	const number = UNSIGNED_INTEGER_PATTERN.exec(stripWhitespace(text));
	return null !== number && isU64(number[1]);
}
function parseRequirement(text, kind) {
	const groups = REQUIREMENT_PATTERN.exec(text)?.groups;
	if (void 0 === groups) return null;
	const { major, minor, patch } = groups;
	if (![
		major,
		minor,
		patch
	].every((number) => !number || isU64(number))) return null;
	return {
		kind: kind ?? (groups.anyMinor || groups.anyPatch ? "wildcard" : "caret"),
		major: BigInt(major),
		minor: minor ? BigInt(minor) : null,
		patch: patch ? BigInt(patch) : null,
		pre: groups.pre ?? ""
	};
}
function matchSemver(predicate, value) {
	const version = parseVersion(jsonText(value));
	if (null === version) return false;
	const operand = predicate.operand;
	if (null !== operand && "version" === operand.kind) {
		const order = compareKeys(versionKey(version), operand.key);
		switch (predicate.operator) {
			case "semver_eq": return 0 === order;
			case "semver_neq": return 0 !== order;
			case "semver_gt": return order > 0;
			case "semver_gte": return order >= 0;
			case "semver_lt": return order < 0;
			default: return order <= 0;
		}
	}
	if (null === operand) throw invalidProperty(`The filter value for '${predicate.key}' is not a version range`);
	return satisfies(version, operand);
}
function satisfies(version, requirement) {
	if (!inRange(version, requirement)) return false;
	return "" === version.pre || "" !== requirement.pre && version.major === requirement.major && version.minor === requirement.minor && version.patch === requirement.patch;
}
function inRange(version, requirement) {
	const { kind, major, minor, patch, pre } = requirement;
	if (version.major !== major) return false;
	if ("wildcard" === kind) return (null === minor || minor === version.minor) && (null === patch || patch === version.patch) && version.pre === pre;
	const reached = compareKeys(preReleaseKey(version.pre), preReleaseKey(pre)) >= 0;
	if ("tilde" === kind) {
		if (null !== minor && version.minor !== minor) return false;
		if (null !== patch && version.patch !== patch) return version.patch > patch;
		return reached;
	}
	if (null === minor) return true;
	if (null === patch) return major > BigInt(0) ? version.minor >= minor : version.minor === minor;
	if (major > BigInt(0)) {
		if (version.minor !== minor) return version.minor > minor;
		if (version.patch !== patch) return version.patch > patch;
	} else if (minor > BigInt(0)) {
		if (version.minor !== minor) return false;
		if (version.patch !== patch) return version.patch > patch;
	} else if (version.minor !== minor || version.patch !== patch) return false;
	return reached;
}
var MIN_EPOCH_SECONDS = -62135596800;
var MAX_EPOCH_SECONDS = 253402300799;
var SECONDS_PER_DAY = 86400;
var RELATIVE_DATE_PATTERN = /^-?([0-9]+)([hdwmy])$/;
var HOURS_PER_INTERVAL = {
	h: 1,
	d: 24,
	w: 168
};
var DATE_PATTERN = /^(?<year>[0-9]{4})-(?<month>[0-9]{2})-(?<day>[0-9]{2})(?:(?<separator>[T ])(?<hour>[0-9]{2}):(?<minute>[0-9]{2})(?::(?<second>[0-9]{2})(?:\.(?<fraction>[0-9]{1,9}))?)?(?<offset>Z|[+-][0-9]{2}:[0-9]{2})?)?$/;
function parseDate(text) {
	const relative = RELATIVE_DATE_PATTERN.exec(text);
	if (null !== relative) {
		const digits = relative[1].replace(/^0+/, "");
		if (digits.length > 4) return null;
		return {
			kind: "relative",
			number: Number(digits || "0"),
			interval: relative[2]
		};
	}
	const groups = DATE_PATTERN.exec(text)?.groups;
	if (void 0 === groups) return null;
	const offset = parseOffset(groups.offset);
	if (void 0 !== groups.offset && (null === offset || "T" !== groups.separator || void 0 === groups.second)) return null;
	const wallClock = {
		year: Number(groups.year),
		month: Number(groups.month),
		day: Number(groups.day),
		hour: Number(groups.hour ?? 0),
		minute: Number(groups.minute ?? 0),
		second: Number(groups.second ?? 0)
	};
	if (!isValidWallClock(wallClock)) return null;
	const fraction = groups.fraction ?? "";
	return {
		kind: "absolute",
		wallClock,
		nanoseconds: Number(fraction.padEnd(9, "0")),
		offset
	};
}
function parseOffset(text) {
	if (void 0 === text) return null;
	if ("Z" === text) return 0;
	const hours = Number(text.slice(1, 3));
	const minutes = Number(text.slice(4, 6));
	if (hours > 23 || minutes > 59) return null;
	const seconds = 3600 * hours + 60 * minutes;
	return "-" === text[0] ? -seconds : seconds;
}
function isValidWallClock({ year, month, day, hour, minute, second }) {
	return year >= 1 && year <= 9999 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month) && hour <= 23 && minute <= 59 && second <= 59;
}
function daysInMonth(year, month) {
	if (2 === month) return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ? 29 : 28;
	return [
		4,
		6,
		9,
		11
	].includes(month) ? 30 : 31;
}
function readDateFilter(text) {
	const date = parseDate(text);
	if (null === date || "absolute" === date.kind && null === date.offset && text.includes("T")) throw unsupported("property.value");
	return date;
}
function matchDate(predicate, value, context) {
	const subject = propertyInstant(value, context);
	if (null === subject) return false;
	const target = resolveDate(predicate.operand, context);
	if (null === target) return false;
	const order = subject[0] !== target[0] ? subject[0] - target[0] : subject[1] - target[1];
	switch (predicate.operator) {
		case "is_date_exact": return 0 === order;
		case "is_date_after": return order > 0;
		default: return order < 0;
	}
}
function propertyInstant(value, context) {
	if (null === value || "boolean" == typeof value || Array.isArray(value) || isJsonObject(value)) return null;
	if ("number" == typeof value) return epochInstant(value);
	if ("string" != typeof value) throw unusableContext(`A property value of type ${describeType(value)} is not a JSON value`);
	if (NUMBER_PATTERN.test(value)) return epochInstant(parseNumberText(value));
	const date = parseDate(value);
	if (null !== date) return resolveDate(date, context);
	if (!/[0-9]/.test(value)) return null;
	throw unusableContext("The date property is in a form that needs the flags service to read");
}
function epochInstant(value) {
	if (!Number.isFinite(value)) throw unusableContext("A date property is not a finite number");
	const seconds = Math.floor(value);
	const nanoseconds = Math.max(0, roundHalfUp(value % 1 * 1e9));
	if (seconds < MIN_EPOCH_SECONDS || seconds > MAX_EPOCH_SECONDS || nanoseconds >= 1e9) throw unusableContext("A date property is outside the supported range");
	return [seconds, nanoseconds];
}
function roundHalfUp(value) {
	const whole = Math.floor(value);
	return value - whole >= .5 ? whole + 1 : whole;
}
function resolveDate(date, context) {
	if ("relative" === date.kind) {
		const [wallClock, milliseconds] = relativeWallClock(date, context);
		return localInstant(wallClock, 1e6 * milliseconds, context);
	}
	if (null === date.offset) return localInstant(date.wallClock, date.nanoseconds, context);
	return [wallClockSeconds(date.wallClock) - date.offset, date.nanoseconds];
}
function timeZoneOf(context) {
	if (void 0 === context.timeZone) throw unusableContext("The project's timezone is not known");
	return context.timeZone;
}
function relativeWallClock(date, context) {
	const nowMilliseconds = (context.now ?? /* @__PURE__ */ new Date()).getTime();
	if (!Number.isFinite(nowMilliseconds)) throw unusableContext("The current time is not a valid date");
	const milliseconds = (nowMilliseconds % 1e3 + 1e3) % 1e3;
	const nowSeconds = (nowMilliseconds - milliseconds) / 1e3;
	const local = fromWallClockSeconds(nowSeconds + offsetAt(nowSeconds, timeZoneOf(context)));
	let moved;
	if ("m" === date.interval) moved = subtractMonths(local, date.number);
	else if ("y" === date.interval) moved = subtractYears(local, date.number);
	else {
		const hours = date.number * HOURS_PER_INTERVAL[date.interval];
		moved = fromWallClockSeconds(wallClockSeconds(local) - 3600 * hours);
		if (moved.year < 1 || moved.year > 9999) moved = null;
	}
	if (null === moved) throw unusableContext("A relative date is outside the supported range");
	return [moved, milliseconds];
}
function subtractMonths(wallClock, months) {
	const currentIndex = 12 * wallClock.year + wallClock.month - 1;
	const monthIndex = currentIndex - months;
	const year = Math.floor(monthIndex / 12);
	const month = monthIndex % 12 + 1;
	if (year < 1 || year > 9999) return null;
	let day = wallClock.day;
	for (let index = currentIndex - 1; index >= monthIndex; index--) {
		if (day <= 28) break;
		day = Math.min(day, daysInMonth(Math.floor(index / 12), index % 12 + 1));
	}
	return {
		...wallClock,
		year,
		month,
		day
	};
}
function subtractYears(wallClock, years) {
	const year = wallClock.year - years;
	if (year < 1 || year > 9999) return null;
	const day = years > 0 && 2 === wallClock.month && 29 === wallClock.day ? 28 : wallClock.day;
	return {
		...wallClock,
		year,
		day
	};
}
function localInstant(wallClock, nanoseconds, context) {
	const timeZone = timeZoneOf(context);
	const local = wallClockSeconds(wallClock);
	const candidates = [offsetAt(local - SECONDS_PER_DAY, timeZone), offsetAt(local + SECONDS_PER_DAY, timeZone)].map((offset) => local - offset).filter((instant) => instant + offsetAt(instant, timeZone) === local);
	if (0 === candidates.length) return null;
	return [Math.min(...candidates), nanoseconds];
}
function wallClockSeconds({ year, month, day, hour, minute, second }) {
	return daysFromCivil(year, month, day) * SECONDS_PER_DAY + 3600 * hour + 60 * minute + second;
}
function fromWallClockSeconds(seconds) {
	const days = Math.floor(seconds / SECONDS_PER_DAY);
	const rest = seconds - days * SECONDS_PER_DAY;
	const [year, month, day] = civilFromDays(days);
	return {
		year,
		month,
		day,
		hour: Math.floor(rest / 3600),
		minute: Math.floor(rest % 3600 / 60),
		second: rest % 60
	};
}
function daysFromCivil(year, month, day) {
	const y = month <= 2 ? year - 1 : year;
	const era = Math.floor(y / 400);
	const yearOfEra = y - 400 * era;
	const dayOfYear = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1;
	const dayOfEra = 365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + dayOfYear;
	return 146097 * era + dayOfEra - 719468;
}
function civilFromDays(days) {
	const z = days + 719468;
	const era = Math.floor(z / 146097);
	const dayOfEra = z - 146097 * era;
	const yearOfEra = Math.floor((dayOfEra - Math.floor(dayOfEra / 1460) + Math.floor(dayOfEra / 36524) - Math.floor(dayOfEra / 146096)) / 365);
	const dayOfYear = dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100));
	const monthIndex = Math.floor((5 * dayOfYear + 2) / 153);
	const day = dayOfYear - Math.floor((153 * monthIndex + 2) / 5) + 1;
	const month = monthIndex < 10 ? monthIndex + 3 : monthIndex - 9;
	return [
		yearOfEra + 400 * era + (month <= 2 ? 1 : 0),
		month,
		day
	];
}
var timeZoneFormats = /* @__PURE__ */ new Map();
function timeZoneFormat(timeZone) {
	let format = timeZoneFormats.get(timeZone);
	if (void 0 === format) {
		try {
			format = new Intl.DateTimeFormat("en-US", {
				timeZone,
				calendar: "gregory",
				era: "short",
				year: "numeric",
				month: "numeric",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
				second: "numeric",
				hourCycle: "h23"
			});
		} catch {
			return;
		}
		timeZoneFormats.set(timeZone, format);
	}
	return format;
}
function knownTimeZone(value) {
	return "string" == typeof value && ("UTC" === value || void 0 !== timeZoneFormat(value)) ? value : void 0;
}
function offsetAt(seconds, timeZone) {
	if ("UTC" === timeZone) return 0;
	const format = timeZoneFormat(timeZone);
	if (void 0 === format) throw unusableContext(`The timezone '${timeZone}' is not known`);
	const parts = {};
	for (const part of format.formatToParts(/* @__PURE__ */ new Date(1e3 * seconds))) parts[part.type] = part.value;
	return wallClockSeconds({
		year: "BC" === parts.era || "B" === parts.era ? 1 - Number(parts.year) : Number(parts.year),
		month: Number(parts.month),
		day: Number(parts.day),
		hour: Number(parts.hour),
		minute: Number(parts.minute),
		second: Number(parts.second)
	}) - seconds;
}
var EXPLICIT_ZONE = /\d:\d{2}(?::\d{2}(?:\.\d+)?)?\s*(?:[AP]M\s*)?(?:Z|[+-]\d{2}(?::?\d{2})?|(?:UTC?|GMT|[ECMP][SD]T)(?:[+-]\d{1,2}(?::?\d{2})?)?)\s*$/i;
function hasExplicitZone(text) {
	const comment = text.indexOf("(");
	return EXPLICIT_ZONE.test(-1 === comment ? text : text.slice(0, comment));
}
function dateInTimeZone(text, timeZone, relative) {
	const date = parseDate(text.replace(/^([0-9]{4}-[0-9]{2}-[0-9]{2}[T ][0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{9})[0-9]+/, "$1"));
	if (null === date || "relative" === date.kind && !relative) return Number.isNaN(Date.parse(text)) || hasExplicitZone(text) ? void 0 : null;
	if ("absolute" === date.kind && null !== date.offset) return;
	let instant;
	try {
		instant = resolveDate(date, { timeZone });
	} catch (error) {
		if (error instanceof Halt) return null;
		throw error;
	}
	return null === instant ? null : new Date(1e3 * instant[0] + Math.floor(instant[1] / 1e6));
}
var LOCAL_REASON_DESCRIPTION = "Evaluated locally";
function isConfigVersion1(flag) {
	const filters = isJsonObject(flag) ? flag.filters : void 0;
	if (!isJsonObject(filters) || void 0 === filters.version) return true;
	return 1 === filters.version;
}
function parseConfigV2Definitions(flags) {
	const parsed = /* @__PURE__ */ new Map();
	for (const flag of flags) if (!isConfigVersion1(flag)) parsed.set(flag.key, {
		definition: flag,
		config: parseConfigV2(flag.filters)
	});
	return parsed;
}
function configFor(flag, parsed) {
	const entry = parsed.get(flag.key);
	return void 0 !== entry && entry.definition === flag ? entry.config : parseConfigV2(flag.filters);
}
function configVersionOf(flag) {
	const filters = flag.filters;
	return isJsonObject(filters) ? filters.version : void 0;
}
function configV2UnresolvedReason(flag, parsed) {
	if (configVersionOf(flag) !== CONFIG_VERSION) return "unsupported_definition";
	return flag.active && isConfigV2Unsupported(configFor(flag, parsed)) ? "unsupported_definition" : void 0;
}
function configV2HasPayloads(flag) {
	const filters = flag.filters;
	return isJsonObject(filters) && ("number" === filters.return_type || "object" === filters.return_type);
}
async function evaluateConfigV2Definition(flag, parsed, context) {
	const version = configVersionOf(flag);
	if (version !== CONFIG_VERSION) throw new InconclusiveMatchError(`Config version ${JSON.stringify(version)} is not supported`, "unsupported_definition");
	let outcome = await evaluateConfigV2(configFor(flag, parsed), {
		identifier: String(context.distinctId),
		properties: context.properties,
		propertiesComplete: false,
		knownAbsentKeys: context.knownAbsentKeys,
		explicitExactMatching: 2 === context.propertyMatchingVersion,
		timeZone: context.timeZone
	}, { active: Boolean(flag.active) });
	if ("evaluated" === outcome.outcome) {
		const result = localResult(flag, outcome);
		if (!result.record.failed) return result;
		outcome = {
			outcome: "unsupported",
			kind: "malformed",
			field: result.record.unreadableField ?? "record"
		};
	}
	throw new InconclusiveMatchError(describe(outcome), reasonOf(outcome));
}
function localResult(flag, outcome) {
	const definition = flag;
	const metadata = {
		config_version: CONFIG_VERSION,
		description: null
	};
	if (Number.isInteger(definition.id)) metadata.id = definition.id;
	if (Number.isInteger(definition.version)) metadata.version = definition.version;
	if ("boolean" == typeof definition.has_experiment) metadata.has_experiment = definition.has_experiment;
	if (void 0 !== outcome.ruleType) {
		metadata.rule_type = outcome.ruleType;
		metadata.rule_id = outcome.ruleId;
	}
	if (void 0 !== outcome.variantKey) metadata.variant_key = outcome.variantKey;
	const raw = {
		key: flag.key,
		value: null === outcome.value ? null : JSON.parse(JSON.stringify(outcome.value)),
		reason: {
			code: outcome.reason,
			condition_index: outcome.ruleIndex ?? null,
			description: LOCAL_REASON_DESCRIPTION
		},
		metadata
	};
	const { body } = readFlagRecords({ flags: { [flag.key]: raw } });
	const detail = body.flags[flag.key];
	const record = parsedFlagRecordOf(detail);
	const rendered = detail.metadata?.payload;
	return {
		detail,
		record,
		value: detail.variant ?? detail.enabled,
		payload: null == rendered ? null : JSON.parse(rendered)
	};
}
function reasonOf(outcome) {
	if ("inconclusive" === outcome.outcome) return outcome.reason;
	if ("error" === outcome.outcome && "invalid_property" === outcome.kind) return "missing_context";
	return "unsupported_definition";
}
function describe(outcome) {
	if ("unsupported" === outcome.outcome) return `The config version 2 document is ${outcome.kind} at '${outcome.field}'`;
	return outcome.detail;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/feature-flags/feature-flags.mjs
var CONFIG_V2_FLAGS_CACHE_FIELD = "flags_v2";
function definitionsOf(flagData) {
	const configV2Flags = flagData[CONFIG_V2_FLAGS_CACHE_FIELD];
	return Array.isArray(configV2Flags) ? [...flagData.flags, ...configV2Flags] : flagData.flags;
}
function malformedCacheDataReason(flagData) {
	if (!isPlainObject$1(flagData)) return "cache data is not an object";
	const hasFlagsWithKeys = (flags) => Array.isArray(flags) && flags.every((flag) => isPlainObject$1(flag) && "string" == typeof flag.key && flag.key.trim().length > 0);
	if (!hasFlagsWithKeys(flagData.flags)) return "`flags` is not an array of flags with a non-blank string `key`";
	const configV2Flags = flagData[CONFIG_V2_FLAGS_CACHE_FIELD];
	if (Array.isArray(configV2Flags) && !hasFlagsWithKeys(configV2Flags)) return `\`${CONFIG_V2_FLAGS_CACHE_FIELD}\` is not an array of flags with a non-blank string \`key\``;
	for (const field of [
		"group_type_mapping",
		"groupTypeMapping",
		"cohorts"
	]) if (null != flagData[field] && !isPlainObject$1(flagData[field])) return `\`${field}\` is not an object`;
}
function definitionsFingerprint(flagData) {
	return JSON.stringify({
		flags: definitionsOf(flagData),
		group_type_mapping: flagData.group_type_mapping ?? flagData.groupTypeMapping ?? {},
		cohorts: flagData.cohorts ?? {},
		property_matching_version: flagData.property_matching_version ?? flagData.propertyMatchingVersion,
		minimal_flag_called_events: (flagData.minimal_flag_called_events ?? flagData.minimalFlagCalledEvents) === true,
		minimal_flag_called_events_keep: minimalFlagCalledEventsKeepOf(flagData.minimal_flag_called_events_keep),
		timezone: flagData.timezone
	}, (_key, value) => null === value || "object" != typeof value || Array.isArray(value) ? value : Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)));
}
var SIXTY_SECONDS = 6e4;
var FAILED_FIRST_LOAD_RETRY_BACKOFF = 5e3;
var CACHE_PROVIDER_CALL_TIMEOUT_MS = 1e4;
function describeError(err) {
	try {
		return String(err);
	} catch {
		return Object.prototype.toString.call(err);
	}
}
var CacheProviderCallError = class extends Error {};
function normalizeEvaluationRuntime(value) {
	return "client" === value || "server" === value ? value : "all";
}
function evaluationRuntimesMatch(a, b) {
	return a === b || "all" === a || "all" === b;
}
var ClientError = class ClientError extends Error {
	constructor(message) {
		super();
		Error.captureStackTrace(this, this.constructor);
		this.name = "ClientError";
		this.message = message;
		Object.setPrototypeOf(this, ClientError.prototype);
	}
};
function setCustomErrorPrototype(error, constructor) {
	error.name = constructor.name;
	Error.captureStackTrace(error, constructor);
	Object.setPrototypeOf(error, constructor.prototype);
}
var RequiresServerEvaluation = class RequiresServerEvaluation extends Error {
	constructor(message, reason = "unsupported_definition") {
		super(message), this.reason = reason;
		setCustomErrorPrototype(this, RequiresServerEvaluation);
	}
};
var UNRESOLVED_REASON_PRECEDENCE = [
	"experience_continuity",
	"unsupported_definition",
	"unresolved_dependency",
	"missing_context"
];
function pickUnresolvedReason(current, next) {
	if (void 0 === current) return next;
	return UNRESOLVED_REASON_PRECEDENCE.indexOf(next) < UNRESOLVED_REASON_PRECEDENCE.indexOf(current) ? next : current;
}
function preserveRegexUncertainty(error, original) {
	if (original instanceof InconclusiveMatchError && Symbol.for("posthog.requiresServerRegexEvaluation") in original) Object.defineProperty(error, Symbol.for("posthog.requiresServerRegexEvaluation"), { value: true });
	return error;
}
var FeatureFlagsPoller = class {
	constructor({ pollingInterval, personalApiKey, projectApiKey, timeout, host, customHeaders, ...options }) {
		this.debugMode = false;
		this.shouldBeginExponentialBackoff = false;
		this.backOffCount = 0;
		this.loadWaitsForExchange = true;
		this.pendingCacheProviderCallAbandoned = false;
		this.cacheProviderShutdownCalled = false;
		this.cacheProviderShutDown = false;
		this.pollerStopped = false;
		this.pollerStopController = new AbortController();
		this.failedFirstLoadCount = 0;
		this.filteredOutFlagKeys = /* @__PURE__ */ new Set();
		this.warnedUnresolvableFlags = /* @__PURE__ */ new Map();
		this.parsedConfigV2Definitions = /* @__PURE__ */ new Map();
		this.pollingInterval = pollingInterval;
		this.personalApiKey = personalApiKey;
		this.featureFlags = [];
		this.featureFlagsByKey = {};
		this.groupTypeMapping = {};
		this.cohorts = {};
		this.loadedSuccessfullyOnce = false;
		this.timeout = timeout;
		this.projectApiKey = projectApiKey;
		this.host = host;
		this.poller = void 0;
		this.fetch = options.fetch || fetch;
		this.onError = options.onError;
		this.customHeaders = customHeaders;
		this.onLoad = options.onLoad;
		this.onMinimalFlagCalledEvents = options.onMinimalFlagCalledEvents;
		this.cacheProvider = options.cacheProvider;
		this.strictLocalEvaluation = options.strictLocalEvaluation ?? false;
		this.evaluationContexts = options.evaluationContexts;
		if (options.workloadIdentity) this.workloadTokens = new WorkloadTokenSource(options.workloadIdentity, {
			fetch: this.fetch,
			headers: customHeaders,
			timeoutMs: timeout,
			stopSignal: this.pollerStopController.signal,
			onWaitForLaterExchange: () => this.releaseReads?.()
		});
		this.startOrJoinLoad(true);
	}
	debug(enabled = true) {
		this.debugMode = enabled;
	}
	logMsgIfDebug(fn) {
		if (this.debugMode) fn();
	}
	currentDefinitions() {
		return {
			featureFlagsByKey: this.featureFlagsByKey,
			groupTypeMapping: this.groupTypeMapping,
			cohorts: this.cohorts,
			filteredOutFlagKeys: this.filteredOutFlagKeys,
			propertyMatchingVersion: this.propertyMatchingVersion,
			timeZone: this.timeZone,
			parsedConfigV2Definitions: this.parsedConfigV2Definitions
		};
	}
	withEvaluationSnapshot(context) {
		if (context.definitions) return context;
		return {
			...context,
			evaluationCache: {},
			definitions: this.currentDefinitions()
		};
	}
	createEvaluationContext(distinctId, groups = {}, personProperties = {}, groupProperties = {}, evaluationCache = {}) {
		return {
			distinctId,
			groups,
			personProperties,
			groupProperties,
			evaluationCache
		};
	}
	async getFeatureFlag(key, distinctId, groups = {}, personProperties = {}, groupProperties = {}) {
		await this.loadFeatureFlags();
		let response;
		let featureFlag;
		if (!this.loadedSuccessfullyOnce) return response;
		featureFlag = this.featureFlagsByKey[key];
		if (void 0 !== featureFlag) {
			const evaluationContext = this.createEvaluationContext(distinctId, groups, personProperties, groupProperties);
			try {
				response = (await this.computeFlagAndPayloadLocally(featureFlag, evaluationContext)).value;
				this.logMsgIfDebug(() => console.debug(`Successfully computed flag locally: ${key} -> ${response}`));
			} catch (e) {
				if (e instanceof RequiresServerEvaluation || e instanceof InconclusiveMatchError) this.logMsgIfDebug(() => console.debug(`${e.name} when computing flag locally: ${key}: ${e.message}`));
				else if (e instanceof Error) this.onError?.(/* @__PURE__ */ new Error(`Error computing flag locally: ${key}: ${e}`));
			}
		}
		return response;
	}
	async getAllFlagsAndPayloads(evaluationContext, flagKeysToExplicitlyEvaluate) {
		await this.loadFeatureFlags();
		const response = {};
		const payloads = {};
		const unresolved = {};
		const records = {};
		let fallbackToFlags = 0 == this.featureFlags.length;
		const flagsToEvaluate = flagKeysToExplicitlyEvaluate ? flagKeysToExplicitlyEvaluate.map((key) => this.featureFlagsByKey[key]).filter(Boolean) : this.featureFlags;
		const sharedEvaluationContext = this.withEvaluationSnapshot({
			...evaluationContext,
			definitions: void 0
		});
		await Promise.all(flagsToEvaluate.map(async (flag) => {
			try {
				const { value: matchValue, payload: matchPayload, record } = await this.computeFlagAndPayloadLocally(flag, sharedEvaluationContext, { skipLoadCheck: true });
				response[flag.key] = matchValue;
				if (null != matchPayload) payloads[flag.key] = matchPayload;
				if (void 0 !== record) records[flag.key] = record;
			} catch (e) {
				if (e instanceof RequiresServerEvaluation || e instanceof InconclusiveMatchError) {
					this.logMsgIfDebug(() => console.debug(`${e.name} when computing flag locally: ${flag.key}: ${e.message}`));
					unresolved[flag.key] = e.reason;
				} else if (e instanceof Error) this.onError?.(/* @__PURE__ */ new Error(`Error computing flag locally: ${flag.key}: ${e}`));
				if (evaluationRuntimesMatch(normalizeEvaluationRuntime(flag.evaluation_runtime), "server")) fallbackToFlags = true;
			}
		}));
		return {
			response,
			payloads,
			unresolved,
			records,
			fallbackToFlags
		};
	}
	async computeFlagAndPayloadLocally(flag, evaluationContext, options = {}) {
		const { matchValue, skipLoadCheck = false } = options;
		if (this.loadedSuccessfullyOnce) evaluationContext = this.withEvaluationSnapshot(evaluationContext);
		if (!skipLoadCheck) await this.loadFeatureFlags();
		if (!this.loadedSuccessfullyOnce) return {
			value: false,
			payload: null
		};
		evaluationContext = this.withEvaluationSnapshot(evaluationContext);
		flag = evaluationContext.definitions.featureFlagsByKey[flag.key] ?? flag;
		if (!isConfigVersion1(flag)) {
			const parsed = evaluationContext.definitions.parsedConfigV2Definitions;
			if (void 0 !== matchValue && !(true === matchValue && configV2HasPayloads(flag)) && void 0 === configV2UnresolvedReason(flag, parsed)) return {
				value: matchValue,
				payload: null
			};
			const record = await evaluateConfigV2Definition(flag, parsed, {
				distinctId: evaluationContext.distinctId,
				properties: evaluationContext.personProperties,
				knownAbsentKeys: evaluationContext.personPropertyKeysKnownAbsent,
				propertyMatchingVersion: evaluationContext.definitions.propertyMatchingVersion,
				timeZone: evaluationContext.definitions.timeZone
			});
			if (void 0 !== matchValue) return {
				value: matchValue,
				payload: true === record.value ? record.payload : null
			};
			return {
				value: record.value,
				payload: record.payload,
				record
			};
		}
		let flagValue;
		flagValue = void 0 !== matchValue ? matchValue : await this.computeFlagValueLocally(flag, evaluationContext);
		const payload = resolveFeatureFlagPayload(flag.filters?.payloads, flagValue);
		return {
			value: flagValue,
			payload
		};
	}
	async computeFlagValueLocally(flag, evaluationContext) {
		const { distinctId, groups, personProperties, groupProperties } = evaluationContext;
		if (!flag.active) return false;
		if (flag.ensure_experience_continuity) throw new InconclusiveMatchError("Flag has experience continuity enabled", "experience_continuity");
		const flagFilters = flag.filters || {};
		if (true === flagFilters.feature_enrollment && !evaluationContext.personPropertyKeysKnownAbsent?.has(featureEnrollmentKey(flag))) return matchFeatureEnrollment(flag, personProperties);
		const aggregation_group_type_index = flagFilters.aggregation_group_type_index;
		if (void 0 != aggregation_group_type_index) {
			const groupName = evaluationContext.definitions.groupTypeMapping[String(aggregation_group_type_index)];
			if (!groupName) {
				this.logMsgIfDebug(() => console.warn(`[FEATURE FLAGS] Unknown group type index ${aggregation_group_type_index} for feature flag ${flag.key}`));
				throw new InconclusiveMatchError("Flag has unknown group type index");
			}
			const groupKey = usableGroupKey(groups, groupName);
			if (void 0 !== groupKey && "device_id" === flag.bucketing_identifier && (personProperties?.$device_id === void 0 || personProperties?.$device_id === null || personProperties?.$device_id === "")) this.logMsgIfDebug(() => console.warn(`[FEATURE FLAGS] Ignoring bucketing_identifier for group flag: ${flag.key}`));
			const focusedGroupProperties = groupProperties[groupName];
			return await this.matchFeatureFlagProperties(flag, groupKey ?? "", focusedGroupProperties, evaluationContext, evaluationContext.groupPropertyKeysKnownAbsent?.[groupName]);
		}
		{
			const bucketingValue = this.getBucketingValueForFlag(flag, distinctId, personProperties);
			if (void 0 === bucketingValue) {
				this.logMsgIfDebug(() => console.warn(`[FEATURE FLAGS] Can't compute feature flag: ${flag.key} without $device_id, falling back to server evaluation`));
				throw new InconclusiveMatchError(`Can't compute feature flag: ${flag.key} without $device_id`, getDefinitionUnresolvedReason(flag, evaluationContext.definitions, true) ?? "missing_context");
			}
			return await this.matchFeatureFlagProperties(flag, bucketingValue, personProperties, evaluationContext, evaluationContext.personPropertyKeysKnownAbsent);
		}
	}
	getBucketingValueForFlag(flag, distinctId, properties) {
		if (flag.filters?.aggregation_group_type_index != void 0) return distinctId;
		return this.getPersonBucketingValue(flag, distinctId, properties);
	}
	getPersonBucketingValue(flag, distinctId, properties) {
		if ("device_id" === flag.bucketing_identifier) {
			const deviceId = properties?.$device_id;
			if (null == deviceId || "" === deviceId) return;
			return deviceId;
		}
		return distinctId;
	}
	async evaluateFlagDependency(property, properties, evaluationContext) {
		const { evaluationCache } = evaluationContext;
		const targetFlagKey = property.key;
		if (!evaluationContext.definitions.featureFlagsByKey) throw new InconclusiveMatchError("Feature flags not available for dependency evaluation");
		if (!("dependency_chain" in property)) throw new InconclusiveMatchError(`Flag dependency property for '${targetFlagKey}' is missing required 'dependency_chain' field`);
		const dependencyChain = property.dependency_chain;
		if (!Array.isArray(dependencyChain)) throw new InconclusiveMatchError(`Flag dependency property for '${targetFlagKey}' has an invalid 'dependency_chain' (expected array, got ${typeof dependencyChain})`);
		if (0 === dependencyChain.length) throw new InconclusiveMatchError(`Circular dependency detected for flag '${targetFlagKey}' (empty dependency chain)`);
		const missingDependency = dependencyChain.find((depFlagKey) => !(depFlagKey in evaluationCache) && !evaluationContext.definitions.featureFlagsByKey[depFlagKey] && !evaluationContext.definitions.filteredOutFlagKeys.has(depFlagKey));
		if (void 0 !== missingDependency) throw new InconclusiveMatchError(`Missing flag dependency '${missingDependency}' for flag '${targetFlagKey}'`);
		const otherVersionDependency = dependencyChain.find((depFlagKey) => {
			const depFlag = evaluationContext.definitions.featureFlagsByKey[depFlagKey];
			return void 0 !== depFlag && !isConfigVersion1(depFlag);
		});
		if (void 0 !== otherVersionDependency) throw new RequiresServerEvaluation(`Flag dependency '${otherVersionDependency}' for flag '${targetFlagKey}' is not a config version 1 flag`);
		for (const depFlagKey of dependencyChain) {
			if (!(depFlagKey in evaluationCache)) {
				const depFlag = evaluationContext.definitions.featureFlagsByKey[depFlagKey];
				if (depFlag) if (depFlag.active) try {
					evaluationCache[depFlagKey] = await this.computeFlagValueLocally(depFlag, evaluationContext);
				} catch (error) {
					if (error instanceof RequiresServerEvaluation) throw new RequiresServerEvaluation(`Flag dependency '${depFlagKey}' for flag '${targetFlagKey}' requires server evaluation: ${error.message}`, "unresolved_dependency");
					throw preserveRegexUncertainty(new InconclusiveMatchError(`Error evaluating flag dependency '${depFlagKey}' for flag '${targetFlagKey}': ${error}`, "unresolved_dependency"), error);
				}
				else evaluationCache[depFlagKey] = false;
				else evaluationCache[depFlagKey] = false;
			}
			if (null == evaluationCache[depFlagKey]) throw new InconclusiveMatchError(`Dependency '${depFlagKey}' could not be evaluated`, "unresolved_dependency");
		}
		const targetFlagValue = evaluationCache[targetFlagKey];
		return this.flagEvaluatesToExpectedValue(property.value, targetFlagValue);
	}
	flagEvaluatesToExpectedValue(expectedValue, flagValue) {
		if ("boolean" == typeof expectedValue) return expectedValue === flagValue || "string" == typeof flagValue && "" !== flagValue && true === expectedValue;
		if ("string" == typeof expectedValue) return flagValue === expectedValue;
		return false;
	}
	async matchFeatureFlagProperties(flag, bucketingValue, properties, evaluationContext, knownAbsentKeys) {
		evaluationContext = this.withEvaluationSnapshot(evaluationContext);
		const flagFilters = flag.filters || {};
		const flagAggregation = flagFilters.aggregation_group_type_index;
		const { distinctId, groups, groupProperties, personProperties } = evaluationContext;
		if (void 0 != flagAggregation && holdoutCanExclude(flagFilters.holdout)) {
			const flagGroupName = evaluationContext.definitions.groupTypeMapping[String(flagAggregation)];
			if (!flagGroupName || void 0 === usableGroupKey(groups, flagGroupName)) {
				let definitionReason;
				try {
					definitionReason = getDefinitionUnresolvedReason(flag, evaluationContext.definitions, true);
				} catch {}
				throw new InconclusiveMatchError(`Can't compute the holdout of group feature flag ${flag.key} without a group key`, definitionReason ?? "missing_context");
			}
		}
		const holdoutVariant = await getHoldoutVariant(flagFilters.holdout, bucketingValue);
		if (void 0 !== holdoutVariant) return holdoutVariant;
		const flagConditions = flagFilters.groups || [];
		const earlyExitEnabled = flagFilters.early_exit ?? false;
		let inconclusiveReason;
		let regexError;
		const deferredRegexValues = /* @__PURE__ */ new Set();
		let result;
		for (const condition of flagConditions) {
			let effectiveBucketingValue = bucketingValue;
			try {
				const conditionAggregation = conditionAggregationOf(condition, flagAggregation);
				let effectiveProperties = properties;
				let effectiveKnownAbsentKeys = knownAbsentKeys;
				let knownAbsentKeysGroupTypeIndex = flagAggregation;
				if (void 0 != conditionAggregation) {
					const groupName = evaluationContext.definitions.groupTypeMapping[String(conditionAggregation)];
					const groupKey = groupName ? usableGroupKey(groups, groupName) : void 0;
					if (!groupName || void 0 === groupKey) {
						this.logMsgIfDebug(() => console.debug(`[FEATURE FLAGS] Skipping group condition for flag '${flag.key}': group type index ${conditionAggregation} not available`));
						continue;
					}
					if (conditionAggregation !== flagAggregation) {
						if (!(groupName in groupProperties)) {
							inconclusiveReason = pickUnresolvedReason(inconclusiveReason, "missing_context");
							continue;
						}
						effectiveProperties = groupProperties[groupName];
						effectiveKnownAbsentKeys = evaluationContext.groupPropertyKeysKnownAbsent?.[groupName];
						knownAbsentKeysGroupTypeIndex = conditionAggregation;
						effectiveBucketingValue = groupKey;
					}
				} else if (void 0 != flagAggregation) {
					effectiveProperties = personProperties;
					effectiveKnownAbsentKeys = evaluationContext.personPropertyKeysKnownAbsent;
					knownAbsentKeysGroupTypeIndex = null;
					effectiveBucketingValue = this.getPersonBucketingValue(flag, distinctId, personProperties);
				}
				const matchResult = await this.isConditionMatch(flag, effectiveBucketingValue, condition, effectiveProperties, evaluationContext, effectiveKnownAbsentKeys, knownAbsentKeysGroupTypeIndex);
				if ("match" === matchResult) {
					const variantOverride = condition.variant;
					const flagVariants = flagFilters.multivariate?.variants || [];
					result = variantOverride && flagVariants.some((variant) => variant.key === variantOverride) ? variantOverride : await this.getMatchingVariant(flag, effectiveBucketingValue) || true;
					break;
				}
				if (earlyExitEnabled && "out_of_rollout_bound" === matchResult) {
					if (inconclusiveReason) break;
					return false;
				}
			} catch (e) {
				if (e instanceof RequiresServerEvaluation) {
					let definitionReason;
					try {
						definitionReason = getDefinitionUnresolvedReason(flag, evaluationContext.definitions, true);
					} catch {}
					const reason = pickUnresolvedReason(pickUnresolvedReason(inconclusiveReason, e.reason), definitionReason ?? e.reason);
					throw reason === e.reason ? e : new RequiresServerEvaluation(e.message, reason);
				}
				if (e instanceof InconclusiveMatchError) {
					inconclusiveReason = pickUnresolvedReason(inconclusiveReason, e.reason);
					if (Symbol.for("posthog.requiresServerRegexEvaluation") in e && void 0 !== effectiveBucketingValue) {
						regexError = e;
						if (earlyExitEnabled && void 0 != condition.rollout_percentage && await getFeatureFlagHash(flag.key, effectiveBucketingValue) > condition.rollout_percentage / 100) deferredRegexValues.add(false);
						else {
							const variants = flagFilters.multivariate?.variants || [];
							const override = condition.variant;
							deferredRegexValues.add(override && variants.some((variant) => variant.key === override) ? override : await this.getMatchingVariant(flag, effectiveBucketingValue) || true);
						}
					}
				} else throw e;
			}
		}
		if (void 0 !== result && !(regexError && [...deferredRegexValues].some((value) => value !== result))) return result;
		if (inconclusiveReason) throw preserveRegexUncertainty(new InconclusiveMatchError("Can't determine if feature flag is enabled or not with given properties", inconclusiveReason), regexError);
		return false;
	}
	async isConditionMatch(flag, bucketingValue, condition, properties, evaluationContext, knownAbsentKeys, knownAbsentKeysGroupTypeIndex) {
		evaluationContext = this.withEvaluationSnapshot(evaluationContext);
		const definitions = evaluationContext.definitions;
		const rolloutPercentage = condition.rollout_percentage;
		const warnFunction = (msg) => {
			this.logMsgIfDebug(() => console.warn(msg));
		};
		if ((condition.properties || []).length > 0) {
			let inconclusiveReason;
			let regexError;
			let serverEvaluationError;
			const conditionAggregation = conditionAggregationOf(condition, flag.filters?.aggregation_group_type_index);
			const personFilterScope = null != conditionAggregation ? {
				properties: evaluationContext.personProperties,
				knownAbsentKeys: evaluationContext.personPropertyKeysKnownAbsent
			} : void 0;
			for (const prop of condition.properties) {
				const propertyType = prop.type;
				const readsPerson = void 0 !== personFilterScope && "person" === propertyType;
				let filterProperties = readsPerson ? personFilterScope.properties : properties;
				let filterKnownAbsentKeys = readsPerson ? personFilterScope.knownAbsentKeys : knownAbsentKeysForFilter(prop, knownAbsentKeys, knownAbsentKeysGroupTypeIndex);
				let matches = false;
				try {
					const groupSource = "group" === propertyType ? groupFilterSource(prop, conditionAggregation, evaluationContext) : void 0;
					if ("no_match" === groupSource) return "no_match";
					if (void 0 !== groupSource) {
						filterProperties = groupSource.properties;
						filterKnownAbsentKeys = groupSource.missingIsAbsent && !Object.prototype.hasOwnProperty.call(filterProperties, prop.key) ? /* @__PURE__ */ new Set([prop.key]) : groupSource.knownAbsentKeys;
					}
					if ("cohort" === propertyType) matches = await matchCohort(prop, properties, definitions.cohorts, this.debugMode, (depProp) => this.evaluateFlagDependency(depProp, properties, evaluationContext), definitions.propertyMatchingVersion, personFilterScope ? void 0 : knownAbsentKeys, personFilterScope, definitions.timeZone);
					else if ("flag" === propertyType) matches = await this.evaluateFlagDependency(prop, properties, evaluationContext);
					else if (filterKnownAbsentKeys?.has(prop.key) || Object.prototype.hasOwnProperty.call(filterProperties, prop.key)) matches = matchProperty(prop, filterProperties, warnFunction, definitions.propertyMatchingVersion, filterKnownAbsentKeys, definitions.timeZone);
					else {
						assertPropertyFilterTypeSupported(prop);
						assertFeatureFlagFilterSupported(prop);
						if (void 0 !== definitions.timeZone) readDatesInTimeZone(prop, filterProperties, definitions.timeZone);
						inconclusiveReason = pickUnresolvedReason(inconclusiveReason, "missing_context");
						continue;
					}
				} catch (e) {
					if (e instanceof RequiresServerEvaluation) {
						if (void 0 === inconclusiveReason) serverEvaluationError ??= e;
						inconclusiveReason = pickUnresolvedReason(inconclusiveReason, e.reason);
						continue;
					}
					if (e instanceof InconclusiveMatchError) {
						if (Symbol.for("posthog.requiresServerRegexEvaluation") in e) regexError = e;
						inconclusiveReason = pickUnresolvedReason(inconclusiveReason, e.reason);
						continue;
					}
					if (void 0 !== inconclusiveReason) break;
					throw e;
				}
				if (!matches) return "no_match";
			}
			if (serverEvaluationError) throw serverEvaluationError;
			if (inconclusiveReason) {
				const error = new InconclusiveMatchError(`Can't determine if a condition of flag ${flag.key} matches`, void 0 === bucketingValue ? pickUnresolvedReason(inconclusiveReason, "missing_context") : inconclusiveReason);
				throw void 0 === bucketingValue ? error : preserveRegexUncertainty(error, regexError);
			}
		}
		if (void 0 === bucketingValue) throw new InconclusiveMatchError(`Can't compute feature flag: ${flag.key} without $device_id`, "missing_context");
		if ((condition.properties || []).length > 0 && void 0 == rolloutPercentage) return "match";
		if (void 0 != rolloutPercentage && await getFeatureFlagHash(flag.key, bucketingValue) > rolloutPercentage / 100) return "out_of_rollout_bound";
		return "match";
	}
	async getMatchingVariant(flag, bucketingValue) {
		return getFeatureFlagVariant(flag.key, bucketingValue, flag.filters?.multivariate?.variants || []);
	}
	variantLookupTable(flag) {
		return getFeatureFlagVariantLookupTable(flag.filters?.multivariate?.variants || []);
	}
	filterFlagsByEvaluationContexts(flags) {
		if (!this.evaluationContexts || 0 === this.evaluationContexts.length) return flags;
		const contexts = new Set(this.evaluationContexts);
		return flags.filter((flag) => {
			const tags = flag.evaluation_contexts ?? flag.evaluation_tags;
			if (!tags || 0 === tags.length) return true;
			return tags.some((tag) => contexts.has(tag));
		});
	}
	getEvaluationRuntimeForFlag(key) {
		const flag = this.featureFlagsByKey[key];
		return flag ? normalizeEvaluationRuntime(flag.evaluation_runtime) : void 0;
	}
	getFlagKeysByEvaluationRuntime(runtime) {
		return this.featureFlags.filter((flag) => evaluationRuntimesMatch(normalizeEvaluationRuntime(flag.evaluation_runtime), runtime)).map((flag) => flag.key);
	}
	updateFlagState(flagData) {
		const allFlags = definitionsOf(flagData);
		const flags = this.filterFlagsByEvaluationContexts(allFlags);
		const featureFlagsByKey = flags.reduce((acc, curr) => (acc[curr.key] = curr, acc), {});
		const keptKeys = new Set(flags.map((flag) => flag.key));
		const filteredOutFlagKeys = new Set(allFlags.filter((flag) => !keptKeys.has(flag.key)).map((flag) => flag.key));
		this.featureFlags = flags;
		this.featureFlagsByKey = featureFlagsByKey;
		this.parsedConfigV2Definitions = parseConfigV2Definitions(flags);
		this.filteredOutFlagKeys = filteredOutFlagKeys;
		this.groupTypeMapping = flagData.group_type_mapping ?? flagData.groupTypeMapping ?? {};
		this.cohorts = flagData.cohorts ?? {};
		this.propertyMatchingVersion = flagData.property_matching_version ?? flagData.propertyMatchingVersion;
		this.timeZone = knownTimeZone(flagData.timezone);
		this.loadedSuccessfullyOnce = true;
		this.onMinimalFlagCalledEvents?.((flagData.minimal_flag_called_events ?? flagData.minimalFlagCalledEvents) === true, minimalFlagCalledEventsKeepOf(flagData.minimal_flag_called_events_keep));
	}
	warnAboutUnresolvableFlags(flags) {
		const experienceContinuityFlags = [];
		const unsupportedDefinitionFlags = [];
		const warnedFlags = /* @__PURE__ */ new Map();
		const definitions = this.currentDefinitions();
		for (const flag of flags) {
			if (!evaluationRuntimesMatch(normalizeEvaluationRuntime(flag.evaluation_runtime), "server")) continue;
			const reason = getDefinitionUnresolvedReason(flag, definitions);
			if (!reason) continue;
			const fingerprint = JSON.stringify(flag);
			warnedFlags.set(flag.key, fingerprint);
			if (this.warnedUnresolvableFlags.get(flag.key) !== fingerprint) if ("experience_continuity" === reason) experienceContinuityFlags.push(flag.key);
			else unsupportedDefinitionFlags.push(flag.key);
		}
		this.warnedUnresolvableFlags = warnedFlags;
		if (experienceContinuityFlags.length > 0) {
			const consequence = this.strictLocalEvaluation ? "With strictLocalEvaluation enabled these flags are left unresolved. To evaluate them locally, disable experience continuity on these flags in PostHog." : "Experience continuity is incompatible with local evaluation and will cause a server request on every flag evaluation, negating local evaluation cost savings. To avoid server requests and unexpected costs, either disable experience continuity on these flags in PostHog, use strictLocalEvaluation: true in client init, or pass onlyEvaluateLocally: true per flag call (flags that cannot be evaluated locally will return undefined).";
			console.warn(`[PostHog] You are using local evaluation but ${experienceContinuityFlags.length} flag(s) have experience continuity enabled and cannot be resolved locally (reason: experience_continuity): ${experienceContinuityFlags.join(", ")}. ` + consequence);
		}
		if (unsupportedDefinitionFlags.length > 0) {
			const consequence = this.strictLocalEvaluation ? "With strictLocalEvaluation enabled these flags are left unresolved when evaluation reaches that part." : "Evaluating these flags falls back to a server request when evaluation reaches that part.";
			console.warn(`[PostHog] You are using local evaluation but ${unsupportedDefinitionFlags.length} flag(s) use something local evaluation does not support, such as a static cohort, an unknown operator or filter type, or a missing or circular flag dependency (reason: unsupported_definition): ${unsupportedDefinitionFlags.join(", ")}. ${consequence} To evaluate them locally, change these flags in PostHog or upgrade posthog-node.`);
		}
	}
	reportCacheProviderError(context, err) {
		const ownError = void 0 === err || err instanceof CacheProviderCallError;
		const detail = void 0 === err ? "" : `: ${describeError(err)}`;
		console.warn(`[PostHog] [FEATURE FLAGS] ${context}${ownError ? detail : " (details in the error event)"}`);
		this.onError?.(/* @__PURE__ */ new Error(`${context}${detail}`));
	}
	async callCacheProvider(method, call, timeoutMs = CACHE_PROVIDER_CALL_TIMEOUT_MS) {
		if (!this.cacheProvider || this.cacheProviderShutDown) throw new CacheProviderCallError(`${method} skipped: the cache provider has been shut down`);
		if (this.pendingCacheProviderCall) throw new CacheProviderCallError(`${method} skipped: an earlier cache provider call has not settled`);
		const result = call(this.cacheProvider);
		if (!isPromise(result)) return result;
		const pending = Promise.resolve(result);
		const settled = pending.then(() => {}, () => {});
		this.pendingCacheProviderCall = settled;
		this.pendingCacheProviderCallAbandoned = false;
		settled.then(() => {
			if (this.pendingCacheProviderCall === settled) {
				this.pendingCacheProviderCall = void 0;
				this.pendingCacheProviderCallAbandoned = false;
			}
		});
		return await raceWithTimeout(pending, timeoutMs, () => {
			if (this.pendingCacheProviderCall === settled) this.pendingCacheProviderCallAbandoned = true;
			throw new CacheProviderCallError(`${method} timed out after ${timeoutMs}ms`);
		});
	}
	async loadFromCache(debugMessage) {
		if (!this.cacheProvider) return false;
		try {
			const cached = await this.callCacheProvider("getFlagDefinitions", (provider) => provider.getFlagDefinitions());
			if (null != cached) {
				const malformedReason = malformedCacheDataReason(cached);
				if (malformedReason) throw new CacheProviderCallError(`malformed flag definitions: ${malformedReason}`);
				const fingerprint = void 0 === this.flagsEtag ? void 0 : definitionsFingerprint(cached);
				this.updateFlagState(cached);
				if (fingerprint !== this.flagsEtagDefinitions) {
					this.flagsEtag = void 0;
					this.flagsEtagDefinitions = void 0;
				}
				this.logMsgIfDebug(() => console.debug(`[FEATURE FLAGS] ${debugMessage} (${this.featureFlags.length} flags)`));
				this.onLoad?.(this.featureFlags.length);
				this.warnAboutUnresolvableFlags(this.featureFlags);
				return true;
			}
			return false;
		} catch (err) {
			if (!this.cacheProviderShutDown) this.reportCacheProviderError("Failed to load from cache", err);
			return false;
		}
	}
	async loadFeatureFlags(forceReload = false) {
		if (this.loadedSuccessfullyOnce && !forceReload) return;
		if (!forceReload && this.nextFetchAllowedAt && Date.now() < this.nextFetchAllowedAt) return void this.logMsgIfDebug(() => console.debug("[FEATURE FLAGS] Skipping fetch, in backoff period"));
		if (!forceReload && !this.loadingPromise && this.failedFirstLoadRetryAllowedAt && Date.now() < this.failedFirstLoadRetryAllowedAt) return void this.logMsgIfDebug(() => console.debug("[FEATURE FLAGS] Skipping fetch, in failed first load backoff period"));
		if (!forceReload && this.readSkipsLoad()) return void this.logMsgIfDebug(() => console.debug("[FEATURE FLAGS] Skipping fetch, waiting for a workload token"));
		const load = this.startOrJoinLoad(forceReload);
		return forceReload || !this.readsReleased ? load : Promise.race([load, this.readsReleased]);
	}
	readSkipsLoad() {
		if (!this.workloadTokens || this.loadingPromise) return false;
		return !(void 0 !== this.cacheProvider && null === this.pollingInterval) && this.workloadTokens.hasNoTokenForNow();
	}
	hasPrivilegedAuth() {
		return Boolean(this.personalApiKey) || void 0 !== this.workloadTokens;
	}
	async startOrJoinLoad(waitForExchange) {
		if (this.loadingPromise && this.workloadTokens && waitForExchange && !this.loadWaitsForExchange) {
			await this.loadingPromise;
			return this.startOrJoinLoad(true);
		}
		if (!this.loadingPromise) {
			if (this.pollerStopped) return;
			this.loadWaitsForExchange = waitForExchange;
			if (this.workloadTokens) this.readsReleased = new Promise((resolve) => this.releaseReads = resolve);
			this.loadingPromise = this._loadFeatureFlags(waitForExchange).catch((err) => this.logMsgIfDebug(() => console.debug(`[FEATURE FLAGS] Failed to load feature flags: ${err}`))).finally(() => {
				this.loadingPromise = void 0;
				this.releaseReads?.();
				if (null === this.pollingInterval && !this.loadedSuccessfullyOnce && this.hasPrivilegedAuth()) {
					this.failedFirstLoadRetryAllowedAt = Date.now() + Math.min(SIXTY_SECONDS, FAILED_FIRST_LOAD_RETRY_BACKOFF * 2 ** this.failedFirstLoadCount);
					this.failedFirstLoadCount += 1;
				}
			});
		}
		return this.loadingPromise;
	}
	isLocalEvaluationReady() {
		return (this.loadedSuccessfullyOnce ?? false) && (this.featureFlags?.length ?? 0) > 0;
	}
	getFlagDefinitionsLoadedAt() {
		return this.flagDefinitionsLoadedAt;
	}
	getPollingInterval() {
		const interval = this.pollingInterval ?? 3e4;
		if (!this.shouldBeginExponentialBackoff) return interval;
		return Math.max(interval, Math.min(SIXTY_SECONDS, interval * 2 ** this.backOffCount));
	}
	beginBackoff() {
		this.shouldBeginExponentialBackoff = true;
		this.backOffCount += 1;
		this.nextFetchAllowedAt = Date.now() + this.getPollingInterval();
	}
	clearBackoff() {
		this.shouldBeginExponentialBackoff = false;
		this.backOffCount = 0;
		this.nextFetchAllowedAt = void 0;
	}
	async _loadFeatureFlags(waitForExchange = true) {
		if (this.poller) {
			clearTimeout(this.poller);
			this.poller = void 0;
		}
		try {
			if (this.cacheProvider && !this.hasPrivilegedAuth()) return void await this.loadFromCache("Loaded flags from cache (cache-only reader)");
			let shouldFetch = true;
			if (this.cacheProvider) try {
				shouldFetch = await this.callCacheProvider("shouldFetchFlagDefinitions", (provider) => provider.shouldFetchFlagDefinitions());
			} catch (err) {
				if (!this.cacheProviderShutDown) this.reportCacheProviderError("Error in shouldFetchFlagDefinitions", err);
			}
			if (this.cacheProviderShutDown) return;
			if (!shouldFetch) {
				if (await this.loadFromCache("Loaded flags from cache (skipped fetch)")) return;
				if (this.loadedSuccessfullyOnce) return;
			}
			if (this.pollerStopped) return;
			const res = this.workloadTokens ? await this.workloadTokens.send((token) => this._requestFeatureFlagDefinitions(token), waitForExchange) : await this._requestFeatureFlagDefinitions();
			if (!res) return;
			switch (res.status) {
				case 304:
					this.logMsgIfDebug(() => console.debug("[FEATURE FLAGS] Flags not modified (304), using cached data"));
					this.flagsEtag = res.headers?.get("ETag") ?? this.flagsEtag;
					this.loadedSuccessfullyOnce = true;
					this.clearBackoff();
					return;
				case 401:
					if (this.workloadTokens) {
						this.nextFetchAllowedAt = Date.now() + Math.min(SIXTY_SECONDS, this.getPollingInterval());
						throw new ClientError("PostHog rejected the workload identity token on the flag definitions request. Check the project's trusted workloads.");
					}
					this.beginBackoff();
					throw new ClientError(`Your project key or secret key is invalid. Setting next polling interval to ${this.getPollingInterval()}ms. More information: https://posthog.com/docs/api#rate-limiting`);
				case 402:
					console.warn("[FEATURE FLAGS] Feature flags quota limit exceeded - unsetting all local flags. Learn more about billing limits at https://posthog.com/docs/billing/limits-alerts");
					this.featureFlags = [];
					this.featureFlagsByKey = {};
					this.parsedConfigV2Definitions = /* @__PURE__ */ new Map();
					this.filteredOutFlagKeys = /* @__PURE__ */ new Set();
					this.groupTypeMapping = {};
					this.cohorts = {};
					this.propertyMatchingVersion = void 0;
					this.timeZone = void 0;
					this.onMinimalFlagCalledEvents?.(false, []);
					return;
				case 403:
					this.beginBackoff();
					throw new ClientError(this.workloadTokens ? `Your workload identity does not have permission to fetch feature flag definitions for local evaluation. Setting next polling interval to ${this.getPollingInterval()}ms. Check that the trusted workload grants feature_flag:read, that workloadIdentity.projectId and the Project API key are for the same project, and that your organization allows this IP address.` : `Your secret key does not have permission to fetch feature flag definitions for local evaluation. Setting next polling interval to ${this.getPollingInterval()}ms. Are you sure you're using the correct secret and Project API key pair? More information: https://posthog.com/docs/api/overview`);
				case 429:
					this.beginBackoff();
					throw new ClientError(`You are being rate limited. Setting next polling interval to ${this.getPollingInterval()}ms. More information: https://posthog.com/docs/api#rate-limiting`);
				case 200: {
					const responseJson = await res.json() ?? {};
					if (!("flags" in responseJson)) return void this.onError?.(/* @__PURE__ */ new Error(`Invalid response when getting feature flags: ${JSON.stringify(responseJson)}`));
					this.flagsEtag = res.headers?.get("ETag") ?? void 0;
					const groupTypeMapping = responseJson.group_type_mapping || {};
					const minimalFlagCalledEvents = true === responseJson.minimal_flag_called_events;
					const fetchedKeep = responseJson.minimal_flag_called_events_keep;
					const minimalFlagCalledEventsKeep = minimalFlagCalledEventsKeepOf(fetchedKeep);
					const flags = responseJson.flags ?? [];
					const flagData = {
						flags: flags.filter(isConfigVersion1),
						group_type_mapping: groupTypeMapping,
						cohorts: responseJson.cohorts || {},
						minimal_flag_called_events: minimalFlagCalledEvents,
						property_matching_version: responseJson.property_matching_version,
						propertyMatchingVersion: responseJson.property_matching_version,
						groupTypeMapping,
						minimalFlagCalledEvents
					};
					if ("string" == typeof responseJson.timezone) flagData.timezone = responseJson.timezone;
					if (Array.isArray(fetchedKeep) && minimalFlagCalledEventsKeep.length === fetchedKeep.length) flagData.minimal_flag_called_events_keep = minimalFlagCalledEventsKeep;
					const configV2Flags = flags.filter((flag) => !isConfigVersion1(flag));
					if (configV2Flags.length > 0) flagData[CONFIG_V2_FLAGS_CACHE_FIELD] = configV2Flags;
					this.updateFlagState(flagData);
					this.flagsEtagDefinitions = this.cacheProvider && void 0 !== this.flagsEtag ? definitionsFingerprint(flagData) : void 0;
					this.flagDefinitionsLoadedAt = Date.now();
					this.clearBackoff();
					if (this.cacheProvider && shouldFetch && !this.pollerStopped) try {
						await this.callCacheProvider("onFlagDefinitionsReceived", (provider) => provider.onFlagDefinitionsReceived(flagData));
					} catch (err) {
						if (!this.cacheProviderShutDown) this.reportCacheProviderError("Failed to store in cache", err);
					}
					this.onLoad?.(this.featureFlags.length);
					this.warnAboutUnresolvableFlags(this.featureFlags);
					break;
				}
				default: return;
			}
		} catch (err) {
			if (err instanceof ClientError || err instanceof WorkloadIdentityError) this.onError?.(err);
		} finally {
			if (!this.pollerStopped && null !== this.pollingInterval) this.poller = setTimeout(() => this.loadFeatureFlags(true), this.getPollingInterval());
		}
	}
	getPrivilegedRequestOptions(credential, method = "GET", etag) {
		const headers = {
			...this.customHeaders,
			"Content-Type": "application/json",
			Authorization: `Bearer ${credential}`
		};
		if (etag) headers["If-None-Match"] = etag;
		return {
			method,
			headers
		};
	}
	async _requestFeatureFlagDefinitions(credential = this.personalApiKey) {
		if (!credential) throw new ClientError("A secretKey or personalApiKey is required to fetch feature flag definitions from PostHog.");
		const url = `${this.host}/flags/definitions?token=${this.projectApiKey}&send_cohorts&v=2`;
		const options = this.getPrivilegedRequestOptions(credential, "GET", this.flagsEtag);
		const controller = new AbortController();
		options.signal = controller.signal;
		let abortTimeout = null;
		if (this.timeout && "number" == typeof this.timeout) abortTimeout = safeSetTimeout(() => {
			controller.abort();
		}, this.timeout);
		let rejectStopped;
		const stopped = new Promise((_, reject) => rejectStopped = reject);
		stopped.catch(() => {});
		const onPollerStopped = () => {
			controller.abort();
			rejectStopped(/* @__PURE__ */ new Error("flag definitions request stopped: the poller has been stopped"));
		};
		const pollerStopSignal = this.pollerStopController.signal;
		if (pollerStopSignal.aborted) onPollerStopped();
		else pollerStopSignal.addEventListener("abort", onPollerStopped);
		const clearAbortTimeout = () => {
			clearTimeout(abortTimeout);
			pollerStopSignal.removeEventListener("abort", onPollerStopped);
		};
		try {
			const fetch1 = this.fetch;
			const res = await Promise.race([fetch1(url, options), stopped]);
			if (200 !== res.status) {
				clearAbortTimeout();
				return res;
			}
			return {
				status: res.status,
				headers: res.headers,
				body: res.body,
				text: async () => {
					try {
						return await Promise.race([res.text(), stopped]);
					} finally {
						clearAbortTimeout();
					}
				},
				json: async () => {
					try {
						return await Promise.race([res.json(), stopped]);
					} finally {
						clearAbortTimeout();
					}
				}
			};
		} catch (err) {
			clearAbortTimeout();
			throw err;
		}
	}
	async stopPoller(timeoutMs = 3e4) {
		const deadline = Date.now() + timeoutMs;
		this.pollerStopped = true;
		this.pollerStopController.abort();
		clearTimeout(this.poller);
		this.poller = void 0;
		if (!this.cacheProvider || this.cacheProviderShutDown) return;
		if (this.loadingPromise) await raceWithTimeout(this.loadingPromise, Math.max(0, deadline - Date.now()));
		if (this.pendingCacheProviderCall && !this.pendingCacheProviderCallAbandoned) await raceWithTimeout(this.pendingCacheProviderCall, Math.max(0, deadline - Date.now()));
		const pending = this.pendingCacheProviderCall;
		if (pending) {
			if (this.cacheProviderShutDown) return;
			this.cacheProviderShutDown = true;
			this.reportCacheProviderError("Deferred cache provider shutdown: an earlier cache provider call has not settled, so shutdown() runs once it does");
			pending.then(() => this.shutDownCacheProvider(CACHE_PROVIDER_CALL_TIMEOUT_MS));
			return;
		}
		await this.shutDownCacheProvider(Math.max(0, deadline - Date.now()));
	}
	async shutDownCacheProvider(timeoutMs) {
		if (!this.cacheProvider || this.cacheProviderShutdownCalled) return;
		this.cacheProviderShutdownCalled = true;
		this.cacheProviderShutDown = true;
		try {
			const result = this.cacheProvider.shutdown();
			if (isPromise(result)) await raceWithTimeout(Promise.resolve(result), timeoutMs, () => {
				throw new CacheProviderCallError(`shutdown timed out after ${timeoutMs}ms`);
			});
		} catch (err) {
			this.reportCacheProviderError("Error during cache shutdown", err);
		}
	}
};
function isUsableGroupKey(groupKey) {
	return "string" == typeof groupKey && "" !== groupKey || "number" == typeof groupKey && Number.isFinite(groupKey);
}
function groupKeyInRequest(name, groupKey) {
	if ("bigint" == typeof groupKey) return String(groupKey);
	if ("object" != typeof groupKey) return groupKey;
	try {
		return JSON.parse(JSON.stringify({ [name]: groupKey }))[name];
	} catch {
		return groupKey;
	}
}
function groupsInRequest(groups) {
	return groups && Object.fromEntries(Object.entries(groups).map(([name, key]) => [name, groupKeyInRequest(name, key)]));
}
function usableGroupKey(groups, groupName) {
	const groupKey = groups[groupName];
	return isUsableGroupKey(groupKey) ? String(groupKey) : void 0;
}
function conditionAggregationOf(condition, flagAggregation) {
	return void 0 !== condition.aggregation_group_type_index ? condition.aggregation_group_type_index : flagAggregation;
}
function holdoutCanExclude(holdout) {
	if (null == holdout || null == holdout.id || null == holdout.exclusion_percentage) return false;
	const percentage = Number(holdout.exclusion_percentage);
	return Number.isFinite(percentage) && percentage > 0;
}
function getDefinitionUnresolvedReason(flag, definitions, ignoreFeatureEnrollment = false) {
	if (!isConfigVersion1(flag)) return configV2UnresolvedReason(flag, definitions.parsedConfigV2Definitions);
	if (!flag.active) return;
	if (flag.ensure_experience_continuity) return "experience_continuity";
	const flagFilters = flag.filters || {};
	if (true === flagFilters.feature_enrollment && !ignoreFeatureEnrollment) return;
	const aggregation = flagFilters.aggregation_group_type_index;
	if (void 0 != aggregation && !definitions.groupTypeMapping[String(aggregation)]) return "unsupported_definition";
	return (flagFilters.groups || []).some((condition) => (condition.properties || []).some((property) => isUnsupportedProperty(property, definitions, /* @__PURE__ */ new Set()) || isGroupFilterWithoutGroupType(property, conditionAggregationOf(condition, aggregation)))) ? "unsupported_definition" : void 0;
}
function featureEnrollmentKey(flag) {
	return `$feature_enrollment/${flag.key}`;
}
function matchFeatureEnrollment(flag, personProperties) {
	const enrollmentKey = featureEnrollmentKey(flag);
	const enrollment = personProperties[enrollmentKey];
	if (void 0 === enrollment) throw new InconclusiveMatchError(`Flag has feature enrollment and '${enrollmentKey}' was not passed`, "missing_context");
	return true === enrollment || "true" === enrollment;
}
function isUnsupportedProperty(property, definitions, visitedCohortIds) {
	if ("flag" === property.type) {
		const dependencyChain = property.dependency_chain;
		if (!Array.isArray(dependencyChain) || 0 === dependencyChain.length) return true;
		return dependencyChain.some((key) => {
			const dependency = definitions.featureFlagsByKey[key];
			if (void 0 === dependency) return !definitions.filteredOutFlagKeys.has(key);
			return !isConfigVersion1(dependency);
		});
	}
	if ("cohort" !== property.type) try {
		assertPropertyFilterTypeSupported(property);
		assertFeatureFlagFilterSupported(property);
		return false;
	} catch (e) {
		if (e instanceof InconclusiveMatchError) return true;
		throw e;
	}
	const cohortId = String(property.value);
	if (!(cohortId in definitions.cohorts)) return true;
	if (visitedCohortIds.has(cohortId)) return false;
	visitedCohortIds.add(cohortId);
	return isUnsupportedPropertyGroup(definitions.cohorts[cohortId], definitions, visitedCohortIds);
}
function isUnsupportedPropertyGroup(group, definitions, visitedCohortIds) {
	return (group?.values ?? []).some((value) => "values" in value ? isUnsupportedPropertyGroup(value, definitions, visitedCohortIds) : isUnsupportedProperty(value, definitions, visitedCohortIds));
}
function isGroupFilterWithoutGroupType(property, conditionAggregation) {
	return "group" === property.type && null == property.group_type_index && null == conditionAggregation;
}
function groupFilterSource(property, conditionAggregation, evaluationContext) {
	if (isGroupFilterWithoutGroupType(property, conditionAggregation)) throw new InconclusiveMatchError(`Can't evaluate group filter '${property.key}' without a group_type_index in a person condition locally`, "unsupported_definition");
	const index = property.group_type_index;
	if (null == index || index === conditionAggregation) return;
	const { groups, groupProperties, groupPropertyKeysKnownAbsent } = evaluationContext;
	const groupName = evaluationContext.definitions.groupTypeMapping[String(index)];
	if (!groupName) return hasGroupContext(groups, groupProperties) ? "no_match" : {
		properties: {},
		missingIsAbsent: true
	};
	return {
		properties: (Object.prototype.hasOwnProperty.call(groupProperties, groupName) ? groupProperties[groupName] : void 0) ?? {},
		knownAbsentKeys: groupPropertyKeysKnownAbsent?.[groupName],
		missingIsAbsent: void 0 === usableGroupKey(groups, groupName)
	};
}
function hasGroupContext(groups, groupProperties) {
	return Object.values(groups).some(isUsableGroupKey) || Object.values(groupProperties).some((properties) => Object.entries(properties || {}).some(([key, value]) => void 0 !== value && "function" != typeof value && "symbol" != typeof value && ("$group_key" !== key || isUsableGroupKey(groupKeyInRequest(key, value)))));
}
function knownAbsentKeysForFilter(property, knownAbsentKeys, knownAbsentKeysGroupTypeIndex) {
	if (null == knownAbsentKeysGroupTypeIndex) return "person" === property.type ? knownAbsentKeys : void 0;
	return "group" === property.type && (property.group_type_index ?? knownAbsentKeysGroupTypeIndex) === knownAbsentKeysGroupTypeIndex ? knownAbsentKeys : void 0;
}
var PROPERTY_FILTER_TYPES = /* @__PURE__ */ new Set([
	void 0,
	null,
	"",
	"person",
	"group"
]);
function assertPropertyFilterTypeSupported(property) {
	if (!PROPERTY_FILTER_TYPES.has(property.type)) throw new InconclusiveMatchError(`Can't evaluate a '${property.type}' filter on '${property.key}' locally`, "unsupported_definition");
}
function matchProperty(property, propertyValues, warnFunction, propertyMatchingVersion, knownAbsentKeys, timeZone) {
	assertPropertyFilterTypeSupported(property);
	if (void 0 !== timeZone && !knownAbsentKeys?.has(property.key)) [property, propertyValues] = readDatesInTimeZone(property, propertyValues, timeZone);
	return matchFeatureFlagProperty(property, propertyValues, {
		warnFunction,
		propertyMatchingVersion,
		knownAbsentKeys
	});
}
function readDatesInTimeZone(property, propertyValues, timeZone) {
	if ("is_date_after" !== property.operator && "is_date_before" !== property.operator) return [property, propertyValues];
	const present = Object.prototype.hasOwnProperty.call(propertyValues, property.key);
	const value = present ? propertyValues[property.key] : void 0;
	const filterDate = "string" == typeof property.value ? dateInTimeZone(property.value, timeZone, true) : void 0;
	if (null === filterDate && !(present && null === value)) throw undecidedDate(`A filter date can't be read in ${timeZone} locally`, "unsupported_definition");
	const filter = filterDate ? {
		...property,
		value: filterDate
	} : property;
	const subjectDate = "string" == typeof value ? dateInTimeZone(value, timeZone, false) : void 0;
	if (null === subjectDate) {
		assertFeatureFlagFilterSupported(filter);
		throw undecidedDate(`A property date can't be read in ${timeZone} locally`, "missing_context");
	}
	return [filter, subjectDate ? { [property.key]: subjectDate } : propertyValues];
}
function undecidedDate(message, reason) {
	const error = new InconclusiveMatchError(message, reason);
	Object.defineProperty(error, Symbol.for("posthog.requiresServerRegexEvaluation"), { value: true });
	return error;
}
function checkCohortExists(cohortId, cohortProperties) {
	if (!(cohortId in cohortProperties)) throw new RequiresServerEvaluation(`cohort ${cohortId} not found in local cohorts - likely a static cohort that requires server evaluation`);
}
async function matchCohort(property, propertyValues, cohortProperties, debugMode = false, flagDependencyEvaluator, propertyMatchingVersion, knownAbsentKeys, personFilterScope, timeZone) {
	const cohortId = String(property.value);
	checkCohortExists(cohortId, cohortProperties);
	const propertyGroup = cohortProperties[cohortId];
	const inCohort = await matchPropertyGroup(propertyGroup, propertyValues, cohortProperties, debugMode, flagDependencyEvaluator, propertyMatchingVersion, knownAbsentKeys, personFilterScope, timeZone);
	return "not_in" === property.operator ? !inCohort : inCohort;
}
async function matchPropertyGroup(propertyGroup, propertyValues, cohortProperties, debugMode = false, flagDependencyEvaluator, propertyMatchingVersion, knownAbsentKeys, personFilterScope, timeZone) {
	if (!propertyGroup || 0 === Object.keys(propertyGroup).length) return true;
	const propertyGroupType = "property" === propertyGroup.type ? "AND" : propertyGroup.type;
	if ("AND" !== propertyGroupType && "OR" !== propertyGroupType) throw new RequiresServerEvaluation(`Unsupported cohort property group type: ${propertyGroup.type}`);
	const properties = propertyGroup.values;
	if (!properties || 0 === properties.length) return "AND" === propertyGroupType;
	let inconclusiveReason;
	let regexError;
	if ("values" in properties[0]) {
		for (const prop of properties) try {
			const matches = await matchPropertyGroup(prop, propertyValues, cohortProperties, debugMode, flagDependencyEvaluator, propertyMatchingVersion, knownAbsentKeys, personFilterScope, timeZone);
			if ("AND" === propertyGroupType) {
				if (!matches) return false;
			} else if (matches) return true;
		} catch (err) {
			if (err instanceof RequiresServerEvaluation) throw err;
			if (err instanceof InconclusiveMatchError) {
				if (debugMode) console.debug(`Failed to compute property ${prop} locally: ${err}`);
				inconclusiveReason = pickUnresolvedReason(inconclusiveReason, err.reason);
				if (Symbol.for("posthog.requiresServerRegexEvaluation") in err) regexError = err;
			} else throw err;
		}
		if (inconclusiveReason) throw preserveRegexUncertainty(new InconclusiveMatchError("Can't match cohort without a given cohort property value", inconclusiveReason), regexError);
		return "AND" === propertyGroupType;
	}
	for (const prop of properties) try {
		let matches;
		if ("cohort" === prop.type) matches = await matchCohort(prop, propertyValues, cohortProperties, debugMode, flagDependencyEvaluator, propertyMatchingVersion, knownAbsentKeys, personFilterScope, timeZone);
		else if ("flag" === prop.type) {
			if (!flagDependencyEvaluator) throw new InconclusiveMatchError(`Flag dependency '${prop.key || "unknown"}' cannot be evaluated without a flag dependency evaluator`);
			matches = await flagDependencyEvaluator(prop);
		} else matches = personFilterScope && "person" === prop.type ? matchProperty(prop, personFilterScope.properties, void 0, propertyMatchingVersion, personFilterScope.knownAbsentKeys, timeZone) : matchProperty(prop, propertyValues, void 0, propertyMatchingVersion, knownAbsentKeysForFilter(prop, knownAbsentKeys, null), timeZone);
		const negation = prop.negation || false;
		if ("AND" === propertyGroupType) {
			if (!matches && !negation) return false;
			if (matches && negation) return false;
		} else {
			if (matches && !negation) return true;
			if (!matches && negation) return true;
		}
	} catch (err) {
		if (err instanceof RequiresServerEvaluation) throw err;
		if (err instanceof InconclusiveMatchError) {
			if (debugMode) console.debug(`Failed to compute property ${prop} locally: ${err}`);
			inconclusiveReason = pickUnresolvedReason(inconclusiveReason, err.reason);
			if (Symbol.for("posthog.requiresServerRegexEvaluation") in err) regexError = err;
		} else throw err;
	}
	if (inconclusiveReason) throw preserveRegexUncertainty(new InconclusiveMatchError("can't match cohort without a given cohort property value", inconclusiveReason), regexError);
	return "AND" === propertyGroupType;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/error-tracking/trace-context.mjs
var TRACE_ID_PATTERN = /^[0-9a-f]{32}$/i;
var SPAN_ID_PATTERN = /^[0-9a-f]{16}$/i;
var OTEL_API_GLOBAL_KEY = Symbol.for("opentelemetry.js.api.1");
var SPAN_CONTEXT_KEY = Symbol.for("OpenTelemetry Context Key SPAN");
async function getActiveTraceProperties() {
	try {
		const spanContext = (globalThis[OTEL_API_GLOBAL_KEY]?.context?.active().getValue(SPAN_CONTEXT_KEY))?.spanContext();
		const traceId = spanContext?.traceId;
		const spanId = spanContext?.spanId;
		if ("string" == typeof traceId && "string" == typeof spanId && TRACE_ID_PATTERN.test(traceId) && SPAN_ID_PATTERN.test(spanId) && !/^0+$/.test(traceId) && !/^0+$/.test(spanId)) return {
			$trace_id: traceId.toLowerCase(),
			$span_id: spanId.toLowerCase()
		};
	} catch {}
	return {};
}
//#endregion
//#region node_modules/posthog-node/dist/storage-memory.mjs
var PostHogMemoryStorage = class {
	getProperty(key) {
		return this._memoryStorage[key];
	}
	setProperty(key, value) {
		this._memoryStorage[key] = null !== value ? value : void 0;
	}
	constructor() {
		this._memoryStorage = {};
	}
};
//#endregion
//#region node_modules/posthog-node/dist/remote-config-errors.mjs
var RemoteConfigPayloadError = class extends Error {
	constructor(flagKey, statusCode) {
		super(`Failed to fetch remote config payload for flag "${flagKey}": status=${statusCode}`), this.flagKey = flagKey, this.statusCode = statusCode, this.name = "RemoteConfigPayloadError";
	}
};
//#endregion
//#region node_modules/posthog-node/dist/capture-lane/lane.mjs
var MAX_REPORTED_LOCAL_DROPS = 100;
var emptyTally = () => ({
	queueFull: 0,
	tooLarge: 0,
	tooLargeLimit: 1 / 0,
	invalid: 0,
	unserializable: 0,
	sample: []
});
var LOCAL_DROP_DETAILS = {
	queueFull: "queue full",
	tooLarge: "event too large",
	invalid: "invalid event",
	unserializable: "unserializable event"
};
var CaptureLane = class {
	constructor(config, hooks) {
		this.queue = [];
		this.activeFlush = null;
		this.queuedFlush = null;
		this.abortController = new AbortController();
		this.localDrops = emptyTally();
		this.acceptedCount = 0;
		this.holdingWithoutTimer = false;
		this.config = config;
		this.hooks = hooks;
		this.now = hooks.now ?? Date.now;
	}
	get length() {
		return this.queue.length;
	}
	get accepted() {
		return this.acceptedCount;
	}
	enqueue(message) {
		const checked = this.check(message);
		if ("drop" in checked) {
			this.recordLocalDrop(checked.uuid, checked.drop);
			this.armFlushTimer();
			return;
		}
		if (this.queue.length >= this.config.maxQueueSize) this.recordLocalDrop(this.queue.shift().uuid, "queueFull");
		this.queue.push({
			...checked.event,
			message: checked.message ?? message
		});
		if (this.queue.length >= this.config.flushAt) this.flushInBackground();
		else this.armFlushTimer();
		this.reportHolding();
	}
	async sendImmediate(message) {
		const checked = this.check(message);
		if ("drop" in checked) {
			const tally = emptyTally();
			this.addToTally(tally, checked.uuid, checked.drop);
			this.reportTally(tally);
			return;
		}
		const event = {
			...checked.event,
			message: checked.message ?? message
		};
		await this.hooks.sender.send([event], {
			signal: this.abortController.signal,
			...this.sizeRefusalOptions()
		});
	}
	dropUnserializable(uuid, immediate) {
		if (immediate) {
			const tally = emptyTally();
			this.addToTally(tally, uuid, "unserializable");
			this.reportTally(tally);
			return;
		}
		this.recordLocalDrop(uuid, "unserializable");
		this.armFlushTimer();
	}
	check(message) {
		let event;
		try {
			event = serializeV1Event(message);
			if (wireProblem(message)) return {
				uuid: event.uuid,
				drop: "invalid"
			};
		} catch {
			return {
				uuid: String(message.uuid),
				drop: "unserializable"
			};
		}
		return this.fit(message, event);
	}
	fit(message, event) {
		if (!this.isTooLarge(event)) return { event };
		return this.fitWithoutAiContent(message, event) ?? {
			uuid: event.uuid,
			drop: "tooLarge"
		};
	}
	fitWithoutAiContent(message, event) {
		if (!this.config.removeAiContentWhenTooLarge) return;
		const stripped = this.serializedWithoutAiContent(event);
		if (!stripped || this.isTooLarge(stripped.event)) return;
		this.safely(() => this.hooks.onAiContentRemoved?.(String(message.event), event.propertiesBytes, stripped.event.propertiesBytes, this.config.maxEventBytes()));
		return {
			event: stripped.event,
			message: {
				...message,
				properties: stripped.properties
			}
		};
	}
	serializedWithoutAiContent(event) {
		try {
			const serialized = JSON.parse(event.json);
			const properties = removeAiContent({ properties: serialized.properties }, event.propertiesBytes)?.properties;
			if ("object" != typeof properties || null === properties || Array.isArray(properties)) return;
			return {
				event: serializeBuiltV1Event({
					...serialized,
					properties
				}),
				properties
			};
		} catch {
			return;
		}
	}
	sizeRefusalOptions() {
		return this.config.removeAiContentWhenTooLarge ? { stripAiContent: (event, limit) => this.stripRefusedAiContent(event, limit) } : {};
	}
	stripRefusedAiContent(event, limit) {
		const stripped = this.serializedWithoutAiContent(event);
		if (!stripped || this.isTooLarge(stripped.event)) return;
		this.safely(() => this.hooks.onAiContentRemoved?.(String(event.message.event), event.propertiesBytes, stripped.event.propertiesBytes, limit));
		return Object.assign(event, stripped.event, { message: {
			...event.message,
			properties: stripped.properties
		} });
	}
	flush() {
		if (this.queuedFlush) return this.queuedFlush;
		if (!this.activeFlush) return this.startFlush();
		const queued = this.activeFlush.then(() => {
			this.queuedFlush = null;
			return this.startFlush();
		});
		this.queuedFlush = queued;
		return queued;
	}
	async drain(deadlineMs) {
		this.abortAt(deadlineMs);
		let acceptedBefore;
		do {
			acceptedBefore = this.acceptedCount;
			await this.flush();
		} while (this.queue.length > 0 && this.acceptedCount !== acceptedBefore && !this.abortController.signal.aborted);
	}
	endDrain() {
		clearTimeout(this.abortTimer);
		this.abortTimer = void 0;
		if (this.abortController.signal.aborted) this.abortController = new AbortController();
	}
	finishShutdown() {
		clearTimeout(this.abortTimer);
		this.abortTimer = void 0;
		this.clearFlushTimer();
		this.reportLocalDrops(this.queue.splice(0));
		if (this.abortController.signal.aborted) this.abortController = new AbortController();
		this.reportHolding();
	}
	startFlush() {
		const flush = this.runFlushCycle().finally(() => {
			if (this.activeFlush === flush) this.activeFlush = null;
		});
		this.activeFlush = flush;
		return flush;
	}
	flushInBackground() {
		if (this.queuedFlush) return;
		const flush = this.flush();
		this.safely(() => this.hooks.onBackgroundFlush?.(flush));
	}
	async runFlushCycle() {
		this.clearFlushTimer();
		await Promise.resolve();
		const budget = this.queue.length;
		const sent = [];
		let taken = 0;
		try {
			while (taken < budget && this.queue.length > 0) {
				const queuedBefore = this.queue.length;
				const batch = this.takeBatch();
				const takenNow = queuedBefore - this.queue.length;
				if (0 === takenNow) break;
				taken += takenNow;
				if (0 === batch.length) continue;
				let unsent;
				try {
					unsent = await this.hooks.sender.send(batch, {
						signal: this.abortController.signal,
						keepUnsent: true,
						...this.sizeRefusalOptions(),
						onAccepted: (count) => this.acceptedCount += count
					});
				} catch (error) {
					this.safely(() => this.hooks.onError(error));
					continue;
				}
				const requeued = new Set(unsent);
				for (const event of batch) if (!requeued.has(event)) sent.push(event.message);
				if (unsent.length > 0) {
					this.requeue(unsent);
					break;
				}
			}
		} catch (error) {
			this.safely(() => this.hooks.onError(error));
		} finally {
			if (sent.length > 0) this.safely(() => this.hooks.onFlush(sent));
			this.reportLocalDrops();
			if (this.queue.length > 0) this.armFlushTimer();
			this.reportHolding();
		}
	}
	reportHolding() {
		const holding = !this.config.flushIntervalMs && this.queue.length > 0;
		if (holding !== this.holdingWithoutTimer) {
			this.holdingWithoutTimer = holding;
			this.safely(() => this.hooks.onHoldingWithoutTimer?.(holding));
		}
	}
	takeBatch() {
		const batch = [];
		let bytes = 0;
		let consumed = 0;
		while (consumed < this.queue.length && batch.length < this.config.maxBatchSize) {
			const next = this.refit(this.queue[consumed]);
			if (!next) {
				consumed++;
				continue;
			}
			this.queue[consumed] = next;
			if (batch.length > 0 && bytes + next.bytes > this.config.targetBatchBytes) break;
			bytes += next.bytes;
			batch.push(next);
			consumed++;
		}
		this.queue.splice(0, consumed);
		return batch;
	}
	refit(queued) {
		const checked = this.fit(queued.message, queued);
		if ("drop" in checked) return void this.recordLocalDrop(checked.uuid, checked.drop);
		return checked.message ? {
			...checked.event,
			message: checked.message
		} : queued;
	}
	requeue(events) {
		this.queue.unshift(...events);
		while (this.queue.length > this.config.maxQueueSize) this.recordLocalDrop(this.queue.shift().uuid, "queueFull");
		this.hooks.logger.debug(`Kept ${events.length} event(s) for ${this.config.endpoint} after a network failure; the next flush sends them`);
	}
	isTooLarge(event) {
		return ("properties" === this.config.maxEventBytesOf ? event.propertiesBytes : event.bytes) > this.config.maxEventBytes();
	}
	recordLocalDrop(uuid, reason) {
		this.addToTally(this.localDrops, uuid, reason);
	}
	addToTally(tally, uuid, reason) {
		tally[reason]++;
		if ("tooLarge" === reason) tally.tooLargeLimit = Math.min(tally.tooLargeLimit, this.config.maxEventBytes());
		if (void 0 !== uuid && tally.sample.length < MAX_REPORTED_LOCAL_DROPS) tally.sample.push({
			uuid,
			details: LOCAL_DROP_DETAILS[reason]
		});
	}
	reportLocalDrops(leftovers = []) {
		const tally = this.localDrops;
		this.localDrops = emptyTally();
		this.reportTally(tally, leftovers);
	}
	reportTally(tally, leftovers = []) {
		const errors = [];
		const loss = new CaptureLossTally();
		const { endpoint } = this.config;
		if (leftovers.length > 0) {
			const error = new CaptureError({
				endpoint,
				requestId: "",
				drops: [],
				retryExhausted: leftovers.map((event) => event.uuid)
			});
			error.message = `${leftovers.length} event(s) for ${endpoint} were still queued when shutdown ended and were not sent`;
			errors.push(error);
			loss.add("still queued when shutdown ended", leftovers.length);
		}
		const total = tally.queueFull + tally.tooLarge + tally.invalid + tally.unserializable;
		if (total > 0) {
			const { maxQueueSize, maxEventBytesOf } = this.config;
			const maxEventBytes = tally.tooLargeLimit;
			const reasons = [];
			if (tally.queueFull > 0) reasons.push(`${tally.queueFull} because the queue was full (${maxQueueSize} events)`);
			if (tally.tooLarge > 0) {
				const measured = "properties" === maxEventBytesOf ? "properties larger" : "larger";
				reasons.push(`${tally.tooLarge} with ${measured} than ${maxEventBytes} bytes`);
			}
			if (tally.invalid > 0) reasons.push(`${tally.invalid} with a missing, empty or malformed event name or id`);
			if (tally.unserializable > 0) reasons.push(`${tally.unserializable} with a value that could not be serialized`);
			const error = new CaptureError({
				endpoint,
				requestId: "",
				drops: tally.sample,
				retryExhausted: []
			});
			error.message = `Dropped ${total} event(s) for ${endpoint} before sending: ${reasons.join(", ")}`;
			errors.push(error);
			loss.add(`dropped because the queue was full (${maxQueueSize} events)`, tally.queueFull);
			const measured = "properties" === maxEventBytesOf ? "their properties were" : "they were";
			loss.add(`dropped because ${measured} larger than ${maxEventBytes} bytes`, tally.tooLarge);
			loss.add("dropped because the event name or an id was missing, empty or malformed", tally.invalid);
			loss.add("dropped because a value could not be serialized", tally.unserializable);
		}
		if (errors.length > 0) this.safely(() => this.hooks.onLocalDrops(errors, describeCaptureLoss(endpoint, loss)));
	}
	armFlushTimer() {
		if (this.flushTimer || !this.config.flushIntervalMs) return;
		this.flushTimer = safeSetTimeout(() => {
			this.flushTimer = void 0;
			this.flushInBackground();
		}, this.config.flushIntervalMs);
	}
	clearFlushTimer() {
		clearTimeout(this.flushTimer);
		this.flushTimer = void 0;
	}
	abortAt(deadlineMs) {
		clearTimeout(this.abortTimer);
		const abort = () => this.abortController.abort(/* @__PURE__ */ new Error("PostHog shutdown deadline reached"));
		const delayMs = deadlineMs - this.now();
		if (delayMs <= 0) return void abort();
		this.abortTimer = safeSetTimeout(abort, delayMs);
	}
	safely(fn) {
		try {
			fn();
		} catch (error) {
			this.hooks.logger.error("Capture lane hook failed:", error);
		}
	}
};
//#endregion
//#region node_modules/posthog-node/dist/capture-lane/limits.mjs
var CAPTURE_BATCH_TARGET_BYTES = 5242880;
var ANALYTICS_MAX_EVENT_BYTES = 10485760;
var DEFAULT_AI_REQUEST_TIMEOUT_MS = 3e4;
var DEFAULT_AI_MAX_QUEUE_SIZE = 1e3;
var isIntegerInRange = (value, min, max) => "number" == typeof value && Number.isInteger(value) && value >= min && value <= max;
function resolveCaptureSettings(options, logInvalid) {
	return {
		maxRetries: resolveMaxRetries(options, logInvalid),
		analytics: {
			compression: resolveCompression("captureCompression", options.captureCompression, logInvalid) ?? (options.disableCompression ? "none" : "gzip"),
			requestTimeoutMs: options.requestTimeout ?? 1e4
		},
		ai: {
			compression: resolveCompression("captureAiCompression", options.captureAiCompression, logInvalid) ?? "gzip",
			requestTimeoutMs: resolvePositive("captureAiRequestTimeoutMs", options.captureAiRequestTimeoutMs, DEFAULT_AI_REQUEST_TIMEOUT_MS, logInvalid, { integer: false }),
			maxQueueSize: resolvePositive("captureAiMaxQueueSize", options.captureAiMaxQueueSize, DEFAULT_AI_MAX_QUEUE_SIZE, logInvalid, { integer: true }),
			maxEventBytes: resolveAiMaxEventBytes(options.captureAiMaxEventBytes, logInvalid)
		}
	};
}
function resolveCompression(name, value, logInvalid) {
	if (null == value) return;
	if (CAPTURE_COMPRESSIONS.includes(value)) return value;
	logInvalid(`${name} must be one of ${CAPTURE_COMPRESSIONS.map((codec) => `'${codec}'`).join(", ")}; using the default.`);
}
var MAX_SETTING_VALUE = 2147483647;
function resolvePositive(name, value, fallback, logInvalid, { integer }) {
	if (null == value) return fallback;
	if ("number" == typeof value && value > 0 && value <= MAX_SETTING_VALUE && (integer ? Number.isSafeInteger(value) : Number.isFinite(value))) return value;
	logInvalid(`${name} must be a positive ${integer ? "integer" : "number"} up to ${MAX_SETTING_VALUE}; using the default.`);
	return fallback;
}
function resolveMaxRetries(options, logInvalid) {
	const { captureMaxRetries, fetchRetryCount } = options;
	if (null != captureMaxRetries) {
		if (isIntegerInRange(captureMaxRetries, 0, 9)) return captureMaxRetries;
		logInvalid(`captureMaxRetries must be an integer from 0 to 9; using the default.`);
	}
	if ("number" == typeof fetchRetryCount && Number.isFinite(fetchRetryCount)) return Math.min(Math.max(Math.trunc(fetchRetryCount), 0), 9);
	return 3;
}
//#endregion
//#region node_modules/posthog-node/dist/event-defaults.mjs
var NESTED_FILL_PROPERTIES = /* @__PURE__ */ new Set([
	"$set",
	"$set_once",
	"$groups",
	"$group_set"
]);
var LIBRARY_PROPERTIES = /* @__PURE__ */ new Set(["$lib", "$lib_version"]);
function isPresentString(value) {
	return "string" == typeof value && value.length > 0;
}
function isUnsetValue(key, value) {
	return LIBRARY_PROPERTIES.has(key) ? !isPresentString(value) : void 0 === value;
}
function isUnsetProperty(properties, key) {
	return isUnsetValue(key, properties[key]);
}
function fillLibraryProperties(properties, libraryId, libraryVersion) {
	if (isUnsetProperty(properties, "$lib")) {
		properties.$lib = libraryId;
		properties.$lib_version = libraryVersion;
	} else if (properties.$lib === libraryId && isUnsetProperty(properties, "$lib_version")) properties.$lib_version = libraryVersion;
}
function isUnsetOption(options, key) {
	return void 0 === options[key] || null === options[key];
}
function fillProperties(properties, layers, skipKeys = []) {
	for (const layer of layers) if (layer) for (const [key, value] of Object.entries(layer)) {
		if (isUnsetValue(key, value) || skipKeys.includes(key)) continue;
		const existing = properties[key];
		if (isUnsetValue(key, existing)) properties[key] = value;
		else if (NESTED_FILL_PROPERTIES.has(key) && isMergeableObject(existing) && isMergeableObject(value)) properties[key] = fillNested(existing, value);
	}
}
function fillOptions(options, layers) {
	for (const layer of layers) if (layer) {
		for (const [key, value] of Object.entries(layer)) if (void 0 !== value && isUnsetOption(options, key)) options[key] = value;
	}
}
var IDENTIFY_STYLE_EVENTS = /* @__PURE__ */ new Set([
	"$identify",
	"$create_alias",
	"$merge_dangerously",
	"$groupidentify",
	"$set",
	"$set_once"
]);
function fillIdentifyStylePersonProfile(event, options, callerLegacyValue, hasDistinctId) {
	if (!IDENTIFY_STYLE_EVENTS.has(event) || !isUnsetOption(options, "process_person_profile")) return;
	if (null != callerLegacyValue) options.process_person_profile = callerLegacyValue;
	else if (hasDistinctId) options.process_person_profile = true;
}
function dropIdentifyStyleLegacyPersonProfile(event, options, properties) {
	if (IDENTIFY_STYLE_EVENTS.has(event) && !isUnsetOption(options, "process_person_profile")) delete properties[EVENT_OPTION_LEGACY_PROPERTIES.process_person_profile];
}
function isMergeableObject(value) {
	if (!isPlainObject$1(value)) return false;
	try {
		return "function" != typeof value.toJSON;
	} catch {
		return false;
	}
}
function fillNested(existing, defaults) {
	const filled = { ...existing };
	for (const [key, value] of Object.entries(defaults)) if (void 0 === filled[key] && void 0 !== value) filled[key] = value;
	return filled;
}
function snapshotLayer(layer) {
	return isPlainObject$1(layer) ? { ...layer } : void 0;
}
//#endregion
//#region node_modules/posthog-node/dist/ai-capture/routing.mjs
var AI_CAPTURE_ROUTE = "ai-capture";
//#endregion
//#region node_modules/posthog-node/dist/extensions/context/listeners.mjs
var REGISTRY_KEY$1 = Symbol.for("posthog-node.context-listeners");
var registryHolder$1 = globalThis;
var listeners = registryHolder$1[REGISTRY_KEY$1] ??= /* @__PURE__ */ new WeakMap();
function notifyContextListeners(client, requestEntry = false) {
	for (const listener of listeners.get(client) ?? []) try {
		listener(requestEntry);
	} catch {}
}
//#endregion
//#region node_modules/posthog-node/dist/emails/errors.mjs
var EmailError = class extends Error {
	constructor(params) {
		super(params.message, void 0 === params.cause ? void 0 : { cause: params.cause });
		this.name = emailErrorName(params.statusCode, params.code);
		this.code = params.code;
		this.statusCode = params.statusCode;
		this.why = params.why;
		this.fix = params.fix;
		this.docsUrl = params.docsUrl;
		this.field = params.field;
		this.retryAfterMs = params.retryAfterMs;
		this.messageId = params.messageId;
		this.results = params.results;
	}
};
var LIMIT_CODES = /* @__PURE__ */ new Set(["too_many_attachments", "message_too_large"]);
function emailErrorName(status, code) {
	if ("missing_secret_key" === code || 401 === status) return "missing_api_key";
	if (void 0 === status) {
		if ("network_error" === code) return "service_unavailable";
		return code.startsWith("invalid_") || LIMIT_CODES.has(code) ? "validation_error" : "application_error";
	}
	if ("attachment_upload_failed" === code) return status >= 500 ? "service_unavailable" : "application_error";
	switch (status) {
		case 400: return "validation_error";
		case 403: return "invalid_permission";
		case 404: return "not_found";
		case 409:
			if ("template_outdated" === code) return "validation_error";
			return "batch_unavailable" === code ? "application_error" : "concurrent_idempotent_requests";
		case 422: return "idempotency_key_reused" === code ? "invalid_idempotent_request" : "validation_error";
		case 429: return "quota_limited" === code ? "monthly_quota_exceeded" : "rate_limit_exceeded";
		case 503: return "service_unavailable";
		default: return "application_error";
	}
}
//#endregion
//#region node_modules/posthog-node/dist/emails/attachments.mjs
var MAX_ATTACHMENTS = 10;
var MAX_MESSAGE_BYTES = 4e7;
var MESSAGE_HEADERS_BYTES = 65536;
var SUBJECT_BYTES_PER_ENCODED_WORD = 42;
var ENCODED_WORD_BYTES = 75;
var MESSAGE_LIMIT = "40 MB after Base64 encoding, about 29 MB of files";
var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
function attachmentFiles(attachments, { html, text, subject }) {
	if (!Array.isArray(attachments)) throw invalid$2("attachments must be a list of files.", "attachments");
	if (attachments.length > MAX_ATTACHMENTS) throw new EmailError({
		code: "too_many_attachments",
		message: `An email carries at most ${MAX_ATTACHMENTS} files, so no email was sent.`,
		field: "attachments",
		fix: `Attach at most ${MAX_ATTACHMENTS} files, and link to any others from the email body.`
	});
	const checked = Array.from(attachments, checkedAttachment);
	refuseMessageOverLimit(checked.map(({ size }) => size), [html ?? "", text || html || ""], subject);
	return checked.map(({ content, size, ...file }) => ({
		...file,
		bytes: "string" == typeof content ? bytesOfBase64(content) : new Uint8Array(content)
	}));
}
function refuseRenderedMessageOverLimit(files, content) {
	const html = "string" == typeof content.html ? content.html : "";
	const text = "string" == typeof content.text ? content.text : "";
	refuseMessageOverLimit(files.map(({ bytes }) => bytes.byteLength), [html, text || html], "string" == typeof content.subject ? content.subject : "");
}
async function hashedFiles(files) {
	return Promise.all(files.map(async (file, index) => ({
		...file,
		sha256: await sha256Hex(file.bytes),
		field: `attachments__${index}`
	})));
}
function attachmentReference({ sha256, filename, contentType, contentId }) {
	return {
		sha256,
		filename,
		...void 0 !== contentType && { content_type: contentType },
		...void 0 !== contentId && { content_id: contentId }
	};
}
function checkedAttachment(attachment, index) {
	if ("object" != typeof attachment || null === attachment || Array.isArray(attachment) || ArrayBuffer.isView(attachment)) throw invalid$2("An attachment is an object with filename and content. Pass the file's bytes as its content.", `attachments__${index}`);
	const { filename, content, contentType, contentId, path, ...unsupported } = attachment;
	if (void 0 !== path) throw invalid$2("PostHog can't fetch an attachment from a path or URL. Read the file and pass its content instead.", `attachments__${index}__path`);
	const unsupportedKey = Object.entries(unsupported).find(([, value]) => void 0 !== value)?.[0];
	if (void 0 !== unsupportedKey) throw invalid$2(`An attachment takes filename, content, contentType and contentId, not ${unsupportedKey}.`, `attachments__${index}__${unsupportedKey}`);
	if ("string" != typeof filename || "" === filename) throw invalid$2("An attachment needs a filename, such as 'invoice.pdf'.", `attachments__${index}__filename`);
	if ("string" != typeof content && !(content instanceof Uint8Array)) throw invalid$2("An attachment needs content: a Buffer, a Uint8Array or a Base64 string.", `attachments__${index}__content`);
	if ("string" == typeof content && !isBase64(content)) throw invalid$2("An attachment's content string must be Base64. Pass text as a Buffer or a Uint8Array.", `attachments__${index}__content`);
	if (void 0 !== contentType && "string" != typeof contentType) throw invalid$2("An attachment's contentType must be a string, such as 'application/pdf'.", `attachments__${index}__contentType`);
	if (void 0 !== contentId && "string" != typeof contentId) throw invalid$2("An attachment's contentId must be a string.", `attachments__${index}__contentId`);
	const size = "string" == typeof content ? base64DecodedBytes(content) : content.byteLength;
	if (0 === size) throw invalid$2("An attachment needs at least one byte.", `attachments__${index}__content`);
	return {
		filename,
		content,
		size,
		...void 0 !== contentType && { contentType },
		...void 0 !== contentId && { contentId }
	};
}
function isBase64(text) {
	return text.length % 4 === 0 && BASE64_PATTERN.test(text);
}
function base64DecodedBytes(text) {
	const padding = text.endsWith("==") ? 2 : text.endsWith("=") ? 1 : 0;
	return text.length / 4 * 3 - padding;
}
function bytesOfBase64(text) {
	if ("u" > typeof Buffer) return Buffer.from(text, "base64");
	const binary = atob(text);
	const bytes = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
	return bytes;
}
function refuseMessageOverLimit(fileSizes, bodies, subject) {
	if (0 === fileSizes.length) return;
	const encoder = new TextEncoder();
	const sizes = [...fileSizes, ...bodies.map((body) => encoder.encode(body).byteLength)];
	const headersBytes = MESSAGE_HEADERS_BYTES + Math.ceil(encoder.encode(subject).byteLength / SUBJECT_BYTES_PER_ENCODED_WORD) * ENCODED_WORD_BYTES;
	if (sizes.reduce((total, size) => total + base64LinesBytes(size), headersBytes) > MAX_MESSAGE_BYTES) throw new EmailError({
		code: "message_too_large",
		message: `These files make the email larger than ${MESSAGE_LIMIT}, so no email was sent.`,
		field: "attachments",
		why: "PostHog's email provider takes emails up to 40 MB, and Base64 encoding makes each file about a third larger.",
		fix: "Send fewer or smaller files, or link to large files from the email body."
	});
}
function base64LinesBytes(size) {
	return Math.ceil(4 * Math.ceil(size / 3) * 78 / 76);
}
async function sha256Hex(bytes) {
	const digest = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", bytes));
	return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function invalid$2(message, field) {
	return new EmailError({
		code: "invalid_attachment",
		message,
		field
	});
}
//#endregion
//#region node_modules/posthog-node/dist/emails/replies.mjs
function warningsOf(fields) {
	const warnings = [];
	if (Array.isArray(fields.warnings)) {
		for (const warning of fields.warnings) if (isRecord(warning)) warnings.push({
			code: json_reply_text(warning.code) ?? "warning",
			message: json_reply_text(warning.detail) ?? json_reply_text(warning.message) ?? "",
			fix: json_reply_text(warning.fix)
		});
	}
	return warnings;
}
function replyError(fields, status, retryAfterMs) {
	return new EmailError({
		code: json_reply_text(fields.code) ?? "api_error",
		message: json_reply_text(fields.detail) ?? `PostHog answered HTTP ${status}.`,
		statusCode: status,
		why: json_reply_text(fields.why),
		fix: json_reply_text(fields.fix),
		docsUrl: json_reply_text(fields.docs_url),
		field: json_reply_text(fields.attr),
		retryAfterMs
	});
}
//#endregion
//#region node_modules/posthog-node/dist/emails/batch.mjs
var IDEMPOTENCY_KEY_PATTERN = /^[\x21-\x7e]{1,255}$/;
var BATCH_MAX_RECIPIENTS = 100;
var RECIPIENT_FIELDS = /* @__PURE__ */ new Set([
	"to",
	"distinctId",
	"templateData",
	"idempotencyKey"
]);
function fieldsOf(source, names) {
	const object = Object(source ?? {});
	const fields = Object.create(null);
	for (const name of /* @__PURE__ */ new Set([...Object.keys(object), ...names])) fields[name] = object[name];
	return fields;
}
function prepareRecipients(recipients, templateForm, sendFields) {
	const count = Array.isArray(recipients) ? recipients.length : void 0;
	if (!Array.isArray(recipients) || "number" != typeof count || !Number.isInteger(count) || count < 1) throw new EmailError({
		code: "invalid_recipients",
		message: "recipients must be a nonempty array of recipients, such as [{ to: \"ada@example.com\" }], so no email was sent.",
		field: "recipients"
	});
	if (count > BATCH_MAX_RECIPIENTS) throw new EmailError({
		code: "invalid_recipients",
		message: `A batch takes at most ${BATCH_MAX_RECIPIENTS} recipients, and this one has ${count}, so no email was sent.`,
		field: "recipients",
		why: "A batch is one request to PostHog, which takes at most 100 recipients.",
		fix: `Split the recipients into batches of at most ${BATCH_MAX_RECIPIENTS}, and send each with emails.batch().`
	});
	const keys = /* @__PURE__ */ new Map();
	const slots = [];
	for (let index = 0; index < count; index++) {
		const recipient = Object.hasOwn(recipients, index) ? recipients[index] : void 0;
		slots.push(prepareRecipient(recipient, index, templateForm, keys, sendFields));
	}
	return slots;
}
function prepareRecipient(recipient, index, templateForm, keys, sendFields) {
	const at = `recipients[${index}]`;
	if (!isRecord(recipient)) throw invalid$1("invalid_recipient", `${at} must be an object with to, so no email was sent.`, at);
	const fields = fieldsOf(recipient, sendFields);
	const unknown = Object.keys(fields).find((name) => void 0 !== fields[name] && !RECIPIENT_FIELDS.has(name));
	if (void 0 !== unknown) throw new EmailError({
		code: "invalid_form",
		message: `A batch recipient doesn't take ${unknown}, so no email was sent.`,
		field: `${at}.${unknown}`,
		fix: "Give each recipient only to, distinctId, templateData and idempotencyKey, and set the rest on the batch."
	});
	const { to, distinctId, templateData, idempotencyKey } = fields;
	if ("string" != typeof to || !to.trim()) throw invalid$1("invalid_recipient", `${at}.to must be one email address as a nonempty string.`, `${at}.to`);
	if (void 0 !== distinctId && ("string" != typeof distinctId || !distinctId)) throw invalid$1("invalid_distinct_id", `${at}.distinctId must be a nonempty string.`, `${at}.distinctId`);
	if (void 0 !== templateData && !templateForm) throw new EmailError({
		code: "invalid_form",
		message: "A batch with templateKey takes no templateData per recipient, so no email was sent.",
		field: `${at}.templateData`,
		fix: "Remove templateData, or send a template made in PostHog with templateId."
	});
	if (void 0 !== templateData && !isRecord(templateData)) throw invalid$1("invalid_template_data", `${at}.templateData must be an object.`, `${at}.templateData`);
	if (void 0 !== idempotencyKey && ("string" != typeof idempotencyKey || !IDEMPOTENCY_KEY_PATTERN.test(idempotencyKey))) throw invalid$1("invalid_idempotency_key", `${at}.idempotencyKey must be 1 to 255 visible ASCII characters without spaces.`, `${at}.idempotencyKey`);
	const key = idempotencyKey ?? globalThis.crypto.randomUUID();
	const first = keys.get(key);
	if (void 0 !== first) throw new EmailError({
		code: "invalid_idempotency_key",
		message: `recipients[${first}] and ${at} have the same idempotencyKey, so no email was sent.`,
		field: `${at}.idempotencyKey`,
		why: "PostHog queues one email per key, so the second recipient would get no email.",
		fix: "Give each recipient its own key."
	});
	keys.set(key, index);
	return {
		index,
		to,
		idempotencyKey: key,
		wire: safeJsonStringify({
			to,
			...void 0 !== distinctId && { distinct_id: distinctId },
			...void 0 !== templateData && { message_data: templateData },
			idempotency_key: key
		}),
		status: "unconfirmed",
		id: null,
		replayed: false
	};
}
function batchBody(shared, slots) {
	const json = safeJsonStringify(shared);
	return `${json.slice(0, -1)}${"{}" === json ? "" : ","}"recipients":[${slots.map(({ wire }) => wire).join(",")}]}`;
}
function recordAnswer(sent, { status, text: body, retryAfterMs }, mayHaveQueuedBefore, templateForm) {
	const fields = replyFields(parseJson(body));
	if (status < 200 || status >= 300) throw batchReplyError(fields, status, retryAfterMs, templateForm);
	const answers = Array.isArray(fields.results) ? fields.results : [];
	if (answers.length !== sent.length) throw new EmailError({
		code: "api_error",
		message: "PostHog answered the batch without a result for each recipient.",
		statusCode: status
	});
	sent.forEach((slot, position) => {
		const answer = replyFields(answers[position]);
		const id = json_reply_text(answer.message_id);
		const error = isRecord(answer.error) ? answer.error : void 0;
		if ("queued" === answer.status && id && (void 0 === answer.error || null === answer.error)) {
			slot.status = "queued";
			slot.id = id;
			slot.replayed = true === answer.replayed;
			return;
		}
		if (!error) return void recordUnanswered(slot, new EmailError({
			code: "api_error",
			message: "PostHog answered without a result.",
			statusCode: status
		}));
		const given = json_reply_text(error.code);
		const coded = given?.trim() ? given : void 0;
		const code = coded ?? "api_error";
		const unconfirmed = void 0 === coded || (409 === error.status ? "batch_unavailable" !== code || mayHaveQueuedBefore : "idempotency_key_reused" !== code && (true === error.retryable || "delivery_unavailable" === code || "idempotency_key_in_flight" === code || mayHaveQueuedBefore));
		const refusal = new EmailError({
			code,
			message: json_reply_text(error.detail) ?? `PostHog refused this recipient with ${code}.`,
			statusCode: "number" == typeof error.status ? error.status : void 0
		});
		slot.id = id ?? null;
		slot.status = unconfirmed ? "unconfirmed" : "failed";
		slot.error = refusal;
	});
	return warningsOf(fields);
}
function recordFailure(sent, error, mayHaveQueuedBefore, earlierMayHaveQueued) {
	const unconfirmed = mayHaveQueuedBefore || mayHaveQueued(error);
	const refusedRetry = !mayHaveQueued(error) || void 0 !== error.statusCode && error.statusCode >= 400 && error.statusCode < 500;
	const answer = earlierMayHaveQueued && refusedRetry ? afterUnconfirmedAttempt(error) : unconfirmed && void 0 !== error.statusCode && error.statusCode >= 300 ? unconfirmedAnswer(error) : error;
	for (const slot of sent) {
		slot.status = unconfirmed ? "unconfirmed" : "failed";
		slot.error = answer;
	}
	return unconfirmed ? copyError(answer, { fix: BATCH_RESEND_FIX }) : answer;
}
function unconfirmedAnswer(error) {
	return copyError(error, {
		message: `PostHog answered ${error.statusCode} with ${error.code}, which doesn't confirm whether it queued these emails, so some may have gone out.`,
		why: void 0
	});
}
function afterUnconfirmedAttempt(error) {
	if (void 0 === error.statusCode) return copyError(error, { message: `${error.message} ${EARLIER_ATTEMPT_MAY_HAVE_QUEUED}` });
	return copyError(error, {
		message: `PostHog refused the retry of this batch with ${error.code}, but an earlier attempt of this batch wasn't confirmed, so some of its emails may have gone out. Send the batch again with each recipient's idempotencyKey from error.results, then read each recipient's result.`,
		why: void 0
	});
}
function mayHaveQueued(error) {
	if ("client_closed" === error.code && void 0 === error.statusCode || 413 === error.statusCode) return false;
	return void 0 === error.statusCode || error.statusCode >= 500 || error.statusCode < 300 || "idempotency_key_in_flight" === error.code || 409 === error.statusCode && "batch_unavailable" !== error.code;
}
function resultOf(slot) {
	const { index, to, idempotencyKey } = slot;
	switch (slot.status) {
		case "queued": return {
			index,
			to,
			idempotencyKey,
			status: "queued",
			id: slot.id ?? "",
			replayed: slot.replayed
		};
		case "failed": return {
			index,
			to,
			idempotencyKey,
			status: "failed",
			id: slot.id,
			error: slot.error
		};
		case "unconfirmed": return {
			index,
			to,
			idempotencyKey,
			status: "unconfirmed",
			id: slot.id,
			error: unconfirmedError(slot.error)
		};
	}
}
var BATCH_RESEND_FIX = "PostHog may have queued these emails. Call emails.batch() again with the same email and recipients, unchanged, giving each recipient the idempotencyKey of its entry in error.results (matched by index), within 24 hours of the first request with those keys: PostHog queues no second email for a key it has. Then read each recipient's result.";
var UNCONFIRMED_MESSAGE = "PostHog didn't confirm this email, and it may still go out.";
var EARLIER_ATTEMPT_MAY_HAVE_QUEUED = "An earlier attempt of this batch wasn't confirmed, so PostHog may have queued its emails.";
var RESEND_FIX = "PostHog may have queued this email. Send this recipient again, unchanged and with the same idempotencyKey, within 24 hours of the first request with that key: PostHog queues no second email for a key it has.";
function unconfirmedError(error) {
	return copyError(error, {
		message: UNCONFIRMED_MESSAGE,
		why: void 0,
		fix: RESEND_FIX
	});
}
function copyError(error, changes) {
	return new EmailError({
		code: error.code,
		message: changes.message ?? error.message,
		statusCode: error.statusCode,
		why: "why" in changes ? changes.why : error.why,
		fix: changes.fix ?? error.fix,
		docsUrl: error.docsUrl,
		field: error.field,
		retryAfterMs: error.retryAfterMs,
		messageId: error.messageId,
		cause: error.cause
	});
}
function recordUnanswered(slot, error) {
	slot.status = "unconfirmed";
	slot.error = error;
}
function batchReplyError(fields, status, retryAfterMs, templateForm) {
	const error = replyError(fields, status, retryAfterMs);
	if ("batch_unavailable" === error.code) return new EmailError({
		code: error.code,
		statusCode: status,
		message: "Batch sends are not on for this project yet, so PostHog sent no email of this request.",
		fix: "Send each email with emails.send() until batch sends are on for the project."
	});
	const code = error.code.trim();
	if (413 === status && ("" === code || "api_error" === code)) return new EmailError({
		code: "content_too_large",
		statusCode: status,
		message: "PostHog answered 413: the batch is larger than PostHog can take at once, so it sent no email of this request.",
		fix: "Split the recipients into smaller batches.",
		retryAfterMs
	});
	if (404 === status && void 0 === error.field && ("" === code || "not_found" === code || "api_error" === code)) return templateForm ? new EmailError({
		code: "not_found",
		statusCode: status,
		message: "PostHog found no template with this ID, or batch sends aren't available for this project, so it sent no email of this request.",
		fix: "Check the templateId. If it is right, send each recipient on its own with emails.send() until batch sends are available for the project."
	}) : new EmailError({
		code: "not_found",
		statusCode: status,
		message: "Batch sends from code aren't available for this project, so PostHog sent no email of this request.",
		fix: "Send each recipient on its own with emails.send() until batch sends are available for the project."
	});
	return error;
}
function invalid$1(code, message, field) {
	return new EmailError({
		code,
		message,
		field
	});
}
//#endregion
//#region node_modules/posthog-node/dist/cloud-app-hosts.mjs
var US_APP_HOST = "https://us.posthog.com";
var EU_APP_HOST = "https://eu.posthog.com";
var CLOUD_APP_HOSTS = {
	"https://us.i.posthog.com": US_APP_HOST,
	"https://us.posthog.com": US_APP_HOST,
	"https://app.posthog.com": US_APP_HOST,
	"https://eu.i.posthog.com": EU_APP_HOST,
	"https://eu.posthog.com": EU_APP_HOST
};
//#endregion
//#region node_modules/posthog-node/dist/emails/react-renderer-import.mjs
function importReactRenderer(packageHiddenFromBundlers = "@react-email/render") {
	return import(
		/* webpackIgnore: true */
		/* @vite-ignore */
		packageHiddenFromBundlers
);
}
//#endregion
//#region node_modules/posthog-node/dist/emails/emails.mjs
var SEND_PATH = "/api/messaging/send/email/";
var BATCH_PATH = "/api/messaging/send/email_batch/";
var UPLOADS_PATH = "/api/messaging/attachments/uploads/";
var STATUS_PATH = "/api/messaging/emails/{messageId}/";
var PREFERENCES_PATH = "/api/messaging/preferences/";
var MAX_RETRY_DELAY_MS = 3e4;
var UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var TEMPLATE_KEY_PATTERN = /^[a-zA-Z0-9_-]{1,400}$/;
var SCHEDULED_AT_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-](\d{2}):(\d{2}))$/;
var CLOUD_APP_HOST_SET = /* @__PURE__ */ new Set([US_APP_HOST, EU_APP_HOST]);
var SHARED_FIELDS = {
	to: true,
	distinctId: true,
	idempotencyKey: true,
	maxRetries: true,
	scheduledAt: true
};
var TEMPLATE_FIELDS = {
	templateId: true,
	templateData: true
};
var CODE_FIELDS = {
	templateKey: true,
	subject: true,
	from: true,
	replyTo: true,
	captureEngagement: true,
	cc: true,
	bcc: true,
	attachments: true,
	sensitive: true,
	tracking: true,
	headers: true,
	tags: true,
	html: true,
	text: true,
	react: true
};
var KNOWN_FIELDS = fieldSet(SHARED_FIELDS, TEMPLATE_FIELDS, CODE_FIELDS);
var TEMPLATE_FORM = {
	name: "templateId",
	call: "send",
	fields: fieldSet(SHARED_FIELDS, TEMPLATE_FIELDS),
	why: "A template made in PostHog sets its own sender, subject and content, and follows the project's engagement setting.",
	howToSend: "send a template made in PostHog with templateId"
};
var CODE_FORM = {
	name: "templateKey",
	call: "send",
	fields: fieldSet(SHARED_FIELDS, CODE_FIELDS),
	why: "A send with templateKey takes its content from your code.",
	howToSend: "send content from your code with templateKey"
};
var SEND_ONLY_FIX = "Remove {field}, or send each email with emails.send().";
var PER_RECIPIENT_FIX = "Set {field} on each recipient in recipients.";
var BATCH_FIXES = {
	to: PER_RECIPIENT_FIX,
	distinctId: PER_RECIPIENT_FIX,
	idempotencyKey: PER_RECIPIENT_FIX,
	scheduledAt: SEND_ONLY_FIX,
	cc: SEND_ONLY_FIX,
	bcc: SEND_ONLY_FIX,
	attachments: SEND_ONLY_FIX
};
var BATCH_TEMPLATE_FORM = {
	...TEMPLATE_FORM,
	call: "batch",
	fields: /* @__PURE__ */ new Set([...fieldSet(TEMPLATE_FIELDS), "maxRetries"]),
	howToSend: "send a batch of a template made in PostHog with templateId",
	fixes: BATCH_FIXES
};
var BATCH_CODE_FORM = {
	...CODE_FORM,
	call: "batch",
	fields: /* @__PURE__ */ new Set([...[...fieldSet(CODE_FIELDS)].filter((field) => !(field in BATCH_FIXES)), "maxRetries"]),
	howToSend: "send a batch of content from your code with templateKey",
	fixes: BATCH_FIXES
};
var DEFAULT_EMAIL_REQUEST_TIMEOUT_MS = 15e3;
var EmailSender = class {
	constructor(config, hooks) {
		this.inFlight = /* @__PURE__ */ new Set();
		this.retryWaitsToEndAtShutdown = /* @__PURE__ */ new Set();
		this.config = config;
		this.hooks = hooks;
	}
	send(options, ...unexpected) {
		return this.track(this.sendUntracked(options, unexpected));
	}
	batch(email, recipients) {
		return this.track(this.batchUntracked(email, recipients));
	}
	get(id) {
		return this.track(this.getUntracked(id));
	}
	setPreferences(options) {
		return this.track(this.setPreferencesUntracked(options));
	}
	track(pending) {
		this.inFlight.add(pending);
		pending.finally(() => this.inFlight.delete(pending));
		return pending;
	}
	async drain() {
		for (const endWait of this.retryWaitsToEndAtShutdown) endWait();
		while (this.inFlight.size > 0) await Promise.all(this.inFlight);
	}
	async sendUntracked(options, unexpected) {
		try {
			refuseSecondArgument(unexpected);
			const prepared = prepareSend(options, this.config.maxRetries);
			const { appHost, secretKey } = this.connect("no email was sent", "Sending email needs secretKey, a project secret API key with the transactional_email:write scope.", void 0 !== prepared.scheduledAtMs);
			const content = void 0 === prepared.react ? prepared.content : await withRenderedReact(prepared.content, prepared.react, this.config, this.hooks.logger);
			if (void 0 !== prepared.react) refuseRenderedMessageOverLimit(prepared.files, content);
			const attachments = await this.uploadAttachments(prepared, appHost, secretKey);
			const body = safeJsonStringify({
				...content,
				...unlessEmpty("attachments", attachments)
			});
			const headers = this.headers(secretKey, {
				"Content-Type": "application/json",
				"Idempotency-Key": prepared.idempotencyKey
			});
			const firstSentAtMs = Date.now();
			const result = await this.withRetries(prepared.maxRetries, async () => parseSendReply(await this.request(appHost + SEND_PATH, "POST", headers, body), prepared.scheduledAtMs, firstSentAtMs, prepared.callerChoseKey));
			for (const warning of result.warnings) this.hooks.logger.warn(`PostHog email warning ${warning.code}: ${warning.message}`);
			return {
				data: result,
				error: null
			};
		} catch (error) {
			return {
				data: null,
				error: asEmailError(error, "Sending the email failed unexpectedly.")
			};
		}
	}
	async batchUntracked(email, recipients) {
		let slots = [];
		try {
			const prepared = prepareBatchEmail(email, this.config.maxRetries);
			slots = prepareRecipients(recipients, prepared.templateForm, KNOWN_FIELDS);
			const { appHost, secretKey } = this.connect("no email was sent", "Sending email needs secretKey, a project secret API key with the transactional_email:write scope.");
			const content = void 0 === prepared.react ? prepared.content : await withRenderedReact(prepared.content, prepared.react, this.config, this.hooks.logger);
			if (this.hooks.isClosed()) throw new EmailError({
				code: "client_closed",
				message: "The PostHog client shut down before the batch went out, so no email was sent."
			});
			const headers = this.headers(secretKey, { "Content-Type": "application/json" });
			const body = batchBody(content, slots);
			let warnings;
			let mayHaveQueuedBefore = false;
			let queuedBeforeLastFailure = false;
			let lastFailure;
			try {
				const stopAtShutdown = () => {
					if (this.hooks.isClosed()) throw new EmailError({
						code: "client_closed",
						message: "The PostHog client shut down during the batch, so it sent no retry.",
						fix: "Send the batch again from a running client, unchanged and with the same idempotency keys."
					});
				};
				warnings = await this.withRetries(prepared.maxRetries, async (attempt) => {
					try {
						return recordAnswer(slots, await this.request(appHost + BATCH_PATH, "POST", headers, body, void 0, this.config.requestTimeoutMs, attempt > 0 ? stopAtShutdown : void 0), mayHaveQueuedBefore, prepared.templateForm);
					} catch (caught) {
						const failure = asRequestError(caught);
						queuedBeforeLastFailure = mayHaveQueuedBefore;
						lastFailure = failure;
						if (mayHaveQueued(failure)) mayHaveQueuedBefore = true;
						throw failure;
					}
				}, stopAtShutdown);
			} catch (caught) {
				const error = asRequestError(caught);
				return {
					data: null,
					error: withResults(recordFailure(slots, error, mayHaveQueuedBefore, error === lastFailure ? queuedBeforeLastFailure : mayHaveQueuedBefore), slots)
				};
			}
			this.logWarnings(warnings);
			return {
				data: {
					results: slots.map(resultOf),
					warnings
				},
				error: null
			};
		} catch (caught) {
			return {
				data: null,
				error: asEmailError(caught, "Sending the batch failed unexpectedly.")
			};
		}
	}
	logWarnings(warnings) {
		for (const warning of warnings) this.hooks.logger.warn(`PostHog email warning ${warning.code}: ${warning.message}`);
	}
	async getUntracked(id) {
		try {
			if ("string" != typeof id || !UUID_PATTERN.test(id)) throw invalid("invalid_message_id", "id must be the message ID that send() returned.", "id");
			const { appHost, secretKey } = this.connect("no email status was read", "Reading an email status needs secretKey, a project secret API key with the transactional_email:read or transactional_email:write scope.");
			const url = appHost + STATUS_PATH.replace("{messageId}", id.toLowerCase());
			const headers = this.headers(secretKey, {});
			return {
				data: await this.withRetries(this.config.maxRetries, async () => parseStatusReply(await this.request(url, "GET", headers))),
				error: null
			};
		} catch (error) {
			return {
				data: null,
				error: asEmailError(error, "Reading the email status failed unexpectedly.")
			};
		}
	}
	async uploadAttachments({ files, maxRetries }, appHost, secretKey) {
		if (0 === files.length) return [];
		const hashed = await hashedFiles(files);
		const distinct = /* @__PURE__ */ new Map();
		for (const file of hashed) if (!distinct.has(file.sha256)) distinct.set(file.sha256, file);
		const requested = [...distinct.values()];
		const body = safeJsonStringify({ files: requested.map(({ sha256, bytes }) => ({
			sha256,
			size: bytes.byteLength
		})) });
		const headers = this.headers(secretKey, { "Content-Type": "application/json" });
		const uploads = await this.withRetries(maxRetries, async () => parseUploadsReply(await this.request(appHost + UPLOADS_PATH, "POST", headers, body), requested));
		const unencrypted = isPlainHttp(appHost) ? void 0 : uploads.find(({ url }) => !isHttps(url));
		if (unencrypted) throw new EmailError({
			code: "api_error",
			message: `PostHog named an upload URL for ${unencrypted.field} that isn't https, so the file would travel unencrypted. No email was sent.`,
			field: unencrypted.field,
			fix: "Make your PostHog's file storage URL use https. For local development over plain HTTP, set appHost to your http app host."
		});
		for (const upload of uploads) await this.withRetries(maxRetries, () => this.uploadFile(upload));
		return hashed.map(attachmentReference);
	}
	async uploadFile({ url, headers, bytes, field }) {
		let reply;
		try {
			reply = await this.request(url, "PUT", headers, bytes, "manual");
		} catch (cause) {
			if (cause instanceof Error && "AbortError" === cause.name) throw new EmailError({
				code: "network_error",
				message: `The upload of ${field} timed out after ${this.config.requestTimeoutMs}ms, so no email was sent.`,
				fix: "Raise emailRequestTimeoutMs on the client, or send smaller files.",
				field,
				cause
			});
			throw new EmailError({
				code: "network_error",
				message: `The upload of ${field} didn't reach PostHog's file storage, so no email was sent.`,
				field,
				cause
			});
		}
		if (reply.status >= 300 && reply.status < 400) throw new EmailError({
			code: "attachment_upload_failed",
			message: `PostHog's file storage redirected the upload of ${field} elsewhere. The SDK uploads only to the URL PostHog signed, so no email was sent.`,
			statusCode: reply.status,
			fix: "Make your PostHog's file storage URL point straight at the storage, over https.",
			field
		});
		if (reply.status < 200 || reply.status >= 300) throw new EmailError({
			code: "attachment_upload_failed",
			message: `PostHog's file storage refused the upload of ${field}, so no email was sent. ${storageAnswer(reply)}`,
			statusCode: reply.status,
			fix: "Send the email again. Each send asks for new upload URLs.",
			field,
			retryAfterMs: reply.retryAfterMs
		});
	}
	async setPreferencesUntracked(options) {
		try {
			const body = preparePreferences(options);
			const { appHost, secretKey } = this.connect("no preferences changed", "Setting email preferences needs secretKey, a project secret API key with the messaging_preference:write scope.");
			const headers = this.headers(secretKey, { "Content-Type": "application/json" });
			return {
				data: await this.withRetries(this.config.maxRetries, async () => parsePreferencesReply(await this.request(appHost + PREFERENCES_PATH, "POST", headers, body))),
				error: null
			};
		} catch (error) {
			return {
				data: null,
				error: asEmailError(error, "Setting the email preferences failed unexpectedly.")
			};
		}
	}
	connect(nothingDone, missingSecretKey, scheduling = false) {
		if (this.hooks.isDisabled()) throw new EmailError({
			code: "client_disabled",
			message: `The PostHog client is disabled, so ${nothingDone}.`
		});
		if (this.hooks.isClosed()) throw new EmailError({
			code: "client_closed",
			message: `The PostHog client is shut down, so ${nothingDone}.`
		});
		const appHost = resolveAppHost(this.config.host, this.config.appHost);
		if (scheduling && !(appHost && CLOUD_APP_HOST_SET.has(appHost))) throw new EmailError({
			code: "scheduling_requires_cloud",
			message: `This client sends email to ${withoutCredentials(appHost ?? removeTrailingSlash(this.config.host))}, and only PostHog Cloud schedules emails, so ${nothingDone}.`,
			field: "scheduledAt",
			why: "A self-hosted PostHog, or a proxy in front of PostHog Cloud, may send the email at once instead of at scheduledAt.",
			fix: "Send through PostHog Cloud US or EU, or leave out scheduledAt to send the email now."
		});
		if (!appHost) throw new EmailError({
			code: "missing_app_host",
			message: "The client's host is not PostHog Cloud, so the client can't tell where to send email. Set appHost to your PostHog app host on the client."
		});
		const secretKey = this.config.secretKey?.trim();
		if (!secretKey) throw new EmailError({
			code: "missing_secret_key",
			message: missingSecretKey
		});
		return {
			appHost,
			secretKey
		};
	}
	headers(secretKey, extra) {
		const headers = {
			Authorization: `Bearer ${secretKey}`,
			Accept: "application/json",
			...extra
		};
		if (this.hooks.userAgent) headers["User-Agent"] = this.hooks.userAgent;
		if (this.config.migratedFrom) headers["X-PostHog-Migrated-From"] = this.config.migratedFrom;
		return headers;
	}
	async withRetries(maxRetries, attemptOnce, stopAtShutdown) {
		for (let attempt = 0;; attempt++) {
			let error;
			try {
				return await attemptOnce(attempt);
			} catch (caught) {
				error = asRequestError(caught);
			}
			const delayMs = retryDelayMs(error, attempt, maxRetries);
			if (void 0 === delayMs) throw error;
			if (stopAtShutdown) {
				stopAtShutdown();
				await this.waitUnlessShutdown(delayMs);
			} else await new Promise((resolve) => setTimeout(resolve, delayMs));
		}
	}
	waitUnlessShutdown(delayMs) {
		return new Promise((resolve) => {
			const end = () => {
				clearTimeout(timer);
				this.retryWaitsToEndAtShutdown.delete(end);
				resolve();
			};
			const timer = setTimeout(end, delayMs);
			this.retryWaitsToEndAtShutdown.add(end);
		});
	}
	async request(url, method, headers, body, redirect, timeoutMs = this.config.requestTimeoutMs, beforeFetch) {
		const controller = new AbortController();
		let timer;
		const deadline = new Promise((_resolve, reject) => {
			timer = setTimeout(() => {
				const timeoutError = /* @__PURE__ */ new Error(`Email request timed out after ${timeoutMs}ms`);
				timeoutError.name = "AbortError";
				reject(timeoutError);
				controller.abort(timeoutError);
			}, timeoutMs);
		});
		const fetchPromise = Promise.resolve().then(() => {
			beforeFetch?.();
			return this.hooks.fetch(url, {
				method,
				headers,
				...void 0 === body ? {} : { body },
				...redirect ? { redirect } : {},
				signal: controller.signal
			});
		});
		fetchPromise.then((lateResponse) => {
			if (controller.signal.aborted) Promise.resolve(lateResponse.body?.cancel()).catch(() => {});
		}).catch(() => {});
		let response;
		try {
			response = await Promise.race([fetchPromise, deadline]);
			let text;
			try {
				text = await Promise.race([response.text(), deadline]);
			} catch (error) {
				if (response.status >= 200 && response.status < 300) throw error;
				return {
					status: response.status,
					text: "",
					retryAfterMs: readRetryAfter(response)
				};
			}
			return {
				status: response.status,
				text,
				retryAfterMs: readRetryAfter(response)
			};
		} finally {
			clearTimeout(timer);
			if (controller.signal.aborted && response) Promise.resolve(response.body?.cancel()).catch(() => {});
		}
	}
};
function refuseSecondArgument(unexpected) {
	if (unexpected.some((argument) => void 0 !== argument)) throw new EmailError({
		code: "invalid_form",
		message: "send takes one options object, so no email was sent. Put idempotencyKey and every other option in it."
	});
}
function prepareSend(options, defaultMaxRetries) {
	const send = fieldsOf(options, KNOWN_FIELDS);
	send.category = Object(options ?? {}).category;
	const { to, distinctId, idempotencyKey, maxRetries } = send;
	if ("string" != typeof to || !to.trim()) throw invalid("invalid_recipient", "to must be one email address as a nonempty string.", "to");
	if (void 0 !== distinctId && ("string" != typeof distinctId || !distinctId)) throw invalid("invalid_distinct_id", "distinctId must be a nonempty string.", "distinctId");
	const { content, files } = contentOf(send, distinctId);
	const scheduledAtMs = void 0 === send.scheduledAt ? void 0 : scheduledInstantOf(send.scheduledAt);
	if (void 0 !== idempotencyKey && ("string" != typeof idempotencyKey || !IDEMPOTENCY_KEY_PATTERN.test(idempotencyKey))) throw invalid("invalid_idempotency_key", "idempotencyKey must be 1 to 255 visible ASCII characters without spaces.", "idempotencyKey");
	if (void 0 !== maxRetries && !isRetryCount(maxRetries)) throw invalid("invalid_max_retries", "maxRetries must be a nonnegative integer.", "maxRetries");
	return {
		content: snapshotOf({
			...content,
			to,
			...void 0 !== scheduledAtMs && { scheduled_at: new Date(scheduledAtMs).toISOString() }
		}),
		files,
		react: isReactElement(send.react) ? send.react : void 0,
		idempotencyKey: idempotencyKey ?? globalThis.crypto.randomUUID(),
		maxRetries: isRetryCount(maxRetries) ? maxRetries : defaultMaxRetries,
		scheduledAtMs,
		callerChoseKey: void 0 !== idempotencyKey
	};
}
function scheduledInstantOf(scheduledAt) {
	const instant = scheduledAt instanceof Date ? scheduledAt.getTime() : timeWithOffsetToTheMillisecond(scheduledAt);
	if (void 0 === instant || Number.isNaN(instant)) throw new EmailError({
		code: "invalid_scheduled_at",
		message: "scheduledAt must be a Date, or an ISO 8601 time with an offset, so no email was sent.",
		field: "scheduledAt",
		fix: "Pass a Date, or a time such as 2026-12-01T09:00:00Z or 2026-12-01T10:00:00+01:00."
	});
	return instant;
}
function timeWithOffsetToTheMillisecond(time) {
	const parts = "string" == typeof time ? SCHEDULED_AT_PATTERN.exec(time) : null;
	if (!parts) return;
	const [, year, month, day, hour, minute, second = "00", fraction = "", offset, offsetHours, offsetMinutes] = parts;
	const daysInMonth = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
	const inRange = (value, low, high) => void 0 === value || Number(value) >= low && Number(value) <= high;
	if (!inRange(month, 1, 12) || !inRange(day, 1, daysInMonth) || !inRange(hour, 0, 23) || !inRange(minute, 0, 59) || !inRange(second, 0, 59) || !inRange(offsetHours, 0, 23) || !inRange(offsetMinutes, 0, 59)) return;
	const toTheMillisecond = `${year}-${month}-${day}T${hour}:${minute}:${second}.${fraction.slice(0, 3).padEnd(3, "0")}`;
	const roundUp = /[1-9]/.test(fraction.slice(3)) ? 1 : 0;
	return Date.parse(toTheMillisecond + offset) + roundUp;
}
function snapshotOf(content) {
	return JSON.parse(safeJsonStringify(content));
}
function preparePreferences(options) {
	const { to, allMarketing, topics } = options ?? {};
	if ("string" != typeof to || !to.trim()) throw invalid("invalid_recipient", "to must be one email address as a nonempty string.", "to");
	if (void 0 !== allMarketing && "boolean" != typeof allMarketing) throw invalid("invalid_preferences", "allMarketing must be true or false.", "allMarketing");
	if (void 0 !== topics && ("object" != typeof topics || null === topics || Array.isArray(topics) || !Object.values(topics).every((value) => "boolean" == typeof value))) throw invalid("invalid_preferences", "topics must map each topic key to true or false.", "topics");
	const hasTopics = void 0 !== topics && Object.keys(topics).length > 0;
	if (void 0 === allMarketing && !hasTopics) throw invalid("invalid_preferences", "Set allMarketing, topics, or both.", "topics");
	return safeJsonStringify({
		identifier: to,
		...void 0 === allMarketing ? {} : { all_marketing: allMarketing },
		...hasTopics ? { topics } : {}
	});
}
function isRetryCount(value) {
	return "number" == typeof value && Number.isInteger(value) && value >= 0;
}
function prepareBatchEmail(options, defaultMaxRetries) {
	const send = fieldsOf(options, KNOWN_FIELDS);
	const maxRetries = send.maxRetries;
	if (void 0 !== maxRetries && !isRetryCount(maxRetries)) throw invalid("invalid_max_retries", "maxRetries must be a nonnegative integer.", "maxRetries");
	if (void 0 === send.templateId === (void 0 === send.templateKey)) throw new EmailError({
		code: "invalid_form",
		message: "Send either templateId, or templateKey with subject and html, text or react."
	});
	const templateForm = void 0 === send.templateKey;
	return {
		content: snapshotOf(templateForm ? templateContent(send, void 0, BATCH_TEMPLATE_FORM, BATCH_CODE_FORM) : codeContent(send, void 0, BATCH_CODE_FORM, BATCH_TEMPLATE_FORM).content),
		react: isReactElement(send.react) ? send.react : void 0,
		templateForm,
		maxRetries: isRetryCount(maxRetries) ? maxRetries : defaultMaxRetries
	};
}
function contentOf(send, distinctId) {
	if (void 0 === send.templateId === (void 0 === send.templateKey)) throw new EmailError({
		code: "invalid_form",
		message: "Send either templateId, or templateKey with subject and html, text or react."
	});
	const content = void 0 === send.templateKey ? {
		content: templateContent(send, distinctId),
		files: []
	} : codeContent(send, distinctId);
	refuseCategory(send);
	return content;
}
function templateContent(send, distinctId, form = TEMPLATE_FORM, otherForm = CODE_FORM) {
	const { templateId, templateData } = send;
	if ("string" != typeof templateId || !UUID_PATTERN.test(templateId)) throw invalid("invalid_template_id", "templateId must be the template's UUID.", "templateId");
	if (void 0 !== templateData && ("object" != typeof templateData || null === templateData || Array.isArray(templateData))) throw invalid("invalid_template_data", "templateData must be an object.", "templateData");
	refuseFieldsOutside(send, form, otherForm);
	return {
		template_id: templateId.toLowerCase(),
		message_data: templateData ?? {},
		...void 0 !== distinctId && { distinct_id: distinctId }
	};
}
function codeContent(send, distinctId, form = CODE_FORM, otherForm = TEMPLATE_FORM) {
	const { templateKey, subject, html, text, react } = send;
	if ("string" != typeof templateKey || !TEMPLATE_KEY_PATTERN.test(templateKey)) throw invalid("invalid_template_key", "templateKey can only have letters, digits, hyphens (-) and underscores (_), at most 400.", "templateKey");
	refuseFieldsOutside(send, form, otherForm);
	if ("string" != typeof subject) throw invalid("invalid_form", "A send with templateKey needs a subject.", "subject");
	if (void 0 !== html && "string" != typeof html) throw invalid("invalid_form", "html must be a string.", "html");
	if (void 0 !== text && "string" != typeof text) throw invalid("invalid_form", "text must be a string.", "text");
	if (void 0 !== react) checkReactContent(react, html);
	else if (void 0 === html && void 0 === text) throw invalid("invalid_form", "A send with templateKey needs html, text or react.", "html");
	const files = void 0 === send.attachments ? [] : attachmentFiles(send.attachments, {
		html,
		text,
		subject
	});
	return {
		content: {
			template_key: templateKey,
			subject,
			...void 0 !== html && { html },
			...void 0 !== text && { text },
			...codeFormFields(send),
			...void 0 !== distinctId && { distinct_id: distinctId }
		},
		files
	};
}
function codeFormFields(send) {
	const { from, replyTo, cc, bcc, captureEngagement, sensitive, tracking, headers, tags } = send;
	return {
		...void 0 !== from && { from },
		...void 0 !== replyTo && unlessEmpty("reply_to", addressList(replyTo)),
		...void 0 !== cc && unlessEmpty("cc", addressList(cc)),
		...void 0 !== bcc && unlessEmpty("bcc", addressList(bcc)),
		...void 0 !== captureEngagement && { capture_engagement: captureEngagement },
		...void 0 !== sensitive && { sensitive },
		...void 0 !== tracking && { tracking },
		...void 0 !== headers && unlessEmptyObject("headers", headers, "invalid_header"),
		...void 0 !== tags && unlessEmptyObject("tags", tags, "invalid_tag")
	};
}
function unlessEmptyObject(field, value, code) {
	if (!isPlainObject$1(value)) throw invalid(code, `${field} must be an object of names to string values.`, field);
	return 0 === Object.keys(value).length ? {} : { [field]: value };
}
function unlessEmpty(field, list) {
	return Array.isArray(list) && 0 === list.length ? {} : { [field]: list };
}
function addressList(addresses) {
	return "string" == typeof addresses ? [addresses] : addresses;
}
function checkReactContent(react, html) {
	if (!isReactElement(react)) throw invalid("invalid_form", "react must be a React element, such as <WelcomeEmail />.", "react");
	if (void 0 !== html) throw new EmailError({
		code: "invalid_form",
		message: "A send with react renders its own html, so it takes no html. No email was sent.",
		field: "html",
		fix: "Remove html to send the rendered react element, or remove react to send your html."
	});
}
var REACT_18_AND_19_ELEMENT_MARKERS = [Symbol.for("react.element"), Symbol.for("react.transitional.element")];
function isReactElement(value) {
	return "object" == typeof value && null !== value && "$$typeof" in value && REACT_18_AND_19_ELEMENT_MARKERS.includes(value.$$typeof) && "type" in value && "props" in value;
}
async function withRenderedReact(content, react, config, logger) {
	await Promise.resolve();
	const renderer = config.reactRenderer ?? await loadReactRenderer(logger);
	try {
		const html = await settleWithin(renderer.render(react), config.requestTimeoutMs, "Rendering the react element");
		if ("string" != typeof html) throw new Error("reactEmailRenderer.render must return an HTML string.");
		if (void 0 !== content.text) return {
			...content,
			html
		};
		const text = renderer.toPlainText(html);
		if ("string" != typeof text) {
			try {
				Promise.prototype.then.call(text, void 0, () => {});
			} catch {}
			throw new Error("reactEmailRenderer.toPlainText must return a string.");
		}
		return {
			...content,
			html,
			text
		};
	} catch (cause) {
		throw new EmailError({
			code: "react_render_failed",
			message: "Rendering the react element failed, so no email was sent.",
			cause
		});
	}
}
async function settleWithin(work, timeoutMs, what) {
	let timer;
	const deadline = new Promise((_resolve, reject) => {
		timer = setTimeout(() => reject(/* @__PURE__ */ new Error(`${what} took longer than ${timeoutMs}ms.`)), timeoutMs);
	});
	try {
		return await Promise.race([work, deadline]);
	} finally {
		clearTimeout(timer);
	}
}
async function loadReactRenderer(logger) {
	try {
		return await importReactRenderer();
	} catch (cause) {
		const error = new EmailError({
			code: "missing_react_renderer",
			message: "react needs the @react-email/render package, which isn't installed or failed to load, so no email was sent.",
			fix: "Install @react-email/render with react and react-dom next to posthog-node. If you bundle your app, also pass the client reactEmailRenderer: await import('@react-email/render'). Or render the email yourself and send html.",
			cause
		});
		try {
			logger.warn(`PostHog email error ${error.code}: ${error.message} ${error.fix}`);
		} catch {}
		throw error;
	}
}
function refuseCategory(send) {
	if (void 0 !== send.category) throw categoryRefusal();
}
function categoryRefusal() {
	return new EmailError({
		code: "invalid_form",
		message: "posthog.emails.send doesn't take category, so no email was sent.",
		field: "category",
		why: "Code-sent emails are transactional only.",
		fix: "Send marketing email through a PostHog workflow."
	});
}
function refuseFieldsOutside(send, form, otherForm) {
	const field = Object.entries(send).find(([name, value]) => void 0 !== value && !form.fields.has(name))?.[0];
	if (void 0 === field) return;
	if ("category" === field && "send" === form.call) throw categoryRefusal();
	const message = `A ${form.call} with ${form.name} doesn't take ${field}, so no email was sent.`;
	if (!otherForm.fields.has(field)) throw new EmailError({
		code: "invalid_form",
		message,
		field,
		fix: (form.fixes && Object.hasOwn(form.fixes, field) ? form.fixes[field] : void 0)?.replace("{field}", field) ?? `Remove ${field} and send again.`
	});
	throw new EmailError({
		code: "invalid_form",
		message,
		field,
		why: form.why,
		fix: `Remove ${field}, or ${otherForm.howToSend}.`
	});
}
function fieldSet(...groups) {
	return new Set(groups.flatMap((group) => Object.keys(group)));
}
function invalid(code, message, field) {
	return new EmailError({
		code,
		message,
		field
	});
}
function isHttps(url) {
	return url.toLowerCase().startsWith("https://");
}
function isPlainHttp(url) {
	return url.toLowerCase().startsWith("http://");
}
function withoutCredentials(url) {
	return url.replace(/\/\/[^/?#]*@/, "//");
}
function resolveAppHost(host, appHost) {
	const explicit = "string" == typeof appHost ? removeTrailingSlash(appHost.trim()) : "";
	if (explicit) return CLOUD_APP_HOSTS[explicit] ?? explicit;
	return CLOUD_APP_HOSTS[removeTrailingSlash(host)];
}
function readRetryAfter(response) {
	try {
		return parseRetryAfterMs(response.headers?.get("retry-after"), Date.now(), Number.MAX_SAFE_INTEGER);
	} catch {
		return;
	}
}
function parseSendReply({ status, text: body, retryAfterMs }, scheduledAtMs, firstSentAtMs, callerChoseKey) {
	const fields = replyFields(parseJson(body));
	if (status >= 200 && status < 300) {
		const id = json_reply_text(fields.message_id);
		if (!id) throw new EmailError({
			code: "api_error",
			message: "PostHog answered without a message ID.",
			statusCode: status
		});
		const warnings = warningsOf(fields);
		const result = {
			id,
			replayed: true === fields.replayed,
			warnings
		};
		return void 0 === scheduledAtMs ? result : {
			...result,
			scheduledAt: confirmedSchedule(fields, scheduledAtMs, firstSentAtMs, id, status, callerChoseKey)
		};
	}
	throw replyError(fields, status, retryAfterMs);
}
var CLOCK_SKEW_MS = 6e4;
function confirmedSchedule(fields, scheduledAtMs, firstSentAtMs, messageId, status, callerChoseKey) {
	if ("queued" === fields.status && null === fields.scheduled_at && scheduledAtMs - firstSentAtMs <= CLOCK_SKEW_MS) return null;
	if ("scheduled" === fields.status && timeWithOffsetToTheMillisecond(fields.scheduled_at) === scheduledAtMs) return new Date(scheduledAtMs).toISOString();
	throw new EmailError({
		code: "schedule_not_confirmed",
		message: `PostHog accepted the email ${messageId} without confirming it waits for scheduledAt, so it may go out now.`,
		statusCode: status,
		messageId,
		field: "scheduledAt",
		fix: callerChoseKey ? "Read what happened to the email with emails.get(error.messageId). Sending it again with the same idempotencyKey queues no second email, and it cannot schedule this one again." : "Read what happened to the email with emails.get(error.messageId). Don't send it again: the client chose this send's idempotencyKey, so a new send with any key queues a second email."
	});
}
function parseStatusReply({ status, text: body, retryAfterMs }) {
	const fields = replyFields(parseJson(body));
	if (status < 200 || status >= 300) throw replyError(fields, status, retryAfterMs);
	const id = json_reply_text(fields.id);
	const deliveryStatus = json_reply_text(fields.status);
	const createdAt = json_reply_text(fields.created_at);
	const statusAt = json_reply_text(fields.status_at);
	if (!id || !deliveryStatus || !createdAt || !statusAt) throw new EmailError({
		code: "api_error",
		message: "PostHog answered without an email status.",
		statusCode: status
	});
	return {
		id,
		status: deliveryStatus,
		createdAt,
		statusAt,
		reason: json_reply_text(fields.reason) ?? null
	};
}
function parseUploadsReply({ status, text: body, retryAfterMs }, requested) {
	const fields = replyFields(parseJson(body));
	if (404 === status) throw replyError({
		code: "not_found",
		...fields,
		attr: json_reply_text(fields.attr) ?? "attachments"
	}, status, retryAfterMs);
	if (status < 200 || status >= 300) throw replyError({
		...fields,
		attr: callerField(json_reply_text(fields.attr), requested)
	}, status, retryAfterMs);
	const answers = Array.isArray(fields.files) ? fields.files.map(replyFields) : [];
	const uploads = [];
	for (const { sha256, bytes, field } of requested) {
		const answer = answers.find((file) => file.sha256 === sha256);
		if (answer?.status === "present") continue;
		const url = json_reply_text(answer?.url);
		if (answer?.status !== "upload" || !url || !isStringRecord(answer.headers)) throw new EmailError({
			code: "api_error",
			message: "PostHog answered without telling where to upload every file.",
			statusCode: status
		});
		uploads.push({
			url,
			headers: answer.headers,
			bytes,
			field
		});
	}
	return uploads;
}
function callerField(attr, requested) {
	const file = void 0 === attr ? null : /^files(?:__(\d+))?(?:__|$)/.exec(attr);
	if (!file) return attr;
	return void 0 === file[1] ? "attachments" : requested[Number(file[1])]?.field ?? "attachments";
}
function isStringRecord(value) {
	return null !== value && "object" == typeof value && !Array.isArray(value) && Object.values(value).every((item) => "string" == typeof item);
}
function storageAnswer({ status, text: body }) {
	const code = /<Code>([^<]{1,100})<\/Code>/.exec(body)?.[1];
	const message = /<Message>([^<]{1,300})<\/Message>/.exec(body)?.[1];
	const answer = `It answered HTTP ${status}${code ? ` ${code}` : ""}${message ? `: ${message}` : ""}`;
	return answer.endsWith(".") ? answer : `${answer}.`;
}
function parsePreferencesReply({ status, text: body, retryAfterMs }) {
	const fields = replyFields(parseJson(body));
	if (status < 200 || status >= 300) throw replyError(fields, status, retryAfterMs);
	const to = json_reply_text(fields.identifier);
	const allMarketing = fields.all_marketing;
	const topics = fields.topics;
	if (!to || !(null === allMarketing || "boolean" == typeof allMarketing) || null === topics || "object" != typeof topics || Array.isArray(topics) || !Object.values(topics).every((value) => "boolean" == typeof value)) throw new EmailError({
		code: "api_error",
		message: "PostHog answered without the preferences.",
		statusCode: status
	});
	return {
		to,
		allMarketing,
		topics
	};
}
function asEmailError(error, message) {
	return error instanceof EmailError ? error : new EmailError({
		code: "unexpected_error",
		message,
		cause: error
	});
}
function asRequestError(error) {
	return error instanceof EmailError ? error : new EmailError({
		code: "network_error",
		message: "The request to PostHog failed.",
		cause: error
	});
}
function withResults(error, slots) {
	return new EmailError({
		code: error.code,
		message: error.message,
		statusCode: error.statusCode,
		why: error.why,
		fix: error.fix,
		docsUrl: error.docsUrl,
		field: error.field,
		retryAfterMs: error.retryAfterMs,
		messageId: error.messageId,
		results: slots.map(resultOf),
		cause: error.cause
	});
}
function isRetryable(error) {
	if (void 0 === error.statusCode) return "network_error" === error.code;
	if ("attachment_upload_failed" === error.code) return 429 === error.statusCode || error.statusCode >= 500;
	if (409 === error.statusCode) return "idempotency_key_in_flight" === error.code;
	if (429 === error.statusCode) return "quota_limited" !== error.code && "upload_quota_exceeded" !== error.code;
	return 503 === error.statusCode;
}
function retryDelayMs(error, attempt, maxRetries) {
	if (attempt >= maxRetries || !isRetryable(error)) return;
	if (void 0 !== error.retryAfterMs && error.retryAfterMs > MAX_RETRY_DELAY_MS) return;
	return Math.max(backoffMs(attempt), error.retryAfterMs ?? 0);
}
function backoffMs(attempt) {
	return Math.min(MAX_RETRY_DELAY_MS, 1e3 * 2 ** attempt * (.8 + .4 * Math.random()));
}
var DEFAULT_MAX_LOGS_PER_INTERVAL = 1e4;
var DEFAULT_BACKGROUND_FLUSH_BUDGET_MS = 25e3;
var DEFAULT_TERMINATION_FLUSH_BUDGET_MS = 2e3;
function resolveNodeLogsConfig(config, inherited = {}) {
	const { rateCap: _rateCap, ...rest } = config ?? {};
	const rateCapWindowMs = config?.rateCap?.windowMs ?? 1e4;
	const requestedMaxLogs = config?.rateCap && "maxLogs" in config.rateCap ? config.rateCap.maxLogs : DEFAULT_MAX_LOGS_PER_INTERVAL;
	const maxLogsPerInterval = void 0 !== requestedMaxLogs && requestedMaxLogs > 0 && rateCapWindowMs > 0 ? requestedMaxLogs : void 0;
	const maxBatchRecordsPerPost = config?.maxBatchRecordsPerPost;
	return {
		...rest,
		serviceName: config?.serviceName ?? inherited.serviceName,
		maxBufferSize: config?.maxBufferSize ?? 100,
		flushIntervalMs: config?.flushIntervalMs ?? 3e3,
		maxBatchRecordsPerPost: Number.isInteger(maxBatchRecordsPerPost) && maxBatchRecordsPerPost > 0 ? maxBatchRecordsPerPost : 100,
		rateCapWindowMs,
		maxLogsPerInterval,
		maxQueueSize: maxLogsPerInterval ?? 1e4,
		backgroundFlushBudgetMs: DEFAULT_BACKGROUND_FLUSH_BUDGET_MS,
		terminationFlushBudgetMs: DEFAULT_TERMINATION_FLUSH_BUDGET_MS,
		resourceAttributes: {
			...inherited.hostResourceAttributes,
			...config?.resourceAttributes
		}
	};
}
//#endregion
//#region node_modules/posthog-node/dist/workload-identity/config.mjs
function resolveWorkloadIdentity(options, host) {
	const identity = options.workloadIdentity;
	if (null == identity) return;
	for (const setting of ["secretKey", "personalApiKey"]) if (isSet(options[setting])) throw configurationError(`workloadIdentity replaces ${setting} and can't be combined with it. Remove ${setting}`);
	if ("function" != typeof identity.subjectToken) throw configurationError("workloadIdentity.subjectToken must be a token source, such as fileSubjectToken(path) or gcpSubjectToken()");
	if (void 0 !== identity.onExchange && "function" != typeof identity.onExchange) throw configurationError("workloadIdentity.onExchange must be a function");
	return {
		projectId: resolveProjectId(identity.projectId),
		subjectToken: identity.subjectToken,
		onExchange: identity.onExchange,
		exchangeHost: resolveExchangeHost(identity, options.appHost, host)
	};
}
function configurationError(message) {
	return /* @__PURE__ */ new Error(`[PostHog] Invalid workload identity configuration: ${message}.`);
}
function isSet(value) {
	return "string" == typeof value && "" !== value.trim();
}
function resolveProjectId(projectId) {
	const id = "string" == typeof projectId && /^\d+$/.test(projectId) ? Number(projectId) : projectId;
	if (!Number.isSafeInteger(id) || id <= 0) throw configurationError("workloadIdentity.projectId must be the ID of the PostHog project, a positive integer");
	return String(id);
}
function resolveExchangeHost(identity, appHost, host) {
	const { exchangeHost } = identity;
	if (null != exchangeHost && "string" != typeof exchangeHost) throw configurationError("workloadIdentity.exchangeHost must be a string, such as https://posthog.example.com");
	if (isSet(exchangeHost)) return configuredExchangeHost(exchangeHost, "workloadIdentity.exchangeHost", identity.allowHttp);
	if (isSet(appHost)) return configuredExchangeHost(appHost, "appHost", identity.allowHttp);
	const cloudAppHost = cloudAppHostOf(parseOrigin(removeTrailingSlash(host)));
	if (!cloudAppHost) throw configurationError("set workloadIdentity.exchangeHost to your PostHog app host. The client's host is not PostHog Cloud, so the exchange host can't be derived from it, and appHost is not set");
	return cloudAppHost;
}
function configuredExchangeHost(configured, setting, allowHttp) {
	const value = removeTrailingSlash(configured.trim());
	const origin = parseOrigin(value);
	if (!origin) throw configurationError(`${setting} must be an https origin, such as https://posthog.example.com, without credentials, a path, a query or a fragment`);
	if ("http:" === origin.protocol && true !== allowHttp) throw configurationError(`${setting} must use https. Set workloadIdentity.allowHttp to true to allow http during local development`);
	return cloudAppHostOf(origin) ?? value;
}
function parseOrigin(value) {
	return /^https?:\/\/[^\s/\\?#@]+$/i.test(value) && URL.canParse(value) ? new URL(value) : void 0;
}
function cloudAppHostOf(origin) {
	return origin && CLOUD_APP_HOSTS[origin.origin];
}
//#endregion
//#region node_modules/posthog-node/dist/client.mjs
var MINIMUM_POLLING_INTERVAL = 5e3;
var MAXIMUM_POLLING_INTERVAL = 2147483647;
var EXIT_FLUSH_SETTLE_MS = 500;
var THIRTY_SECONDS = 3e4;
var MAX_CACHE_SIZE = 5e4;
var WAITUNTIL_DEBOUNCE_MS = 50;
var WAITUNTIL_MAX_WAIT_MS = 500;
var DEFAULT_NODE_HOST = "https://us.i.posthog.com";
function resolveFeatureFlagsPollingInterval(interval, warn) {
	if (null === interval || 0 === interval) return null;
	if ("number" != typeof interval || Number.isNaN(interval)) return THIRTY_SECONDS;
	if (interval < MINIMUM_POLLING_INTERVAL) {
		warn(`featureFlagsPollingInterval ${interval}ms is below the minimum, so it was raised to ${MINIMUM_POLLING_INTERVAL}ms. Set it to 0 or null to disable automatic polling.`);
		return MINIMUM_POLLING_INTERVAL;
	}
	if (interval > MAXIMUM_POLLING_INTERVAL) {
		warn(`featureFlagsPollingInterval ${interval}ms is above the maximum timer delay, so it was lowered to ${MAXIMUM_POLLING_INTERVAL}ms. Set it to 0 or null to disable automatic polling.`);
		return MAXIMUM_POLLING_INTERVAL;
	}
	return interval;
}
var _emittedDeprecations = /* @__PURE__ */ new Set();
function emitDeprecationWarningOnce(id, message, log = console.warn) {
	if (_emittedDeprecations.has(id)) return;
	_emittedDeprecations.add(id);
	log(`[PostHog] ${message}`);
}
var RENAMED_OPTIONS = [
	["before_send", "beforeSend"],
	["custom_blocked_useragents", "customBlockedUserAgents"],
	["disable_capture_url_hashes", "disableCaptureUrlHashes"],
	["__preview_capture_bot_pageviews", "__previewCaptureBotPageviews"]
];
function resolveRenamedOptions(options) {
	const resolved = { ...options };
	for (const [oldName, newName] of RENAMED_OPTIONS) if (void 0 !== resolved[oldName] && void 0 === resolved[newName]) {
		resolved[newName] = resolved[oldName];
		emitDeprecationWarningOnce(`option ${oldName}`, `\`${oldName}\` is deprecated: use \`${newName}\` instead. The old name will be removed in the next major version.`, console.error);
	}
	return resolved;
}
function normalizeApiKey(value) {
	return "string" == typeof value ? value.trim() : "";
}
function apiKeyProblem(apiKey) {
	if (!apiKey) return "No project API key was passed";
	if (apiKey.startsWith("phx_")) return "A personal API key (\"phx_...\") was passed where the project API key (\"phc_...\") belongs";
}
function summarizeForDebugLog(payload) {
	if (Array.isArray(payload)) return `${payload.length} item(s)`;
	if (payload instanceof Error) return `${payload.name}: ${payload.message}`;
	if (payload && "object" == typeof payload && "string" == typeof payload.event) {
		const { event, uuid } = payload;
		return void 0 === uuid ? { event } : {
			event,
			uuid
		};
	}
}
function normalizePersonalApiKey(value) {
	return ("string" == typeof value ? value.trim() : "") || void 0;
}
function isUnsetUuid(uuid) {
	return null == uuid || "" === uuid;
}
function isInvalidUuid(uuid) {
	return !isUnsetUuid(uuid) && ("string" != typeof uuid || void 0 === canonicalizeUuid(uuid));
}
function normalizeHost(value) {
	return ("string" == typeof value ? value.trim() : "") || DEFAULT_NODE_HOST;
}
var FLAG_CALLED_OPTION_SOURCE_PROPERTIES = [
	"$cookieless_mode",
	"$ignore_sent_at",
	"$product_tour_id",
	"$process_person_profile",
	"$session_id",
	"$window_id"
];
function readCaptureExceptionArgs(method, second, rest, legacyHasUuid) {
	if ("string" != typeof second && (0 === rest.length || isPlainObject$1(second))) {
		if (rest.length > 0) emitDeprecationWarningOnce(`${method} extra arguments`, `${method}(error, options) ignores the arguments after the options object.`);
		return isPlainObject$1(second) ? second : {};
	}
	emitDeprecationWarningOnce(`${method} positional arguments`, `${method}(error, distinctId, properties) is deprecated: pass an object instead, e.g. ${method}(error, { distinctId, properties }). The old form will be removed in the next major version.`, console.error);
	const [properties, ...tail] = rest;
	const [uuid, flags] = legacyHasUuid ? tail : [void 0, tail[0]];
	return {
		distinctId: second ?? void 0,
		properties,
		uuid,
		flags
	};
}
var UnreadableEventError = class extends Error {
	constructor(original) {
		super("A value in the event threw while it was read"), this.original = original;
	}
};
function readCallerValues(read) {
	try {
		return read();
	} catch (error) {
		throw new UnreadableEventError(error);
	}
}
function isolateForBeforeSend(eventMessage) {
	const isolated = copyPlainValues(eventMessage, /* @__PURE__ */ new WeakMap());
	isolated.options ??= {};
	return isolated;
}
function isPlainRecord(value) {
	if (null === value || "object" != typeof value) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || null === prototype;
}
function copyPlainValues(value, seen) {
	if (!Array.isArray(value) && !isPlainRecord(value)) return value;
	const known = seen.get(value);
	if (void 0 !== known) return known;
	if (Array.isArray(value)) {
		const copy = new Array(value.length);
		seen.set(value, copy);
		value.forEach((item, index) => {
			copy[index] = copyPlainValues(item, seen);
		});
		return copy;
	}
	const copy = null === Object.getPrototypeOf(value) ? Object.create(null) : {};
	seen.set(value, copy);
	for (const key of Object.keys(value)) copy[key] = copyPlainValues(value[key], seen);
	return copy;
}
function identifyEventProperties(properties) {
	const { $set, $set_once, $anon_distinct_id, ...rest } = properties;
	return {
		$set: $set || rest,
		...null != $set_once ? { $set_once } : {},
		$anon_distinct_id: $anon_distinct_id ?? void 0
	};
}
var ALIAS_PREPARE_OPTIONS = {
	callOnlyProperties: ["alias"],
	distinctIdProperty: true
};
function presentDistinctId(value) {
	if (null == value || "string" == typeof value && "" === value.trim()) return;
	return "string" == typeof value ? value : String(value);
}
function positiveNumberOr(value, fallback) {
	return "number" == typeof value && Number.isFinite(value) && value > 0 ? value : fallback;
}
function nonNegativeIntegerOr(value, fallback) {
	return "number" == typeof value && Number.isFinite(value) && value >= 0 ? Math.floor(value) : fallback;
}
function normalizeUnsetPersonProperties(value) {
	return (Array.isArray(value) ? value : [value]).filter((propertyName) => "string" == typeof propertyName && propertyName.trim().length > 0);
}
function buildFlagEventProperties(flagValues) {
	if (!flagValues) return {};
	const additionalProperties = {};
	for (const [feature, variant] of Object.entries(flagValues)) additionalProperties[`$feature/${feature}`] = variant;
	const activeFlags = Object.keys(flagValues).filter((flag) => false !== flagValues[flag]).sort();
	if (activeFlags.length > 0) additionalProperties["$active_feature_flags"] = activeFlags;
	return additionalProperties;
}
var MAX_KNOWN_ABSENT_PROPERTY_KEYS = 1e3;
var PERSON_METADATA_KEY_PREFIX = "__posthog_person_metadata__";
function readKnownAbsentPropertyKeys(options) {
	const personPropertyKeysKnownAbsent = options.personPropertyKeysKnownAbsent?.slice();
	const groupPropertyKeysKnownAbsent = options.groupPropertyKeysKnownAbsent ? Object.fromEntries(Object.entries(options.groupPropertyKeysKnownAbsent).filter(([, keys]) => void 0 !== keys).map(([groupType, keys]) => [groupType, keys.slice()])) : void 0;
	const result = { request: {
		personPropertyKeysKnownAbsent,
		groupPropertyKeysKnownAbsent
	} };
	if (personPropertyKeysKnownAbsent) {
		if (personPropertyKeysKnownAbsent.length > MAX_KNOWN_ABSENT_PROPERTY_KEYS) throw new Error(`personPropertyKeysKnownAbsent allows at most ${MAX_KNOWN_ABSENT_PROPERTY_KEYS} keys`);
		result.person = new Set(personPropertyKeysKnownAbsent.filter((key) => !key.startsWith(PERSON_METADATA_KEY_PREFIX)));
	}
	if (groupPropertyKeysKnownAbsent) {
		const groups = Object.create(null);
		for (const [groupType, keys] of Object.entries(groupPropertyKeysKnownAbsent)) {
			if (keys.length > MAX_KNOWN_ABSENT_PROPERTY_KEYS) throw new Error(`groupPropertyKeysKnownAbsent allows at most ${MAX_KNOWN_ABSENT_PROPERTY_KEYS} keys per group type`);
			groups[groupType] = new Set(keys);
		}
		result.groups = groups;
	}
	return result;
}
var PostHogBackendClient = class extends PostHogCoreStateless {
	get distinctIdHasSentFlagCalls() {
		return Object.fromEntries(this._distinctIdHasSentFlagCalls);
	}
	set distinctIdHasSentFlagCalls(value) {
		this._distinctIdHasSentFlagCalls = new Map(Object.entries(value ?? {}));
	}
	constructor(apiKey, options = {}) {
		options = resolveRenamedOptions(options);
		const workloadIdentity = resolveWorkloadIdentity(options, normalizeHost(options.host));
		const normalizedApiKey = normalizeApiKey(apiKey);
		const keyProblem = apiKeyProblem(normalizedApiKey);
		const normalizedOptions = {
			...options,
			disabled: options.disabled || void 0 !== keyProblem,
			maxQueueSize: options.maxQueueSize ?? 1e4,
			flushInterval: options.flushInterval ?? 5e3,
			host: normalizeHost(options.host),
			personalApiKey: normalizePersonalApiKey(options.secretKey ?? options.personalApiKey)
		};
		super(normalizedApiKey, normalizedOptions), this._memoryStorage = new PostHogMemoryStorage(), this._captureLanes = /* @__PURE__ */ new Map(), this._isShutdown = false, this._lanesHoldingWithoutTimer = 0, this._globalOptions = {}, this._minimalFlagCalledEvents = false, this._minimalFlagCalledEventsKeep = [], this._loggedFlagsResponseWithoutTypedValues = false, this._experimentExposuresReported = /* @__PURE__ */ new Map();
		this.options = normalizedOptions;
		const superOptions = normalizedOptions.superOptions;
		if (!this.disabled && null != superOptions) if (isPlainObject$1(superOptions)) this._globalOptions = { ...normalizedOptions.superOptions };
		else console.error("[PostHog] superOptions takes an object; ignoring the value");
		const superProperties = normalizedOptions.superProperties;
		if (!this.disabled && null != superProperties) if (isPlainObject$1(superProperties)) {
			if (Object.keys(superProperties).length > 0) {
				this.props = { ...normalizedOptions.superProperties };
				this.setPersistedProperty(types_PostHogPersistedProperty.Props, this.props);
			}
		} else console.error("[PostHog] superProperties takes an object; ignoring the value");
		if (keyProblem) console.error(`[PostHog] ${keyProblem}, so the client is disabled.`);
		this.warnIfCaptureModeSet();
		this._captureSettings = resolveCaptureSettings(normalizedOptions, (message) => console.error(`[PostHog] ${message}`));
		this._aiEventCap = new AiEventCap(this._captureSettings.ai.maxEventBytes, (message) => console.warn(`[PostHog] ${message}`));
		this._aiTraceSampleRate = resolveAiTraceSampleRate(normalizedOptions.aiTraceSampleRate, (message) => console.warn(`[PostHog] ${message}`));
		this.enableFullAiCapture = true === normalizedOptions.enableFullAiCapture;
		this.privacyMode = true === normalizedOptions.privacyMode;
		this.context = this.initializeContext();
		this.options.featureFlagsPollingInterval = resolveFeatureFlagsPollingInterval(normalizedOptions.featureFlagsPollingInterval, (message) => console.warn(`[PostHog] ${message}`));
		if ("number" == typeof normalizedOptions.waitUntilDebounceMs) this.options.waitUntilDebounceMs = Math.max(normalizedOptions.waitUntilDebounceMs, 0);
		if ("number" == typeof normalizedOptions.waitUntilMaxWaitMs) this.options.waitUntilMaxWaitMs = Math.max(normalizedOptions.waitUntilMaxWaitMs, 0);
		if (!this.disabled && (normalizedOptions.personalApiKey || workloadIdentity || normalizedOptions.flagDefinitionCacheProvider)) {
			if (normalizedOptions.personalApiKey?.includes("phc_")) throw new Error("A project API key (\"phc_...\") was provided as secretKey or personalApiKey. Pass the project API key as the first constructor argument. For local evaluation, set secretKey (or the deprecated personalApiKey alias) to a server-only Project Secret API Key (\"phs_...\") or Personal API Key (\"phx_...\") with feature flag read access.");
			if (false !== normalizedOptions.enableLocalEvaluation) {
				if (null === this.options.featureFlagsPollingInterval) console.warn("[PostHog] Automatic feature flag definition polling is disabled (featureFlagsPollingInterval is 0 or null). Definitions refresh only when you call reloadFeatureFlags().");
				this.featureFlagsPoller = new FeatureFlagsPoller({
					pollingInterval: this.options.featureFlagsPollingInterval,
					personalApiKey: normalizedOptions.personalApiKey,
					workloadIdentity,
					projectApiKey: normalizedApiKey,
					timeout: normalizedOptions.requestTimeout ?? 1e4,
					host: this.host,
					fetch: normalizedOptions.fetch,
					onError: (err) => {
						this._events.emit("error", err);
					},
					onLoad: (count) => {
						this._events.emit("localEvaluationFlagsLoaded", count);
					},
					onMinimalFlagCalledEvents: (gate, keep) => {
						this._setMinimalFlagCalledEvents(gate, keep);
					},
					customHeaders: this.getCustomHeaders(),
					cacheProvider: normalizedOptions.flagDefinitionCacheProvider,
					strictLocalEvaluation: normalizedOptions.strictLocalEvaluation,
					evaluationContexts: normalizedOptions.evaluationContexts ?? normalizedOptions.evaluationEnvironments
				});
			}
		}
		this._releaseId = getInjectedReleaseId();
		this.errorTracking = new ErrorTracking(this, normalizedOptions, this._logger);
		this._distinctIdHasSentFlagCalls = /* @__PURE__ */ new Map();
		this.maxCacheSize = normalizedOptions.maxCacheSize || MAX_CACHE_SIZE;
		if (!this.disabled) this.registerExitFlush();
	}
	registerExitFlush() {}
	holdForExitFlush(_holding) {}
	enqueue(type, message, options, explicitRoute) {
		this.wrap(() => {
			if (this.optedOut) return void this._events.emit(type, "Library is disabled. Not sending event. To re-enable, call posthog.optIn()");
			const prepared = this._prepareLaneMessage(message, options);
			if (null === prepared) return;
			this._captureLane(explicitRoute).enqueue(prepared);
			this._events.emit(type, prepared);
		});
		this.scheduleDebouncedFlush();
	}
	async sendImmediate(type, message, options, explicitRoute) {
		if (this.disabled) return void this._logger.warn("The client is disabled");
		if (!this._isInitialized) await this._initPromise;
		if (this.optedOut) return void this._events.emit(type, "Library is disabled. Not sending event. To re-enable, call posthog.optIn()");
		const prepared = this._prepareLaneMessage(message, options);
		if (null === prepared) return;
		try {
			await this._captureLane(explicitRoute).sendImmediate(prepared);
		} catch (err) {
			this._events.emit("error", err);
		}
	}
	_prepareLaneMessage(message, options) {
		const { _invalidUuidWarned, ...captureOptions } = options ?? {};
		const uuid = this._canonicalEventUuid(captureOptions.uuid, !_invalidUuidWarned) ?? eventUuidv7();
		const prepared = this.processBeforeEnqueue(this.prepareMessage(message, {
			...captureOptions,
			uuid
		}));
		return null === prepared ? null : this.normalizeMessage(prepared);
	}
	_canonicalEventUuid(uuid, warnIfInvalid = true) {
		if (isUnsetUuid(uuid)) return;
		const canonical = "string" == typeof uuid ? canonicalizeUuid(uuid) : void 0;
		if (void 0 !== canonical) return canonical;
		if (warnIfInvalid) console.warn("[PostHog] Replaced an invalid event uuid with a generated one; uuids must be RFC 4122 strings");
		return eventUuidv7();
	}
	_flushEventsAndSpans(skipThrottledSpans = false) {
		const events = this.flushWithPendingPromises().then(() => this._flushCaptureLanes());
		const others = [];
		if (this._traces && !(skipThrottledSpans && this._traces.throttled)) others.push(this._traces.flush().catch(() => {}));
		if (this._logs && !(skipThrottledSpans && this._logs.throttled)) others.push(this._logs.flushInBackground());
		if (0 === others.length) return events;
		return allSettled([events, ...others]).then(([eventsResult]) => {
			if ("rejected" === eventsResult.status) throw eventsResult.reason;
		});
	}
	async flush() {
		this.errorTracking.capturePendingExceptions();
		return this._keepRuntimeAlive(this._flushEventsAndSpans());
	}
	_flushCaptureLanes() {
		return Promise.all([...this._captureLanes.values()].map((lane) => lane.flush())).then(() => {});
	}
	_onLaneBackgroundFlush(laneFlush) {
		const traces = this._traces;
		const flush = traces && !traces.throttled ? allSettled([laneFlush, traces.flush().catch(() => {})]).then(() => {}) : laneFlush;
		this._keepRuntimeAlive(flush);
	}
	_keepRuntimeAlive(flushPromise) {
		const waitUntil = this.options.waitUntil;
		if (waitUntil && !this._waitUntilCycle) try {
			waitUntil(flushPromise.catch(() => {}));
		} catch {}
		return flushPromise;
	}
	_flushMetricsWithinInvocation() {
		const waitUntil = this.options.waitUntil;
		if (!waitUntil || !this._metrics) return;
		try {
			waitUntil(this._metrics.flushCoalesced().catch(() => {}));
		} catch {}
	}
	scheduleDebouncedFlush() {
		const waitUntil = this.options.waitUntil;
		if (!waitUntil) return;
		if (this.disabled || this.optedOut) return;
		if (!this._waitUntilCycle) {
			let resolve;
			const promise = new Promise((r) => {
				resolve = r;
			});
			try {
				waitUntil(promise);
			} catch {
				return;
			}
			this._waitUntilCycle = {
				resolve,
				startedAt: Date.now(),
				timer: void 0
			};
		}
		const flushNow = Date.now() - this._waitUntilCycle.startedAt >= (this.options.waitUntilMaxWaitMs ?? WAITUNTIL_MAX_WAIT_MS);
		if (void 0 !== this._waitUntilCycle.timer) clearTimeout(this._waitUntilCycle.timer);
		if (flushNow) return void this.resolveWaitUntilFlush();
		const debounceMs = this.options.waitUntilDebounceMs ?? WAITUNTIL_DEBOUNCE_MS;
		this._waitUntilCycle.timer = safeSetTimeout(() => {
			this.resolveWaitUntilFlush();
		}, debounceMs);
	}
	_consumeWaitUntilCycle() {
		const cycle = this._waitUntilCycle;
		if (cycle) {
			clearTimeout(cycle.timer);
			this._waitUntilCycle = void 0;
		}
		return cycle?.resolve;
	}
	async resolveWaitUntilFlush() {
		const resolve = this._consumeWaitUntilCycle();
		try {
			await this._flushEventsAndSpans();
		} catch {} finally {
			resolve?.();
		}
	}
	getPersistedProperty(key) {
		return this._memoryStorage.getProperty(key);
	}
	setPersistedProperty(key, value) {
		return this._memoryStorage.setProperty(key, value);
	}
	fetch(url, options) {
		return this.options.fetch ? this.options.fetch(url, options) : fetch(url, options);
	}
	_captureLane(route) {
		const endpoint = route === "ai-capture" ? AI_CAPTURE_ENDPOINT : ANALYTICS_CAPTURE_ENDPOINT;
		let lane = this._captureLanes.get(endpoint);
		if (!lane) {
			const compressor = this.captureCompressor();
			lane = new CaptureLane(this._captureLaneConfig(endpoint), {
				sender: new V1CaptureSender(this.captureSenderConfig(endpoint, compressor), {
					fetch: (url, fetchOptions) => this.fetch(url, fetchOptions),
					onError: (error, summary) => this._reportCaptureLoss([error], summary),
					compress: (payload, codec) => compressor.compress(payload, codec),
					onMaxEventBytes: endpoint === "/i/v1/ai/events" ? (value) => this._aiEventCap.observe(value) : void 0
				}),
				onLocalDrops: (errors, summary) => this._reportCaptureLoss(errors, summary),
				onError: (error) => this._events.emit("error", error),
				onFlush: (messages) => this._events.emit("flush", messages),
				onAiContentRemoved: (event, bytesBeforeRemoval, bytesAfterRemoval, limit) => {
					const over = void 0 === limit ? "too large for PostHog" : `over the ${limit} byte limit for AI events`;
					console.warn(`[PostHog] Event ${event} has ${bytesBeforeRemoval} bytes of properties, ${over}, so it is sent without its content (${bytesAfterRemoval} bytes)`);
				},
				onBackgroundFlush: (flush) => this._onLaneBackgroundFlush(flush),
				onHoldingWithoutTimer: (holding) => {
					this._lanesHoldingWithoutTimer += holding ? 1 : -1;
					this.holdForExitFlush(this._lanesHoldingWithoutTimer > 0);
				},
				logger: this._logger
			});
			this._captureLanes.set(endpoint, lane);
		}
		return lane;
	}
	_captureLaneConfig(endpoint) {
		const isAi = endpoint === AI_CAPTURE_ENDPOINT;
		const flushAt = isAi ? Math.min(this.flushAt, this._captureSettings.ai.maxQueueSize) : this.flushAt;
		return {
			endpoint,
			flushAt,
			flushIntervalMs: this.options.flushInterval ?? 5e3,
			maxBatchSize: Math.max(flushAt, this.options.maxBatchSize ?? 100),
			maxQueueSize: isAi ? this._captureSettings.ai.maxQueueSize : Math.max(this.flushAt, this.options.maxQueueSize ?? 1e4),
			targetBatchBytes: CAPTURE_BATCH_TARGET_BYTES,
			maxEventBytes: isAi ? () => this._aiEventCap.limit() : () => ANALYTICS_MAX_EVENT_BYTES,
			maxEventBytesOf: isAi ? "properties" : "event",
			removeAiContentWhenTooLarge: isAi
		};
	}
	_reportCaptureLoss(errors, summary) {
		const errorListeners = this._events.events["error"]?.length ?? 0;
		for (const error of errors) this._events.emit("error", error);
		if (0 === errorListeners) console.warn(`[PostHog] ${summary}`);
	}
	captureCompressor() {
		return webCompressor;
	}
	captureSenderConfig(path, compressor) {
		const laneSettings = path === "/i/v1/ai/events" ? this._captureSettings.ai : this._captureSettings.analytics;
		const compression = resolveCaptureCodec(laneSettings.compression, compressor, (fallback) => this._logger.debug(`zstd compression is not available in this runtime; ${path} uses ${fallback} instead`));
		return {
			host: this.host,
			path,
			projectToken: this.projectToken,
			libraryId: this.getLibraryId(),
			libraryVersion: this.getLibraryVersion(),
			userAgent: this.getCustomUserAgent() || void 0,
			historicalMigration: this.historicalMigration,
			compression,
			requestTimeoutMs: laneSettings.requestTimeoutMs,
			maxRetries: this._captureSettings.maxRetries,
			isDebug: this.isDebug
		};
	}
	warnIfCaptureModeSet() {
		if (void 0 !== ("u" > typeof process ? process.env?.POSTHOG_CAPTURE_MODE : void 0)) console.warn("[PostHog] POSTHOG_CAPTURE_MODE is no longer read. Capture always uses capture v1.");
	}
	getLibraryVersion() {
		return version;
	}
	get metrics() {
		if (!this._metrics) this._metrics = new PostHogMetrics(this, resolveMetricsConfig(this.options.metrics), this._logger);
		return this._metrics;
	}
	get _logsPipeline() {
		if (!this._logs) {
			const config = resolveNodeLogsConfig(this.options.logs, {
				serviceName: this._resolveServiceName() ?? void 0,
				hostResourceAttributes: this.hostResourceAttributes()
			});
			this._logs = new PostHogLogs(this, config, this._logger, () => this._logContext(), (fn) => fn(), void 0, void 0, () => this.disabled || this.optedOut);
		}
		return this._logs;
	}
	_logContext() {
		const context = this.context?.get();
		return {
			distinctId: context?.distinctId,
			sessionId: context?.sessionId
		};
	}
	captureLog(options) {
		let record = options;
		if (!options.trace_id && !options.span_id) {
			const span = this.getActiveSpan();
			const traceId = span?.traceId;
			const spanId = span?.spanId;
			if (traceId && spanId) {
				const flags = parseInt(span?.traceparent()?.split("-")[3] ?? "", 16);
				record = {
					...options,
					trace_id: traceId,
					span_id: spanId,
					...void 0 === options.trace_flags && !Number.isNaN(flags) && { trace_flags: flags }
				};
			}
		}
		this._logsPipeline.captureLog(record);
		this.scheduleDebouncedFlush();
	}
	get logger() {
		if (!this._captureLogger) {
			const log = (level) => (body, attributes) => this.captureLog({
				body,
				level,
				attributes
			});
			this._captureLogger = {
				trace: log("trace"),
				debug: log("debug"),
				info: log("info"),
				warn: log("warn"),
				error: log("error"),
				fatal: log("fatal")
			};
		}
		return this._captureLogger;
	}
	get emails() {
		if (!this._emails) this._emails = new EmailSender({
			secretKey: this.options.personalApiKey,
			host: this.host,
			appHost: this.options.appHost,
			requestTimeoutMs: positiveNumberOr(this.options.emailRequestTimeoutMs, DEFAULT_EMAIL_REQUEST_TIMEOUT_MS),
			maxRetries: nonNegativeIntegerOr(this.options.emailRequestMaxRetries, 2),
			migratedFrom: this.options.migratedFrom,
			reactRenderer: this.options.reactEmailRenderer
		}, {
			fetch: (url, fetchOptions) => this.fetch(url, fetchOptions),
			isDisabled: () => this.disabled,
			isClosed: () => this._isShutdown,
			logger: this._logger,
			userAgent: this.getCustomUserAgent() || void 0
		});
		return this._emails;
	}
	initializeSpanContextManager() {
		return new SyncSpanContextManager();
	}
	hostResourceAttributes() {
		return {};
	}
	get _spanContextManager() {
		if (!this._spanContext) this._spanContext = this.initializeSpanContextManager();
		return this._spanContext;
	}
	get _tracesPipeline() {
		if (!this.options.traces) return;
		if (!this._traces) this._traces = new PostHogTraces(this, resolveTracesConfig(this.options.traces, this.hostResourceAttributes(), this._logger), this._logger, () => this._tracingContext(), this._spanContextManager, () => this.scheduleDebouncedFlush());
		return this._traces;
	}
	_tracingContext() {
		const context = this.context?.get();
		return {
			distinctId: context?.distinctId,
			sessionId: context?.sessionId
		};
	}
	startSpan(name, options) {
		return this._tracesPipeline?.startSpan(name, options) ?? inertSpan(options, this._spanContextManager.active());
	}
	withSpan(name, optionsOrFn, maybeFn) {
		const options = "function" == typeof optionsOrFn ? void 0 : optionsOrFn;
		const fn = "function" == typeof optionsOrFn ? optionsOrFn : maybeFn;
		const pipeline = this._tracesPipeline;
		if (!pipeline) return runWithActiveSpan(this._spanContextManager, inertSpan(options, this._spanContextManager.active()), fn);
		return options ? pipeline.withSpan(name, options, fn) : pipeline.withSpan(name, fn);
	}
	getActiveSpan() {
		return this._spanContextManager.active() ?? null;
	}
	getCustomUserAgent() {
		return `${this.getLibraryId()}/${this.getLibraryVersion()}`;
	}
	getEvaluationRuntime() {
		return "server";
	}
	getFlagsResponseFormat() {
		const shared = super.getFlagsResponseFormat();
		return {
			version: 4,
			read: (response) => {
				const { body, withoutTypedValues } = readFlagRecords(response);
				if (withoutTypedValues && !this._loggedFlagsResponseWithoutTypedValues) {
					this._loggedFlagsResponseWithoutTypedValues = true;
					this._logger.info(FLAGS_RESPONSE_WITHOUT_TYPED_VALUES_MESSAGE);
				}
				const normalized = shared.read(body);
				if (isPlainObject$1(normalized.flags)) {
					for (const [key, detail] of Object.entries(normalized.flags)) if (isUnreadableFlagRecord(detail)) normalized.featureFlags[key] = false;
				}
				return normalized;
			}
		};
	}
	async _sdkEventProperties(event, properties, distinctId, flagInputs, withActiveTrace = true) {
		const sdkProperties = {
			...this._serviceNameProperties(),
			...await this._flagEventProperties(distinctId, flagInputs)
		};
		if (this.options.isServer ?? true) sdkProperties.$is_server = true;
		if (this.options.disableGeoip ?? true) sdkProperties.$geoip_disable = true;
		if (this._releaseId) sdkProperties.$release_id = this._releaseId;
		if ("$exception" === event && withActiveTrace) {
			if (isUnsetProperty(properties, "$trace_id") && isUnsetProperty(properties, "$span_id")) Object.assign(sdkProperties, await getActiveTraceProperties());
		}
		return sdkProperties;
	}
	async _flagEventProperties(distinctId, { groups, flags, sendFeatureFlags, disableGeoip }) {
		try {
			if (flags) {
				if (sendFeatureFlags) console.warn("[PostHog] Both `flags` and `sendFeatureFlags` were passed to capture(); using `flags` and ignoring `sendFeatureFlags`.");
				return flags._getEventProperties();
			}
			if (sendFeatureFlags) {
				emitDeprecationWarningOnce("sendFeatureFlags", "`sendFeatureFlags` is deprecated and will be removed in a future major version. Pass a `flags` snapshot from `posthog.evaluateFlags(...)` instead — it avoids a second `/flags` request per capture and guarantees the event carries the exact flag values your code branched on.");
				const sendFeatureFlagsOptions = "object" == typeof sendFeatureFlags ? sendFeatureFlags : void 0;
				return buildFlagEventProperties(await this.getFeatureFlagsForEvent(distinctId, groups, disableGeoip, sendFeatureFlagsOptions));
			}
		} catch {}
		return {};
	}
	enable() {
		return super.optIn();
	}
	disable() {
		return super.optOut();
	}
	debug(enabled = true) {
		super.debug(enabled);
		this.featureFlagsPoller?.debug(enabled);
	}
	get isDisabled() {
		return super.isDisabled;
	}
	get isDebug() {
		return super.isDebug;
	}
	get optedOut() {
		return super.optedOut;
	}
	optIn() {
		return super.optIn();
	}
	optOut() {
		return super.optOut();
	}
	describeDebugPayload(payload) {
		return summarizeForDebugLog(payload);
	}
	_warnIfInvalidCapture(props, stringArgumentWarning, exceptionCaptureWarning) {
		if ("string" == typeof props) this._logger.warn(stringArgumentWarning);
		if ("$exception" === props.event && !props._originatedFromCaptureException) this._logger.warn(exceptionCaptureWarning);
	}
	_sendPreparedEvent(type, props, immediate, prepareOptions, explicitRoute) {
		const invalidUuidWarned = isInvalidUuid(props.uuid);
		const uuid = this._canonicalEventUuid(props.uuid);
		if (uuid !== props.uuid) props = {
			...props,
			uuid
		};
		if (!immediate) this.scheduleDebouncedFlush();
		return this.addPendingPromise(this._prepareEventMessage(props, prepareOptions).then(({ distinctId, event, properties, options, uuid, timestamp }) => {
			if (this.disabled || this.optedOut) prepareOptions?.onCaptureFailed?.();
			const captureOptions = {
				timestamp,
				disableGeoip: false,
				uuid,
				_invalidUuidWarned: invalidUuidWarned
			};
			const message = {
				distinct_id: distinctId,
				event,
				properties,
				...void 0 !== options ? { options } : {}
			};
			return immediate ? this.sendImmediate(type, message, captureOptions, explicitRoute) : this.enqueue(type, message, captureOptions, explicitRoute);
		}).catch((err) => {
			if (err instanceof UnreadableEventError) {
				this._dropUnreadableEvent(uuid, immediate, explicitRoute);
				prepareOptions?.onCaptureFailed?.();
			} else if (err) {
				console.error(err);
				prepareOptions?.onCaptureFailed?.();
			}
		}));
	}
	_dropUnreadableEvent(uuid, immediate, explicitRoute) {
		if (this.disabled || this.optedOut) return;
		this._captureLane(explicitRoute).dropUnserializable(uuid, immediate);
		if (!immediate) this.scheduleDebouncedFlush();
	}
	_capturePreparedEvent(props, immediate) {
		return this._sendPreparedEvent("capture", props, immediate);
	}
	_startRuntimeExceptionCapture() {
		return {
			stop: () => void 0,
			capturePending: () => []
		};
	}
	_noteExplicitCapture(_error) {}
	_captureIntegrationException(error, buildEvent, { forOptedOutVisitor = false, automatic = false } = {}) {
		const alreadyAutocaptured = automatic && this.errorTracking.isAutocaptured(error);
		if (!(automatic ? this.errorTracking.claimAutocapture(error) : this.errorTracking.claimExplicitCapture(error))) return Promise.resolve();
		const admit = (exception) => {
			if (!automatic || !this.errorTracking.isRateLimited({ properties: exception }, true)) return true;
			if (!alreadyAutocaptured) this.errorTracking.releaseAutocapture(error);
			return false;
		};
		return this.addPendingPromise(buildEvent(admit).then((msg) => msg && this._sendPreparedEvent("capture", msg, false, { forOptedOutVisitor })).catch((captureError) => {
			this._logger.error("Failed to capture an exception:", captureError);
		}));
	}
	capture(props) {
		this._warnIfInvalidCapture(props, "Called capture() with a string as the first argument when an object was expected.", "Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically.");
		this._capturePreparedEvent(props, false);
	}
	async captureImmediate(props) {
		this._warnIfInvalidCapture(props, "Called captureImmediate() with a string as the first argument when an object was expected.", "Capturing a `$exception` event via `posthog.captureImmediate('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureExceptionImmediate(error)` instead, which attaches this metadata by default.");
		return this._capturePreparedEvent(props, true);
	}
	captureAi(props) {
		if (this.disabled) return;
		const uuid = this._canonicalEventUuid(props.uuid) ?? eventUuidv7();
		this._sendPreparedAiEvent({
			...props,
			uuid
		}, false);
		return uuid;
	}
	async captureAiImmediate(props) {
		if (this.disabled) return;
		const uuid = this._canonicalEventUuid(props.uuid) ?? eventUuidv7();
		await this._sendPreparedAiEvent({
			...props,
			uuid
		}, true);
		return uuid;
	}
	_sendPreparedAiEvent(props, immediate) {
		if ("string" == typeof props?.event && !props.event.startsWith("$ai_")) this._logger.debug(`captureAi called with non-AI event ${props.event}; routing it to the AI endpoint anyway.`);
		return this._sendPreparedEvent("capture", props, immediate, void 0, AI_CAPTURE_ROUTE);
	}
	identify({ distinctId, properties = {}, disableGeoip, options }) {
		const eventProperties = identifyEventProperties(properties);
		this._sendPreparedEvent("identify", {
			distinctId,
			event: "$identify",
			properties: eventProperties,
			disableGeoip,
			options
		}, false);
	}
	async identifyImmediate({ distinctId, properties = {}, disableGeoip, options }) {
		const eventProperties = identifyEventProperties(properties);
		await this._sendPreparedEvent("identify", {
			distinctId,
			event: "$identify",
			properties: eventProperties,
			disableGeoip,
			options
		}, true);
	}
	setPersonProperties({ distinctId, properties = {}, propertiesOnce = {}, options }) {
		if (0 === Object.keys(properties).length && 0 === Object.keys(propertiesOnce).length) return;
		const eventProperties = {};
		if (Object.keys(properties).length > 0) eventProperties.$set = properties;
		if (Object.keys(propertiesOnce).length > 0) eventProperties.$set_once = propertiesOnce;
		this.capture({
			distinctId,
			event: "$set",
			properties: eventProperties,
			options
		});
	}
	unsetPersonProperties({ distinctId, properties, options }) {
		const propertyNames = normalizeUnsetPersonProperties(properties);
		if (0 === propertyNames.length) return;
		this.capture({
			distinctId,
			event: "$set",
			properties: { $unset: propertyNames },
			options
		});
	}
	alias(data) {
		this._sendPreparedEvent("alias", {
			distinctId: data.distinctId,
			event: "$create_alias",
			properties: { alias: data.alias },
			disableGeoip: data.disableGeoip,
			options: data.options
		}, false, ALIAS_PREPARE_OPTIONS);
	}
	async aliasImmediate(data) {
		await this._sendPreparedEvent("alias", {
			distinctId: data.distinctId,
			event: "$create_alias",
			properties: { alias: data.alias },
			disableGeoip: data.disableGeoip,
			options: data.options
		}, true, ALIAS_PREPARE_OPTIONS);
	}
	isLocalEvaluationReady() {
		return this.featureFlagsPoller?.isLocalEvaluationReady() ?? false;
	}
	getFeatureFlagEvaluationRuntime(key) {
		return this.featureFlagsPoller?.getEvaluationRuntimeForFlag(key);
	}
	getFeatureFlagKeysByEvaluationRuntime(evaluationRuntime) {
		return this.featureFlagsPoller?.getFlagKeysByEvaluationRuntime(evaluationRuntime) ?? [];
	}
	async waitForLocalEvaluationReady(timeoutMs = 3e4) {
		if (this.isLocalEvaluationReady()) return true;
		if (void 0 === this.featureFlagsPoller) return false;
		return new Promise((resolve) => {
			const timeout = setTimeout(() => {
				cleanup();
				resolve(false);
			}, timeoutMs);
			const cleanup = this._events.on("localEvaluationFlagsLoaded", (count) => {
				clearTimeout(timeout);
				cleanup();
				resolve(count > 0);
			});
		});
	}
	_resolveDistinctId(distinctIdOrOptions, options) {
		if ("string" == typeof distinctIdOrOptions) return {
			distinctId: distinctIdOrOptions,
			options
		};
		return {
			distinctId: this.context?.get()?.distinctId,
			options: distinctIdOrOptions
		};
	}
	async getFeatureFlagDetailsStateless(distinctId, groups = {}, personProperties = {}, groupProperties = {}, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys) {
		const details = await super.getFeatureFlagDetailsStateless(distinctId, groups, personProperties, groupProperties, disableGeoip, flagKeysToEvaluate, knownAbsentPropertyKeys);
		if (void 0 !== details && !isPlainObject$1(details.flags)) {
			const message = "/flags response has a non-object `flags` field, treating it as a failed request";
			this._logger.warn(`[FEATURE FLAGS] ${message}`);
			this._events.emit("error", /* @__PURE__ */ new Error(message));
			return;
		}
		return details;
	}
	async _getFeatureFlagResult(key, distinctId, options = {}, matchValue) {
		if (this.disabled) return void this._logger.warn("The client is disabled");
		const knownAbsentPropertyKeys = readKnownAbsentPropertyKeys(options);
		const sendFeatureFlagEvents = options.sendFeatureFlagEvents ?? true;
		if (void 0 !== this._flagOverrides && key in this._flagOverrides) {
			const overrideValue = this._flagOverrides[key];
			if (void 0 === overrideValue) return;
			const overridePayload = this._payloadOverrides?.[key];
			return {
				key,
				enabled: false !== overrideValue,
				variant: "string" == typeof overrideValue ? overrideValue : void 0,
				payload: overridePayload
			};
		}
		const { disableGeoip } = options;
		const groups = groupsInRequest(options.groups);
		let { onlyEvaluateLocally, personProperties, groupProperties } = options;
		const adjustedProperties = this.addLocalPersonAndGroupProperties(distinctId, groups, personProperties, groupProperties);
		personProperties = adjustedProperties.allPersonProperties;
		groupProperties = adjustedProperties.allGroupProperties;
		const evaluationContext = this.createFeatureFlagEvaluationContext(distinctId, groups, this.personPropertiesForLocalEvaluation(distinctId, personProperties), groupProperties, knownAbsentPropertyKeys);
		if (void 0 == onlyEvaluateLocally) onlyEvaluateLocally = this.options.strictLocalEvaluation ?? false;
		let result;
		let flagWasLocallyEvaluated = false;
		let requestId;
		let evaluatedAt;
		let featureFlagError;
		let flagId;
		let flagVersion;
		let flagReason;
		let flagHasExperiment;
		let flagRecord;
		if (void 0 !== this.featureFlagsPoller) {
			await this.featureFlagsPoller?.loadFeatureFlags();
			const flag = this.featureFlagsPoller?.featureFlagsByKey[key];
			if (flag) try {
				const localResult = await this.featureFlagsPoller?.computeFlagAndPayloadLocally(flag, evaluationContext, { matchValue });
				if (localResult) {
					flagWasLocallyEvaluated = true;
					const value = localResult.value;
					flagId = flag.id;
					flagReason = "Evaluated locally";
					flagHasExperiment = flag.has_experiment;
					result = {
						key,
						enabled: false !== value,
						variant: "string" == typeof value ? value : void 0,
						payload: localResult.payload ?? void 0,
						reason: flagReason,
						reasonCode: false === flag.active ? "flag_disabled" : void 0
					};
					if (void 0 !== localResult.record) {
						flagRecord = localResult.record.record;
						flagId = flagRecord.metadata.id;
						flagVersion = flagRecord.metadata.version;
						flagHasExperiment = flagRecord.metadata.hasExperiment;
						result.reasonCode = flagRecord.reason?.code;
					}
				}
			} catch (e) {
				if (e instanceof RequiresServerEvaluation || e instanceof InconclusiveMatchError) this._logger?.info(`${e.name} when computing flag locally: ${key}: ${e.message}`);
				else throw e;
			}
		}
		if (!flagWasLocallyEvaluated && !onlyEvaluateLocally) {
			const flagsResponse = await this.getFeatureFlagDetailsStateless(evaluationContext.distinctId, evaluationContext.groups, personProperties, groupProperties, disableGeoip, [key], knownAbsentPropertyKeys.request);
			if (void 0 === flagsResponse) featureFlagError = FeatureFlagError.UNKNOWN_ERROR;
			else {
				this._setMinimalFlagCalledEvents(flagsResponse.minimalFlagCalledEvents, flagsResponse.minimalFlagCalledEventsKeep);
				requestId = flagsResponse.requestId;
				evaluatedAt = flagsResponse.evaluatedAt;
				const errors = [];
				if (flagsResponse.errorsWhileComputingFlags) errors.push(FeatureFlagError.ERRORS_WHILE_COMPUTING);
				if (flagsResponse.quotaLimited?.includes("feature_flags")) errors.push(FeatureFlagError.QUOTA_LIMITED);
				const flagDetail = flagsResponse.flags[key];
				if (void 0 === flagDetail) errors.push(FeatureFlagError.FLAG_MISSING);
				else {
					flagId = flagDetail.metadata?.id;
					flagVersion = flagDetail.metadata?.version;
					flagReason = flagDetail.reason?.description ?? flagDetail.reason?.code;
					flagHasExperiment = flagDetail.metadata?.has_experiment;
					flagRecord = parsedFlagRecordOf(flagDetail);
					if (isServerFailedFlagRecord(flagRecord)) errors.push(FeatureFlagError.EVALUATION_FAILED);
					else {
						let parsedPayload;
						if (flagDetail.metadata?.payload !== void 0) try {
							parsedPayload = JSON.parse(flagDetail.metadata.payload);
						} catch {
							parsedPayload = flagDetail.metadata.payload;
						}
						result = {
							key,
							enabled: flagDetail.enabled,
							variant: flagDetail.variant ?? void 0,
							payload: parsedPayload,
							reason: flagReason,
							reasonCode: flagDetail.reason?.code
						};
					}
				}
				if (void 0 !== flagDetail && isUnreadableFlagRecord(flagDetail)) {
					featureFlagError = FeatureFlagError.UNKNOWN_ERROR;
					requestId = void 0;
					evaluatedAt = void 0;
				} else if (errors.length > 0) featureFlagError = errors.join(",");
			}
		}
		if (sendFeatureFlagEvents) {
			const response = void 0 === result ? void 0 : false === result.enabled ? false : result.variant ?? true;
			const properties = {
				$feature_flag: key,
				$feature_flag_response: response,
				$feature_flag_id: flagId,
				$feature_flag_version: flagVersion,
				$feature_flag_reason: flagReason,
				locally_evaluated: flagWasLocallyEvaluated,
				[`$feature/${key}`]: response,
				$feature_flag_request_id: requestId,
				$feature_flag_evaluated_at: flagWasLocallyEvaluated ? Date.now() : evaluatedAt
			};
			if (void 0 !== flagHasExperiment) properties.$feature_flag_has_experiment = flagHasExperiment;
			if (flagWasLocallyEvaluated && this.featureFlagsPoller) {
				const flagDefinitionsLoadedAt = this.featureFlagsPoller.getFlagDefinitionsLoadedAt();
				if (void 0 !== flagDefinitionsLoadedAt) properties.$feature_flag_definitions_loaded_at = flagDefinitionsLoadedAt;
			}
			if (featureFlagError) properties.$feature_flag_error = featureFlagError;
			this._captureFlagCalledEventIfNeeded({
				distinctId,
				key,
				response,
				groups,
				disableGeoip,
				properties,
				record: flagRecord
			});
		}
		if (void 0 !== result && void 0 !== this._payloadOverrides && key in this._payloadOverrides) result = {
			...result,
			payload: this._payloadOverrides[key]
		};
		return result;
	}
	async getFeatureFlag(key, distinctId, options) {
		emitDeprecationWarningOnce("getFeatureFlag", "`getFeatureFlag` is deprecated and will be removed in a future major version. Use `posthog.evaluateFlags(distinctId, ...)` and call `flags.getFlag(key)` instead — this consolidates flag evaluation into a single `/flags` request per incoming request.");
		const result = await this._getFeatureFlagResult(key, distinctId, {
			...options,
			sendFeatureFlagEvents: this._resolveSendFeatureFlagEvents(options?.sendFeatureFlagEvents)
		});
		if (void 0 === result) return;
		if (false === result.enabled) return false;
		return result.variant ?? true;
	}
	async getFeatureFlagPayload(key, distinctId, matchValue, options) {
		emitDeprecationWarningOnce("getFeatureFlagPayload", "`getFeatureFlagPayload` is deprecated and will be removed in a future major version. Use `posthog.evaluateFlags(distinctId, ...)` and call `flags.getFlagPayload(key)` instead — this consolidates flag evaluation into a single `/flags` request per incoming request.");
		if (void 0 !== this._payloadOverrides && key in this._payloadOverrides) return this._payloadOverrides[key];
		const result = await this._getFeatureFlagResult(key, distinctId, {
			...options,
			sendFeatureFlagEvents: false
		}, matchValue);
		if (void 0 === result) return;
		return result.payload ?? null;
	}
	async getFeatureFlagResult(key, distinctIdOrOptions, options) {
		const { distinctId: resolvedDistinctId, options: resolvedOptions } = this._resolveDistinctId(distinctIdOrOptions, options);
		if (!resolvedDistinctId) return void this._logger.warn("[PostHog] distinctId is required — pass it explicitly or use withContext()");
		return this._getFeatureFlagResult(key, resolvedDistinctId, {
			...resolvedOptions,
			sendFeatureFlagEvents: this._resolveSendFeatureFlagEvents(resolvedOptions?.sendFeatureFlagEvents)
		});
	}
	async getRemoteConfigPayload(flagKey) {
		if (this.disabled) return void this._logger.warn("The client is disabled");
		if (!this.options.personalApiKey) throw new Error("Personal API key is required for remote config payload decryption");
		const response = await this._requestRemoteConfigPayload(flagKey);
		if (!response) return;
		if (response.status < 200 || response.status >= 300) {
			Promise.resolve(response.body?.cancel()).catch(() => {});
			this._events.emit("error", new RemoteConfigPayloadError(flagKey, response.status));
			return;
		}
		let parsed;
		try {
			const body = await response.text();
			if (!body.trim()) return;
			parsed = JSON.parse(body);
		} catch (error) {
			this._events.emit("error", error);
			return;
		}
		if ("string" == typeof parsed) try {
			return JSON.parse(parsed);
		} catch (e) {}
		return parsed;
	}
	async isFeatureEnabled(key, distinctId, options) {
		emitDeprecationWarningOnce("isFeatureEnabled", "`isFeatureEnabled` is deprecated and will be removed in a future major version. Use `posthog.evaluateFlags(distinctId, ...)` and call `flags.isEnabled(key)` instead — this consolidates flag evaluation into a single `/flags` request per incoming request.");
		const result = await this._getFeatureFlagResult(key, distinctId, {
			...options,
			sendFeatureFlagEvents: this._resolveSendFeatureFlagEvents(options?.sendFeatureFlagEvents)
		});
		if (void 0 === result) return;
		if (false === result.enabled) return false;
		return !!(result.variant ?? true) || false;
	}
	async getAllFlags(distinctIdOrOptions, options) {
		const { distinctId: resolvedDistinctId, options: resolvedOptions } = this._resolveDistinctId(distinctIdOrOptions, options);
		if (!resolvedDistinctId) {
			this._logger.warn("[PostHog] distinctId is required to get feature flags — pass it explicitly or use withContext()");
			return {};
		}
		return (await this.getAllFlagsAndPayloads(resolvedDistinctId, resolvedOptions)).featureFlags || {};
	}
	async getAllFlagsAndPayloads(distinctIdOrOptions, options) {
		const { distinctId: resolvedDistinctId, options: resolvedOptions } = this._resolveDistinctId(distinctIdOrOptions, options);
		if (!resolvedDistinctId) {
			this._logger.warn("[PostHog] distinctId is required to get feature flags and payloads — pass it explicitly or use withContext()");
			return {
				featureFlags: {},
				featureFlagPayloads: {}
			};
		}
		if (this.disabled) {
			this._logger.warn("The client is disabled");
			return {
				featureFlags: {},
				featureFlagPayloads: {}
			};
		}
		const { disableGeoip, flagKeys } = resolvedOptions || {};
		const groups = groupsInRequest(resolvedOptions?.groups);
		let { onlyEvaluateLocally, personProperties, groupProperties } = resolvedOptions || {};
		const knownAbsentPropertyKeys = readKnownAbsentPropertyKeys(resolvedOptions || {});
		const adjustedProperties = this.addLocalPersonAndGroupProperties(resolvedDistinctId, groups, personProperties, groupProperties);
		personProperties = adjustedProperties.allPersonProperties;
		groupProperties = adjustedProperties.allGroupProperties;
		const evaluationContext = this.createFeatureFlagEvaluationContext(resolvedDistinctId, groups, this.personPropertiesForLocalEvaluation(resolvedDistinctId, personProperties), groupProperties, knownAbsentPropertyKeys);
		if (void 0 == onlyEvaluateLocally) onlyEvaluateLocally = this.options.strictLocalEvaluation ?? false;
		const localEvaluationResult = await this.featureFlagsPoller?.getAllFlagsAndPayloads(evaluationContext, flagKeys);
		let featureFlags = {};
		let featureFlagPayloads = {};
		let fallbackToFlags = true;
		if (localEvaluationResult) {
			featureFlags = localEvaluationResult.response;
			featureFlagPayloads = localEvaluationResult.payloads;
			fallbackToFlags = localEvaluationResult.fallbackToFlags;
		}
		if (fallbackToFlags && !onlyEvaluateLocally) {
			const remoteEvaluationResult = await super.getFeatureFlagsAndPayloadsStateless(evaluationContext.distinctId, evaluationContext.groups, personProperties, groupProperties, disableGeoip, flagKeys, knownAbsentPropertyKeys.request);
			featureFlags = {
				...featureFlags,
				...remoteEvaluationResult.flags || {}
			};
			featureFlagPayloads = {
				...featureFlagPayloads,
				...remoteEvaluationResult.payloads || {}
			};
		}
		if (void 0 !== this._flagOverrides) featureFlags = {
			...featureFlags,
			...this._flagOverrides
		};
		if (void 0 !== this._payloadOverrides) featureFlagPayloads = {
			...featureFlagPayloads,
			...this._payloadOverrides
		};
		return {
			featureFlags,
			featureFlagPayloads
		};
	}
	async evaluateFlags(distinctIdOrOptions, options) {
		const { distinctId: resolvedDistinctId, options: resolvedOptions } = this._resolveDistinctId(distinctIdOrOptions, options);
		if (!resolvedDistinctId) {
			this._logger.warn("[PostHog] distinctId is required to evaluate feature flags — pass it explicitly or use withContext()");
			return new FeatureFlagEvaluations({
				host: this._getFeatureFlagEvaluationsHost(),
				distinctId: "",
				flags: {}
			});
		}
		if (this.disabled) {
			this._logger.warn("The client is disabled");
			return new FeatureFlagEvaluations({
				host: this._getFeatureFlagEvaluationsHost(),
				distinctId: resolvedDistinctId,
				flags: {}
			});
		}
		const { disableGeoip } = resolvedOptions || {};
		const groups = groupsInRequest(resolvedOptions?.groups);
		const flagKeys = resolvedOptions?.flagKeys ?? void 0;
		const knownAbsentPropertyKeys = readKnownAbsentPropertyKeys(resolvedOptions || {});
		if (flagKeys?.length === 0) return new FeatureFlagEvaluations({
			host: this._getFeatureFlagEvaluationsHost(),
			distinctId: resolvedDistinctId,
			groups,
			disableGeoip,
			flags: {}
		});
		let { onlyEvaluateLocally, personProperties, groupProperties } = resolvedOptions || {};
		const adjustedProperties = this.addLocalPersonAndGroupProperties(resolvedDistinctId, groups, personProperties, groupProperties);
		personProperties = adjustedProperties.allPersonProperties;
		groupProperties = adjustedProperties.allGroupProperties;
		const evaluationContext = this.createFeatureFlagEvaluationContext(resolvedDistinctId, groups, this.personPropertiesForLocalEvaluation(resolvedDistinctId, personProperties), groupProperties, knownAbsentPropertyKeys);
		if (void 0 == onlyEvaluateLocally) onlyEvaluateLocally = this.options.strictLocalEvaluation ?? false;
		const requestedFlagKeys = flagKeys ? new Set(flagKeys) : void 0;
		const records = {};
		let requestId;
		let evaluatedAt;
		let errorsWhileComputing = false;
		let quotaLimited = false;
		const localResult = await this.featureFlagsPoller?.getAllFlagsAndPayloads(evaluationContext, flagKeys);
		const locallyEvaluatedKeys = /* @__PURE__ */ new Set();
		if (localResult) for (const [key, value] of Object.entries(localResult.response)) {
			const flagDef = this.featureFlagsPoller?.featureFlagsByKey[key];
			const parsed = localResult.records[key]?.record;
			records[key] = {
				key,
				enabled: false !== value,
				variant: "string" == typeof value ? value : void 0,
				payload: localResult.payloads[key],
				id: void 0 !== parsed ? parsed.metadata.id : flagDef?.id,
				version: parsed?.metadata.version,
				reason: "Evaluated locally",
				locallyEvaluated: true,
				hasExperiment: void 0 !== parsed ? parsed.metadata.hasExperiment : flagDef?.has_experiment,
				...void 0 !== parsed ? { parsed } : {}
			};
			locallyEvaluatedKeys.add(key);
		}
		const requestedFlagMissingLocally = void 0 !== requestedFlagKeys && Array.from(requestedFlagKeys).some((key) => this.featureFlagsPoller?.featureFlagsByKey[key] === void 0);
		if ((localResult ? localResult.fallbackToFlags || requestedFlagMissingLocally : true) && !onlyEvaluateLocally) {
			const details = await this.getFeatureFlagDetailsStateless(evaluationContext.distinctId, evaluationContext.groups, personProperties, groupProperties, disableGeoip, flagKeys, knownAbsentPropertyKeys.request);
			if (details) {
				this._setMinimalFlagCalledEvents(details.minimalFlagCalledEvents, details.minimalFlagCalledEventsKeep);
				requestId = details.requestId;
				evaluatedAt = details.evaluatedAt;
				errorsWhileComputing = Boolean(details.errorsWhileComputingFlags);
				quotaLimited = Array.isArray(details.quotaLimited) && details.quotaLimited.includes("feature_flags");
				for (const [key, detail] of Object.entries(details.flags)) {
					if (locallyEvaluatedKeys.has(key)) continue;
					const parsed = parsedFlagRecordOf(detail);
					let parsedPayload;
					if (!isServerFailedFlagRecord(parsed) && detail.metadata?.payload !== void 0) try {
						parsedPayload = JSON.parse(detail.metadata.payload);
					} catch {
						parsedPayload = detail.metadata.payload;
					}
					records[key] = {
						key,
						enabled: detail.enabled,
						variant: detail.variant,
						payload: parsedPayload,
						id: detail.metadata?.id,
						version: detail.metadata?.version,
						reason: detail.reason?.description ?? detail.reason?.code,
						locallyEvaluated: false,
						hasExperiment: detail.metadata?.has_experiment,
						parsed
					};
				}
			}
		}
		if (void 0 !== this._flagOverrides) for (const [key, value] of Object.entries(this._flagOverrides)) {
			if (void 0 === value) {
				delete records[key];
				continue;
			}
			const existing = records[key];
			records[key] = {
				key,
				enabled: false !== value,
				variant: "string" == typeof value ? value : void 0,
				payload: existing?.payload,
				id: existing?.id,
				version: existing?.version,
				reason: existing?.reason,
				locallyEvaluated: existing?.locallyEvaluated ?? false,
				hasExperiment: existing?.hasExperiment
			};
		}
		if (void 0 !== this._payloadOverrides) for (const [key, payload] of Object.entries(this._payloadOverrides)) {
			const existing = records[key];
			if (existing) records[key] = {
				...existing,
				payload
			};
		}
		if (void 0 !== requestedFlagKeys) {
			for (const key of Object.keys(records)) if (!requestedFlagKeys.has(key)) delete records[key];
		}
		const unresolvedFlags = {};
		for (const [key, reason] of Object.entries(localResult?.unresolved ?? {})) {
			const parsed = records[key]?.parsed;
			if (!Object.prototype.hasOwnProperty.call(records, key) || parsed && isServerFailedFlagRecord(parsed)) unresolvedFlags[key] = reason;
		}
		return new FeatureFlagEvaluations({
			host: this._getFeatureFlagEvaluationsHost(),
			distinctId: resolvedDistinctId,
			groups,
			disableGeoip,
			flags: records,
			unresolvedFlags,
			requestId,
			evaluatedAt,
			flagDefinitionsLoadedAt: this.featureFlagsPoller?.getFlagDefinitionsLoadedAt(),
			errorsWhileComputing,
			quotaLimited
		});
	}
	_setMinimalFlagCalledEvents(gate, keep) {
		this._minimalFlagCalledEventsKeep = minimalFlagCalledEventsKeepOf(keep);
		this._minimalFlagCalledEvents = isMinimalFlagCalledEventsOn(gate, this._minimalFlagCalledEventsKeep);
	}
	_shouldSendMinimalFlagCalledEvent(event, properties) {
		return "$feature_flag_called" === event && this._minimalFlagCalledEvents && false === properties.$feature_flag_has_experiment;
	}
	_captureFlagCalledEventIfNeeded(params) {
		const { distinctId, key, response, groups, disableGeoip, properties, record } = params;
		const configVersion2Events = buildConfigVersion2FlagEvents({
			key,
			response,
			groups,
			properties,
			record
		});
		if (void 0 !== configVersion2Events) {
			this._captureFlagEventOnce(this._distinctIdHasSentFlagCalls, distinctId, configVersion2Events.flagCalled, params);
			if (void 0 !== configVersion2Events.exposure) this._captureFlagEventOnce(this._experimentExposuresReported, String(distinctId), configVersion2Events.exposure, params);
			return;
		}
		const featureFlagReportedKey = `${key}_${response}${groups && Object.keys(groups).length > 0 ? `_${JSON.stringify(Object.entries(groups).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0))}` : ""}`;
		if (void 0 === this._reserveFlagEventKey(this._distinctIdHasSentFlagCalls, distinctId, featureFlagReportedKey)) return;
		this.capture({
			distinctId,
			event: "$feature_flag_called",
			properties,
			groups,
			disableGeoip
		});
	}
	_reserveFlagEventKey(cache, distinctId, key) {
		const reported = cache.get(distinctId) ?? /* @__PURE__ */ new Set();
		cache.delete(distinctId);
		cache.set(distinctId, reported);
		if (reported.has(key)) return;
		reported.add(key);
		while (cache.size > Math.max(this.maxCacheSize, 1)) {
			const lruDistinctId = cache.keys().next().value;
			if (void 0 === lruDistinctId) break;
			cache.delete(lruDistinctId);
		}
		return reported;
	}
	_captureFlagEventOnce(cache, distinctId, flagEvent, params) {
		const reported = this._reserveFlagEventKey(cache, distinctId, flagEvent.dedupeKey);
		if (void 0 === reported) return;
		let released = false;
		const release = () => {
			if (!released) {
				released = true;
				reported.delete(flagEvent.dedupeKey);
			}
		};
		try {
			if (this.disabled || this.optedOut) return void release();
			this._sendPreparedEvent("capture", {
				distinctId: params.distinctId,
				event: flagEvent.event,
				properties: flagEvent.properties,
				groups: params.groups,
				disableGeoip: params.disableGeoip
			}, false, {
				flagEvent: flagEvent.capture,
				onCaptureFailed: release
			});
		} catch (error) {
			this._logger.error(`[FEATURE FLAGS] Failed to capture ${flagEvent.event}:`, error);
			release();
		}
	}
	_resolveSendFeatureFlagEvents(perCall) {
		return perCall ?? this.options.sendFeatureFlagEvent ?? true;
	}
	_getFeatureFlagEvaluationsHost() {
		if (!this._featureFlagEvaluationsHost) this._featureFlagEvaluationsHost = {
			captureFlagCalledEventIfNeeded: (params) => this._captureFlagCalledEventIfNeeded(params),
			resolveSendFeatureFlagEvents: (perRead) => this._resolveSendFeatureFlagEvents(perRead),
			logWarning: (message) => {
				if (false !== this.options.featureFlagsLogWarnings) console.warn(`[PostHog] ${message}`);
			}
		};
		return this._featureFlagEvaluationsHost;
	}
	groupIdentify({ groupType, groupKey, properties, distinctId, disableGeoip, options }) {
		this._sendPreparedEvent("capture", {
			distinctId,
			event: "$groupidentify",
			properties: {
				$group_type: groupType,
				$group_key: groupKey,
				$group_set: properties || {}
			},
			disableGeoip,
			options
		}, false, {
			fallbackDistinctId: `$${groupType}_${groupKey}`,
			contextSession: false
		});
	}
	async groupIdentifyImmediate({ groupType, groupKey, properties, distinctId, disableGeoip, options }) {
		await this._sendPreparedEvent("capture", {
			distinctId,
			event: "$groupidentify",
			properties: {
				$group_type: groupType,
				$group_key: groupKey,
				$group_set: properties || {}
			},
			disableGeoip,
			options
		}, true, {
			fallbackDistinctId: `$${groupType}_${groupKey}`,
			contextSession: false
		});
	}
	async reloadFeatureFlags() {
		await this.featureFlagsPoller?.loadFeatureFlags(true);
	}
	overrideFeatureFlags(overrides) {
		const flagArrayToRecord = (flags) => Object.fromEntries(flags.map((f) => [f, true]));
		if (false === overrides) {
			this._flagOverrides = void 0;
			this._payloadOverrides = void 0;
			return;
		}
		if (Array.isArray(overrides)) {
			this._flagOverrides = flagArrayToRecord(overrides);
			return;
		}
		if (this._isFeatureFlagOverrideOptions(overrides)) {
			if ("flags" in overrides) {
				if (false === overrides.flags) this._flagOverrides = void 0;
				else if (Array.isArray(overrides.flags)) this._flagOverrides = flagArrayToRecord(overrides.flags);
				else if (void 0 !== overrides.flags) this._flagOverrides = { ...overrides.flags };
			}
			if ("payloads" in overrides) {
				if (false === overrides.payloads) this._payloadOverrides = void 0;
				else if (void 0 !== overrides.payloads) this._payloadOverrides = { ...overrides.payloads };
			}
			return;
		}
		this._flagOverrides = { ...overrides };
	}
	_isFeatureFlagOverrideOptions(overrides) {
		if ("object" != typeof overrides || null === overrides || Array.isArray(overrides)) return false;
		const obj = overrides;
		if ("flags" in obj) {
			const flagsValue = obj["flags"];
			if (false === flagsValue || Array.isArray(flagsValue) || "object" == typeof flagsValue && null !== flagsValue) return true;
		}
		if ("payloads" in obj) {
			const payloadsValue = obj["payloads"];
			if (false === payloadsValue || "object" == typeof payloadsValue && null !== payloadsValue) return true;
		}
		return false;
	}
	register(properties) {
		return super.register(properties);
	}
	unregister(property) {
		return super.unregister(property);
	}
	async registerOptions(options) {
		if (!isPlainObject$1(options)) return void console.error("[PostHog] registerOptions takes an object; ignoring the value");
		this._globalOptions = {
			...this._globalOptions,
			...options
		};
	}
	async unregisterOptions(key) {
		const remaining = { ...this._globalOptions };
		delete remaining[key];
		this._globalOptions = remaining;
	}
	withContext(data, fn, options) {
		if (!this.context) return fn();
		return this.context.run(data, () => {
			notifyContextListeners(this);
			return fn();
		}, options);
	}
	getContext() {
		return this.context?.get();
	}
	shutdown(shutdownTimeoutMs = 3e4) {
		return super.shutdown(shutdownTimeoutMs);
	}
	async _shutdown(shutdownTimeoutMs) {
		const shutdownDeadlineMs = Date.now() + (shutdownTimeoutMs ?? 3e4);
		this._isShutdown = true;
		this.resumeOtlpSends();
		for (const lane of this._captureLanes.values()) lane.endDrain();
		const emailsDrained = this._emails?.drain();
		const logs = this._logs;
		let logsDrainStopped = false;
		const oldestQueuedLog = () => this.getPersistedProperty(types_PostHogPersistedProperty.LogsQueue)?.[0];
		const drainLogs = async (pipeline) => {
			let oldest = oldestQueuedLog();
			while (void 0 !== oldest && !logsDrainStopped && Date.now() < shutdownDeadlineMs) {
				await pipeline.flush().catch(() => {});
				const next = oldestQueuedLog();
				if (next === oldest) return;
				oldest = next;
			}
		};
		const logsDrained = logs ? raceWithTimeout(drainLogs(logs), Math.max(0, shutdownDeadlineMs - Date.now())).then(() => {
			logsDrainStopped = true;
			logs.reset();
			logs.clearQueue();
		}) : void 0;
		const resolve = this._consumeWaitUntilCycle();
		const pollerStopped = this.featureFlagsPoller?.stopPoller(Math.max(0, shutdownDeadlineMs - Date.now())).catch((error) => this._events.emit("error", error));
		this.errorTracking.shutdown();
		if (this._metrics) {
			await raceWithTimeout(this._metrics.flush().catch(() => {}), Math.max(0, shutdownDeadlineMs - Date.now()));
			this._metrics.reset();
		}
		if (this._traces) {
			await raceWithTimeout(this._traces.flush().catch(() => {}), Math.max(0, shutdownDeadlineMs - Date.now()));
			this._traces.reset();
		}
		const remainingMs = Math.max(0, shutdownDeadlineMs - Date.now());
		const emailsSettled = emailsDrained ? raceWithTimeout(emailsDrained, remainingMs) : void 0;
		try {
			await Promise.all([super._shutdown(remainingMs), this._drainCaptureLanes(shutdownDeadlineMs)]);
			await this._drainCaptureLanes(shutdownDeadlineMs);
		} finally {
			for (const lane of this._captureLanes.values()) lane.finishShutdown();
			await emailsSettled;
			await logsDrained;
			await pollerStopped;
			this._distinctIdHasSentFlagCalls.clear();
			this._experimentExposuresReported.clear();
			resolve?.();
		}
	}
	_deliveredCount() {
		let delivered = this.otlpBatchesSent;
		for (const lane of this._captureLanes.values()) delivered += lane.accepted;
		return delivered;
	}
	_pendingCount() {
		let count = (this._logs?._pendingCount ?? 0) + (this._metrics?._pendingCount ?? 0) + (this._traces?._pendingCount ?? 0);
		for (const lane of this._captureLanes.values()) count += lane.length;
		return count;
	}
	async flushBeforeExit(deadlineMs) {
		let deadlineTimer;
		let drained = [];
		let cancelled = false;
		try {
			if (this.optedOut || 0 === this._pendingCount()) return;
			const delivered = this._deliveredCount();
			if (void 0 !== this._deliveredAtLastExitFlush && delivered === this._deliveredAtLastExitFlush) return;
			this._deliveredAtLastExitFlush = delivered;
			const sendDeadlineMs = deadlineMs - EXIT_FLUSH_SETTLE_MS;
			drained = [...this._captureLanes.values()];
			const logFailure = (error) => this._logger.error("Failed to send queued data before exit:", error);
			const flushes = Promise.all([
				...drained.map((lane) => lane.drain(sendDeadlineMs)),
				this._logs?.throttled ? void 0 : this._logs?.flushInBackground(),
				this._metrics?.flushCoalesced(),
				this._traces?.throttled ? void 0 : this._traces?.flush()
			].map((flush) => flush?.catch(logFailure)));
			const deadline = new Promise((resolve) => {
				deadlineTimer = safeSetTimeout(() => resolve("deadline"), Math.max(0, sendDeadlineMs - Date.now()));
			});
			if (await Promise.race([flushes, deadline]) === "deadline" && !this._isShutdown) {
				cancelled = true;
				this.cancelOtlpSends(/* @__PURE__ */ new Error("PostHog exit flush deadline reached"));
				await raceWithTimeout(flushes, Math.max(0, deadlineMs - Date.now()));
			}
		} catch (error) {
			this._logger.error("Failed to send queued data before exit:", error);
		} finally {
			clearTimeout(deadlineTimer);
			if (cancelled) this.resumeOtlpSends();
			if (!this._isShutdown) for (const lane of drained) lane.endDrain();
		}
	}
	_drainCaptureLanes(deadlineMs) {
		return Promise.all([...this._captureLanes.values()].map((lane) => lane.drain(deadlineMs))).then(() => {});
	}
	async _requestRemoteConfigPayload(flagKey) {
		if (this.disabled || !this.apiKey || !this.options.personalApiKey) return;
		let flagKeySegment;
		try {
			flagKeySegment = encodeURIComponent(flagKey);
		} catch (error) {
			this._events.emit("error", error);
			return;
		}
		if ("" === flagKeySegment || "." === flagKeySegment || ".." === flagKeySegment) return void this._events.emit("error", /* @__PURE__ */ new Error("Remote config requires a non-empty, non-dot flag key"));
		const url = `${this.host}/api/projects/@current/feature_flags/${flagKeySegment}/remote_config?token=${encodeURIComponent(this.apiKey)}`;
		const options = {
			method: "GET",
			headers: {
				...this.getCustomHeaders(),
				"Content-Type": "application/json",
				Authorization: `Bearer ${this.options.personalApiKey}`
			}
		};
		let abortTimeout = null;
		if (this.options.requestTimeout && "number" == typeof this.options.requestTimeout) {
			const controller = new AbortController();
			abortTimeout = safeSetTimeout(() => {
				controller.abort();
			}, this.options.requestTimeout);
			options.signal = controller.signal;
		}
		try {
			return await this.fetch(url, options);
		} catch (error) {
			this._events.emit("error", error);
			return;
		} finally {
			if (abortTimeout) clearTimeout(abortTimeout);
		}
	}
	extractPropertiesFromEvent(eventProperties, groups) {
		if (!eventProperties) return {
			personProperties: {},
			groupProperties: {}
		};
		const personProperties = {};
		const groupProperties = {};
		for (const [key, value] of Object.entries(eventProperties)) if (isPlainObject$1(value) && groups && key in groups) {
			const groupProps = {};
			for (const [groupKey, groupValue] of Object.entries(value)) groupProps[String(groupKey)] = String(groupValue);
			groupProperties[String(key)] = groupProps;
		} else personProperties[String(key)] = String(value);
		return {
			personProperties,
			groupProperties
		};
	}
	async getFeatureFlagsForEvent(distinctId, groups, disableGeoip, sendFeatureFlagsOptions) {
		if (this.disabled || !this.apiKey) return void this._logger.warn("The client is disabled");
		groups = groupsInRequest(groups);
		const finalPersonProperties = sendFeatureFlagsOptions?.personProperties || {};
		const finalGroupProperties = sendFeatureFlagsOptions?.groupProperties || {};
		const flagKeys = sendFeatureFlagsOptions?.flagKeys;
		const { personPropertyKeysKnownAbsent, groupPropertyKeysKnownAbsent } = sendFeatureFlagsOptions || {};
		const knownAbsentPropertyKeys = readKnownAbsentPropertyKeys({
			personPropertyKeysKnownAbsent,
			groupPropertyKeysKnownAbsent
		});
		if (sendFeatureFlagsOptions?.onlyEvaluateLocally ?? this.options.strictLocalEvaluation ?? false) if (!((this.featureFlagsPoller?.featureFlags?.length || 0) > 0)) return {};
		else {
			const groupsWithStringValues = {};
			for (const [key, value] of Object.entries(groups || {})) if (isUsableGroupKey(value)) groupsWithStringValues[key] = String(value);
			return await this.getAllFlags(distinctId, {
				groups: groupsWithStringValues,
				personProperties: finalPersonProperties,
				groupProperties: finalGroupProperties,
				personPropertyKeysKnownAbsent,
				groupPropertyKeysKnownAbsent,
				disableGeoip,
				onlyEvaluateLocally: true,
				flagKeys
			});
		}
		if ((this.featureFlagsPoller?.featureFlags?.length || 0) > 0) {
			const groupsWithStringValues = {};
			for (const [key, value] of Object.entries(groups || {})) if (isUsableGroupKey(value)) groupsWithStringValues[key] = String(value);
			return await this.getAllFlags(distinctId, {
				groups: groupsWithStringValues,
				personProperties: finalPersonProperties,
				groupProperties: finalGroupProperties,
				personPropertyKeysKnownAbsent,
				groupPropertyKeysKnownAbsent,
				disableGeoip,
				onlyEvaluateLocally: true,
				flagKeys
			});
		}
		return (await super.getFeatureFlagsStateless(distinctId, groups, finalPersonProperties, finalGroupProperties, disableGeoip, void 0, knownAbsentPropertyKeys.request)).flags;
	}
	addLocalPersonAndGroupProperties(distinctId, groups, personProperties, groupProperties) {
		const allPersonProperties = { ...personProperties || {} };
		const allGroupProperties = {};
		for (const [groupName, properties] of Object.entries(groupProperties || {})) if (null != properties) allGroupProperties[groupName] = properties;
		if (groups) for (const groupName of Object.keys(groups)) allGroupProperties[groupName] = {
			$group_key: groups[groupName],
			...groupProperties?.[groupName] || {}
		};
		return {
			allPersonProperties,
			allGroupProperties
		};
	}
	personPropertiesForLocalEvaluation(distinctId, personProperties) {
		return {
			distinct_id: distinctId,
			...personProperties || {}
		};
	}
	createFeatureFlagEvaluationContext(distinctId, groups, personProperties, groupProperties, knownAbsentPropertyKeys) {
		return {
			distinctId,
			groups: groups || {},
			personProperties: personProperties || {},
			groupProperties: groupProperties || {},
			personPropertyKeysKnownAbsent: knownAbsentPropertyKeys?.person,
			groupPropertyKeysKnownAbsent: knownAbsentPropertyKeys?.groups,
			evaluationCache: {}
		};
	}
	captureException(error, options, ...legacyArgs) {
		const exceptionOptions = readCaptureExceptionArgs("captureException", options, legacyArgs, true);
		if (!ErrorTracking.isPreviouslyCapturedError(error) && this.errorTracking.claimExplicitCapture(error)) {
			const syntheticException = /* @__PURE__ */ new Error("PostHog syntheticException");
			this.addPendingPromise(this._buildExceptionEvent(error, syntheticException, exceptionOptions).then((msg) => this._capturePreparedEvent(msg, false)));
		}
	}
	async captureExceptionImmediate(error, options, ...legacyArgs) {
		const exceptionOptions = readCaptureExceptionArgs("captureExceptionImmediate", options, legacyArgs, false);
		if (!ErrorTracking.isPreviouslyCapturedError(error) && this.errorTracking.claimExplicitCapture(error)) {
			const syntheticException = /* @__PURE__ */ new Error("PostHog syntheticException");
			return this.addPendingPromise(this._buildExceptionEvent(error, syntheticException, exceptionOptions).then((msg) => this.captureImmediate(msg)));
		}
	}
	async _buildExceptionEvent(error, syntheticException, { distinctId, properties, options, uuid, flags, level }) {
		return {
			...await ErrorTracking.buildEventMessage(this.getErrorPropertiesBuilder(), error, { syntheticException }, distinctId, properties, level, this.getContext()),
			options,
			uuid,
			flags
		};
	}
	_serviceNameProperties() {
		const serviceName = this._resolveServiceName();
		return serviceName ? { service_name: serviceName } : {};
	}
	_resolveServiceName() {
		if (void 0 === this._serviceName) this._serviceName = (this.options.traces ? resolveTracesConfig(this.options.traces, this.hostResourceAttributes()).serviceName : void 0) || resolveMetricsConfig(this.options.metrics).serviceName || null;
		return this._serviceName;
	}
	async prepareEventMessage(props) {
		try {
			return await this._prepareEventMessage(props);
		} catch (error) {
			throw error instanceof UnreadableEventError ? error.original : error;
		}
	}
	async _prepareEventMessage(props, prepareOptions = {}) {
		const { distinctId, event, properties, groups, flags, sendFeatureFlags, timestamp, disableGeoip, uuid } = props;
		const callOptions = readEventOptions(props.options);
		const contextData = getEventContext(props, this.context?.get());
		const contextProperties = snapshotLayer(contextData?.properties);
		const contextOptions = snapshotLayer(contextData?.options);
		const globalProperties = snapshotLayer(this.props);
		const globalOptions = this._globalOptions;
		const libraryId = this.getLibraryId();
		const libraryVersion = this.getLibraryVersion();
		const resolvedDistinctId = presentDistinctId(distinctId) ?? presentDistinctId(contextData?.distinctId) ?? prepareOptions.fallbackDistinctId;
		const eventDistinctId = resolvedDistinctId ?? eventUuidv7();
		const eventProperties = readCallerValues(() => ({ ...properties || {} }));
		const callerPersonProfile = eventProperties[EVENT_OPTION_LEGACY_PROPERTIES.process_person_profile];
		if (prepareOptions.distinctIdProperty) eventProperties.distinct_id = eventDistinctId;
		if (!prepareOptions.forOptedOutVisitor && (prepareOptions.contextSession ?? true) && contextData?.sessionId && isUnsetProperty(eventProperties, "$session_id")) eventProperties.$session_id = contextData.sessionId;
		if (isPlainObject$1(groups) && Object.keys(groups).length > 0) {
			const existingGroups = eventProperties.$groups;
			eventProperties.$groups = isMergeableObject(existingGroups) ? {
				...existingGroups,
				...groups
			} : { ...groups };
		}
		if (null != disableGeoip) fillProperties(eventProperties, [{ $geoip_disable: disableGeoip }]);
		if (!prepareOptions.forOptedOutVisitor) fillProperties(eventProperties, [contextProperties, globalProperties], prepareOptions.callOnlyProperties);
		if (!await sampleAiTraceEvent(event, eventProperties, this._aiTraceSampleRate)) {
			this._logger.info(`Event '${event}' was dropped by aiTraceSampleRate`);
			return Promise.reject(null);
		}
		fillProperties(eventProperties, [await this._sdkEventProperties(event, eventProperties, eventDistinctId, {
			groups,
			flags,
			sendFeatureFlags,
			disableGeoip
		}, !prepareOptions.forOptedOutVisitor)]);
		fillLibraryProperties(eventProperties, libraryId, libraryVersion);
		const filledOptions = { ...callOptions };
		fillIdentifyStylePersonProfile(event, filledOptions, callerPersonProfile, void 0 !== resolvedDistinctId);
		fillOptions(filledOptions, [...prepareOptions.forOptedOutVisitor ? [] : [contextOptions, globalOptions], void 0 !== resolvedDistinctId ? void 0 : { process_person_profile: false }]);
		dropIdentifyStyleLegacyPersonProfile(event, filledOptions, eventProperties);
		const eventOptions = void 0 !== callOptions || Object.keys(filledOptions).length > 0 ? filledOptions : void 0;
		const flagEvent = prepareOptions.flagEvent;
		const enrichedProperties = flagEvent ? applyFlagEventCapture(eventProperties, flagEvent) : eventProperties;
		let finalProperties = enrichedProperties;
		if (this._shouldSendMinimalFlagCalledEvent(event, enrichedProperties)) {
			const keptKeys = FLAG_CALLED_OPTION_SOURCE_PROPERTIES.concat(this._minimalFlagCalledEventsKeep);
			finalProperties = flagEvent ? minimizeConfigVersion2FlagCalledProperties(enrichedProperties, keptKeys) : minimizeFlagCalledEventProperties(enrichedProperties, keptKeys);
		}
		let finalEvent = event;
		if ("$pageview" === event && this.options.__previewCaptureBotPageviews && "string" == typeof finalProperties.$raw_user_agent && isBlockedUA(finalProperties.$raw_user_agent, this.options.customBlockedUserAgents || [])) {
			finalEvent = "$bot_pageview";
			finalProperties.$browser_type = "bot";
		}
		const eventMessage = this._runBeforeSend({
			distinctId: eventDistinctId,
			event: finalEvent,
			properties: finalProperties,
			groups,
			flags,
			sendFeatureFlags,
			timestamp,
			disableGeoip,
			uuid,
			options: eventOptions
		}, prepareOptions.onCaptureFailed);
		if (!eventMessage) return Promise.reject(null);
		const hookProperties = eventMessage.properties;
		const preparedProperties = props._originatedFromCaptureException && hookProperties ? readCallerValues(() => ErrorTracking.prepareEventProperties(hookProperties)) : hookProperties;
		return {
			distinctId: eventMessage.distinctId,
			event: eventMessage.event,
			properties: preparedProperties || {},
			options: eventMessage.options,
			uuid: eventMessage.uuid,
			timestamp: eventMessage.timestamp,
			disableGeoip: eventMessage.disableGeoip
		};
	}
	_runBeforeSend(eventMessage, onError) {
		const beforeSend = this.options.beforeSend;
		if (!beforeSend) return eventMessage;
		const fns = Array.isArray(beforeSend) ? beforeSend : [beforeSend];
		let result = readCallerValues(() => isolateForBeforeSend(eventMessage));
		for (const fn of fns) try {
			result = fn(result);
			if (!result) {
				this._logger.info(`Event '${eventMessage.event}' was rejected in beforeSend function`);
				return null;
			}
			if (!result.properties || 0 === Object.keys(result.properties).length) {
				const message = `Event '${result.event}' has no properties after beforeSend function, this is likely an error.`;
				this._logger.warn(message);
			}
		} catch (error) {
			const errorType = error instanceof Error ? error.name : typeof error;
			console.error(`[PostHog] Error in beforeSend function for event '${eventMessage.event}' (${errorType})`);
			onError?.();
			return null;
		}
		return result;
	}
};
//#endregion
//#region node_modules/posthog-node/dist/extensions/context/lifetime.mjs
var REGISTRY_KEY = Symbol.for("posthog-node.context-lifetimes");
var registryHolder = globalThis;
var lifetimes = registryHolder[REGISTRY_KEY] ??= /* @__PURE__ */ new WeakMap();
function inheritContextLifetime(parent, child, signal) {
	const lifetime = parent && lifetimes.get(parent);
	if (signal) lifetimes.set(child, {
		signal,
		parent: lifetime
	});
	else if (lifetime) lifetimes.set(child, lifetime);
	return child;
}
function isContextActive(context) {
	let lifetime = lifetimes.get(context);
	while (lifetime) {
		if (lifetime.signal.aborted) return false;
		lifetime = lifetime.parent;
	}
	return true;
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/context/context.mjs
var PostHogContext = class {
	constructor() {
		this.storage = new AsyncLocalStorage();
	}
	get() {
		const context = this.storage.getStore();
		return context && isContextActive(context) ? context : void 0;
	}
	run(context, fn, options) {
		return this.storage.run(this.resolve(context, options), fn);
	}
	resolve(context, options) {
		const current = this.get();
		if (options?.fresh === true) return inheritContextLifetime(void 0, { ...context }, options.signal);
		return inheritContextLifetime(current, {
			distinctId: context.distinctId ?? current?.distinctId,
			sessionId: context.sessionId ?? current?.sessionId,
			properties: {
				...current?.properties || {},
				...context.properties || {}
			},
			options: {
				...current?.options || {},
				...context.options || {}
			}
		}, options?.signal);
	}
};
//#endregion
//#region node_modules/posthog-node/dist/extensions/context/span-context.node.mjs
var AsyncLocalStorageSpanContextManager = class {
	active() {
		return this._storage.getStore();
	}
	with(span, fn) {
		return this._storage.run(span, fn);
	}
	constructor() {
		this._storage = new AsyncLocalStorage();
	}
};
//#endregion
//#region node_modules/posthog-node/dist/compression.node.mjs
function createZlibCompressor(codecs = __rspack_external_node_zlib_95aae9d4) {
	const compressors = {
		gzip: promisify(codecs.gzip),
		deflate: promisify(codecs.deflate),
		zstd: "function" == typeof codecs.zstdCompress ? promisify(codecs.zstdCompress) : void 0
	};
	return {
		supports: (codec) => void 0 !== compressors[codec],
		async compress(payload, codec) {
			const compress = compressors[codec];
			return compress ? new Uint8Array(await compress(payload)) : null;
		}
	};
}
var zlibCompressor = createZlibCompressor();
//#endregion
//#region node_modules/posthog-node/dist/gzip.node.mjs
var gzipAsync = promisify(gzip);
async function gzipCompress(input, isDebug = true) {
	try {
		const compressed = await gzipAsync(input);
		return new Uint8Array(compressed);
	} catch (error) {
		if (isDebug) console.error("Failed to gzip compress data", error);
		return null;
	}
}
//#endregion
//#region node_modules/posthog-node/dist/host-os.node.mjs
function hostOsResourceAttributes() {
	let osName;
	let osVersion;
	try {
		osName = platform();
		osVersion = release();
	} catch {}
	return osResourceAttributes(osName, osVersion);
}
//#endregion
//#region node_modules/posthog-node/dist/flush-on-exit.node.mjs
var EXIT_FLUSH_TIMEOUT_MS = 5e3;
var STATE_KEY = Symbol.for("posthog-node.flush-on-exit.v1");
function getState() {
	const posthogGlobal = globalThis;
	let state = posthogGlobal[STATE_KEY];
	if (!state) {
		const created = {
			clients: /* @__PURE__ */ new Set(),
			pinned: /* @__PURE__ */ new Set(),
			entries: /* @__PURE__ */ new WeakMap(),
			collected: new FinalizationRegistry((ref) => forget(created, ref))
		};
		state = posthogGlobal[STATE_KEY] = created;
	}
	return state;
}
function forget(state, ref) {
	state.clients.delete(ref);
	state.collected.unregister(ref);
	if (0 === state.clients.size && state.listener) {
		process.off("beforeExit", state.listener);
		state.listener = void 0;
	}
}
function onBeforeExit(state) {
	const deadlineMs = Date.now() + EXIT_FLUSH_TIMEOUT_MS;
	for (const ref of [...state.clients]) {
		const client = ref.deref();
		if (client) state.entries.get(client)?.onExit(deadlineMs);
	}
}
function registerExitFlush(client, onExit) {
	const state = getState();
	if (state.entries.has(client)) return;
	const ref = new WeakRef(client);
	state.entries.set(client, {
		ref,
		onExit
	});
	state.clients.add(ref);
	state.collected.register(client, ref, ref);
	if (!state.listener) {
		state.listener = () => onBeforeExit(state);
		process.on("beforeExit", state.listener);
	}
}
function holdForExitFlush(client, holding) {
	const state = getState();
	if (holding && state.entries.has(client)) state.pinned.add(client);
	else state.pinned.delete(client);
}
function unregisterExitFlush(client) {
	const state = getState();
	const entry = state.entries.get(client);
	state.pinned.delete(client);
	if (entry) {
		state.entries.delete(client);
		forget(state, entry.ref);
	}
}
//#endregion
//#region node_modules/posthog-node/dist/extensions/sentry-integration.mjs
var NAME = "posthog-node";
function createEventProcessor(_posthog, { organization, projectId, prefix, severityAllowList = ["error"], sendExceptionsToPostHog = true } = {}) {
	return (event) => {
		if (!("*" === severityAllowList || severityAllowList.includes(event.level))) return event;
		if (!event.tags) event.tags = {};
		const userId = event.tags[PostHogSentryIntegration.POSTHOG_ID_TAG];
		if (void 0 === userId) return event;
		const uiHost = _posthog.options.host ?? "https://us.i.posthog.com";
		const personUrl = new URL(`/project/${_posthog.apiKey}/person/${userId}`, uiHost).toString();
		event.tags["PostHog Person URL"] = personUrl;
		const exceptions = event.exception?.values || [];
		const exceptionList = exceptions.map((exception) => ({
			...exception,
			stacktrace: exception.stacktrace ? {
				...exception.stacktrace,
				type: "raw",
				frames: (exception.stacktrace.frames || []).map((frame) => ({
					...frame,
					platform: "node:javascript"
				}))
			} : void 0
		}));
		const properties = {
			$exception_message: exceptions[0]?.value || event.message,
			$exception_type: exceptions[0]?.type,
			$exception_level: event.level,
			$exception_list: exceptionList,
			$sentry_event_id: event.event_id,
			$sentry_exception: event.exception,
			$sentry_exception_message: exceptions[0]?.value || event.message,
			$sentry_exception_type: exceptions[0]?.type,
			$sentry_tags: event.tags
		};
		const injectedReleaseId = getInjectedReleaseId();
		if (injectedReleaseId) properties.$release_id = injectedReleaseId;
		if (organization && projectId) properties["$sentry_url"] = (prefix || "https://sentry.io/organizations/") + organization + "/issues/?project=" + projectId + "&query=" + event.event_id;
		if (sendExceptionsToPostHog) _posthog.capture({
			event: "$exception",
			distinctId: userId,
			properties
		});
		return event;
	};
}
var PostHogSentryIntegration = class {
	static {
		this.POSTHOG_ID_TAG = "posthog_distinct_id";
	}
	constructor(_posthog, organization, prefix, severityAllowList, sendExceptionsToPostHog) {
		this.name = NAME;
		this.name = NAME;
		this.setupOnce = function(addGlobalEventProcessor, getCurrentHub) {
			const projectId = getCurrentHub()?.getClient()?.getDsn()?.projectId;
			addGlobalEventProcessor(createEventProcessor(_posthog, {
				organization,
				projectId,
				prefix,
				severityAllowList,
				sendExceptionsToPostHog: sendExceptionsToPostHog ?? true
			}));
		};
	}
};
//#endregion
//#region node_modules/posthog-node/dist/entrypoints/index.node.mjs
var PostHog = class extends PostHogBackendClient {
	registerExitFlush() {
		try {
			registerExitFlush(this, (deadlineMs) => void this.flushBeforeExit(deadlineMs));
		} catch (error) {
			this._logger.error("Failed to register the flush on exit:", error);
		}
	}
	holdForExitFlush(holding) {
		try {
			holdForExitFlush(this, holding);
		} catch (error) {
			this._logger.error("Failed to keep the client for the flush on exit:", error);
		}
	}
	async _shutdown(shutdownTimeoutMs) {
		try {
			unregisterExitFlush(this);
		} catch {}
		return super._shutdown(shutdownTimeoutMs);
	}
	getLibraryId() {
		return "posthog-node";
	}
	compressPayload(payload) {
		return gzipCompress(payload, this.isDebug);
	}
	captureCompressor() {
		return zlibCompressor;
	}
	initializeContext() {
		return new PostHogContext();
	}
	initializeSpanContextManager() {
		return new AsyncLocalStorageSpanContextManager();
	}
	hostResourceAttributes() {
		return hostOsResourceAttributes();
	}
	_startRuntimeExceptionCapture() {
		return instrumentBunServe(this);
	}
	_noteExplicitCapture(error) {
		noteAppCapture(this, error);
	}
	createErrorPropertiesBuilder() {
		return new ErrorPropertiesBuilder([
			new EventCoercer(),
			new ErrorCoercer(),
			new ObjectCoercer(),
			new StringCoercer(),
			new PrimitiveCoercer()
		], createStackParser("node:javascript", nodeStackLineParser), [
			createModulerModifier(),
			(frames) => addSourceContext(frames, void 0, this._logger),
			...process.versions?.bun ? [createBunDebugIdModifier()] : [],
			createRelativePathModifier()
		]);
	}
};
//#endregion
export { PostHog as t };
