export const WA_NUMBER = "6285643672009";
export const WA_DISPLAY = "085643672009";
export const EMAIL = "agosst7@gmail.com";
export const CONTACT_MESSAGE =
  "Halo Vektora Digital, saya tertarik untuk berdiskusi mengenai kebutuhan desain atau website untuk bisnis saya. Bisa saya mendapatkan informasi lebih lanjut?";

export const waLink = (message: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const CONTACT_WA = waLink(CONTACT_MESSAGE);

export const serviceWa = (title: string) =>
  waLink(`Halo Vektora Digital, saya tertarik untuk berkonsultasi mengenai layanan ${title}. Bisa saya mendapatkan informasi lebih lanjut?`);

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/layanan", label: "Layanan" },
  { to: "/paket-website", label: "Paket Website" },
  { to: "/karya", label: "Karya" },
  { to: "/demo", label: "Demo" },
  { to: "/proses", label: "Proses" },
  { to: "/tentang", label: "Tentang" },
  { to: "/kontak", label: "Kontak" },
] as const;

export const SERVICES = [
  {
    title: "Brand Identity & Logo Design",
    desc: "Logo, palet warna, tipografi, dan panduan visual yang membuat brand mudah dikenali dan konsisten di setiap titik.",
    // GANTI GAMBAR: taruh file di folder public/images/layanan/ lalu isi path-nya (rekomendasi rasio 7:5, ±1400×1000 px)
    image: "/images/layanan/brand-identity.jpg" as string,
  },
  {
    title: "Social Media & Campaign Design",
    desc: "Desain konten dan materi kampanye yang rapi, selaras dengan karakter brand, dan siap tampil di media sosial.",
    // GANTI GAMBAR: taruh file di folder public/images/layanan/ lalu isi path-nya (rekomendasi rasio 7:5, ±1400×1000 px)
    image: "/images/layanan/social-media.jpg" as string,
  },
  {
    title: "Business Branding Kit",
    desc: "Katalog, company profile, dan kartu nama yang menghadirkan kesan profesional saat brand bertemu calon pelanggan.",
    // GANTI GAMBAR: taruh file di folder public/images/layanan/ lalu isi path-nya (rekomendasi rasio 7:5, ±1400×1000 px)
    image: "/images/layanan/branding-kit.jpg" as string,
  },
  {
    title: "Website & Landing Page",
    desc: "Website responsif dan landing page yang jelas, cepat, dan dirancang untuk mengarahkan pengunjung mengambil tindakan.",
    // GANTI GAMBAR: taruh file di folder public/images/layanan/ lalu isi path-nya (rekomendasi rasio 7:5, ±1400×1000 px)
    image: "/images/layanan/website.jpg" as string,
  },
  {
    title: "E-Commerce & Digital Solutions",
    desc: "Solusi digital untuk membantu bisnis berjualan dan melayani pelanggan secara online dengan lebih tertata.",
    // GANTI GAMBAR: taruh file di folder public/images/layanan/ lalu isi path-nya (rekomendasi rasio 7:5, ±1400×1000 px)
    image: "/images/layanan/e-commerce.jpg" as string,
  },
];

export type Pkg = {
  name: string;
  price: string;
  domain: string;
  admin: boolean;
  summary: string;
  features: string[];
  note?: string;
  featured?: boolean;
};

export const PACKAGES: Pkg[] = [
  {
    name: "BASIC",
    price: "Rp300.000",
    domain: ".vercel.app",
    admin: false,
    summary: "Landing page ringkas untuk mulai hadir secara online.",
    features: ["1 Landing Page", "5 Section", "Domain .vercel.app", "Hosting 1 Tahun", "Tombol WA", "Basic SEO"],
    note: "Cocok buat langkah awal bisnis, jadi 2–3 hari aja!",
  },
  {
    name: "STARTER",
    price: "Rp699.000",
    domain: ".com",
    admin: false,
    summary: "Landing page dengan domain .com milik sendiri.",
    features: ["1 Landing Page", "5 Section", "Domain .com", "Hosting 1 Tahun", "SSL Gratis", "Tombol WA", "Basic SEO"],
    note: "Cocok buat langkah awal bisnis, jadi 2–3 hari aja!",
    featured: true,
  },
  {
    name: "PRO",
    price: "Rp900.000",
    domain: ".com",
    admin: true,
    summary: "Website multi-halaman yang bisa dikelola sendiri.",
    features: ["Hingga 7 Halaman", "Dashboard Admin", "Domain .com", "Company Profile", "Galeri", "Integrasi WA & Google Maps", "SEO Dasar"],
    note: "Konten dan pesanan lebih gampang dikelola sendiri.",
  },
  {
    name: "PREMIUM",
    price: "Rp1.500.000",
    domain: ".com",
    admin: true,
    summary: "Website lengkap dengan desain premium.",
    features: ["Hingga 10 Halaman", "Desain premium", "Domain .com", "Dashboard admin lengkap", "Gratis maintenance awal"],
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
      "Konsultasi & pendampingan proyek",
    ],
    note: "Punya kebutuhan khusus? Kita rancang bersama dari nol.",
  },
];

