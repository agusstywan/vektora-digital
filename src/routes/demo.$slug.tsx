import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useSiteContent } from "@/components/site/SiteContentProvider";
import { buildDemoWaUrl, isSafeHttpUrl } from "@/lib/cms-schema";
import { buildBreadcrumbJsonLd, seo } from "@/lib/seo";
import { DEMOS } from "@/lib/site-data";

export const Route = createFileRoute("/demo/$slug")({
  head: ({ params }) => {
    const known = DEMOS.find((d) => d.id === params.slug);
    const title = known
      ? `Live Preview ${known.title} — Vektora Digital`
      : "Live Preview Demo — Vektora Digital";
    const desc =
      known?.desc ||
      "Pratinjau interaktif demo website buatan Vektora Digital dalam mode desktop, tablet, dan mobile.";
    return seo(title, desc, {
      path: `/demo/${encodeURIComponent(params.slug)}`,
      jsonLd: buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Demo", path: "/demo" },
        { name: known?.title ?? params.slug, path: `/demo/${encodeURIComponent(params.slug)}` },
      ]),
    });
  },
  component: DemoViewerPage,
});

type DeviceMode = "desktop" | "tablet" | "mobile";

const DEVICE_WIDTH: Record<DeviceMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

function DemoViewerPage() {
  const { slug } = Route.useParams();
  const { content, isLoaded } = useSiteContent();
  const [device, setDevice] = useState<DeviceMode>("desktop");
  const [reloadKey, setReloadKey] = useState(0);

  const demo = content.demos.find((d) => d.id === slug && d.published);
  const safeHref = demo && isSafeHttpUrl(demo.url) ? demo.url : "";

  if (!demo || !safeHref) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-5">
        <div className="max-w-md rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
            {isLoaded ? "Demo tidak ditemukan" : "Memuat preview..."}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Demo yang Anda cari tidak tersedia atau sedang disembunyikan.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/demo"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1948bf]"
            >
              <ArrowLeft className="size-4" /> Kembali ke Galeri Demo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-900">
      {/* Studio Preview Toolbar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#111827] px-3 text-white md:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/demo"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/15"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            <span className="hidden sm:inline">Semua Demo</span>
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold leading-tight">{demo.title}</h1>
            <p className="hidden truncate text-[11px] text-white/55 sm:block">{demo.category}</p>
          </div>
        </div>

        {/* Device Viewport Switcher */}
        <div
          className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1 md:flex"
          role="group"
          aria-label="Pilih ukuran layar"
        >
          {(
            [
              { id: "desktop", label: "Desktop", icon: Monitor },
              { id: "tablet", label: "Tablet", icon: Tablet },
              { id: "mobile", label: "Mobile", icon: Smartphone },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setDevice(id)}
              title={label}
              aria-pressed={device === id}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                device === id
                  ? "bg-primary text-white"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="size-3.5" aria-hidden />
              <span className="hidden lg:inline">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="Muat ulang preview"
            title="Muat ulang"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <RotateCw className="size-3.5" aria-hidden />
          </button>
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/15"
          >
            <span className="hidden sm:inline">Buka Situs</span>
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
          <a
            href={buildDemoWaUrl(content.brand.waNumber, demo.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1948bf]"
          >
            <MessageCircle className="size-3.5" aria-hidden />
            <span className="hidden sm:inline">Pesan Serupa</span>
          </a>
        </div>
      </header>

      {/* Sandboxed Live Preview Frame */}
      <div className="flex flex-1 flex-col items-center justify-center overflow-auto bg-[#0f172a] p-0 md:p-3">
        <div
          className={`h-full w-full overflow-hidden bg-white shadow-2xl transition-all duration-300 ${
            device === "desktop" ? "" : "rounded-xl border border-white/15"
          }`}
          style={{ maxWidth: DEVICE_WIDTH[device] }}
        >
          <iframe
            key={`${demo.id}-${reloadKey}`}
            src={safeHref}
            title={`Live Preview ${demo.title}`}
            className="h-full w-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            loading="eager"
          />
        </div>
        <p className="mt-2 hidden text-[11px] text-white/50 md:block">
          Tampilan tidak muncul?{" "}
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-300 underline hover:text-blue-200"
          >
            Buka langsung di tab baru
          </a>
        </p>
      </div>
    </div>
  );
}
