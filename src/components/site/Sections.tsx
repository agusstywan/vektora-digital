import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Minus,
  Mail,
  MessageCircle,
  Sparkles,
  Image as ImageIcon,
  Zap,
} from "lucide-react";
import { CtaButton } from "./Layout";
import { useSiteContent } from "./SiteContentProvider";
import {
  buildPackageWaUrl,
  buildServiceWaUrl,
  buildWaUrl,
  isSafeHexOrEmpty,
  isSafeHttpUrl,
  isSafeImageUrl,
  type PackageItem,
} from "@/lib/cms-schema";

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8";

function HighlightTitle({
  before,
  highlight,
  after,
  highlightClass = "not-italic text-primary",
}: {
  before: string;
  highlight: string;
  after: string;
  highlightClass?: string;
}) {
  return (
    <>
      {before}
      {highlight ? (
        <>
          {" "}
          <em className={highlightClass}>{highlight}</em>
        </>
      ) : null}
      {after ? <> {after}</> : null}
    </>
  );
}

function SectionHead({
  index,
  label,
  title,
  as = "h2",
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <div className="grid gap-4 border-t border-border pt-6 md:grid-cols-12 md:gap-8">
      <p className="eyebrow text-muted-foreground md:col-span-3">
        <span className="text-primary">{index}</span> — {label}
      </p>
      <H className="display text-3xl md:col-span-9 md:text-5xl">{title}</H>
    </div>
  );
}