export const packageWa = (p: Pkg) =>
  waLink(
    `Halo Vektora Digital, saya tertarik dengan Paket Website ${p.name} (mulai ${p.price}). Bisa saya mendapatkan informasi lebih lanjut?`,
  );

// Logo: taruh file di public/images/karya/ lalu isi path-nya. bg = warna latar kotak logo (samakan dengan warna tepi logo).
export type Work = { name: string; url: string; cat: string; logo?: string; bg?: string };

export const WORKS: Work[] = [
  { name: "Inclowd Apparel", url: "http://gawekaos.my.id/", cat: "Apparel & Custom Clothing", logo: "/images/karya/inclowd-apparel.jpg", bg: "#fefefe" },
  { name: "Jasa Cleaning Jogja", url: "http://jasacleaningjogja.my.id/", cat: "Cleaning Service", logo: "/images/karya/jasa-cleaning-jogja.jpg", bg: "#ffffff" },
  { name: "Jumain Coffee", url: "http://jumaincoffee.netlify.app/", cat: "Food & Beverage", logo: "/images/karya/jumain-coffee.jpg", bg: "#020200" },
  { name: "Sneakers Wash", url: "http://sneakerswash.netlify.app/", cat: "Sneaker Care", logo: "/images/karya/sneakers-wash.jpg", bg: "#ffffff" },
  { name: "Risol Aleyda", url: "http://risol-aleyda.vercel.app/", cat: "Food Business", logo: "/images/karya/risol-aleyda.jpg", bg: "#bc5532" },
  { name: "Papatwin Grup", url: "https://www.instagram.com/rotibakar_papatwin/", cat: "Food & Beverage" },
  { name: "Merahputih Transport & Tour", url: "https://merahputihtour.vercel.app", cat: "Transport & Tour", logo: "/images/karya/merahputih-transport-tour.jpg", bg: "#fdfdfd" },
  { name: "Tulada Institute", url: "https://tuladainstitute.com", cat: "Training & Institute", logo: "/images/karya/tulada-institute.jpg", bg: "#d30000" },
  { name: "Kedainya Ros", url: "https://www.instagram.com/kedainyaros", cat: "Food & Beverage", logo: "/images/karya/kedainya-ros.jpg", bg: "#ffffff" },
];

export const PROCESS = [
  { title: "Discovery & Brief", desc: "Memahami bisnis, audiens, tujuan, dan kebutuhan proyek secara menyeluruh." },
  { title: "Creative Direction", desc: "Menentukan arah visual, nada komunikasi, dan konsep yang paling relevan." },
  { title: "Design & Development", desc: "Mewujudkan konsep menjadi desain dan website yang rapi serta fungsional." },
  { title: "Review & Refinement", desc: "Meninjau hasil bersama dan menyempurnakan detail sesuai masukan." },
  { title: "Final Delivery", desc: "Menyerahkan file final atau meluncurkan website, siap digunakan." },
];

export type Demo = {
  id: string;
  title: string;
  category: string;
  desc: string;
  url: string;
  thumbnail?: string;
  featured?: boolean;
  published: boolean;
};

export const DEMOS: Demo[] = [
  {
    id: "ruang-rasa-cafe",
    title: "Ruang Rasa Cafe",
    category: "Food & Beverage",
    desc: "Demo website kafe modern dengan tampilan menu, suasana tempat, dan tombol pemesanan.",
    url: "https://ruangrasacafe.vercel.app",
    featured: true,
    published: true,
  },
  {
    id: "demo-web-kaos",
    title: "Demo Web Kaos",
    category: "Apparel & Fashion",
    desc: "Demo website brand kaos & konveksi custom dengan katalog produk yang rapi dan responsif.",
    url: "https://demo-webkaos.vercel.app",
    published: true,
  },
  {
    id: "demo-web-kue",
    title: "Demo Web Kue",
    category: "Bakery & Cake",
    desc: "Demo website toko kue dengan galeri produk menggugah selera dan alur pesan cepat via WhatsApp.",
    url: "https://demo-webkue.vercel.app",
    published: true,
  },
  {
    id: "sora-dental",
    title: "Sora Dental",
    category: "Klinik & Kesehatan",
    desc: "Demo website klinik gigi profesional lengkap dengan daftar layanan perawatan dan reservasi.",
    url: "https://sora-dental.vercel.app",
    published: true,
  },
];
