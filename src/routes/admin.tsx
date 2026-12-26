import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import {
  Briefcase,
  Database,
  ExternalLink,
  GitBranch,
  Globe,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  MonitorPlay,
  Package,
  Shield,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createGoogleProvider, getFirebaseAuth } from "@/lib/firebase";
import { checkAdminAccess, seedAllDefaultsToFirestore } from "@/lib/cms-client";
import { useSiteContent } from "@/components/site/SiteContentProvider";
import {
  AboutAndContactEditor,
  AdminUsersManager,
  BrandEditor,
  HeroEditor,
  SectionHeaderEditorCard,
} from "@/components/admin/AdminSettingsEditors";
import {
  DemosEditor,
  PackagesEditor,
  ProcessEditor,
  ServicesEditor,
  WorksEditor,
} from "@/components/admin/AdminCollectionEditors";
import { AdminCard } from "@/components/admin/AdminPrimitives";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel Admin — Vektora Digital" },
      { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
      { name: "googlebot", content: "noindex, nofollow, noarchive, nosnippet" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: AdminPage,
});

type TabId =
  | "overview"
  | "brand"
  | "hero"
  | "services"
  | "packages"
  | "works"
  | "demos"
  | "process"
  | "about-contact"
  | "admins";

const BASE_TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
  { id: "brand", label: "Brand & Navigasi", icon: Globe },
  { id: "hero", label: "Hero", icon: Sparkles },
  { id: "services", label: "Layanan", icon: Briefcase },
  { id: "packages", label: "Paket Website", icon: Package },
  { id: "works", label: "Karya", icon: ExternalLink },
  { id: "demos", label: "Demo Website", icon: MonitorPlay },
  { id: "process", label: "Proses", icon: GitBranch },
  { id: "about-contact", label: "Tentang & Kontak", icon: MessageSquare },
];

