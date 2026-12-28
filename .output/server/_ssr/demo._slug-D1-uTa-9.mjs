import { c as PACKAGES, f as WA_NUMBER, l as PROCESS, n as DEMOS, r as EMAIL, u as SERVICES } from "./SiteContentProvider-rOBJ9rQ-.mjs";
import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demo._slug-D1-uTa-9.js
var SITE_URL = "https://www.vektoradigital.my.id";
var SITE_NAME = "Vektora Digital";
var DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero/laptop-hp.webp`;
function normalizePath(path) {
	if (!path || path === "/") return "/";
	return path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
}
function safeJsonLd(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
function parseIdrPrice(price) {
	return price.replace(/[^0-9]/g, "") || "0";
}
function buildOrganizationJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "ProfessionalService",
		"@id": `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: SITE_URL,
		logo: `${SITE_URL}/favicon.png`,
		image: DEFAULT_OG_IMAGE,
		description: "Agensi kreatif digital yang membantu UMKM, founder, dan bisnis membangun identitas visual, desain profesional, dan website siap pakai.",
		email: EMAIL,
		telephone: `+${WA_NUMBER}`,
		areaServed: "ID",
		inLanguage: "id-ID",
		priceRange: "Rp300.000 - Rp7.000.000+",
		contactPoint: {
			"@type": "ContactPoint",
			telephone: `+${WA_NUMBER}`,
			contactType: "customer service",
			availableLanguage: ["Indonesian"]
		},
		hasOfferCatalog: buildOfferCatalogJsonLd(false)
	};
}
function buildWebSiteJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: SITE_URL,
		inLanguage: "id-ID",
		publisher: { "@id": `${SITE_URL}/#organization` }
	};
}
function buildOfferCatalogJsonLd(withContext = true) {
	return {
		...withContext ? { "@context": "https://schema.org" } : {},
		"@type": "OfferCatalog",
		name: "Paket Website Vektora Digital",
		itemListElement: PACKAGES.map((pkg) => ({
			"@type": "Offer",
			name: `Paket Website ${pkg.name}`,
			description: `${pkg.summary} (${pkg.domain}${pkg.admin ? ", termasuk dashboard admin" : ", tanpa dashboard admin"}).`,
			price: parseIdrPrice(pkg.price),
			priceCurrency: "IDR",
			url: `${SITE_URL}/paket-website`,
			availability: "https://schema.org/InStock",
			seller: { "@id": `${SITE_URL}/#organization` }
		}))
	};
}
function buildServicesJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Layanan Vektora Digital",
		itemListElement: SERVICES.map((svc, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			item: {
				"@type": "Service",
				name: svc.title,
				description: svc.desc,
				provider: { "@id": `${SITE_URL}/#organization` },
				areaServed: "ID",
				url: `${SITE_URL}/layanan`
			}
		}))
	};
}
function buildProcessHowToJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name: "Proses Kerja Pembuatan Brand & Website di Vektora Digital",
		description: "Lima tahap kerja terarah dari brief awal hingga peluncuran dan serah terima proyek.",
		step: PROCESS.map((step, idx) => ({
			"@type": "HowToStep",
			position: idx + 1,
			name: step.title,
			text: step.desc
		}))
	};
}
function buildDemosCollectionJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: "Demo Website Vektora Digital",
		url: `${SITE_URL}/demo`,
		inLanguage: "id-ID",
		mainEntity: {
			"@type": "ItemList",
			itemListElement: DEMOS.filter((d) => d.published).map((demo, idx) => ({
				"@type": "ListItem",
				position: idx + 1,
				name: demo.title,
				url: `${SITE_URL}/demo/${demo.id}`
			}))
		}
	};
}
function buildBreadcrumbJsonLd(items) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((it, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: it.name,
			item: `${SITE_URL}${normalizePath(it.path)}`
		}))
	};
}
function seo(title, description, options = {}) {
	const path = normalizePath(options.path);
	const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;
	const ogImage = options.image || DEFAULT_OG_IMAGE;
	const robots = options.noindex ? "noindex, nofollow, noarchive, nosnippet" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				name: "robots",
				content: robots
			},
			{
				property: "og:site_name",
				content: SITE_NAME
			},
			{
				property: "og:locale",
				content: "id_ID"
			},
			{
				property: "og:type",
				content: options.type ?? "website"
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:url",
				content: canonicalUrl
			},
			{
				property: "og:image",
				content: ogImage
			},
			{
				property: "og:image:alt",
				content: title
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			},
			{
				name: "twitter:image",
				content: ogImage
			}
		],
		links: options.noindex ? [] : [{
			rel: "canonical",
			href: canonicalUrl
		}],
		scripts: options.jsonLd ? [{
			type: "application/ld+json",
			children: safeJsonLd(options.jsonLd)
		}] : []
	};
}
var $$splitComponentImporter = () => import("./demo._slug-CiOr7FB7.mjs");
var Route = createFileRoute("/demo/$slug")({
	head: ({ params }) => {
		const known = DEMOS.find((d) => d.id === params.slug);
		return seo(known ? `Live Preview ${known.title} — Vektora Digital` : "Live Preview Demo — Vektora Digital", known?.desc || "Pratinjau interaktif demo website buatan Vektora Digital dalam mode desktop, tablet, dan mobile.", {
			path: `/demo/${encodeURIComponent(params.slug)}`,
			jsonLd: buildBreadcrumbJsonLd([
				{
					name: "Home",
					path: "/"
				},
				{
					name: "Demo",
					path: "/demo"
				},
				{
					name: known?.title ?? params.slug,
					path: `/demo/${encodeURIComponent(params.slug)}`
				}
			])
		});
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { buildOfferCatalogJsonLd as a, buildServicesJsonLd as c, buildDemosCollectionJsonLd as i, buildWebSiteJsonLd as l, SITE_URL as n, buildOrganizationJsonLd as o, buildBreadcrumbJsonLd as r, buildProcessHowToJsonLd as s, Route as t, seo as u };