export function Hero() {
  const { content } = useSiteContent();
  const { hero, brand } = content;
  const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
  const heroImg = isSafeImageUrl(hero.image) ? hero.image : "";

  return (
    <section className="overflow-hidden bg-[linear-gradient(180deg,#f7f9fd_0%,#ffffff_80%)]">
      <div
        className={`${wrap} grid items-center gap-12 pb-16 pt-14 md:grid-cols-2 md:gap-10 md:pb-24 md:pt-20`}
      >
        <div className="relative z-10">
          {hero.badge && (
            <p className="eyebrow rise inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-primary shadow-sm">
              <span className="size-2 rounded-full bg-primary" /> {hero.badge}
            </p>
          )}
          <h1 className="display rise mt-7 max-w-[12ch] text-[clamp(2.8rem,6.3vw,5.7rem)] [animation-delay:80ms]">
            <HighlightTitle
              before={hero.titleBefore}
              highlight={hero.titleHighlight}
              after={hero.titleAfter}
            />
          </h1>
          <div className="rise mt-7 max-w-xl [animation-delay:160ms]">
            <p className="text-base leading-8 text-muted-foreground md:text-lg">{hero.desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href={contactWa}>{hero.primaryCtaLabel}</CtaButton>
              <Link
                to="/karya"
                className="group inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold transition-all hover:border-primary hover:text-primary"
              >
                {hero.secondaryCtaLabel}{" "}
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
          {hero.pillars.length > 0 && (
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5 text-xs font-semibold text-muted-foreground sm:text-sm">
              {hero.pillars.map((t, i) => (
                <p key={`${t}-${i}`}>
                  <span className="mr-2 text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </p>
              ))}
            </div>
          )}
        </div>
        <div className="relative mx-auto w-full max-w-[590px] md:pl-3">
          <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-[linear-gradient(160deg,#eaf0ff_0%,#ffffff_75%)] p-2 shadow-[0_28px_80px_rgba(28,55,110,0.15)]">
            <div className="px-3 pb-28 pt-6">
              {heroImg ? (
                <img
                  src={heroImg}
                  alt={hero.imageAlt}
                  className="h-auto w-full drop-shadow-[0_18px_28px_rgba(23,43,87,0.22)]"
                />
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-200 text-primary">
                  <ImageIcon className="size-8" />
                  <span className="text-xs font-semibold">Gambar Hero belum diatur</span>
                </div>
              )}
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur">
              <div>
                <p className="eyebrow text-primary">{hero.cardEyebrow}</p>
                <p className="mt-1 text-sm font-semibold text-[#172033]">{hero.cardTagline}</p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-white">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { services, headers, brand } = content;

  return (
    <section className={`${wrap} py-16 md:py-24`}>
      <SectionHead
        as={asPage ? "h1" : "h2"}
        index={headers.servicesIndex}
        label={headers.servicesLabel}
        title={
          <HighlightTitle
            before={headers.servicesTitleBefore}
            highlight={headers.servicesTitleHighlight}
            after={headers.servicesTitleAfter}
          />
        }
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const safeImg = isSafeImageUrl(s.image) ? s.image : "";
          return (
            <article
              key={s.id}
              className="group relative flex flex-col rounded-xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(26,55,110,0.08)] md:p-7"
            >
              <div className="-mx-1 -mt-1 mb-6 aspect-[7/5] overflow-hidden rounded-lg border border-border bg-blue-50/60">
                {safeImg ? (
                  <img
                    src={safeImg}
                    alt={s.title}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                ) : (
                  <div
                    data-image-slot
                    className="flex size-full flex-col items-center justify-center gap-2 border-2 border-dashed border-blue-200 p-4 text-center text-primary"
                  >
                    <ImageIcon className="size-6" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Posisi gambar {i + 1}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Rasio 7:5 · ±1400×1000 px
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-primary">
                  <Sparkles className="size-5" />
                </span>
                <span className="text-sm font-semibold text-blue-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{s.desc}</p>
              <div className="mt-auto pt-6">
                <a
                  href={buildServiceWaUrl(brand.waNumber, s.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1948bf] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                >
                  <MessageCircle className="size-4" aria-hidden /> {headers.serviceCtaLabel}{" "}
                  <span className="sr-only">
                    tentang {s.title} via WhatsApp (membuka tab baru)
                  </span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const ROWS: { label: string; get: (p: PackageItem) => React.ReactNode }[] = [
  { label: "Domain", get: (p) => p.domain },
  {
    label: "Dashboard admin",
    get: (p) =>
      p.admin ? (
        <Check className="size-4 text-primary" aria-label="Ya" />
      ) : (
        <Minus className="size-4 text-muted-foreground" aria-label="Tidak" />
      ),
  },
];

export function Pricing({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { packages, headers, brand } = content;

  return (
    <section className="bg-[#f5f7fb] py-16 md:py-24">
      <div className={wrap}>
        <SectionHead
          as={asPage ? "h1" : "h2"}
          index={headers.pricingIndex}
          label={headers.pricingLabel}
          title={
            <HighlightTitle
              before={headers.pricingTitleBefore}
              highlight={headers.pricingTitleHighlight}
              after={headers.pricingTitleAfter}
            />
          }
        />
        <div className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {packages.map((p, i) => (
            <article
              key={p.id}
              className={`relative flex flex-col rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                p.featured
                  ? "border-primary bg-[#172b57] text-white shadow-[0_18px_45px_rgba(36,87,214,0.18)]"
                  : "border-border bg-white text-foreground shadow-[0_4px_16px_rgba(20,35,65,0.035)]"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-extrabold tracking-[0.14em]">{p.name}</h3>
                <span
                  className={`text-xs font-semibold ${
                    p.featured ? "text-blue-200" : "text-blue-400"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p
                className={`mt-7 text-[10px] font-bold uppercase tracking-[0.18em] ${
                  p.featured ? "text-white/50" : "text-muted-foreground"
                }`}
              >
                {headers.pricingPricePrefix}
              </p>
              <p className="mt-1 whitespace-nowrap text-[1.65rem] font-extrabold tracking-tight">
                {p.price}
              </p>
              <p
                className={`mt-3 min-h-[3.5rem] text-xs leading-6 ${
                  p.featured ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                {p.summary}
              </p>
              <dl
                className={`mt-5 border-y py-3 text-xs ${
                  p.featured ? "border-white/15" : "border-border"
                }`}
              >
                {ROWS.map((r) => (
                  <div key={r.label} className="flex items-center justify-between py-1.5">
                    <dt className={p.featured ? "text-white/60" : "text-muted-foreground"}>
                      {r.label}
                    </dt>
                    <dd className="font-semibold">{r.get(p)}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 space-y-2.5 text-xs leading-5">
                {p.features.map((f, fi) => (
                  <li key={`${f}-${fi}`} className="flex gap-2.5">
                    <Check
                      className={`mt-0.5 size-3.5 shrink-0 ${
                        p.featured ? "text-blue-300" : "text-primary"
                      }`}
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
              {p.note && (
                <p
                  className={`mt-5 text-sm font-medium italic leading-6 ${
                    p.featured ? "text-blue-200" : "text-primary"
                  }`}
                >
                  “{p.note}”
                </p>
              )}
              <div className="mt-auto pt-7">
                <a
                  href={buildPackageWaUrl(brand.waNumber, p)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex w-full items-center justify-between rounded-lg px-4 py-3 text-xs font-bold transition-colors ${
                    p.featured
                      ? "bg-white text-primary hover:bg-blue-50"
                      : "bg-primary text-white hover:bg-[#1948bf]"
                  }`}
                >
                  {headers.pricingCtaLabel} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        {headers.pricingFootnote && (
          <p className="mt-6 text-xs leading-6 text-muted-foreground">{headers.pricingFootnote}</p>
        )}
      </div>
    </section>
  );
}

export function Works({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { works, headers } = content;

  return (
    <section className={`${wrap} py-16 md:py-24`}>
      <SectionHead
        as={asPage ? "h1" : "h2"}
        index={headers.worksIndex}
        label={headers.worksLabel}
        title={
          <HighlightTitle
            before={headers.worksTitleBefore}
            highlight={headers.worksTitleHighlight}
            after={headers.worksTitleAfter}
          />
        }
      />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((w, i) => {
          const safeHref = isSafeHttpUrl(w.url) ? w.url : "#";
          const safeLogo = isSafeImageUrl(w.logo) ? w.logo : "";
          const safeBg = w.bg && isSafeHexOrEmpty(w.bg) ? w.bg : "#ffffff";

          return (
            <li key={w.id}>
              <a
                href={safeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(26,55,110,0.09)]"
              >
                {safeLogo ? (
                  <div
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden"
                    style={{ backgroundColor: safeBg }}
                  >
                    <img
                      src={safeLogo}
                      alt={`Logo ${w.name}`}
                      loading="lazy"
                      className="size-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-3 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm">
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                ) : (
                  <div
                    className={`relative flex aspect-[4/3] items-end overflow-hidden p-6 ${
                      i % 3 === 1
                        ? "bg-[#172b57] text-white"
                        : i % 3 === 2
                          ? "bg-[#eaf0ff] text-[#172033]"
                          : "bg-[#f1f4f9] text-[#172033]"
                    }`}
                  >
                    <div
                      className="absolute inset-0 opacity-50"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 80% 15%, rgba(36,87,214,.18), transparent 40%), linear-gradient(135deg, transparent 55%, rgba(36,87,214,.08))",
                      }}
                    />
                    <span className="absolute right-5 top-4 text-xs font-bold text-primary/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative display max-w-[10ch] text-[clamp(1.8rem,3.5vw,2.8rem)] transition-transform duration-500 group-hover:-translate-y-1">
                      {w.name}
                    </span>
                    <ArrowUpRight
                      className="absolute bottom-6 right-6 size-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <h3 className="font-bold">{w.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{w.cat}</p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {headers.workVisitLabel} <span className="sr-only">(membuka tab baru)</span>
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Process({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { processSteps, headers } = content;
  const H = asPage ? "h1" : "h2";

  return (
    <section className="bg-[#172b57] py-16 text-white md:py-24">
      <div className={wrap}>
        <div className="grid gap-4 border-t border-white/20 pt-6 md:grid-cols-12 md:gap-8">
          <p className="eyebrow text-white/55 md:col-span-3">
            <span className="text-blue-300">{headers.processIndex}</span> — {headers.processLabel}
          </p>
          <H className="display text-3xl md:col-span-9 md:text-5xl">
            <HighlightTitle
              before={headers.processTitleBefore}
              highlight={headers.processTitleHighlight}
              after={headers.processTitleAfter}
              highlightClass="not-italic text-blue-300"
            />
          </H>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <li
              key={s.id}
              className="rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.1] md:min-h-[250px]"
            >
              <span className="text-4xl font-extrabold tracking-tight text-blue-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-9 text-base font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/60">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { about } = content;

  return (
    <section className={`${wrap} py-16 md:py-24`}>
      <SectionHead
        as={asPage ? "h1" : "h2"}
        index={about.sectionIndex}
        label={about.sectionLabel}
        title={
          <HighlightTitle
            before={about.titleBefore}
            highlight={about.titleHighlight}
            after={about.titleAfter}
          />
        }
      />
      <div className="mt-10 grid gap-7 md:grid-cols-12">
        <p className="text-lg leading-8 md:col-span-5 md:col-start-4">{about.leadParagraph}</p>
        <p className="leading-8 text-muted-foreground md:col-span-4">{about.bodyParagraph}</p>
      </div>
    </section>
  );
}

const field =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function ProjectForm() {
  const { content } = useSiteContent();
  const { services, brand, contact } = content;
  const needs = [...services.map((s) => s.title), "Paket Website", "Lainnya"];

  const [f, setF] = useState({
    nama: "",
    bisnis: "",
    email: "",
    wa: "",
    kebutuhan: "",
    budget: "",
    pesan: "",
  });
  const [err, setErr] = useState("");
  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setF((v) => ({ ...v, [k]: e.target.value }));

  const buildMessage = () =>
    [
      `Halo ${brand.brandTop} ${brand.brandAccent}, saya ingin memulai proyek.`,
      "",
      `Nama: ${f.nama}`,
      `Nama Bisnis: ${f.bisnis || "-"}`,
      `Email: ${f.email || "-"}`,
      `WhatsApp: ${f.wa || "-"}`,
      `Kebutuhan: ${f.kebutuhan}`,
      `Budget: ${f.budget || "-"}`,
      `Pesan: ${f.pesan || "-"}`,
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
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(
      `Proyek baru: ${f.kebutuhan} — ${f.nama}`,
    )}&body=${encodeURIComponent(buildMessage())}`;
  };

  return (
    <section id="form-proyek" className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-[760px] px-5 md:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
            {contact.formBadge}
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
            {contact.formTitle}
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">{contact.formSubtitle}</p>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          noValidate
          className="mt-10 rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_rgba(26,55,110,0.06)] md:p-7"
        >
          <div className="grid gap-3.5 sm:grid-cols-2">
            <input
              className={field}
              placeholder="Nama Lengkap"
              aria-label="Nama Lengkap"
              autoComplete="name"
              value={f.nama}
              onChange={set("nama")}
              required
            />
            <input
              className={field}
              placeholder="Nama Bisnis"
              aria-label="Nama Bisnis"
              autoComplete="organization"
              value={f.bisnis}
              onChange={set("bisnis")}
            />
            <input
              className={field}
              type="email"
              placeholder="Email"
              aria-label="Email"
              autoComplete="email"
              value={f.email}
              onChange={set("email")}
            />
            <input
              className={field}
              type="tel"
              placeholder="Nomor WhatsApp"
              aria-label="Nomor WhatsApp"
              autoComplete="tel"
              value={f.wa}
              onChange={set("wa")}
            />
          </div>
          <select
            className={`${field} mt-3.5`}
            aria-label="Pilih Kebutuhan"
            value={f.kebutuhan}
            onChange={set("kebutuhan")}
            required
          >
            <option value="">Pilih Kebutuhan</option>
            {needs.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <input
            className={`${field} mt-3.5`}
            placeholder="Budget (contoh: 300K)"
            aria-label="Budget"
            value={f.budget}
            onChange={set("budget")}
          />
          <textarea
            className={`${field} mt-3.5 min-h-[104px] resize-y`}
            placeholder="Pesan tambahan..."
            aria-label="Pesan tambahan"
            value={f.pesan}
            onChange={set("pesan")}
          />
          {err && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {err}
            </p>
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={sendWa}
              data-action="wa"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb957] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/50 focus-visible:ring-offset-2"
            >
              <MessageCircle className="size-4" aria-hidden /> {contact.formWaButton}
            </button>
            <button
              type="button"
              onClick={sendEmail}
              data-action="email"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2"
            >
              <Mail className="size-4" aria-hidden /> {contact.formEmailButton}
            </button>
          </div>
          {contact.formResponseNote && (
            <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
              <Zap className="size-3" aria-hidden /> {contact.formResponseNote}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export function Contact({ asPage = false }: { asPage?: boolean }) {
  const { content } = useSiteContent();
  const { contact, brand } = content;
  const contactWa = buildWaUrl(brand.waNumber, brand.contactMessage);
  const H = asPage ? "h1" : "h2";

  return (
    <>
      <ProjectForm />
      <section className="bg-[#111827] py-16 text-white md:py-24">
        <div className={wrap}>
          <p className="eyebrow text-white/50">
            <span className="text-blue-300">{contact.sectionIndex}</span> — {contact.sectionLabel}
          </p>
          <H className="display mt-7 max-w-[16ch] text-[clamp(2.5rem,6vw,5.2rem)]">
            <HighlightTitle
              before={contact.titleBefore}
              highlight={contact.titleHighlight}
              after={contact.titleAfter}
              highlightClass="not-italic text-blue-300"
            />
          </H>
          <div className="mt-11 grid gap-3 md:grid-cols-2">
            <a
              href={contactWa}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:border-blue-300/50 hover:bg-white/[0.1] md:p-8"
            >
              <span className="flex items-center gap-4">
                <MessageCircle className="size-5 text-blue-300" aria-hidden />
                <span>
                  <span className="eyebrow block text-white/45">WhatsApp</span>
                  <span className="mt-1 block text-xl font-semibold md:text-2xl">
                    {brand.waDisplay}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="size-5 text-blue-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:border-blue-300/50 hover:bg-white/[0.1] md:p-8"
            >
              <span className="flex min-w-0 items-center gap-4">
                <Mail className="size-5 shrink-0 text-blue-300" aria-hidden />
                <span className="min-w-0">
                  <span className="eyebrow block text-white/45">Email</span>
                  <span className="mt-1 block truncate text-lg font-semibold md:text-2xl">
                    {brand.email}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 text-blue-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
