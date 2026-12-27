import {
  CONTACT_MESSAGE,
  DEMOS,
  EMAIL,
  NAV,
  PACKAGES,
  PROCESS,
  SERVICES,
  WA_DISPLAY,
  WA_NUMBER,
  WORKS,
} from "./site-data";

export const CMS_SETTING_IDS = ["brand", "hero", "about", "contact", "headers"] as const;
export type CmsSettingId = (typeof CMS_SETTING_IDS)[number];

export const CMS_LIMITS = {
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
  orderMax: 1000,
} as const;

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const WA_NUMBER_PATTERN = /^[0-9]{8,20}$/;
export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const SAFE_IMAGE_PATTERN = /^$|^\/[^/].*$|^https?:\/\/.*$/;
export const SAFE_HTTP_PATTERN = /^https?:\/\/.*$/;
export const HEX_OR_EMPTY_PATTERN = /^$|^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isSafeImageUrl(val: string): boolean {
  return val.length <= CMS_LIMITS.url && SAFE_IMAGE_PATTERN.test(val);
}

export function isSafeHttpUrl(val: string): boolean {
  return val.length >= 8 && val.length <= CMS_LIMITS.url && SAFE_HTTP_PATTERN.test(val);
}

export function isSafeHexOrEmpty(val: string): boolean {
  return val.length <= CMS_LIMITS.hexColor && HEX_OR_EMPTY_PATTERN.test(val);
}

export function slugifyId(input: string, prefix = "item"): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return cleaned.length > 0 ? cleaned : `${prefix}-${Date.now()}`;
}

export function normalizeDemoUrl(url: string): string {
  return url.trim().toLowerCase().replace(/\/+$/, "");
}

export interface NavLabels {
  home: string;
  layanan: string;
  paketWebsite: string;
  karya: string;
  demo: string;
  proses: string;
  tentang: string;
  kontak: string;
}

export interface BrandSettings {
  brandTop: string;
  brandAccent: string;
  tagline: string;
  headerCtaLabel: string;
  footerDesc: string;
  footerCopyright: string;
  footerNote: string;
  waNumber: string;
  waDisplay: string;
  email: string;
  contactMessage: string;
  navLabels: NavLabels;
}

export interface HeroSettings {
  badge: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  desc: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  image: string;
  imageAlt: string;
  cardEyebrow: string;
  cardTagline: string;
  pillars: string[];
}

export interface AboutSettings {
  sectionIndex: string;
  sectionLabel: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  leadParagraph: string;
  bodyParagraph: string;
}

export interface ContactSettings {
  formBadge: string;
  formTitle: string;
  formSubtitle: string;
  formResponseNote: string;
  formWaButton: string;
  formEmailButton: string;
  sectionIndex: string;
  sectionLabel: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
}

export interface HeadersSettings {
  servicesIndex: string;
  servicesLabel: string;
  servicesTitleBefore: string;
  servicesTitleHighlight: string;
  servicesTitleAfter: string;
  serviceCtaLabel: string;
  pricingIndex: string;
  pricingLabel: string;
  pricingTitleBefore: string;
  pricingTitleHighlight: string;
  pricingTitleAfter: string;
  pricingPricePrefix: string;
  pricingCtaLabel: string;
  pricingFootnote: string;
  worksIndex: string;
  worksLabel: string;
  worksTitleBefore: string;
  worksTitleHighlight: string;
  worksTitleAfter: string;
  workVisitLabel: string;
  processIndex: string;
  processLabel: string;
  processTitleBefore: string;
  processTitleHighlight: string;
  processTitleAfter: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  order: number;
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  domain: string;
  admin: boolean;
  summary: string;
  features: string[];
  note: string;
  featured: boolean;
  order: number;
}

export interface WorkItem {
  id: string;
  name: string;
  url: string;
  cat: string;
  logo: string;
  bg: string;
  order: number;
}

export interface ProcessStepItem {
  id: string;
  title: string;
  desc: string;
  order: number;
}

export interface DemoItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  url: string;
  thumbnail: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  note: string;
}

export interface SiteContent {
  brand: BrandSettings;
  hero: HeroSettings;
  about: AboutSettings;
  contact: ContactSettings;
  headers: HeadersSettings;
  services: ServiceItem[];
  packages: PackageItem[];
  works: WorkItem[];
  processSteps: ProcessStepItem[];
  demos: DemoItem[];
}

