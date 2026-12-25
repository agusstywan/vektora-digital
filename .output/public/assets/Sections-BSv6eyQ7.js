import { n as Image, r as Check, t as Sparkles } from "./sparkles-QWi4SM_y.js";
import { A as isSafeImageUrl, B as ArrowUpRight, D as buildWaUrl, E as buildServiceWaUrl, G as require_react, K as __toESM, O as isSafeHexOrEmpty, T as buildPackageWaUrl, U as Link, V as createLucideIcon, W as require_jsx_runtime, k as isSafeHttpUrl, n as useSiteContent, t as CtaButton } from "./index-D3srkpxV.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageCircle = createLucideIcon("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Minus = createLucideIcon("minus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
//#endregion
//#region src/components/site/Sections.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var wrap = "mx-auto max-w-[1280px] px-5 md:px-8";
function HighlightTitle({ before, highlight, after, highlightClass = "not-italic text-primary" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		before,
		highlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
			className: highlightClass,
			children: highlight
		})] }) : null,
		after ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" ", after] }) : null
	] });
}
function SectionHead({ index, label, title, as = "h2" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 border-t border-border pt-6 md:grid-cols-12 md:gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "eyebrow text-muted-foreground md:col-span-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: index
				}),
				" — ",
				label
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(as, {
			className: "display text-3xl md:col-span-9 md:text-5xl",
			children: title
		})]
	});
}
function Hero() {
	const { content } = useSiteContent();
	const { hero, brand } = content;
	const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
	const heroImg = isSafeImageUrl(hero.image) ? hero.image : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "overflow-hidden bg-[linear-gradient(180deg,#f7f9fd_0%,#ffffff_80%)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${wrap} grid items-center gap-12 pb-16 pt-14 md:grid-cols-2 md:gap-10 md:pb-24 md:pt-20`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10",
				children: [
					hero.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow rise inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-primary shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary" }),
							" ",
							hero.badge
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display rise mt-7 max-w-[12ch] text-[clamp(2.8rem,6.3vw,5.7rem)] [animation-delay:80ms]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
							before: hero.titleBefore,
							highlight: hero.titleHighlight,
							after: hero.titleAfter
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise mt-7 max-w-xl [animation-delay:160ms]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base leading-8 text-muted-foreground md:text-lg",
							children: hero.desc
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaButton, {
								href: contactWa,
								children: hero.primaryCtaLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/karya",
								className: "group inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold transition-all hover:border-primary hover:text-primary",
								children: [
									hero.secondaryCtaLabel,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
										"aria-hidden": true
									})
								]
							})]
						})]
					}),
					hero.pillars.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5 text-xs font-semibold text-muted-foreground sm:text-sm",
						children: hero.pillars.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 text-primary",
							children: String(i + 1).padStart(2, "0")
						}), t] }, `${t}-${i}`))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto w-full max-w-[590px] md:pl-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-2xl border border-blue-100 bg-[linear-gradient(160deg,#eaf0ff_0%,#ffffff_75%)] p-2 shadow-[0_28px_80px_rgba(28,55,110,0.15)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 pb-28 pt-6",
						children: heroImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: heroImg,
							alt: hero.imageAlt,
							className: "h-auto w-full drop-shadow-[0_18px_28px_rgba(23,43,87,0.22)]"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-200 text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "Gambar Hero belum diatur"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-primary",
							children: hero.cardEyebrow
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold text-[#172033]",
							children: hero.cardTagline
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-10 items-center justify-center rounded-lg bg-primary text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-5" })
						})]
					})]
				})
			})]
		})
	});
}
function Services({ asPage = false }) {
	const { content } = useSiteContent();
	const { services, headers, brand } = content;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `${wrap} py-16 md:py-24`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			as: asPage ? "h1" : "h2",
			index: headers.servicesIndex,
			label: headers.servicesLabel,
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
				before: headers.servicesTitleBefore,
				highlight: headers.servicesTitleHighlight,
				after: headers.servicesTitleAfter
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: services.map((s, i) => {
				const safeImg = isSafeImageUrl(s.image) ? s.image : "";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group relative flex flex-col rounded-xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(26,55,110,0.08)] md:p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "-mx-1 -mt-1 mb-6 aspect-[7/5] overflow-hidden rounded-lg border border-border bg-blue-50/60",
							children: safeImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImg,
								alt: s.title,
								loading: "lazy",
								className: "size-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-image-slot": true,
								className: "flex size-full flex-col items-center justify-center gap-2 border-2 border-dashed border-blue-200 p-4 text-center text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-6" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold uppercase tracking-[0.14em]",
										children: ["Posisi gambar ", i + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-muted-foreground",
										children: "Rasio 7:5 · ±1400×1000 px"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-11 items-center justify-center rounded-xl bg-blue-50 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-blue-300",
								children: String(i + 1).padStart(2, "0")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-7 text-xl font-bold tracking-tight",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-muted-foreground",
							children: s.desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-auto pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: buildServiceWaUrl(brand.waNumber, s.title),
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1948bf] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
										className: "size-4",
										"aria-hidden": true
									}),
									" ",
									headers.serviceCtaLabel,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "sr-only",
										children: [
											"tentang ",
											s.title,
											" via WhatsApp (membuka tab baru)"
										]
									})
								]
							})
						})
					]
				}, s.id);
			})
		})]
	});
}
var ROWS = [{
	label: "Domain",
	get: (p) => p.domain
}, {
	label: "Dashboard admin",
	get: (p) => p.admin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
		className: "size-4 text-primary",
		"aria-label": "Ya"
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
		className: "size-4 text-muted-foreground",
		"aria-label": "Tidak"
	})
}];
function Pricing({ asPage = false }) {
	const { content } = useSiteContent();
	const { packages, headers, brand } = content;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[#f5f7fb] py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					as: asPage ? "h1" : "h2",
					index: headers.pricingIndex,
					label: headers.pricingLabel,
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
						before: headers.pricingTitleBefore,
						highlight: headers.pricingTitleHighlight,
						after: headers.pricingTitleAfter
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
					children: packages.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `relative flex flex-col rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${p.featured ? "border-primary bg-[#172b57] text-white shadow-[0_18px_45px_rgba(36,87,214,0.18)]" : "border-border bg-white text-foreground shadow-[0_4px_16px_rgba(20,35,65,0.035)]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold tracking-[0.14em]",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-xs font-semibold ${p.featured ? "text-blue-200" : "text-blue-400"}`,
									children: String(i + 1).padStart(2, "0")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-7 text-[10px] font-bold uppercase tracking-[0.18em] ${p.featured ? "text-white/50" : "text-muted-foreground"}`,
								children: headers.pricingPricePrefix
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 whitespace-nowrap text-[1.65rem] font-extrabold tracking-tight",
								children: p.price
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-3 min-h-[3.5rem] text-xs leading-6 ${p.featured ? "text-white/70" : "text-muted-foreground"}`,
								children: p.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: `mt-5 border-y py-3 text-xs ${p.featured ? "border-white/15" : "border-border"}`,
								children: ROWS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between py-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: p.featured ? "text-white/60" : "text-muted-foreground",
										children: r.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-semibold",
										children: r.get(p)
									})]
								}, r.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 space-y-2.5 text-xs leading-5",
								children: p.features.map((f, fi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: `mt-0.5 size-3.5 shrink-0 ${p.featured ? "text-blue-300" : "text-primary"}`,
										"aria-hidden": true
									}), f]
								}, `${f}-${fi}`))
							}),
							p.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `mt-5 text-sm font-medium italic leading-6 ${p.featured ? "text-blue-200" : "text-primary"}`,
								children: [
									"“",
									p.note,
									"”"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-auto pt-7",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: buildPackageWaUrl(brand.waNumber, p),
									target: "_blank",
									rel: "noopener noreferrer",
									className: `group flex w-full items-center justify-between rounded-lg px-4 py-3 text-xs font-bold transition-colors ${p.featured ? "bg-white text-primary hover:bg-blue-50" : "bg-primary text-white hover:bg-[#1948bf]"}`,
									children: [
										headers.pricingCtaLabel,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "size-4",
											"aria-hidden": true
										})
									]
								})
							})
						]
					}, p.id))
				}),
				headers.pricingFootnote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs leading-6 text-muted-foreground",
					children: headers.pricingFootnote
				})
			]
		})
	});
}
function Works({ asPage = false }) {
	const { content } = useSiteContent();
	const { works, headers } = content;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `${wrap} py-16 md:py-24`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			as: asPage ? "h1" : "h2",
			index: headers.worksIndex,
			label: headers.worksLabel,
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
				before: headers.worksTitleBefore,
				highlight: headers.worksTitleHighlight,
				after: headers.worksTitleAfter
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: works.map((w, i) => {
				const safeHref = isSafeHttpUrl(w.url) ? w.url : "#";
				const safeLogo = isSafeImageUrl(w.logo) ? w.logo : "";
				const safeBg = w.bg && isSafeHexOrEmpty(w.bg) ? w.bg : "#ffffff";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: safeHref,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "group block overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(26,55,110,0.09)]",
					children: [safeLogo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex aspect-[4/3] items-center justify-center overflow-hidden",
						style: { backgroundColor: safeBg },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeLogo,
								alt: `Logo ${w.name}`,
								loading: "lazy",
								className: "size-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-4 top-3 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-primary",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									className: "size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
									"aria-hidden": true
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `relative flex aspect-[4/3] items-end overflow-hidden p-6 ${i % 3 === 1 ? "bg-[#172b57] text-white" : i % 3 === 2 ? "bg-[#eaf0ff] text-[#172033]" : "bg-[#f1f4f9] text-[#172033]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 opacity-50",
								style: { backgroundImage: "radial-gradient(circle at 80% 15%, rgba(36,87,214,.18), transparent 40%), linear-gradient(135deg, transparent 55%, rgba(36,87,214,.08))" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute right-5 top-4 text-xs font-bold text-primary/60",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative display max-w-[10ch] text-[clamp(1.8rem,3.5vw,2.8rem)] transition-transform duration-500 group-hover:-translate-y-1",
								children: w.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "absolute bottom-6 right-6 size-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1",
								"aria-hidden": true
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 px-5 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-bold",
							children: w.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: w.cat
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-semibold text-primary",
							children: [
								headers.workVisitLabel,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "(membuka tab baru)"
								})
							]
						})]
					})]
				}) }, w.id);
			})
		})]
	});
}
function Process({ asPage = false }) {
	const { content } = useSiteContent();
	const { processSteps, headers } = content;
	const H = asPage ? "h1" : "h2";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[#172b57] py-16 text-white md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 border-t border-white/20 pt-6 md:grid-cols-12 md:gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "eyebrow text-white/55 md:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-blue-300",
							children: headers.processIndex
						}),
						" — ",
						headers.processLabel
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(H, {
					className: "display text-3xl md:col-span-9 md:text-5xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
						before: headers.processTitleBefore,
						highlight: headers.processTitleHighlight,
						after: headers.processTitleAfter,
						highlightClass: "not-italic text-blue-300"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
				children: processSteps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.1] md:min-h-[250px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-4xl font-extrabold tracking-tight text-blue-300",
							children: String(i + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-9 text-base font-bold",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-7 text-white/60",
							children: s.desc
						})
					]
				}, s.id))
			})]
		})
	});
}
function About({ asPage = false }) {
	const { content } = useSiteContent();
	const { about } = content;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `${wrap} py-16 md:py-24`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			as: asPage ? "h1" : "h2",
			index: about.sectionIndex,
			label: about.sectionLabel,
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
				before: about.titleBefore,
				highlight: about.titleHighlight,
				after: about.titleAfter
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 grid gap-7 md:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg leading-8 md:col-span-5 md:col-start-4",
				children: about.leadParagraph
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "leading-8 text-muted-foreground md:col-span-4",
				children: about.bodyParagraph
			})]
		})]
	});
}
var field = "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
function ProjectForm() {
	const { content } = useSiteContent();
	const { services, brand, contact } = content;
	const needs = [
		...services.map((s) => s.title),
		"Paket Website",
		"Lainnya"
	];
	const [f, setF] = (0, import_react.useState)({
		nama: "",
		bisnis: "",
		email: "",
		wa: "",
		kebutuhan: "",
		budget: "",
		pesan: ""
	});
	const [err, setErr] = (0, import_react.useState)("");
	const set = (k) => (e) => setF((v) => ({
		...v,
		[k]: e.target.value
	}));
	const buildMessage = () => [
		`Halo ${brand.brandTop} ${brand.brandAccent}, saya ingin memulai proyek.`,
		"",
		`Nama: ${f.nama}`,
		`Nama Bisnis: ${f.bisnis || "-"}`,
		`Email: ${f.email || "-"}`,
		`WhatsApp: ${f.wa || "-"}`,
		`Kebutuhan: ${f.kebutuhan}`,
		`Budget: ${f.budget || "-"}`,
		`Pesan: ${f.pesan || "-"}`
	].join("\n");
	const valid = () => {
		if (!f.nama.trim() || !f.kebutuhan) {
			setErr("Mohon isi Nama Lengkap dan pilih Kebutuhan terlebih dahulu.");
			return false;
		}
		setErr("");
		return true;
	};
	const sendWa = () => {
		if (!valid()) return;
		window.open(buildWaUrl(brand.waNumber, buildMessage()), "_blank", "noopener,noreferrer");
	};
	const sendEmail = () => {
		if (!valid()) return;
		window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(`Proyek baru: ${f.kebutuhan} — ${f.nama}`)}&body=${encodeURIComponent(buildMessage())}`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "form-proyek",
		className: "bg-slate-50 py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[760px] px-5 md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary",
						children: contact.formBadge
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-5 text-3xl font-extrabold tracking-tight md:text-4xl",
						children: contact.formTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground md:text-base",
						children: contact.formSubtitle
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => e.preventDefault(),
				noValidate: true,
				className: "mt-10 rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_rgba(26,55,110,0.06)] md:p-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3.5 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: field,
								placeholder: "Nama Lengkap",
								"aria-label": "Nama Lengkap",
								autoComplete: "name",
								value: f.nama,
								onChange: set("nama"),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: field,
								placeholder: "Nama Bisnis",
								"aria-label": "Nama Bisnis",
								autoComplete: "organization",
								value: f.bisnis,
								onChange: set("bisnis")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: field,
								type: "email",
								placeholder: "Email",
								"aria-label": "Email",
								autoComplete: "email",
								value: f.email,
								onChange: set("email")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: field,
								type: "tel",
								placeholder: "Nomor WhatsApp",
								"aria-label": "Nomor WhatsApp",
								autoComplete: "tel",
								value: f.wa,
								onChange: set("wa")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: `${field} mt-3.5`,
						"aria-label": "Pilih Kebutuhan",
						value: f.kebutuhan,
						onChange: set("kebutuhan"),
						required: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih Kebutuhan"
						}), needs.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: n,
							children: n
						}, n))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${field} mt-3.5`,
						placeholder: "Budget (contoh: 300K)",
						"aria-label": "Budget",
						value: f.budget,
						onChange: set("budget")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${field} mt-3.5 min-h-[104px] resize-y`,
						placeholder: "Pesan tambahan...",
						"aria-label": "Pesan tambahan",
						value: f.pesan,
						onChange: set("pesan")
					}),
					err && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-3 text-sm text-red-600",
						children: err
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: sendWa,
							"data-action": "wa",
							className: "inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb957] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/50 focus-visible:ring-offset-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
									className: "size-4",
									"aria-hidden": true
								}),
								" ",
								contact.formWaButton
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: sendEmail,
							"data-action": "email",
							className: "inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "size-4",
									"aria-hidden": true
								}),
								" ",
								contact.formEmailButton
							]
						})]
					}),
					contact.formResponseNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								className: "size-3",
								"aria-hidden": true
							}),
							" ",
							contact.formResponseNote
						]
					})
				]
			})]
		})
	});
}
function Contact({ asPage = false }) {
	const { content } = useSiteContent();
	const { contact, brand } = content;
	const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
	const H = asPage ? "h1" : "h2";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectForm, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[#111827] py-16 text-white md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "eyebrow text-white/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-blue-300",
							children: contact.sectionIndex
						}),
						" — ",
						contact.sectionLabel
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H, {
					className: "display mt-7 max-w-[16ch] text-[clamp(2.5rem,6vw,5.2rem)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightTitle, {
						before: contact.titleBefore,
						highlight: contact.titleHighlight,
						after: contact.titleAfter,
						highlightClass: "not-italic text-blue-300"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-11 grid gap-3 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: contactWa,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "group flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:border-blue-300/50 hover:bg-white/[0.1] md:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: "size-5 text-blue-300",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow block text-white/45",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-xl font-semibold md:text-2xl",
								children: brand.waDisplay
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-5 text-blue-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1",
							"aria-hidden": true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `mailto:${brand.email}`,
						className: "group flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:border-blue-300/50 hover:bg-white/[0.1] md:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex min-w-0 items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "size-5 shrink-0 text-blue-300",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow block text-white/45",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block truncate text-lg font-semibold md:text-2xl",
									children: brand.email
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-5 shrink-0 text-blue-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1",
							"aria-hidden": true
						})]
					})]
				})
			]
		})
	})] });
}
//#endregion
export { Process as a, Pricing as i, Contact as n, Services as o, Hero as r, Works as s, About as t };
