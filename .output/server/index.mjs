globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4fe1-Xx+xacAFL1tYGa0WAFsDolh42Pg\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 20449,
		"path": "../public/favicon.ico"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"1e98-cdvlkm5X+G81X9NkEpcPkTAEVPk\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 7832,
		"path": "../public/apple-touch-icon.png"
	},
	"/assets/Sections-CcxCJQHL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8dc7-gxyMlKO2F5IZIvcSN1YHZm5CPEc\"",
		"mtime": "2026-12-26T03:20:42.187Z",
		"size": 36295,
		"path": "../public/assets/Sections-CcxCJQHL.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"14f-SlNv15tC7MSprb63+VpMvNzgJBU\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 335,
		"path": "../public/robots.txt"
	},
	"/assets/admin-DVQDqXuI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"245ba-+YNYTFiIk+dzOwYGPw9hpAX82Rc\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 148922,
		"path": "../public/assets/admin-DVQDqXuI.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"4fce-24wCWMkuo4LtLnC6hiUg5kdIoo8\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 20430,
		"path": "../public/favicon.png"
	},
	"/assets/demo.index-CeBADILT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"326d-WxdrMkKcw1McglKpRcG3QGCGLdk\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 12909,
		"path": "../public/assets/demo.index-CeBADILT.js"
	},
	"/assets/demo._slug-CoW6VT_g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2732-ladFryoik5VqqFxRhjlHLLFQGso\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 10034,
		"path": "../public/assets/demo._slug-CoW6VT_g.js"
	},
	"/assets/external-link-7yMPQ4WK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222-IqhBa/oVdnuQKDg8urMkCIsQKxU\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 546,
		"path": "../public/assets/external-link-7yMPQ4WK.js"
	},
	"/assets/karya-DeNnEz6d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"220-91i+7oljN0xG5lkkJq23RXrq4Z8\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 544,
		"path": "../public/assets/karya-DeNnEz6d.js"
	},
	"/assets/proses-B7P80X67.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225-IV6qcHXED6nX4I2ntM0xHrPLO4o\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 549,
		"path": "../public/assets/proses-B7P80X67.js"
	},
	"/assets/routes-C8Em5MuF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37c-NUQl6csGmhUEEkAVsBAHtiXiDtc\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 892,
		"path": "../public/assets/routes-C8Em5MuF.js"
	},
	"/assets/sparkles-BkjX9ui8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"613-S/oLwdGmJxrq5bcWP35wpZb/qVo\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 1555,
		"path": "../public/assets/sparkles-BkjX9ui8.js"
	},
	"/assets/layanan-CIyqrKa_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"228-a6aRY44ElRS+UO9/kM8eL3VtHRk\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 552,
		"path": "../public/assets/layanan-CIyqrKa_.js"
	},
	"/assets/message-circle-BKnYjxDz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fa-uvIKceyt31BMiY/r1NC1VAl4/f8\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 506,
		"path": "../public/assets/message-circle-BKnYjxDz.js"
	},
	"/assets/kontak-ClMMocFi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"182-n071uT43pCuD0MyDHLJR76wjgUA\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 386,
		"path": "../public/assets/kontak-ClMMocFi.js"
	},
	"/assets/tentang-pHzVasW9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"222-leLMUZZLNFt4kOU0nb6MWdnJK+Q\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 546,
		"path": "../public/assets/tentang-pHzVasW9.js"
	},
	"/assets/styles-BxXcpQ6i.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d3ba-c/lAeZASMqh3BWLgEYdT3TAFf74\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 119738,
		"path": "../public/assets/styles-BxXcpQ6i.css"
	},
	"/images/hero/laptop-hp.webp": {
		"type": "image/webp",
		"etag": "\"d2fe-vF+gWkN2ieaGTif8aVaULqjAYX8\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 54014,
		"path": "../public/images/hero/laptop-hp.webp"
	},
	"/assets/paket-website-u7HBynPL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22c-OBudvnt+H4pv8ajRp3/+SBuqHrU\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 556,
		"path": "../public/assets/paket-website-u7HBynPL.js"
	},
	"/images/layanan/brand-identity.jpg": {
		"type": "image/jpeg",
		"etag": "\"25056-E88BLKkK6rglafgj1+Mh+CYjuac\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 151638,
		"path": "../public/images/layanan/brand-identity.jpg"
	},
	"/assets/star-aZpjZ9Rr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"620-mxCAKLgV1ZSnA+kNB7ljAr0Ll6U\"",
		"mtime": "2026-12-26T03:20:42.189Z",
		"size": 1568,
		"path": "../public/assets/star-aZpjZ9Rr.js"
	},
	"/images/layanan/branding-kit.jpg": {
		"type": "image/jpeg",
		"etag": "\"22526-FXT/G4PbaOIj6km9MWkkfvgZDpI\"",
		"mtime": "2026-12-26T03:20:43.109Z",
		"size": 140582,
		"path": "../public/images/layanan/branding-kit.jpg"
	},
	"/assets/index-C71mObcn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fba92-epWfNxYl3/xTGmW9dYoljA+C1HM\"",
		"mtime": "2026-12-26T03:20:42.187Z",
		"size": 1030802,
		"path": "../public/assets/index-C71mObcn.js"
	},
	"/assets/SiteContentProvider-D7hSuqho.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f0d7-oWZTSFFQQKYL8YYGr+VP6cqEtlQ\"",
		"mtime": "2026-12-26T03:20:42.188Z",
		"size": 1503447,
		"path": "../public/assets/SiteContentProvider-D7hSuqho.js"
	},
	"/images/layanan/e-commerce.jpg": {
		"type": "image/jpeg",
		"etag": "\"3c0d9-D/3Vo2Py3UyEUAJJFNVLxjvUi4Y\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 245977,
		"path": "../public/images/layanan/e-commerce.jpg"
	},
	"/images/layanan/social-media.jpg": {
		"type": "image/jpeg",
		"etag": "\"276ed-vUx4DMbODIOw3Cr9a9aG6FtysaA\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 161517,
		"path": "../public/images/layanan/social-media.jpg"
	},
	"/images/layanan/website.jpg": {
		"type": "image/jpeg",
		"etag": "\"29ea8-wOI/MBb2VlmK39xjt2iDfcxs4BM\"",
		"mtime": "2026-12-26T03:20:43.109Z",
		"size": 171688,
		"path": "../public/images/layanan/website.jpg"
	},
	"/images/karya/inclowd-apparel.jpg": {
		"type": "image/jpeg",
		"etag": "\"5d6d-SyImB5M6LDKmOygVnDrJIrd2HwQ\"",
		"mtime": "2026-12-26T03:20:43.107Z",
		"size": 23917,
		"path": "../public/images/karya/inclowd-apparel.jpg"
	},
	"/images/karya/jasa-cleaning-jogja.jpg": {
		"type": "image/jpeg",
		"etag": "\"83f3-RhMSjoTq5N3RFDClI5qnigU2nY8\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 33779,
		"path": "../public/images/karya/jasa-cleaning-jogja.jpg"
	},
	"/images/karya/jumain-coffee.jpg": {
		"type": "image/jpeg",
		"etag": "\"131b0-vxwvY1Oil/LV9wxDvfiFVedITuY\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 78256,
		"path": "../public/images/karya/jumain-coffee.jpg"
	},
	"/images/karya/kedainya-ros.jpg": {
		"type": "image/jpeg",
		"etag": "\"f6b3-5qV3jQMpVWhdKCnbt4PHkDAXJ1o\"",
		"mtime": "2026-12-26T03:20:43.109Z",
		"size": 63155,
		"path": "../public/images/karya/kedainya-ros.jpg"
	},
	"/images/karya/merahputih-transport-tour.jpg": {
		"type": "image/jpeg",
		"etag": "\"72f1-3pDJP4HvpN7uZflgI9AMPTDw3WM\"",
		"mtime": "2026-12-26T03:20:43.109Z",
		"size": 29425,
		"path": "../public/images/karya/merahputih-transport-tour.jpg"
	},
	"/images/karya/risol-aleyda.jpg": {
		"type": "image/jpeg",
		"etag": "\"5d4b-Wai+z56xrJZL1rSmrHgqqRrKvL8\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 23883,
		"path": "../public/images/karya/risol-aleyda.jpg"
	},
	"/images/karya/sneakers-wash.jpg": {
		"type": "image/jpeg",
		"etag": "\"65ad-vItNeDCwChi8ms3brzsbMTOaGDA\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 26029,
		"path": "../public/images/karya/sneakers-wash.jpg"
	},
	"/images/karya/tulada-institute.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d75-vY477aXY2AAp/Oz5g8TIVfBxR18\"",
		"mtime": "2026-12-26T03:20:43.108Z",
		"size": 11637,
		"path": "../public/images/karya/tulada-institute.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