export const NAV_KEY_BY_ROUTE: Record<(typeof NAV)[number]["to"], keyof NavLabels> = {
  "/": "home",
  "/layanan": "layanan",
  "/paket-website": "paketWebsite",
  "/karya": "karya",
  "/demo": "demo",
  "/proses": "proses",
  "/tentang": "tentang",
  "/kontak": "kontak",
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    brandTop: "VEKTORA",
    brandAccent: "digital",
    tagline: "your branding solutions",
    headerCtaLabel: "Diskusikan Proyek",
    footerDesc:
      "Identitas visual, desain profesional, dan solusi website untuk UMKM, founder, dan bisnis yang sedang bertumbuh.",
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
      kontak: "Kontak",
    },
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
    pillars: ["Brand Identity", "Visual Design", "Website", "Digital Solutions"],
  },
  about: {
    sectionIndex: "05",
    sectionLabel: "Tentang",
    titleBefore: "Setiap bisnis memiliki cerita dan",
    titleHighlight: "karakter",
    titleAfter: "yang berbeda.",
    leadParagraph:
      "Kami percaya bahwa identitas visual dan kehadiran digital yang tepat dapat membantu sebuah bisnis tampil lebih profesional dan membangun kepercayaan. Vektora Digital hadir untuk membantu bisnis menerjemahkan ide, karakter, dan tujuan mereka menjadi solusi kreatif yang relevan.",
    bodyParagraph:
      "Dari sebuah logo hingga website profesional, setiap proyek kami kerjakan dengan pendekatan yang terarah, detail, dan berorientasi pada kebutuhan bisnis.",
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
    titleAfter: "",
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
    pricingFootnote:
      "BASIC tanpa dashboard admin dan memakai domain .vercel.app · STARTER, PRO, PREMIUM, dan CUSTOM memakai domain .com.",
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
    processTitleAfter: "",
  },
  services: SERVICES.map((s, i) => ({
    id: slugifyId(s.title, `layanan-${i + 1}`),
    title: s.title,
    desc: s.desc,
    image: s.image,
    order: i,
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
    order: i,
  })),
  works: WORKS.map((w, i) => ({
    id: slugifyId(w.name, `karya-${i + 1}`),
    name: w.name,
    url: w.url,
    cat: w.cat,
    logo: w.logo ?? "",
    bg: w.bg ?? "",
    order: i,
  })),
  processSteps: PROCESS.map((step, i) => ({
    id: slugifyId(step.title, `proses-${i + 1}`),
    title: step.title,
    desc: step.desc,
    order: i,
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
    order: i,
  })),
};

