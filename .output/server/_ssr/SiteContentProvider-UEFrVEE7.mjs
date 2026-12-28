import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as getApp, o as getApps, s as initializeApp } from "../_libs/@firebase/app+[...].mjs";
import { a as limit, c as setDoc, d as collection, f as doc, i as getDocs, l as where, m as serverTimestamp, n as getDoc, o as orderBy, p as getFirestore, r as getDocFromServer, s as query, t as deleteDoc, u as writeBatch } from "../_libs/@firebase/firestore+[...].mjs";
import "../_libs/firebase.mjs";
import { n as getAuth, t as GoogleAuthProvider } from "../_libs/firebase__auth.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteContentProvider-UEFrVEE7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WA_NUMBER = "6285643672009";
var WA_DISPLAY = "085643672009";
var EMAIL = "agosst7@gmail.com";
var CONTACT_MESSAGE = "Halo Vektora Digital, saya tertarik untuk berdiskusi mengenai kebutuhan desain atau website untuk bisnis saya. Bisa saya mendapatkan informasi lebih lanjut?";
var waLink = (message) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
waLink(CONTACT_MESSAGE);
var NAV = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/layanan",
		label: "Layanan"
	},
	{
		to: "/paket-website",
		label: "Paket Website"
	},
	{
		to: "/karya",
		label: "Karya"
	},
	{
		to: "/demo",
		label: "Demo"
	},
	{
		to: "/proses",
		label: "Proses"
	},
	{
		to: "/tentang",
		label: "Tentang"
	},
	{
		to: "/kontak",
		label: "Kontak"
	}
];
var SERVICES = [
	{
		title: "Brand Identity & Logo Design",
		desc: "Logo, palet warna, tipografi, dan panduan visual yang membuat brand mudah dikenali dan konsisten di setiap titik.",
		image: "/images/layanan/brand-identity.jpg"
	},
	{
		title: "Social Media & Campaign Design",
		desc: "Desain konten dan materi kampanye yang rapi, selaras dengan karakter brand, dan siap tampil di media sosial.",
		image: "/images/layanan/social-media.jpg"
	},
	{
		title: "Business Branding Kit",
		desc: "Katalog, company profile, dan kartu nama yang menghadirkan kesan profesional saat brand bertemu calon pelanggan.",
		image: "/images/layanan/branding-kit.jpg"
	},
	{
		title: "Website & Landing Page",
		desc: "Website responsif dan landing page yang jelas, cepat, dan dirancang untuk mengarahkan pengunjung mengambil tindakan.",
		image: "/images/layanan/website.jpg"
	},
	{
		title: "E-Commerce & Digital Solutions",
		desc: "Solusi digital untuk membantu bisnis berjualan dan melayani pelanggan secara online dengan lebih tertata.",
		image: "/images/layanan/e-commerce.jpg"
	}
];
var PACKAGES = [
	{
		name: "BASIC",
		price: "Rp300.000",
		domain: ".vercel.app",
		admin: false,
		summary: "Landing page ringkas untuk mulai hadir secara online.",
		features: [
			"1 Landing Page",
			"5 Section",
			"Domain .vercel.app",
			"Hosting 1 Tahun",
			"Tombol WA",
			"Basic SEO"
		],
		note: "Cocok buat langkah awal bisnis, jadi 2–3 hari aja!"
	},
	{
		name: "STARTER",
		price: "Rp699.000",
		domain: ".com",
		admin: false,
		summary: "Landing page dengan domain .com milik sendiri.",
		features: [
			"1 Landing Page",
			"5 Section",
			"Domain .com",
			"Hosting 1 Tahun",
			"SSL Gratis",
			"Tombol WA",
			"Basic SEO"
		],
		note: "Cocok buat langkah awal bisnis, jadi 2–3 hari aja!",
		featured: true
	},
	{
		name: "PRO",
		price: "Rp900.000",
		domain: ".com",
		admin: true,
		summary: "Website multi-halaman yang bisa dikelola sendiri.",
		features: [
			"Hingga 7 Halaman",
			"Dashboard Admin",
			"Domain .com",
			"Company Profile",
			"Galeri",
			"Integrasi WA & Google Maps",
			"SEO Dasar"
		],
		note: "Konten dan pesanan lebih gampang dikelola sendiri."
	},
	{
		name: "PREMIUM",
		price: "Rp1.500.000",
		domain: ".com",
		admin: true,
		summary: "Website lengkap dengan desain premium.",
		features: [
			"Hingga 10 Halaman",
			"Desain premium",
			"Domain .com",
			"Dashboard admin lengkap",
			"Gratis maintenance awal"
		]
	},
	{
		name: "CUSTOM",
		price: "Rp7.000.000",
		domain: ".com",
		admin: true,
		summary: "Website premium yang dirancang khusus sesuai kebutuhan dan alur bisnis Anda.",
		features: [
			"Jumlah halaman sesuai kebutuhan",
			"Desain premium eksklusif",
			"Fitur sesuai request",
			"Dashboard admin sesuai kebutuhan",
			"Domain .com",
			"Konsultasi & pendampingan proyek"
		],
		note: "Punya kebutuhan khusus? Kita rancang bersama dari nol."
	}
];
var WORKS = [
	{
		name: "Inclowd Apparel",
		url: "http://gawekaos.my.id/",
		cat: "Apparel & Custom Clothing",
		logo: "/images/karya/inclowd-apparel.jpg",
		bg: "#fefefe"
	},
	{
		name: "Jasa Cleaning Jogja",
		url: "http://jasacleaningjogja.my.id/",
		cat: "Cleaning Service",
		logo: "/images/karya/jasa-cleaning-jogja.jpg",
		bg: "#ffffff"
	},
	{
		name: "Jumain Coffee",
		url: "http://jumaincoffee.netlify.app/",
		cat: "Food & Beverage",
		logo: "/images/karya/jumain-coffee.jpg",
		bg: "#020200"
	},
	{
		name: "Sneakers Wash",
		url: "http://sneakerswash.netlify.app/",
		cat: "Sneaker Care",
		logo: "/images/karya/sneakers-wash.jpg",
		bg: "#ffffff"
	},
	{
		name: "Risol Aleyda",
		url: "http://risol-aleyda.vercel.app/",
		cat: "Food Business",
		logo: "/images/karya/risol-aleyda.jpg",
		bg: "#bc5532"
	},
	{
		name: "Papatwin Grup",
		url: "https://www.instagram.com/rotibakar_papatwin/",
		cat: "Food & Beverage"
	},
	{
		name: "Merahputih Transport & Tour",
		url: "https://merahputihtour.vercel.app",
		cat: "Transport & Tour",
		logo: "/images/karya/merahputih-transport-tour.jpg",
		bg: "#fdfdfd"
	},
	{
		name: "Tulada Institute",
		url: "https://tuladainstitute.com",
		cat: "Training & Institute",
		logo: "/images/karya/tulada-institute.jpg",
		bg: "#d30000"
	},
	{
		name: "Kedainya Ros",
		url: "https://www.instagram.com/kedainyaros",
		cat: "Food & Beverage",
		logo: "/images/karya/kedainya-ros.jpg",
		bg: "#ffffff"
	}
];
var PROCESS = [
	{
		title: "Discovery & Brief",
		desc: "Memahami bisnis, audiens, tujuan, dan kebutuhan proyek secara menyeluruh."
	},
	{
		title: "Creative Direction",
		desc: "Menentukan arah visual, nada komunikasi, dan konsep yang paling relevan."
	},
	{
		title: "Design & Development",
		desc: "Mewujudkan konsep menjadi desain dan website yang rapi serta fungsional."
	},
	{
		title: "Review & Refinement",
		desc: "Meninjau hasil bersama dan menyempurnakan detail sesuai masukan."
	},
	{
		title: "Final Delivery",
		desc: "Menyerahkan file final atau meluncurkan website, siap digunakan."
	}
];
var DEMOS = [
	{
		id: "ruang-rasa-cafe",
		title: "Ruang Rasa Cafe",
		category: "Food & Beverage",
		desc: "Demo website kafe modern dengan tampilan menu, suasana tempat, dan tombol pemesanan.",
		url: "https://ruangrasacafe.vercel.app",
		featured: true,
		published: true
	},
	{
		id: "demo-web-kaos",
		title: "Demo Web Kaos",
		category: "Apparel & Fashion",
		desc: "Demo website brand kaos & konveksi custom dengan katalog produk yang rapi dan responsif.",
		url: "https://demo-webkaos.vercel.app",
		published: true
	},
	{
		id: "demo-web-kue",
		title: "Demo Web Kue",
		category: "Bakery & Cake",
		desc: "Demo website toko kue dengan galeri produk menggugah selera dan alur pesan cepat via WhatsApp.",
		url: "https://demo-webkue.vercel.app",
		published: true
	},
	{
		id: "sora-dental",
		title: "Sora Dental",
		category: "Klinik & Kesehatan",
		desc: "Demo website klinik gigi profesional lengkap dengan daftar layanan perawatan dan reservasi.",
		url: "https://sora-dental.vercel.app",
		published: true
	}
];
var CMS_SETTING_IDS = [
	"brand",
	"hero",
	"about",
	"contact",
	"headers"
];
var CMS_LIMITS = {
	id: 128,
	email: 160,
	note: 200,
	brandTop: 40,
	brandAccent: 40,
	tagline: 80,
	headerCtaLabel: 50,
	footerDesc: 300,
	footerCopyright: 100,
	footerNote: 160,
	waDisplay: 30,
	contactMessage: 500,
	navLabel: 40,
	badge: 80,
	titleShort: 120,
	titleLong: 140,
	titleHighlight: 80,
	descShort: 500,
	descLong: 600,
	ctaLabel: 60,
	url: 500,
	imageAlt: 200,
	cardEyebrow: 60,
	cardTagline: 100,
	pillarMax: 8,
	pillarItem: 80,
	sectionIndex: 10,
	sectionLabel: 40,
	paragraph: 800,
	formBadge: 50,
	formTitle: 100,
	formSubtitle: 240,
	formResponseNote: 160,
	formButton: 80,
	serviceCtaLabel: 50,
	pricingPrefix: 30,
	pricingCtaLabel: 50,
	pricingFootnote: 300,
	workVisitLabel: 40,
	serviceTitle: 120,
	pkgName: 60,
	pkgPrice: 60,
	pkgDomain: 60,
	pkgSummary: 300,
	pkgFeaturesMax: 20,
	pkgFeatureItem: 160,
	pkgNote: 300,
	workName: 120,
	workCat: 100,
	hexColor: 7,
	processTitle: 120,
	demoTitle: 120,
	demoCategory: 80,
	demoDesc: 400,
	orderMax: 1e3
};
var ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
var WA_NUMBER_PATTERN = /^[0-9]{8,20}$/;
var EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
var SAFE_IMAGE_PATTERN = /^$|^\/[^/].*$|^https?:\/\/.*$/;
var SAFE_HTTP_PATTERN = /^https?:\/\/.*$/;
var HEX_OR_EMPTY_PATTERN = /^$|^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
function isSafeImageUrl(val) {
	return val.length <= CMS_LIMITS.url && SAFE_IMAGE_PATTERN.test(val);
}
function isSafeHttpUrl(val) {
	return val.length >= 8 && val.length <= CMS_LIMITS.url && SAFE_HTTP_PATTERN.test(val);
}
function isSafeHexOrEmpty(val) {
	return val.length <= CMS_LIMITS.hexColor && HEX_OR_EMPTY_PATTERN.test(val);
}
function slugifyId(input, prefix = "item") {
	const cleaned = input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
	return cleaned.length > 0 ? cleaned : `${prefix}-${Date.now()}`;
}
function normalizeDemoUrl(url) {
	return url.trim().toLowerCase().replace(/\/+$/, "");
}
var NAV_KEY_BY_ROUTE = {
	"/": "home",
	"/layanan": "layanan",
	"/paket-website": "paketWebsite",
	"/karya": "karya",
	"/demo": "demo",
	"/proses": "proses",
	"/tentang": "tentang",
	"/kontak": "kontak"
};
var DEFAULT_SITE_CONTENT = {
	brand: {
		brandTop: "VEKTORA",
		brandAccent: "digital",
		tagline: "your branding solutions",
		headerCtaLabel: "Diskusikan Proyek",
		footerDesc: "Identitas visual, desain profesional, dan solusi website untuk UMKM, founder, dan bisnis yang sedang bertumbuh.",
		footerCopyright: "Vektora Digital",
		footerNote: "Thoughtfully crafted for brands ready to grow.",
		waNumber: WA_NUMBER,
		waDisplay: WA_DISPLAY,
		email: EMAIL,
		contactMessage: CONTACT_MESSAGE,
		navLabels: {
			home: "Home",
			layanan: "Layanan",
			paketWebsite: "Paket Website",
			karya: "Karya",
			demo: "Demo",
			proses: "Proses",
			tentang: "Tentang",
			kontak: "Kontak"
		}
	},
	hero: {
		badge: "Creative Digital Agency",
		titleBefore: "Bangun brand yang lebih",
		titleHighlight: "jelas,",
		titleAfter: "kuat, dan dipercaya.",
		desc: "Vektora Digital membantu bisnis membangun identitas visual, menghadirkan desain yang profesional, dan menciptakan pengalaman digital yang membuat brand lebih siap berkembang.",
		primaryCtaLabel: "Diskusikan Proyek",
		secondaryCtaLabel: "Lihat Karya Kami",
		image: "/images/hero/laptop-hp.webp",
		imageAlt: "Tampilan website dan aplikasi di laptop dan HP",
		cardEyebrow: "VEKTORA DIGITAL",
		cardTagline: "your branding solutions",
		pillars: [
			"Brand Identity",
			"Visual Design",
			"Website",
			"Digital Solutions"
		]
	},
	about: {
		sectionIndex: "05",
		sectionLabel: "Tentang",
		titleBefore: "Setiap bisnis memiliki cerita dan",
		titleHighlight: "karakter",
		titleAfter: "yang berbeda.",
		leadParagraph: "Kami percaya bahwa identitas visual dan kehadiran digital yang tepat dapat membantu sebuah bisnis tampil lebih profesional dan membangun kepercayaan. Vektora Digital hadir untuk membantu bisnis menerjemahkan ide, karakter, dan tujuan mereka menjadi solusi kreatif yang relevan.",
		bodyParagraph: "Dari sebuah logo hingga website profesional, setiap proyek kami kerjakan dengan pendekatan yang terarah, detail, dan berorientasi pada kebutuhan bisnis."
	},
	contact: {
		formBadge: "Hubungi Kami",
		formTitle: "Mulai Proyek Desainmu",
		formSubtitle: "Isi form singkat ini, dan kami akan segera menghubungimu.",
		formResponseNote: "Biasanya kami respon dalam 5–15 menit di WhatsApp",
		formWaButton: "Kirim & Konsultasi via WhatsApp",
		formEmailButton: "Kirim via Email",
		sectionIndex: "06",
		sectionLabel: "Kontak",
		titleBefore: "Siap membangun brand yang lebih",
		titleHighlight: "kuat?",
		titleAfter: ""
	},
	headers: {
		servicesIndex: "01",
		servicesLabel: "Layanan",
		servicesTitleBefore: "Solusi kreatif dari logo hingga",
		servicesTitleHighlight: "website.",
		servicesTitleAfter: "",
		serviceCtaLabel: "Konsultasi",
		pricingIndex: "02",
		pricingLabel: "Paket Website",
		pricingTitleBefore: "Pilih paket yang sesuai dengan",
		pricingTitleHighlight: "tahap bisnis",
		pricingTitleAfter: "Anda.",
		pricingPricePrefix: "Mulai",
		pricingCtaLabel: "Pilih Paket Ini",
		pricingFootnote: "BASIC tanpa dashboard admin dan memakai domain .vercel.app · STARTER, PRO, PREMIUM, dan CUSTOM memakai domain .com.",
		worksIndex: "03",
		worksLabel: "Karya",
		worksTitleBefore: "Beberapa brand yang pernah kami",
		worksTitleHighlight: "bantu.",
		worksTitleAfter: "",
		workVisitLabel: "Visit",
		processIndex: "04",
		processLabel: "Proses",
		processTitleBefore: "Terarah dari brief hingga",
		processTitleHighlight: "serah terima.",
		processTitleAfter: ""
	},
	services: SERVICES.map((s, i) => ({
		id: slugifyId(s.title, `layanan-${i + 1}`),
		title: s.title,
		desc: s.desc,
		image: s.image,
		order: i
	})),
	packages: PACKAGES.map((p, i) => ({
		id: slugifyId(p.name, `paket-${i + 1}`),
		name: p.name,
		price: p.price,
		domain: p.domain,
		admin: p.admin,
		summary: p.summary,
		features: [...p.features],
		note: p.note ?? "",
		featured: Boolean(p.featured),
		order: i
	})),
	works: WORKS.map((w, i) => ({
		id: slugifyId(w.name, `karya-${i + 1}`),
		name: w.name,
		url: w.url,
		cat: w.cat,
		logo: w.logo ?? "",
		bg: w.bg ?? "",
		order: i
	})),
	processSteps: PROCESS.map((step, i) => ({
		id: slugifyId(step.title, `proses-${i + 1}`),
		title: step.title,
		desc: step.desc,
		order: i
	})),
	demos: DEMOS.map((d, i) => ({
		id: d.id,
		title: d.title,
		category: d.category,
		desc: d.desc,
		url: d.url,
		thumbnail: d.thumbnail ?? "",
		featured: Boolean(d.featured),
		published: d.published,
		order: i
	}))
};
function buildWaUrl(waNumber, message) {
	return `https://wa.me/${WA_NUMBER_PATTERN.test(waNumber) ? waNumber : WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
function buildServiceWaUrl(waNumber, serviceTitle) {
	return buildWaUrl(waNumber, `Halo Vektora Digital, saya tertarik untuk berkonsultasi mengenai layanan ${serviceTitle}. Bisa saya mendapatkan informasi lebih lanjut?`);
}
function buildPackageWaUrl(waNumber, pkg) {
	return buildWaUrl(waNumber, `Halo Vektora Digital, saya tertarik dengan Paket Website ${pkg.name} (mulai ${pkg.price}). Bisa saya mendapatkan informasi lebih lanjut?`);
}
function buildDemoWaUrl(waNumber, demoTitle) {
	return buildWaUrl(waNumber, `Halo Vektora Digital, saya tertarik membuat website serupa dengan demo "${demoTitle}". Bisa saya mendapatkan informasi lebih lanjut?`);
}
var MICROLINK_SCREENSHOT_BASE = "https://api.microlink.io/";
function buildAutoScreenshotUrl(targetUrl) {
	const clean = targetUrl.trim();
	if (!isSafeHttpUrl(clean)) return "";
	return `${MICROLINK_SCREENSHOT_BASE}?${new URLSearchParams({
		url: clean,
		screenshot: "true",
		meta: "false",
		embed: "screenshot.url",
		"viewport.width": "1280",
		"viewport.height": "800",
		"viewport.deviceScaleFactor": "1"
	}).toString()}`;
}
async function fetchAutoScreenshotUrl(targetUrl) {
	const clean = targetUrl.trim();
	if (!isSafeHttpUrl(clean)) throw new Error("Isi URL demo yang valid (diawali https:// atau http://) terlebih dahulu.");
	const params = new URLSearchParams({
		url: clean,
		screenshot: "true",
		meta: "false",
		"viewport.width": "1280",
		"viewport.height": "800",
		"viewport.deviceScaleFactor": "1"
	});
	const res = await fetch(`${MICROLINK_SCREENSHOT_BASE}?${params.toString()}`, {
		method: "GET",
		referrerPolicy: "no-referrer"
	});
	if (res.status === 429) throw new Error("Batas pengambilan screenshot otomatis sementara penuh. Coba lagi sebentar.");
	if (!res.ok) throw new Error("Gagal mengambil screenshot dari layanan otomatis.");
	const payload = await res.json();
	const shotUrl = payload.data?.screenshot?.url;
	if (payload.status !== "success" || typeof shotUrl !== "string" || !isSafeHttpUrl(shotUrl) || !isSafeImageUrl(shotUrl)) throw new Error("Screenshot tidak tersedia untuk URL tersebut.");
	return shotUrl;
}
function validateBrand(data) {
	if (!data.brandTop.trim() || data.brandTop.length > CMS_LIMITS.brandTop) return "Nama brand utama wajib diisi (maks 40 karakter).";
	if (!data.brandAccent.trim() || data.brandAccent.length > CMS_LIMITS.brandAccent) return "Sub-nama brand wajib diisi (maks 40 karakter).";
	if (!data.tagline.trim() || data.tagline.length > CMS_LIMITS.tagline) return "Tagline wajib diisi (maks 80 karakter).";
	if (!data.headerCtaLabel.trim() || data.headerCtaLabel.length > CMS_LIMITS.headerCtaLabel) return "Label tombol header wajib diisi (maks 50 karakter).";
	if (!WA_NUMBER_PATTERN.test(data.waNumber.trim())) return "Nomor WhatsApp harus berupa angka 8–20 digit (contoh: 6285643672009).";
	if (!data.waDisplay.trim() || data.waDisplay.length > CMS_LIMITS.waDisplay) return "Tampilan nomor WhatsApp wajib diisi (maks 30 karakter).";
	if (!EMAIL_PATTERN.test(data.email.trim()) || data.email.length > CMS_LIMITS.email) return "Format email tidak valid.";
	if (!data.contactMessage.trim() || data.contactMessage.length > CMS_LIMITS.contactMessage) return "Pesan WhatsApp default wajib diisi (maks 500 karakter).";
	if (!data.footerCopyright.trim() || data.footerCopyright.length > CMS_LIMITS.footerCopyright) return "Teks copyright wajib diisi (maks 100 karakter).";
	for (const val of Object.values(data.navLabels)) if (!val.trim() || val.length > CMS_LIMITS.navLabel) return "Semua label navigasi wajib diisi (maks 40 karakter).";
	return null;
}
function validateHero(data) {
	if (!data.primaryCtaLabel.trim() || data.primaryCtaLabel.length > CMS_LIMITS.ctaLabel) return "Label tombol utama wajib diisi (maks 60 karakter).";
	if (!data.secondaryCtaLabel.trim() || data.secondaryCtaLabel.length > CMS_LIMITS.ctaLabel) return "Label tombol kedua wajib diisi (maks 60 karakter).";
	if (!isSafeImageUrl(data.image.trim())) return "URL gambar hero harus diawali / (path lokal) atau https:// / http://.";
	if (data.pillars.length > CMS_LIMITS.pillarMax) return `Maksimal ${CMS_LIMITS.pillarMax} poin layanan singkat di hero.`;
	if (data.pillars.some((p) => !p.trim() || p.length > CMS_LIMITS.pillarItem)) return "Setiap poin hero harus diisi (maks 80 karakter).";
	return null;
}
function validateService(item) {
	if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) return "ID layanan tidak valid.";
	if (!item.title.trim() || item.title.length > CMS_LIMITS.serviceTitle) return "Judul layanan wajib diisi (maks 120 karakter).";
	if (!item.desc.trim() || item.desc.length > CMS_LIMITS.descLong) return "Deskripsi layanan wajib diisi (maks 600 karakter).";
	if (!isSafeImageUrl(item.image.trim())) return "URL gambar layanan harus kosong, path lokal (/images/...), atau https:// / http://.";
	if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) return "Urutan harus antara 0 sampai 1000.";
	return null;
}
function validatePackage(item) {
	if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) return "ID paket tidak valid.";
	if (!item.name.trim() || item.name.length > CMS_LIMITS.pkgName) return "Nama paket wajib diisi (maks 60 karakter).";
	if (!item.price.trim() || item.price.length > CMS_LIMITS.pkgPrice) return "Harga paket wajib diisi (maks 60 karakter).";
	if (!item.domain.trim() || item.domain.length > CMS_LIMITS.pkgDomain) return "Domain paket wajib diisi (maks 60 karakter).";
	if (item.summary.length > CMS_LIMITS.pkgSummary) return "Ringkasan maksimal 300 karakter.";
	if (item.features.length > CMS_LIMITS.pkgFeaturesMax) return `Maksimal ${CMS_LIMITS.pkgFeaturesMax} fitur per paket.`;
	if (item.features.some((f) => !f.trim() || f.length > CMS_LIMITS.pkgFeatureItem)) return "Setiap fitur tidak boleh kosong (maks 160 karakter).";
	if (item.note.length > CMS_LIMITS.pkgNote) return "Catatan maksimal 300 karakter.";
	if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) return "Urutan harus antara 0 sampai 1000.";
	return null;
}
function validateWork(item) {
	if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) return "ID karya tidak valid.";
	if (!item.name.trim() || item.name.length > CMS_LIMITS.workName) return "Nama brand/karya wajib diisi (maks 120 karakter).";
	if (!isSafeHttpUrl(item.url.trim())) return "URL website karya harus diawali https:// atau http://.";
	if (!item.cat.trim() || item.cat.length > CMS_LIMITS.workCat) return "Kategori karya wajib diisi (maks 100 karakter).";
	if (!isSafeImageUrl(item.logo.trim())) return "URL logo harus kosong, path lokal (/images/...), atau https:// / http://.";
	if (!isSafeHexOrEmpty(item.bg.trim())) return "Warna latar logo harus format hex (#ffffff) atau dikosongkan.";
	if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) return "Urutan harus antara 0 sampai 1000.";
	return null;
}
function validateProcessStep(item) {
	if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) return "ID langkah proses tidak valid.";
	if (!item.title.trim() || item.title.length > CMS_LIMITS.processTitle) return "Judul tahap wajib diisi (maks 120 karakter).";
	if (!item.desc.trim() || item.desc.length > CMS_LIMITS.descLong) return "Deskripsi tahap wajib diisi (maks 600 karakter).";
	if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) return "Urutan harus antara 0 sampai 1000.";
	return null;
}
function validateDemo(item) {
	if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) return "Slug/ID demo hanya boleh berisi huruf, angka, tanda hubung (-), atau garis bawah (_).";
	if (!item.title.trim() || item.title.length > CMS_LIMITS.demoTitle) return "Judul demo wajib diisi (maks 120 karakter).";
	if (!item.category.trim() || item.category.length > CMS_LIMITS.demoCategory) return "Kategori demo wajib diisi (maks 80 karakter).";
	if (item.desc.length > CMS_LIMITS.demoDesc) return "Deskripsi demo maksimal 400 karakter.";
	if (!isSafeHttpUrl(item.url.trim())) return "URL demo harus diawali https:// atau http://.";
	if (!isSafeImageUrl(item.thumbnail.trim())) return "URL thumbnail harus kosong, path lokal (/images/...), atau https:// / http://.";
	if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) return "Urutan harus antara 0 sampai 1000.";
	return null;
}
var firebase_applet_config_default = {
	projectId: "ringed-science-tf6vf",
	appId: "1:488971300914:web:1b13979646c77d45bc4c2b",
	apiKey: "AIzaSyA_cfbPBds7RX9aDwMav7AFQPZTuHAxYGk",
	authDomain: "ringed-science-tf6vf.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-vektoradigital-e6eec996-b6d6-4955-9e2a-3e3c9e021987",
	storageBucket: "ringed-science-tf6vf.firebasestorage.app",
	messagingSenderId: "488971300914",
	measurementId: "",
	oAuthClientId: "488971300914-q2mojlvumnmpfsmklncp50so19t614bl.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
var cachedApp = null;
var cachedDb = null;
var cachedAuth = null;
var connectionTested = false;
function getFirebaseApp() {
	if (!cachedApp) cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebase_applet_config_default);
	return cachedApp;
}
function getDb() {
	if (!cachedDb) cachedDb = getFirestore(getFirebaseApp(), firebase_applet_config_default.firestoreDatabaseId);
	return cachedDb;
}
function getFirebaseAuth() {
	if (!cachedAuth) cachedAuth = getAuth(getFirebaseApp());
	return cachedAuth;
}
function createGoogleProvider() {
	const provider = new GoogleAuthProvider();
	provider.setCustomParameters({ prompt: "select_account" });
	return provider;
}
async function testConnection() {
	if (typeof window === "undefined" || connectionTested) return;
	connectionTested = true;
	try {
		await getDocFromServer(doc(getDb(), "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
function handleFirestoreError(error, operationType, path) {
	const currentUser = typeof window !== "undefined" ? getFirebaseAuth().currentUser : null;
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: currentUser?.uid ?? null,
			email: currentUser?.email ?? null,
			emailVerified: currentUser?.emailVerified ?? null,
			isAnonymous: currentUser?.isAnonymous ?? null,
			tenantId: currentUser?.tenantId ?? null,
			providerInfo: currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) ?? []
		},
		operationType,
		path
	};
	console.error("Firestore Error:", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
function asString(val, fallback) {
	return typeof val === "string" ? val : fallback;
}
function asStringArray(val, fallback) {
	if (!Array.isArray(val)) return fallback;
	return val.filter((v) => typeof v === "string");
}
function asNumber(val, fallback) {
	return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}
function asBool(val, fallback) {
	return typeof val === "boolean" ? val : fallback;
}
function parseBrand(raw) {
	const def = DEFAULT_SITE_CONTENT.brand;
	const rawNav = raw["navLabels"] && typeof raw["navLabels"] === "object" ? raw["navLabels"] : {};
	return {
		brandTop: asString(raw["brandTop"], def.brandTop),
		brandAccent: asString(raw["brandAccent"], def.brandAccent),
		tagline: asString(raw["tagline"], def.tagline),
		headerCtaLabel: asString(raw["headerCtaLabel"], def.headerCtaLabel),
		footerDesc: asString(raw["footerDesc"], def.footerDesc),
		footerCopyright: asString(raw["footerCopyright"], def.footerCopyright),
		footerNote: asString(raw["footerNote"], def.footerNote),
		waNumber: asString(raw["waNumber"], def.waNumber),
		waDisplay: asString(raw["waDisplay"], def.waDisplay),
		email: asString(raw["email"], def.email),
		contactMessage: asString(raw["contactMessage"], def.contactMessage),
		navLabels: {
			home: asString(rawNav["home"], def.navLabels.home),
			layanan: asString(rawNav["layanan"], def.navLabels.layanan),
			paketWebsite: asString(rawNav["paketWebsite"], def.navLabels.paketWebsite),
			karya: asString(rawNav["karya"], def.navLabels.karya),
			demo: asString(rawNav["demo"], def.navLabels.demo),
			proses: asString(rawNav["proses"], def.navLabels.proses),
			tentang: asString(rawNav["tentang"], def.navLabels.tentang),
			kontak: asString(rawNav["kontak"], def.navLabels.kontak)
		}
	};
}
function parseHero(raw) {
	const def = DEFAULT_SITE_CONTENT.hero;
	return {
		badge: asString(raw["badge"], def.badge),
		titleBefore: asString(raw["titleBefore"], def.titleBefore),
		titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
		titleAfter: asString(raw["titleAfter"], def.titleAfter),
		desc: asString(raw["desc"], def.desc),
		primaryCtaLabel: asString(raw["primaryCtaLabel"], def.primaryCtaLabel),
		secondaryCtaLabel: asString(raw["secondaryCtaLabel"], def.secondaryCtaLabel),
		image: asString(raw["image"], def.image),
		imageAlt: asString(raw["imageAlt"], def.imageAlt),
		cardEyebrow: asString(raw["cardEyebrow"], def.cardEyebrow),
		cardTagline: asString(raw["cardTagline"], def.cardTagline),
		pillars: asStringArray(raw["pillars"], def.pillars)
	};
}
function parseAbout(raw) {
	const def = DEFAULT_SITE_CONTENT.about;
	return {
		sectionIndex: asString(raw["sectionIndex"], def.sectionIndex),
		sectionLabel: asString(raw["sectionLabel"], def.sectionLabel),
		titleBefore: asString(raw["titleBefore"], def.titleBefore),
		titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
		titleAfter: asString(raw["titleAfter"], def.titleAfter),
		leadParagraph: asString(raw["leadParagraph"], def.leadParagraph),
		bodyParagraph: asString(raw["bodyParagraph"], def.bodyParagraph)
	};
}
function parseContact(raw) {
	const def = DEFAULT_SITE_CONTENT.contact;
	return {
		formBadge: asString(raw["formBadge"], def.formBadge),
		formTitle: asString(raw["formTitle"], def.formTitle),
		formSubtitle: asString(raw["formSubtitle"], def.formSubtitle),
		formResponseNote: asString(raw["formResponseNote"], def.formResponseNote),
		formWaButton: asString(raw["formWaButton"], def.formWaButton),
		formEmailButton: asString(raw["formEmailButton"], def.formEmailButton),
		sectionIndex: asString(raw["sectionIndex"], def.sectionIndex),
		sectionLabel: asString(raw["sectionLabel"], def.sectionLabel),
		titleBefore: asString(raw["titleBefore"], def.titleBefore),
		titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
		titleAfter: asString(raw["titleAfter"], def.titleAfter)
	};
}
function parseHeaders(raw) {
	const def = DEFAULT_SITE_CONTENT.headers;
	return {
		servicesIndex: asString(raw["servicesIndex"], def.servicesIndex),
		servicesLabel: asString(raw["servicesLabel"], def.servicesLabel),
		servicesTitleBefore: asString(raw["servicesTitleBefore"], def.servicesTitleBefore),
		servicesTitleHighlight: asString(raw["servicesTitleHighlight"], def.servicesTitleHighlight),
		servicesTitleAfter: asString(raw["servicesTitleAfter"], def.servicesTitleAfter),
		serviceCtaLabel: asString(raw["serviceCtaLabel"], def.serviceCtaLabel),
		pricingIndex: asString(raw["pricingIndex"], def.pricingIndex),
		pricingLabel: asString(raw["pricingLabel"], def.pricingLabel),
		pricingTitleBefore: asString(raw["pricingTitleBefore"], def.pricingTitleBefore),
		pricingTitleHighlight: asString(raw["pricingTitleHighlight"], def.pricingTitleHighlight),
		pricingTitleAfter: asString(raw["pricingTitleAfter"], def.pricingTitleAfter),
		pricingPricePrefix: asString(raw["pricingPricePrefix"], def.pricingPricePrefix),
		pricingCtaLabel: asString(raw["pricingCtaLabel"], def.pricingCtaLabel),
		pricingFootnote: asString(raw["pricingFootnote"], def.pricingFootnote),
		worksIndex: asString(raw["worksIndex"], def.worksIndex),
		worksLabel: asString(raw["worksLabel"], def.worksLabel),
		worksTitleBefore: asString(raw["worksTitleBefore"], def.worksTitleBefore),
		worksTitleHighlight: asString(raw["worksTitleHighlight"], def.worksTitleHighlight),
		worksTitleAfter: asString(raw["worksTitleAfter"], def.worksTitleAfter),
		workVisitLabel: asString(raw["workVisitLabel"], def.workVisitLabel),
		processIndex: asString(raw["processIndex"], def.processIndex),
		processLabel: asString(raw["processLabel"], def.processLabel),
		processTitleBefore: asString(raw["processTitleBefore"], def.processTitleBefore),
		processTitleHighlight: asString(raw["processTitleHighlight"], def.processTitleHighlight),
		processTitleAfter: asString(raw["processTitleAfter"], def.processTitleAfter)
	};
}
async function fetchSiteContent() {
	const db = getDb();
	let hasSeededDocs = false;
	let brand = DEFAULT_SITE_CONTENT.brand;
	let hero = DEFAULT_SITE_CONTENT.hero;
	let about = DEFAULT_SITE_CONTENT.about;
	let contact = DEFAULT_SITE_CONTENT.contact;
	let headers = DEFAULT_SITE_CONTENT.headers;
	try {
		const snaps = await Promise.all(CMS_SETTING_IDS.map((id) => getDoc(doc(db, "site_settings", id))));
		for (const d of snaps) {
			if (!d.exists()) continue;
			hasSeededDocs = true;
			const data = d.data();
			if (d.id === "brand") brand = parseBrand(data);
			else if (d.id === "hero") hero = parseHero(data);
			else if (d.id === "about") about = parseAbout(data);
			else if (d.id === "contact") contact = parseContact(data);
			else if (d.id === "headers") headers = parseHeaders(data);
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, "site_settings");
	}
	let services = DEFAULT_SITE_CONTENT.services;
	try {
		const servicesSnap = await getDocs(query(collection(db, "services"), orderBy("order", "asc"), limit(30)));
		if (!servicesSnap.empty) {
			hasSeededDocs = true;
			services = servicesSnap.docs.map((d, idx) => {
				const raw = d.data();
				return {
					id: d.id,
					title: asString(raw["title"], ""),
					desc: asString(raw["desc"], ""),
					image: asString(raw["image"], ""),
					order: asNumber(raw["order"], idx)
				};
			});
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "services");
	}
	let packages = DEFAULT_SITE_CONTENT.packages;
	try {
		const packagesSnap = await getDocs(query(collection(db, "packages"), orderBy("order", "asc"), limit(20)));
		if (!packagesSnap.empty) {
			hasSeededDocs = true;
			packages = packagesSnap.docs.map((d, idx) => {
				const raw = d.data();
				return {
					id: d.id,
					name: asString(raw["name"], ""),
					price: asString(raw["price"], ""),
					domain: asString(raw["domain"], ""),
					admin: asBool(raw["admin"], false),
					summary: asString(raw["summary"], ""),
					features: asStringArray(raw["features"], []),
					note: asString(raw["note"], ""),
					featured: asBool(raw["featured"], false),
					order: asNumber(raw["order"], idx)
				};
			});
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "packages");
	}
	let works = DEFAULT_SITE_CONTENT.works;
	try {
		const worksSnap = await getDocs(query(collection(db, "works"), orderBy("order", "asc"), limit(50)));
		if (!worksSnap.empty) {
			hasSeededDocs = true;
			works = worksSnap.docs.map((d, idx) => {
				const raw = d.data();
				return {
					id: d.id,
					name: asString(raw["name"], ""),
					url: asString(raw["url"], ""),
					cat: asString(raw["cat"], ""),
					logo: asString(raw["logo"], ""),
					bg: asString(raw["bg"], ""),
					order: asNumber(raw["order"], idx)
				};
			});
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "works");
	}
	let processSteps = DEFAULT_SITE_CONTENT.processSteps;
	try {
		const processSnap = await getDocs(query(collection(db, "process_steps"), orderBy("order", "asc"), limit(20)));
		if (!processSnap.empty) {
			hasSeededDocs = true;
			processSteps = processSnap.docs.map((d, idx) => {
				const raw = d.data();
				return {
					id: d.id,
					title: asString(raw["title"], ""),
					desc: asString(raw["desc"], ""),
					order: asNumber(raw["order"], idx)
				};
			});
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "process_steps");
	}
	let demos = DEFAULT_SITE_CONTENT.demos;
	try {
		const demosSnap = await getDocs(query(collection(db, "demos"), where("published", "==", true), limit(50)));
		if (!demosSnap.empty) {
			hasSeededDocs = true;
			demos = demosSnap.docs.map((d, idx) => parseDemoDoc(d.id, d.data(), idx)).sort((a, b) => a.order - b.order);
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "demos");
	}
	return {
		content: {
			brand,
			hero,
			about,
			contact,
			headers,
			services,
			packages,
			works,
			processSteps,
			demos
		},
		hasSeededDocs
	};
}
function parseDemoDoc(id, raw, fallbackOrder) {
	return {
		id,
		title: asString(raw["title"], ""),
		category: asString(raw["category"], ""),
		desc: asString(raw["desc"], ""),
		url: asString(raw["url"], ""),
		thumbnail: asString(raw["thumbnail"], ""),
		featured: asBool(raw["featured"], false),
		published: asBool(raw["published"], true),
		order: asNumber(raw["order"], fallbackOrder)
	};
}
async function fetchAllDemosForAdmin() {
	try {
		const snap = await getDocs(query(collection(getDb(), "demos"), limit(50)));
		if (snap.empty) return DEFAULT_SITE_CONTENT.demos;
		return snap.docs.map((d, idx) => parseDemoDoc(d.id, d.data(), idx)).sort((a, b) => a.order - b.order);
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "demos");
	}
}
async function saveSiteSetting(settingId, data, uid) {
	const path = `site_settings/${settingId}`;
	try {
		await setDoc(doc(getDb(), "site_settings", settingId), {
			...data,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function saveServiceItem(item, uid) {
	const path = `services/${item.id}`;
	try {
		await setDoc(doc(getDb(), "services", item.id), {
			title: item.title.trim(),
			desc: item.desc.trim(),
			image: item.image.trim(),
			order: item.order,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function deleteServiceItem(id) {
	const path = `services/${id}`;
	try {
		await deleteDoc(doc(getDb(), "services", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function savePackageItem(item, uid) {
	const path = `packages/${item.id}`;
	try {
		await setDoc(doc(getDb(), "packages", item.id), {
			name: item.name.trim(),
			price: item.price.trim(),
			domain: item.domain.trim(),
			admin: item.admin,
			summary: item.summary.trim(),
			features: item.features.map((f) => f.trim()).filter(Boolean),
			note: item.note.trim(),
			featured: item.featured,
			order: item.order,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function deletePackageItem(id) {
	const path = `packages/${id}`;
	try {
		await deleteDoc(doc(getDb(), "packages", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
function getMissingDefaultPackages(existing) {
	const existingIds = new Set(existing.map((p) => p.id));
	const existingNames = new Set(existing.map((p) => p.name.trim().toUpperCase()));
	return DEFAULT_SITE_CONTENT.packages.filter((p) => !existingIds.has(p.id) && !existingNames.has(p.name.trim().toUpperCase()));
}
async function seedMissingDefaultPackages(existing, uid) {
	const missing = getMissingDefaultPackages(existing);
	if (missing.length === 0) return 0;
	const db = getDb();
	const startOrder = existing.length > 0 ? Math.max(...existing.map((p) => p.order)) + 1 : 0;
	try {
		const batch = writeBatch(db);
		const meta = {
			updatedAt: serverTimestamp(),
			updatedBy: uid
		};
		missing.forEach((pkg, idx) => {
			batch.set(doc(db, "packages", pkg.id), {
				name: pkg.name,
				price: pkg.price,
				domain: pkg.domain,
				admin: pkg.admin,
				summary: pkg.summary,
				features: pkg.features,
				note: pkg.note,
				featured: pkg.featured,
				order: startOrder + idx,
				...meta
			});
		});
		await batch.commit();
		return missing.length;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, "packages");
	}
}
async function saveWorkItem(item, uid) {
	const path = `works/${item.id}`;
	try {
		await setDoc(doc(getDb(), "works", item.id), {
			name: item.name.trim(),
			url: item.url.trim(),
			cat: item.cat.trim(),
			logo: item.logo.trim(),
			bg: item.bg.trim(),
			order: item.order,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function deleteWorkItem(id) {
	const path = `works/${id}`;
	try {
		await deleteDoc(doc(getDb(), "works", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function saveProcessStepItem(item, uid) {
	const path = `process_steps/${item.id}`;
	try {
		await setDoc(doc(getDb(), "process_steps", item.id), {
			title: item.title.trim(),
			desc: item.desc.trim(),
			order: item.order,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function deleteProcessStepItem(id) {
	const path = `process_steps/${id}`;
	try {
		await deleteDoc(doc(getDb(), "process_steps", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function saveDemoItem(item, uid) {
	const path = `demos/${item.id}`;
	try {
		await setDoc(doc(getDb(), "demos", item.id), {
			title: item.title.trim(),
			category: item.category.trim(),
			desc: item.desc.trim(),
			url: item.url.trim(),
			thumbnail: item.thumbnail.trim(),
			featured: item.featured,
			published: item.published,
			order: item.order,
			updatedAt: serverTimestamp(),
			updatedBy: uid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function deleteDemoItem(id) {
	const path = `demos/${id}`;
	try {
		await deleteDoc(doc(getDb(), "demos", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
function getMissingDefaultDemos(existing) {
	const existingIds = new Set(existing.map((d) => d.id));
	const existingUrls = new Set(existing.map((d) => normalizeDemoUrl(d.url)));
	return DEFAULT_SITE_CONTENT.demos.filter((d) => !existingIds.has(d.id) && !existingUrls.has(normalizeDemoUrl(d.url)));
}
async function seedMissingDefaultDemos(existing, uid) {
	const missing = getMissingDefaultDemos(existing);
	if (missing.length === 0) return 0;
	const db = getDb();
	const startOrder = existing.length > 0 ? Math.max(...existing.map((d) => d.order)) + 1 : 0;
	try {
		const batch = writeBatch(db);
		const meta = {
			updatedAt: serverTimestamp(),
			updatedBy: uid
		};
		missing.forEach((demo, idx) => {
			batch.set(doc(db, "demos", demo.id), {
				title: demo.title,
				category: demo.category,
				desc: demo.desc,
				url: demo.url,
				thumbnail: demo.thumbnail,
				featured: demo.featured,
				published: demo.published,
				order: startOrder + idx,
				...meta
			});
		});
		await batch.commit();
		return missing.length;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, "demos");
	}
}
async function seedAllDefaultsToFirestore(uid) {
	const db = getDb();
	try {
		const batch = writeBatch(db);
		const meta = {
			updatedAt: serverTimestamp(),
			updatedBy: uid
		};
		batch.set(doc(db, "site_settings", "brand"), {
			...DEFAULT_SITE_CONTENT.brand,
			...meta
		});
		batch.set(doc(db, "site_settings", "hero"), {
			...DEFAULT_SITE_CONTENT.hero,
			...meta
		});
		batch.set(doc(db, "site_settings", "about"), {
			...DEFAULT_SITE_CONTENT.about,
			...meta
		});
		batch.set(doc(db, "site_settings", "contact"), {
			...DEFAULT_SITE_CONTENT.contact,
			...meta
		});
		batch.set(doc(db, "site_settings", "headers"), {
			...DEFAULT_SITE_CONTENT.headers,
			...meta
		});
		for (const s of DEFAULT_SITE_CONTENT.services) batch.set(doc(db, "services", s.id), {
			title: s.title,
			desc: s.desc,
			image: s.image,
			order: s.order,
			...meta
		});
		for (const p of DEFAULT_SITE_CONTENT.packages) batch.set(doc(db, "packages", p.id), {
			name: p.name,
			price: p.price,
			domain: p.domain,
			admin: p.admin,
			summary: p.summary,
			features: p.features,
			note: p.note,
			featured: p.featured,
			order: p.order,
			...meta
		});
		for (const w of DEFAULT_SITE_CONTENT.works) batch.set(doc(db, "works", w.id), {
			name: w.name,
			url: w.url,
			cat: w.cat,
			logo: w.logo,
			bg: w.bg,
			order: w.order,
			...meta
		});
		for (const step of DEFAULT_SITE_CONTENT.processSteps) batch.set(doc(db, "process_steps", step.id), {
			title: step.title,
			desc: step.desc,
			order: step.order,
			...meta
		});
		for (const demo of DEFAULT_SITE_CONTENT.demos) batch.set(doc(db, "demos", demo.id), {
			title: demo.title,
			category: demo.category,
			desc: demo.desc,
			url: demo.url,
			thumbnail: demo.thumbnail,
			featured: demo.featured,
			published: demo.published,
			order: demo.order,
			...meta
		});
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, "seed_defaults");
	}
}
async function checkAdminAccess(user) {
	if (!user || !user.emailVerified) return {
		isAdmin: false,
		isOwner: false
	};
	if (user.email === "agosst7@gmail.com") return {
		isAdmin: true,
		isOwner: true
	};
	try {
		return {
			isAdmin: (await getDoc(doc(getDb(), "admins", user.uid))).exists(),
			isOwner: false
		};
	} catch {
		return {
			isAdmin: false,
			isOwner: false
		};
	}
}
async function listAdmins() {
	try {
		return (await getDocs(query(collection(getDb(), "admins"), limit(30)))).docs.map((d) => {
			const raw = d.data();
			return {
				uid: d.id,
				email: asString(raw["email"], ""),
				note: asString(raw["note"], "")
			};
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "admins");
	}
}
async function addAdminRecord(uid, email, note, creatorUid) {
	const path = `admins/${uid}`;
	try {
		await setDoc(doc(getDb(), "admins", uid), {
			uid: uid.trim(),
			email: email.trim(),
			note: note.trim(),
			createdAt: serverTimestamp(),
			createdBy: creatorUid
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function removeAdminRecord(uid) {
	const path = `admins/${uid}`;
	try {
		await deleteDoc(doc(getDb(), "admins", uid));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
var SiteContentContext = (0, import_react.createContext)({
	content: DEFAULT_SITE_CONTENT,
	isLoaded: false,
	hasSeededDocs: false,
	refresh: async () => {}
});
function SiteContentProvider({ children }) {
	const [content, setContent] = (0, import_react.useState)(DEFAULT_SITE_CONTENT);
	const [isLoaded, setIsLoaded] = (0, import_react.useState)(false);
	const [hasSeededDocs, setHasSeededDocs] = (0, import_react.useState)(false);
	const refresh = (0, import_react.useCallback)(async () => {
		try {
			const result = await fetchSiteContent();
			setContent(result.content);
			setHasSeededDocs(result.hasSeededDocs);
		} catch {} finally {
			setIsLoaded(true);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		testConnection();
		refresh();
	}, [refresh]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteContentContext.Provider, {
		value: {
			content,
			isLoaded,
			hasSeededDocs,
			refresh
		},
		children
	});
}
function useSiteContent() {
	return (0, import_react.useContext)(SiteContentContext);
}
//#endregion
export { validateWork as $, getMissingDefaultPackages as A, saveSiteSetting as B, deleteProcessStepItem as C, fetchAutoScreenshotUrl as D, fetchAllDemosForAdmin as E, removeAdminRecord as F, slugifyId as G, seedAllDefaultsToFirestore as H, saveDemoItem as I, validateDemo as J, useSiteContent as K, savePackageItem as L, isSafeHttpUrl as M, isSafeImageUrl as N, getFirebaseAuth as O, listAdmins as P, validateService as Q, saveProcessStepItem as R, deletePackageItem as S, deleteWorkItem as T, seedMissingDefaultDemos as U, saveWorkItem as V, seedMissingDefaultPackages as W, validatePackage as X, validateHero as Y, validateProcessStep as Z, buildServiceWaUrl as _, ID_PATTERN as a, createGoogleProvider as b, PACKAGES as c, SiteContentProvider as d, WA_NUMBER as f, buildPackageWaUrl as g, buildDemoWaUrl as h, EMAIL_PATTERN as i, isSafeHexOrEmpty as j, getMissingDefaultDemos as k, PROCESS as l, buildAutoScreenshotUrl as m, DEMOS as n, NAV as o, addAdminRecord as p, validateBrand as q, EMAIL as r, NAV_KEY_BY_ROUTE as s, CMS_LIMITS as t, SERVICES as u, buildWaUrl as v, deleteServiceItem as w, deleteDemoItem as x, checkAdminAccess as y, saveServiceItem as z };