function AdminPage() {
  const { content, hasSeededDocs, refresh } = useSiteContent();
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [access, setAccess] = useState<{ isAdmin: boolean; isOwner: boolean }>({
    isAdmin: false,
    isOwner: false,
  });
  const [signingIn, setSigningIn] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (current) => {
      setUser(current);
      if (current) {
        const res = await checkAdminAccess(current);
        setAccess(res);
      } else {
        setAccess({ isAdmin: false, isOwner: false });
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const handleLogin = async () => {
    setSigningIn(true);
    try {
      const auth = getFirebaseAuth();
      await signInWithPopup(auth, createGoogleProvider());
    } catch (e) {
      toast.error("Gagal masuk dengan Google. Silakan coba lagi.");
      console.error(e);
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(getFirebaseAuth());
      toast.success("Berhasil keluar.");
    } catch (e) {
      console.error(e);
    }
  };

  const handleSeedDefaults = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      await seedAllDefaultsToFirestore(user.uid);
      await refresh();
      toast.success("Seluruh konten default berhasil disalin ke database.");
    } catch (e) {
      toast.error("Gagal menyimpan konten default ke database.");
      console.error(e);
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-5">
        <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
          <Loader2 className="size-5 animate-spin text-primary" /> Memeriksa sesi admin...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-[0_18px_48px_rgba(20,35,65,0.08)]">
          <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <Shield className="size-6" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground">
            Panel Admin
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Masuk dengan akun Google terdaftar untuk mengedit seluruh konten website{" "}
            <strong className="text-foreground">Vektora Digital</strong>.
          </p>
          <button
            type="button"
            disabled={signingIn}
            onClick={handleLogin}
            className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1948bf] disabled:opacity-60"
          >
            {signingIn && <Loader2 className="size-4 animate-spin" />}
            {signingIn ? "Membuka Login Google..." : "Masuk dengan Google"}
          </button>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            Halaman ini disembunyikan dari mesin pencari.{" "}
            <Link to="/" className="font-semibold text-primary hover:underline">
              Kembali ke Website
            </Link>
          </p>
        </div>
      </div>
    );
  }

  if (!access.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-[0_18px_48px_rgba(20,35,65,0.08)]">
          <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <ShieldAlert className="size-6" />
          </div>
          <h1 className="mt-5 text-xl font-extrabold tracking-tight text-foreground">
            Akses Ditolak
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Akun <strong className="text-foreground">{user.email}</strong> tidak memiliki izin
            untuk mengelola konten website ini.
          </p>
          <div className="mt-4 rounded-lg border border-border bg-slate-50 p-3 text-xs">
            <p className="text-muted-foreground">Firebase UID Anda:</p>
            <p className="mt-1 break-all font-mono text-foreground">{user.uid}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1948bf]"
            >
              <LogOut className="size-4" /> Ganti Akun
            </button>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
            >
              Ke Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs = access.isOwner
    ? [...BASE_TABS, { id: "admins" as TabId, label: "Kelola Admin", icon: Users }]
    : BASE_TABS;

  const currentTabLabel = tabs.find((t) => t.id === activeTab)?.label ?? "Ringkasan";

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu navigasi admin"
            className="rounded-lg border border-border p-2 lg:hidden"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#172b57] text-xs font-extrabold text-white">
              VD
            </span>
            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-tight">Panel Admin</p>
              <p className="text-[11px] text-muted-foreground">No-Index · Terproteksi</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ExternalLink className="size-3.5" />
            <span className="hidden sm:inline">Lihat Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-border bg-white p-4 lg:block">
          <nav aria-label="Menu admin" className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? "bg-blue-50 font-semibold text-primary"
                      : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-xl border border-border bg-slate-50 p-3.5 text-xs">
            <p className="font-semibold text-foreground">Login Sebagai</p>
            <p className="mt-1 truncate text-muted-foreground">{user.email}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
              <Shield className="size-3" /> {access.isOwner ? "Owner Utama" : "Admin Terdaftar"}
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-30 bg-black/30 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
            <nav
              aria-label="Menu admin mobile"
              className="h-full w-72 max-w-[85vw] overflow-y-auto border-r border-border bg-white p-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium ${
                        active ? "bg-blue-50 font-semibold text-primary" : "text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-4 shrink-0" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 md:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow text-primary">Editor Konten Website</p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
                {currentTabLabel}
              </h1>
            </div>
          </div>

          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                  { label: "Total Layanan", value: content.services.length, tab: "services" as TabId },
                  { label: "Paket Website", value: content.packages.length, tab: "packages" as TabId },
                  { label: "Portofolio Karya", value: content.works.length, tab: "works" as TabId },
                  { label: "Demo Website", value: content.demos.length, tab: "demos" as TabId },
                  { label: "Tahap Proses", value: content.processSteps.length, tab: "process" as TabId },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className="rounded-xl border border-border bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                  >
                    <p className="text-xs font-semibold text-muted-foreground">{stat.label}</p>
                    <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-primary">Edit sekarang →</p>
                  </button>
                ))}
              </div>

              <AdminCard
                title="Status Database Konten"
                description={
                  hasSeededDocs
                    ? "Konten sudah tersimpan di Firestore. Setiap perubahan dari panel ini langsung tampil live di website."
                    : "Database masih kosong sehingga website saat ini menampilkan konten default bawaan. Anda dapat langsung mengedit bagian mana saja atau menyalin semua konten default ke database."
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl ${
                        hasSeededDocs
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-primary"
                      }`}
                    >
                      <Database className="size-5" />
                    </span>
                    <div>
                      <p className="font-bold">
                        {hasSeededDocs ? "Tersinkronisasi dengan Firestore" : "Menggunakan Konten Bawaan"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Klik tombol di samping jika ingin menginisialisasi atau mereset semua data ke konten awal.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={handleSeedDefaults}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#172b57] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a73] disabled:opacity-60"
                  >
                    {seeding && <Loader2 className="size-4 animate-spin" />}
                    {hasSeededDocs ? "Reset ke Default Awal" : "Salin Konten Default ke Database"}
                  </button>
                </div>
              </AdminCard>

              <AdminCard
                title="Pintasan Editor Komponen"
                description="Pilih bagian website yang ingin Anda ubah."
              >
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {BASE_TABS.filter((t) => t.id !== "overview").map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className="flex items-center gap-3 rounded-lg border border-border bg-slate-50/70 p-4 text-left text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-blue-50/60 hover:text-primary"
                      >
                        <Icon className="size-4 shrink-0 text-primary" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </AdminCard>
            </div>
          )}

          {activeTab === "brand" && (
            <BrandEditor initial={content.brand} uid={user.uid} onSaved={refresh} />
          )}

          {activeTab === "hero" && (
            <HeroEditor initial={content.hero} uid={user.uid} onSaved={refresh} />
          )}

          {activeTab === "services" && (
            <div className="space-y-6">
              <SectionHeaderEditorCard
                section="services"
                headers={content.headers}
                uid={user.uid}
                onSaved={refresh}
              />
              <ServicesEditor items={content.services} uid={user.uid} onSaved={refresh} />
            </div>
          )}

          {activeTab === "packages" && (
            <div className="space-y-6">
              <SectionHeaderEditorCard
                section="pricing"
                headers={content.headers}
                uid={user.uid}
                onSaved={refresh}
              />
              <PackagesEditor items={content.packages} uid={user.uid} onSaved={refresh} />
            </div>
          )}

          {activeTab === "works" && (
            <div className="space-y-6">
              <SectionHeaderEditorCard
                section="works"
                headers={content.headers}
                uid={user.uid}
                onSaved={refresh}
              />
              <WorksEditor items={content.works} uid={user.uid} onSaved={refresh} />
            </div>
          )}

          {activeTab === "demos" && <DemosEditor uid={user.uid} onSaved={refresh} />}

          {activeTab === "process" && (
            <div className="space-y-6">
              <SectionHeaderEditorCard
                section="process"
                headers={content.headers}
                uid={user.uid}
                onSaved={refresh}
              />
              <ProcessEditor items={content.processSteps} uid={user.uid} onSaved={refresh} />
            </div>
          )}

          {activeTab === "about-contact" && (
            <AboutAndContactEditor
              initialAbout={content.about}
              initialContact={content.contact}
              uid={user.uid}
              onSaved={refresh}
            />
          )}

          {activeTab === "admins" && access.isOwner && (
            <AdminUsersManager ownerUid={user.uid} ownerEmail={user.email ?? ""} />
          )}
        </main>
      </div>
    </div>
  );
}