export function buildWaUrl(waNumber: string, message: string): string {
  const safeNum = WA_NUMBER_PATTERN.test(waNumber) ? waNumber : WA_NUMBER;
  return `https://wa.me/${safeNum}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWaUrl(waNumber: string, serviceTitle: string): string {
  return buildWaUrl(
    waNumber,
    `Halo Vektora Digital, saya tertarik untuk berkonsultasi mengenai layanan ${serviceTitle}. Bisa saya mendapatkan informasi lebih lanjut?`,
  );
}

export function buildPackageWaUrl(waNumber: string, pkg: { name: string; price: string }): string {
  return buildWaUrl(
    waNumber,
    `Halo Vektora Digital, saya tertarik dengan Paket Website ${pkg.name} (mulai ${pkg.price}). Bisa saya mendapatkan informasi lebih lanjut?`,
  );
}

export function buildDemoWaUrl(waNumber: string, demoTitle: string): string {
  return buildWaUrl(
    waNumber,
    `Halo Vektora Digital, saya tertarik membuat website serupa dengan demo "${demoTitle}". Bisa saya mendapatkan informasi lebih lanjut?`,
  );
}

const MICROLINK_SCREENSHOT_BASE = "https://api.microlink.io/";

export function buildAutoScreenshotUrl(targetUrl: string): string {
  const clean = targetUrl.trim();
  if (!isSafeHttpUrl(clean)) return "";
  const params = new URLSearchParams({
    url: clean,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    "viewport.width": "1280",
    "viewport.height": "800",
    "viewport.deviceScaleFactor": "1",
  });
  return `${MICROLINK_SCREENSHOT_BASE}?${params.toString()}`;
}

export async function fetchAutoScreenshotUrl(targetUrl: string): Promise<string> {
  const clean = targetUrl.trim();
  if (!isSafeHttpUrl(clean)) {
    throw new Error("Isi URL demo yang valid (diawali https:// atau http://) terlebih dahulu.");
  }
  const params = new URLSearchParams({
    url: clean,
    screenshot: "true",
    meta: "false",
    "viewport.width": "1280",
    "viewport.height": "800",
    "viewport.deviceScaleFactor": "1",
  });
  const res = await fetch(`${MICROLINK_SCREENSHOT_BASE}?${params.toString()}`, {
    method: "GET",
    referrerPolicy: "no-referrer",
  });
  if (res.status === 429) {
    throw new Error("Batas pengambilan screenshot otomatis sementara penuh. Coba lagi sebentar.");
  }
  if (!res.ok) {
    throw new Error("Gagal mengambil screenshot dari layanan otomatis.");
  }
  const payload = (await res.json()) as {
    status?: unknown;
    data?: { screenshot?: { url?: unknown } };
  };
  const shotUrl = payload.data?.screenshot?.url;
  if (
    payload.status !== "success" ||
    typeof shotUrl !== "string" ||
    !isSafeHttpUrl(shotUrl) ||
    !isSafeImageUrl(shotUrl)
  ) {
    throw new Error("Screenshot tidak tersedia untuk URL tersebut.");
  }
  return shotUrl;
}

export function validateBrand(data: BrandSettings): string | null {
  if (!data.brandTop.trim() || data.brandTop.length > CMS_LIMITS.brandTop) {
    return "Nama brand utama wajib diisi (maks 40 karakter).";
  }
  if (!data.brandAccent.trim() || data.brandAccent.length > CMS_LIMITS.brandAccent) {
    return "Sub-nama brand wajib diisi (maks 40 karakter).";
  }
  if (!data.tagline.trim() || data.tagline.length > CMS_LIMITS.tagline) {
    return "Tagline wajib diisi (maks 80 karakter).";
  }
  if (!data.headerCtaLabel.trim() || data.headerCtaLabel.length > CMS_LIMITS.headerCtaLabel) {
    return "Label tombol header wajib diisi (maks 50 karakter).";
  }
  if (!WA_NUMBER_PATTERN.test(data.waNumber.trim())) {
    return "Nomor WhatsApp harus berupa angka 8–20 digit (contoh: 6285643672009).";
  }
  if (!data.waDisplay.trim() || data.waDisplay.length > CMS_LIMITS.waDisplay) {
    return "Tampilan nomor WhatsApp wajib diisi (maks 30 karakter).";
  }
  if (!EMAIL_PATTERN.test(data.email.trim()) || data.email.length > CMS_LIMITS.email) {
    return "Format email tidak valid.";
  }
  if (!data.contactMessage.trim() || data.contactMessage.length > CMS_LIMITS.contactMessage) {
    return "Pesan WhatsApp default wajib diisi (maks 500 karakter).";
  }
  if (!data.footerCopyright.trim() || data.footerCopyright.length > CMS_LIMITS.footerCopyright) {
    return "Teks copyright wajib diisi (maks 100 karakter).";
  }
  for (const val of Object.values(data.navLabels)) {
    if (!val.trim() || val.length > CMS_LIMITS.navLabel) {
      return "Semua label navigasi wajib diisi (maks 40 karakter).";
    }
  }
  return null;
}

export function validateHero(data: HeroSettings): string | null {
  if (!data.primaryCtaLabel.trim() || data.primaryCtaLabel.length > CMS_LIMITS.ctaLabel) {
    return "Label tombol utama wajib diisi (maks 60 karakter).";
  }
  if (!data.secondaryCtaLabel.trim() || data.secondaryCtaLabel.length > CMS_LIMITS.ctaLabel) {
    return "Label tombol kedua wajib diisi (maks 60 karakter).";
  }
  if (!isSafeImageUrl(data.image.trim())) {
    return "URL gambar hero harus diawali / (path lokal) atau https:// / http://.";
  }
  if (data.pillars.length > CMS_LIMITS.pillarMax) {
    return `Maksimal ${CMS_LIMITS.pillarMax} poin layanan singkat di hero.`;
  }
  if (data.pillars.some((p) => !p.trim() || p.length > CMS_LIMITS.pillarItem)) {
    return "Setiap poin hero harus diisi (maks 80 karakter).";
  }
  return null;
}

export function validateService(item: ServiceItem): string | null {
  if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) {
    return "ID layanan tidak valid.";
  }
  if (!item.title.trim() || item.title.length > CMS_LIMITS.serviceTitle) {
    return "Judul layanan wajib diisi (maks 120 karakter).";
  }
  if (!item.desc.trim() || item.desc.length > CMS_LIMITS.descLong) {
    return "Deskripsi layanan wajib diisi (maks 600 karakter).";
  }
  if (!isSafeImageUrl(item.image.trim())) {
    return "URL gambar layanan harus kosong, path lokal (/images/...), atau https:// / http://.";
  }
  if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) {
    return "Urutan harus antara 0 sampai 1000.";
  }
  return null;
}

export function validatePackage(item: PackageItem): string | null {
  if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) {
    return "ID paket tidak valid.";
  }
  if (!item.name.trim() || item.name.length > CMS_LIMITS.pkgName) {
    return "Nama paket wajib diisi (maks 60 karakter).";
  }
  if (!item.price.trim() || item.price.length > CMS_LIMITS.pkgPrice) {
    return "Harga paket wajib diisi (maks 60 karakter).";
  }
  if (!item.domain.trim() || item.domain.length > CMS_LIMITS.pkgDomain) {
    return "Domain paket wajib diisi (maks 60 karakter).";
  }
  if (item.summary.length > CMS_LIMITS.pkgSummary) {
    return "Ringkasan maksimal 300 karakter.";
  }
  if (item.features.length > CMS_LIMITS.pkgFeaturesMax) {
    return `Maksimal ${CMS_LIMITS.pkgFeaturesMax} fitur per paket.`;
  }
  if (item.features.some((f) => !f.trim() || f.length > CMS_LIMITS.pkgFeatureItem)) {
    return "Setiap fitur tidak boleh kosong (maks 160 karakter).";
  }
  if (item.note.length > CMS_LIMITS.pkgNote) {
    return "Catatan maksimal 300 karakter.";
  }
  if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) {
    return "Urutan harus antara 0 sampai 1000.";
  }
  return null;
}

export function validateWork(item: WorkItem): string | null {
  if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) {
    return "ID karya tidak valid.";
  }
  if (!item.name.trim() || item.name.length > CMS_LIMITS.workName) {
    return "Nama brand/karya wajib diisi (maks 120 karakter).";
  }
  if (!isSafeHttpUrl(item.url.trim())) {
    return "URL website karya harus diawali https:// atau http://.";
  }
  if (!item.cat.trim() || item.cat.length > CMS_LIMITS.workCat) {
    return "Kategori karya wajib diisi (maks 100 karakter).";
  }
  if (!isSafeImageUrl(item.logo.trim())) {
    return "URL logo harus kosong, path lokal (/images/...), atau https:// / http://.";
  }
  if (!isSafeHexOrEmpty(item.bg.trim())) {
    return "Warna latar logo harus format hex (#ffffff) atau dikosongkan.";
  }
  if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) {
    return "Urutan harus antara 0 sampai 1000.";
  }
  return null;
}

export function validateProcessStep(item: ProcessStepItem): string | null {
  if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) {
    return "ID langkah proses tidak valid.";
  }
  if (!item.title.trim() || item.title.length > CMS_LIMITS.processTitle) {
    return "Judul tahap wajib diisi (maks 120 karakter).";
  }
  if (!item.desc.trim() || item.desc.length > CMS_LIMITS.descLong) {
    return "Deskripsi tahap wajib diisi (maks 600 karakter).";
  }
  if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) {
    return "Urutan harus antara 0 sampai 1000.";
  }
  return null;
}

export function validateDemo(item: DemoItem): string | null {
  if (!ID_PATTERN.test(item.id) || item.id.length > CMS_LIMITS.id) {
    return "Slug/ID demo hanya boleh berisi huruf, angka, tanda hubung (-), atau garis bawah (_).";
  }
  if (!item.title.trim() || item.title.length > CMS_LIMITS.demoTitle) {
    return "Judul demo wajib diisi (maks 120 karakter).";
  }
  if (!item.category.trim() || item.category.length > CMS_LIMITS.demoCategory) {
    return "Kategori demo wajib diisi (maks 80 karakter).";
  }
  if (item.desc.length > CMS_LIMITS.demoDesc) {
    return "Deskripsi demo maksimal 400 karakter.";
  }
  if (!isSafeHttpUrl(item.url.trim())) {
    return "URL demo harus diawali https:// atau http://.";
  }
  if (!isSafeImageUrl(item.thumbnail.trim())) {
    return "URL thumbnail harus kosong, path lokal (/images/...), atau https:// / http://.";
  }
  if (!Number.isFinite(item.order) || item.order < 0 || item.order > CMS_LIMITS.orderMax) {
    return "Urutan harus antara 0 sampai 1000.";
  }
  return null;
}
