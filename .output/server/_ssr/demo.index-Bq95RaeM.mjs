import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { I as useSiteContent, T as isSafeImageUrl, c as buildAutoScreenshotUrl, l as buildDemoWaUrl, w as isSafeHttpUrl } from "./SiteContentProvider-B9TI4pPz.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Globe, j as ExternalLink, k as Eye, s as Star, z as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demo.index-Bq95RaeM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var wrap = "mx-auto max-w-[1280px] px-5 md:px-8";
var POSTER_THEMES = [
	"bg-[linear-gradient(135deg,#172b57_0%,#2457d6_100%)] text-white",
	"bg-[linear-gradient(135deg,#eaf0ff_0%,#dbe6ff_100%)] text-[#172033]",
	"bg-[linear-gradient(135deg,#0f172a_0%,#1e3a8a_100%)] text-white",
	"bg-[linear-gradient(135deg,#f1f5f9_0%,#e2e8f0_100%)] text-[#172033]"
];
function getHostname(url) {
	try {
		return new URL(url).hostname;
	} catch {
		return url;
	}
}
function DemoCard({ demo, index }) {
	const safeHref = isSafeHttpUrl(demo.url) ? demo.url : "#";
	const customThumb = demo.thumbnail.trim() && isSafeImageUrl(demo.thumbnail.trim()) ? demo.thumbnail.trim() : "";
	const autoThumb = (0, import_react.useMemo)(() => buildAutoScreenshotUrl(demo.url), [demo.url]);
	const [thumbStage, setThumbStage] = (0, import_react.useState)(customThumb ? "custom" : autoThumb ? "auto" : "poster");
	(0, import_react.useEffect)(() => {
		setThumbStage(customThumb ? "custom" : autoThumb ? "auto" : "poster");
	}, [customThumb, autoThumb]);
	const activeThumb = thumbStage === "custom" ? customThumb : thumbStage === "auto" ? autoThumb : "";
	const host = getHostname(demo.url);
	const posterClass = POSTER_THEMES[index % POSTER_THEMES.length] ?? POSTER_THEMES[0];
	const handleThumbError = () => {
		if (thumbStage === "custom" && autoThumb && customThumb !== autoThumb) setThumbStage("auto");
		else setThumbStage("poster");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(26,55,110,0.09)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/demo/$slug",
			params: { slug: demo.id },
			className: "block overflow-hidden border-b border-border bg-slate-50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-border/70 bg-white px-3.5 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						"aria-hidden": true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-slate-300" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-slate-300" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-slate-300" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
							className: "size-3 shrink-0 text-primary",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: host
						})]
					}),
					demo.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-[#172b57] px-2 py-0.5 text-[10px] font-bold text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
							className: "size-2.5",
							"aria-hidden": true
						}), " Unggulan"]
					})
				]
			}), activeThumb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative aspect-[16/10] w-full overflow-hidden bg-slate-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: activeThumb,
					alt: `Preview ${demo.title}`,
					loading: "lazy",
					referrerPolicy: "no-referrer",
					onError: handleThumbError,
					className: "size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative flex aspect-[16/10] flex-col justify-between p-6 ${posterClass}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] font-semibold opacity-75",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "uppercase tracking-[0.14em]",
						children: demo.category
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight transition-transform duration-300 group-hover:-translate-y-0.5",
					children: demo.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 inline-flex items-center gap-1.5 text-xs font-medium opacity-80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
						className: "size-3.5",
						"aria-hidden": true
					}), " Klik untuk Live Preview"]
				})] })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-5 md:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-primary",
						children: demo.category
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3.5 text-lg font-bold tracking-tight text-foreground",
					children: demo.title
				}),
				demo.desc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-6 text-muted-foreground",
					children: demo.desc
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex items-center gap-2.5 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/demo/$slug",
						params: { slug: demo.id },
						className: "inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1948bf]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
							className: "size-3.5",
							"aria-hidden": true
						}), " Live Preview"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: safeHref,
						target: "_blank",
						rel: "noopener noreferrer",
						"aria-label": `Buka website ${demo.title} di tab baru`,
						className: "inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary",
						children: ["Buka ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
							className: "size-3.5",
							"aria-hidden": true
						})]
					})]
				})
			]
		})]
	});
}
function DemosShowcase({ asPage = true }) {
	const { content } = useSiteContent();
	const { demos, brand } = content;
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("Semua");
	const visibleDemos = (0, import_react.useMemo)(() => demos.filter((d) => d.published), [demos]);
	const categories = (0, import_react.useMemo)(() => {
		return ["Semua", ...Array.from(new Set(visibleDemos.map((d) => d.category).filter(Boolean)))];
	}, [visibleDemos]);
	const filtered = (0, import_react.useMemo)(() => {
		if (selectedCategory === "Semua") return visibleDemos;
		return visibleDemos.filter((d) => d.category === selectedCategory);
	}, [visibleDemos, selectedCategory]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[linear-gradient(180deg,#f7f9fd_0%,#ffffff_28%)] py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 border-t border-border pt-6 md:grid-cols-12 md:gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow text-muted-foreground md:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "LIVE"
						}), " — Demo Website"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-9",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(asPage ? "h1" : "h2", {
							className: "display text-3xl md:text-5xl",
							children: [
								"Jelajahi contoh website ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "not-italic text-primary",
									children: "interaktif"
								}),
								" kami."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base",
							children: "Pilih salah satu demo di bawah untuk melihat tampilan langsung dalam mode desktop, tablet, maupun mobile sebelum menentukan konsep website untuk bisnis Anda."
						})]
					})]
				}),
				categories.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex flex-wrap gap-2",
					children: categories.map((cat) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedCategory(cat),
							className: `rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${selectedCategory === cat ? "bg-[#172b57] text-white" : "border border-border bg-white text-muted-foreground hover:border-primary hover:text-primary"}`,
							children: cat
						}, cat);
					})
				}),
				filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 rounded-2xl border border-dashed border-border bg-slate-50 p-12 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-bold text-foreground",
						children: "Belum ada demo yang ditampilkan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Demo website baru sedang disiapkan dan akan segera hadir di halaman ini."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((demo, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoCard, {
						demo,
						index: i
					}, demo.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#172b57] p-7 text-white md:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-blue-300",
							children: "Punya Konsep Sendiri?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-2xl font-extrabold tracking-tight md:text-3xl",
							children: "Mau website serupa untuk bisnis Anda?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xl text-sm leading-6 text-white/70",
							children: "Kami dapat menyesuaikan desain, warna brand, dan fitur sesuai kebutuhan bisnis Anda."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: buildDemoWaUrl(brand.waNumber, "Demo Website Vektora Digital"),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-blue-50",
						children: ["Konsultasi Sekarang ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-4",
							"aria-hidden": true
						})]
					})]
				})
			]
		})
	});
}
function DemoIndexPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemosShowcase, { asPage: true });
}
//#endregion
export { DemoIndexPage as component };
