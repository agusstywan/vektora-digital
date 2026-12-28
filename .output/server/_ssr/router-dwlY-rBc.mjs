import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { d as SiteContentProvider } from "./SiteContentProvider-UEFrVEE7.mjs";
import { S as useRouter, _ as Outlet, b as createRootRouteWithContext, f as Scripts, g as createRouter, m as useRouterState, p as HeadContent, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as buildOfferCatalogJsonLd, c as buildServicesJsonLd, i as buildDemosCollectionJsonLd, l as buildWebSiteJsonLd, n as SITE_URL, o as buildOrganizationJsonLd, r as buildBreadcrumbJsonLd, s as buildProcessHowToJsonLd, t as Route$10, u as seo } from "./demo._slug-D216gVGR.mjs";
import { n as Footer, r as Header } from "./Layout-CHs0Q0Bw.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-dwlY-rBc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C7-OCaTS.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "theme-color",
				content: "#2457d6"
			},
			{ title: "Vektora Digital — Your Branding Solutions" },
			{
				name: "description",
				content: "Vektora Digital membantu bisnis membangun identitas visual, desain profesional, dan solusi website untuk brand yang ingin berkembang."
			},
			{
				property: "og:site_name",
				content: "Vektora Digital"
			},
			{
				property: "og:locale",
				content: "id_ID"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: "https://www.vektoradigital.my.id/images/hero/laptop-hp.webp"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico?v=2",
				sizes: "any"
			},
			{
				rel: "icon",
				href: "/favicon.png?v=2",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png?v=2"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
	const isDemoViewerRoute = pathname.startsWith("/demo/") && pathname.length > 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteContentProvider, { children: [isAdminRoute || isDemoViewerRoute ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground",
				children: "Lewati ke konten"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			position: "bottom-right",
			richColors: true
		})] })
	});
}
var $$splitComponentImporter$8 = () => import("./routes-Cwo-eQCB.mjs");
var Route$8 = createFileRoute("/")({
	head: () => seo("Vektora Digital — Your Branding Solutions", "Vektora Digital membantu bisnis membangun identitas visual, desain profesional, dan solusi website untuk brand yang ingin berkembang.", {
		path: "/",
		jsonLd: [buildOrganizationJsonLd(), buildWebSiteJsonLd()]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./admin-BaQgeRCa.mjs");
var Route$7 = createFileRoute("/admin")({
	head: () => ({ meta: [
		{ title: "Panel Admin — Vektora Digital" },
		{
			name: "robots",
			content: "noindex, nofollow, noarchive, nosnippet"
		},
		{
			name: "googlebot",
			content: "noindex, nofollow, noarchive, nosnippet"
		},
		{
			name: "referrer",
			content: "no-referrer"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./karya-X0AKyG6a.mjs");
var Route$6 = createFileRoute("/karya")({
	head: () => seo("Karya — Vektora Digital", "Beberapa brand dan bisnis yang pernah dibantu Vektora Digital.", {
		path: "/karya",
		jsonLd: buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Karya",
			path: "/karya"
		}])
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./kontak-C28mgiPa.mjs");
var Route$5 = createFileRoute("/kontak")({
	head: () => seo("Kontak — Vektora Digital", "Hubungi Vektora Digital via WhatsApp 085643672009 atau email agosst7@gmail.com.", {
		path: "/kontak",
		jsonLd: [{
			"@context": "https://schema.org",
			"@type": "ContactPage",
			name: "Kontak Vektora Digital",
			url: `${SITE_URL}/kontak`,
			mainEntity: { "@id": `${SITE_URL}/#organization` }
		}, buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Kontak",
			path: "/kontak"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./layanan-BSfHsLPr.mjs");
var Route$4 = createFileRoute("/layanan")({
	head: () => seo("Layanan — Vektora Digital", "Brand identity, desain media sosial, branding kit, website, dan solusi e-commerce dari Vektora Digital.", {
		path: "/layanan",
		jsonLd: [buildServicesJsonLd(), buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Layanan",
			path: "/layanan"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./paket-website-BMMK2b9A.mjs");
var Route$3 = createFileRoute("/paket-website")({
	head: () => seo("Paket Website — Vektora Digital", "Paket website Vektora Digital mulai Rp300.000 — BASIC, STARTER, PRO, PREMIUM, dan CUSTOM.", {
		path: "/paket-website",
		jsonLd: [buildOfferCatalogJsonLd(), buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Paket Website",
			path: "/paket-website"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./proses-DbgZ_AbI.mjs");
var Route$2 = createFileRoute("/proses")({
	head: () => seo("Proses — Vektora Digital", "Lima tahap kerja Vektora Digital: discovery, creative direction, design & development, review, dan final delivery.", {
		path: "/proses",
		jsonLd: [buildProcessHowToJsonLd(), buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Proses",
			path: "/proses"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./tentang-CJWFAyhQ.mjs");
var Route$1 = createFileRoute("/tentang")({
	head: () => seo("Tentang — Vektora Digital", "Vektora Digital membantu bisnis menerjemahkan ide dan karakter menjadi solusi kreatif yang relevan.", {
		path: "/tentang",
		jsonLd: [{
			"@context": "https://schema.org",
			"@type": "AboutPage",
			name: "Tentang Vektora Digital",
			url: `${SITE_URL}/tentang`,
			mainEntity: { "@id": `${SITE_URL}/#organization` }
		}, buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Tentang",
			path: "/tentang"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./demo.index-CeMKCyAN.mjs");
var Route = createFileRoute("/demo/")({
	head: () => seo("Demo Website — Vektora Digital", "Lihat live preview demo website buatan Vektora Digital untuk berbagai kategori bisnis.", {
		path: "/demo",
		jsonLd: [buildDemosCollectionJsonLd(), buildBreadcrumbJsonLd([{
			name: "Home",
			path: "/"
		}, {
			name: "Demo",
			path: "/demo"
		}])]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AdminRoute = Route$7.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$9
});
var KaryaRoute = Route$6.update({
	id: "/karya",
	path: "/karya",
	getParentRoute: () => Route$9
});
var KontakRoute = Route$5.update({
	id: "/kontak",
	path: "/kontak",
	getParentRoute: () => Route$9
});
var LayananRoute = Route$4.update({
	id: "/layanan",
	path: "/layanan",
	getParentRoute: () => Route$9
});
var PaketWebsiteRoute = Route$3.update({
	id: "/paket-website",
	path: "/paket-website",
	getParentRoute: () => Route$9
});
var ProsesRoute = Route$2.update({
	id: "/proses",
	path: "/proses",
	getParentRoute: () => Route$9
});
var TentangRoute = Route$1.update({
	id: "/tentang",
	path: "/tentang",
	getParentRoute: () => Route$9
});
var DemoIndexRoute = Route.update({
	id: "/demo/",
	path: "/demo/",
	getParentRoute: () => Route$9
});
var rootRouteChildren = {
	IndexRoute,
	AdminRoute,
	KaryaRoute,
	KontakRoute,
	LayananRoute,
	PaketWebsiteRoute,
	ProsesRoute,
	TentangRoute,
	DemoSlugRoute: Route$10.update({
		id: "/demo/$slug",
		path: "/demo/$slug",
		getParentRoute: () => Route$9
	}),
	DemoIndexRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
