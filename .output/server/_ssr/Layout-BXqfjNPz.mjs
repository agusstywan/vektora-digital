import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as useSiteContent, a as NAV_KEY_BY_ROUTE, i as NAV, u as buildWaUrl } from "./SiteContentProvider-CeRbMqt4.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Menu, j as ArrowUpRight, n as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Layout-BXqfjNPz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CtaButton({ href, children, variant = "solid" }) {
	const styles = {
		solid: "bg-primary text-primary-foreground shadow-[0_8px_20px_rgba(36,87,214,0.16)] hover:-translate-y-0.5 hover:bg-[#1948bf]",
		outline: "border border-foreground/20 bg-white text-foreground hover:border-primary hover:text-primary",
		light: "bg-white text-primary hover:bg-blue-50"
	}[variant];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: `group inline-flex items-center justify-center gap-3 rounded-lg px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${styles}`,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
			className: "size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
			"aria-hidden": true
		})]
	});
}
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { content } = useSiteContent();
	const { brand } = content;
	const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-baseline gap-2",
					onClick: () => setOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[0.96rem] font-extrabold tracking-[0.13em] text-[#172033]",
						children: brand.brandTop
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold tracking-tight text-primary",
						children: brand.brandAccent
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Navigasi utama",
					className: "hidden xl:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex items-center gap-6 text-[13px] font-medium",
						children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: n.to,
							className: "rounded-md py-2 text-muted-foreground transition-colors hover:text-primary",
							activeProps: { className: "rounded-md py-2 font-semibold text-primary" },
							activeOptions: { exact: true },
							children: brand.navLabels[NAV_KEY_BY_ROUTE[n.to]]
						}) }, n.to))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden xl:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaButton, {
						href: contactWa,
						children: brand.headerCtaLabel
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "rounded-lg border border-border p-2.5 text-foreground transition-colors hover:bg-secondary xl:hidden",
					"aria-label": open ? "Tutup menu" : "Buka menu",
					"aria-expanded": open,
					onClick: () => setOpen(!open),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Navigasi mobile",
			className: "border-t border-border bg-white px-5 pb-7 pt-2 shadow-lg xl:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: NAV.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "border-b border-border/80",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: n.to,
					onClick: () => setOpen(false),
					className: "flex items-center justify-between py-3.5 text-base font-semibold tracking-tight",
					children: [brand.navLabels[NAV_KEY_BY_ROUTE[n.to]], /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-medium text-muted-foreground",
						children: ["0", i + 1]
					})]
				})
			}, n.to)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaButton, {
					href: contactWa,
					children: brand.headerCtaLabel
				})
			})]
		})]
	});
}
function Footer() {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const { content } = useSiteContent();
	const { brand, services } = content;
	const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-[#111827] text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xl font-extrabold tracking-[0.14em]",
							children: [
								brand.brandTop,
								" ",
								brand.brandAccent.toUpperCase()
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg font-semibold text-blue-300",
							children: brand.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-sm text-sm leading-7 text-white/60",
							children: brand.footerDesc
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-white/40",
						children: "Navigasi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3 text-sm",
						children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: n.to,
							className: "text-white/70 transition-colors hover:text-white",
							children: brand.navLabels[NAV_KEY_BY_ROUTE[n.to]]
						}) }, n.to))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-white/40",
						children: "Layanan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3 text-sm text-white/70",
						children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s.title }, s.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow text-white/40",
						children: "Kontak"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-5 space-y-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: contactWa,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "text-white/70 transition-colors hover:text-white",
							children: ["WhatsApp ", brand.waDisplay]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${brand.email}`,
							className: "break-all text-white/70 transition-colors hover:text-white",
							children: brand.email
						}) })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1280px] flex-col justify-between gap-2 px-5 py-6 text-xs text-white/45 md:flex-row md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					year,
					" ",
					brand.footerCopyright
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: brand.footerNote })]
			})
		})]
	});
}
//#endregion
export { Footer as n, Header as r, CtaButton as t };
