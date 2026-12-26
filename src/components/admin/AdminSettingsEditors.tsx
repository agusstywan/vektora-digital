import { useEffect, useState } from "react";
import { Plus, Trash2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import {
  CMS_LIMITS,
  ID_PATTERN,
  EMAIL_PATTERN,
  validateBrand,
  validateHero,
  type AboutSettings,
  type AdminUserRecord,
  type BrandSettings,
  type ContactSettings,
  type HeadersSettings,
  type HeroSettings,
} from "@/lib/cms-schema";
import { addAdminRecord, listAdmins, removeAdminRecord, saveSiteSetting } from "@/lib/cms-client";
import { AdminCard, Field, formatNowTime, ImagePreview, inputCls, SaveBar } from "./AdminPrimitives";

export function BrandEditor({
  initial,
  uid,
  onSaved,
}: {
  initial: BrandSettings;
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<BrandSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const setNav = (k: keyof BrandSettings["navLabels"], value: string) => {
    setForm((prev) => ({ ...prev, navLabels: { ...prev.navLabels, [k]: value } }));
  };

  const handleSave = async () => {
    const vErr = validateBrand(form);
    if (vErr) {
      setErr(vErr);
      toast.error(vErr);
      return;
    }
    setErr(null);
    setSaving(true);
    try {
      await saveSiteSetting("brand", form, uid);
      await onSaved();
      setSavedAt(formatNowTime());
      toast.success("Pengaturan Brand & Navigasi tersimpan.");
    } catch (e) {
      const msg = "Gagal menyimpan pengaturan brand. Pastikan akses admin valid.";
      setErr(msg);
      toast.error(msg);
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="Identitas Brand & Header"
        description="Tampil di logo pojok kiri atas, tombol aksi utama, dan footer website."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Nama Brand Utama">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.brandTop}
              value={form.brandTop}
              onChange={(e) => setForm({ ...form, brandTop: e.target.value })}
            />
          </Field>
          <Field label="Sub-nama (Biru)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.brandAccent}
              value={form.brandAccent}
              onChange={(e) => setForm({ ...form, brandAccent: e.target.value })}
            />
          </Field>
          <Field label="Tagline">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.tagline}
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </Field>
          <Field label="Label Tombol Header">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.headerCtaLabel}
              value={form.headerCtaLabel}
              onChange={(e) => setForm({ ...form, headerCtaLabel: e.target.value })}
            />
          </Field>
        </div>
      </AdminCard>

      <AdminCard
        title="Label Menu Navigasi"
        description="Ubah nama tampilan menu navigasi pada Header & Footer (7 rute halaman tetap)."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ["home", "Rute /"],
              ["layanan", "Rute /layanan"],
              ["paketWebsite", "Rute /paket-website"],
              ["karya", "Rute /karya"],
              ["demo", "Rute /demo"],
              ["proses", "Rute /proses"],
              ["tentang", "Rute /tentang"],
              ["kontak", "Rute /kontak"],
            ] as const
          ).map(([key, routeHint]) => (
            <Field key={key} label={routeHint}>
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.navLabel}
                value={form.navLabels[key]}
                onChange={(e) => setNav(key, e.target.value)}
              />
            </Field>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Kontak Publik (WhatsApp & Email) & Footer"
        description="Nomor WhatsApp dan email yang digunakan pada semua tombol konsultasi dan form proyek."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Nomor WhatsApp (Kode Negara)" hint="Angka saja, contoh: 6285643672009">
            <input
              className={inputCls}
              maxLength={20}
              value={form.waNumber}
              onChange={(e) => setForm({ ...form, waNumber: e.target.value.replace(/\D/g, "") })}
            />
          </Field>
          <Field label="Tampilan Nomor WhatsApp" hint="Contoh: 085643672009">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.waDisplay}
              value={form.waDisplay}
              onChange={(e) => setForm({ ...form, waDisplay: e.target.value })}
            />
          </Field>
          <Field label="Email Bisnis">
            <input
              className={inputCls}
              type="email"
              maxLength={CMS_LIMITS.email}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>
        </div>

        <div className="mt-4 grid gap-4">
          <Field label="Pesan Default WhatsApp">
            <textarea
              className={`${inputCls} min-h-[84px]`}
              maxLength={CMS_LIMITS.contactMessage}
              value={form.contactMessage}
              onChange={(e) => setForm({ ...form, contactMessage: e.target.value })}
            />
          </Field>
          <Field label="Deskripsi Footer">
            <textarea
              className={`${inputCls} min-h-[76px]`}
              maxLength={CMS_LIMITS.footerDesc}
              value={form.footerDesc}
              onChange={(e) => setForm({ ...form, footerDesc: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama Pemilik Copyright" hint="Ditampilkan setelah © Tahun">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.footerCopyright}
                value={form.footerCopyright}
                onChange={(e) => setForm({ ...form, footerCopyright: e.target.value })}
              />
            </Field>
            <Field label="Catatan Kanan Footer">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.footerNote}
                value={form.footerNote}
                onChange={(e) => setForm({ ...form, footerNote: e.target.value })}
              />
            </Field>
          </div>
        </div>

        <SaveBar saving={saving} savedAt={savedAt} error={err} onSave={handleSave} />
      </AdminCard>
    </div>
  );
}

export function HeroEditor({
  initial,
  uid,
  onSaved,
}: {
  initial: HeroSettings;
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<HeroSettings>(initial);
  const [newPillar, setNewPillar] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const addPillar = () => {
    const val = newPillar.trim();
    if (!val || form.pillars.length >= CMS_LIMITS.pillarMax) return;
    setForm({ ...form, pillars: [...form.pillars, val.slice(0, CMS_LIMITS.pillarItem)] });
    setNewPillar("");
  };

  const handleSave = async () => {
    const vErr = validateHero(form);
    if (vErr) {
      setErr(vErr);
      toast.error(vErr);
      return;
    }
    setErr(null);
    setSaving(true);
    try {
      await saveSiteSetting("hero", form, uid);
      await onSaved();
      setSavedAt(formatNowTime());
      toast.success("Konten Hero berhasil disimpan.");
    } catch (e) {
      const msg = "Gagal menyimpan bagian Hero.";
      setErr(msg);
      toast.error(msg);
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminCard
      title="Banner Hero (Halaman Utama)"
      description="Ubah headline, deskripsi, tombol CTA, gambar utama, kartu visual, dan poin layanan singkat."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <Field label="Badge Atas">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.badge}
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Judul (Bagian Awal)">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.titleShort}
                value={form.titleBefore}
                onChange={(e) => setForm({ ...form, titleBefore: e.target.value })}
              />
            </Field>
            <Field label="Judul (Sorotan Biru)">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.titleHighlight}
                value={form.titleHighlight}
                onChange={(e) => setForm({ ...form, titleHighlight: e.target.value })}
              />
            </Field>
            <Field label="Judul (Bagian Akhir)">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.titleShort}
                value={form.titleAfter}
                onChange={(e) => setForm({ ...form, titleAfter: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Deskripsi Utama">
            <textarea
              className={`${inputCls} min-h-[96px]`}
              maxLength={CMS_LIMITS.descShort}
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Tombol Utama (WhatsApp)">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.ctaLabel}
                value={form.primaryCtaLabel}
                onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
              />
            </Field>
            <Field label="Tombol Kedua (ke /karya)">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.ctaLabel}
                value={form.secondaryCtaLabel}
                onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Teks Atas Kartu Hero">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.cardEyebrow}
                value={form.cardEyebrow}
                onChange={(e) => setForm({ ...form, cardEyebrow: e.target.value })}
              />
            </Field>
            <Field label="Tagline Kartu Hero">
              <input
                className={inputCls}
                maxLength={CMS_LIMITS.cardTagline}
                value={form.cardTagline}
                onChange={(e) => setForm({ ...form, cardTagline: e.target.value })}
              />
            </Field>
          </div>

          <div className="rounded-lg border border-border bg-slate-50 p-4">
            <p className="text-xs font-semibold text-foreground">
              Poin Singkat di Bawah Tombol ({form.pillars.length}/{CMS_LIMITS.pillarMax})
            </p>
            <div className="mt-3 space-y-2">
              {form.pillars.map((pillar, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    className={inputCls}
                    maxLength={CMS_LIMITS.pillarItem}
                    value={pillar}
                    onChange={(e) => {
                      const next = [...form.pillars];
                      next[i] = e.target.value;
                      setForm({ ...form, pillars: next });
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Hapus poin"
                    onClick={() =>
                      setForm({ ...form, pillars: form.pillars.filter((_, idx) => idx !== i) })
                    }
                    className="rounded-lg border border-border bg-white p-2.5 text-muted-foreground hover:border-red-200 hover:text-red-600"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
            {form.pillars.length < CMS_LIMITS.pillarMax && (
              <div className="mt-3 flex gap-2">
                <input
                  className={inputCls}
                  placeholder="Tambah poin baru..."
                  maxLength={CMS_LIMITS.pillarItem}
                  value={newPillar}
                  onChange={(e) => setNewPillar(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPillar();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addPillar}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-xs font-semibold hover:border-primary hover:text-primary"
                >
                  <Plus className="size-4" /> Tambah
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <ImagePreview src={form.image} alt={form.imageAlt} bg="#eaf0ff" aspect="aspect-[4/3]" contain />
          <Field
            label="URL Gambar Hero"
            hint="Gunakan path lokal (/images/hero/laptop-hp.webp) atau URL https://..."
          >
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.url}
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </Field>
          <Field label="Alt Text Gambar">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.imageAlt}
              value={form.imageAlt}
              onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <SaveBar saving={saving} savedAt={savedAt} error={err} onSave={handleSave} />
    </AdminCard>
  );
}

export function AboutAndContactEditor({
  initialAbout,
  initialContact,
  uid,
  onSaved,
}: {
  initialAbout: AboutSettings;
  initialContact: ContactSettings;
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [about, setAbout] = useState<AboutSettings>(initialAbout);
  const [contact, setContact] = useState<ContactSettings>(initialContact);
  const [savingAbout, setSavingAbout] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [aboutSavedAt, setAboutSavedAt] = useState<string | null>(null);
  const [contactSavedAt, setContactSavedAt] = useState<string | null>(null);

  useEffect(() => setAbout(initialAbout), [initialAbout]);
  useEffect(() => setContact(initialContact), [initialContact]);

  const saveAbout = async () => {
    setSavingAbout(true);
    try {
      await saveSiteSetting("about", about, uid);
      await onSaved();
      setAboutSavedAt(formatNowTime());
      toast.success("Bagian Tentang tersimpan.");
    } catch (e) {
      toast.error("Gagal menyimpan bagian Tentang.");
      console.error(e);
    } finally {
      setSavingAbout(false);
    }
  };

  const saveContact = async () => {
    setSavingContact(true);
    try {
      await saveSiteSetting("contact", contact, uid);
      await onSaved();
      setContactSavedAt(formatNowTime());
      toast.success("Bagian Kontak & Form Proyek tersimpan.");
    } catch (e) {
      toast.error("Gagal menyimpan bagian Kontak.");
      console.error(e);
    } finally {
      setSavingContact(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminCard title="Bagian Tentang" description="Profil dan cerita Vektora Digital.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Nomor Bagian">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.sectionIndex}
              value={about.sectionIndex}
              onChange={(e) => setAbout({ ...about, sectionIndex: e.target.value })}
            />
          </Field>
          <Field label="Label Bagian">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.sectionLabel}
              value={about.sectionLabel}
              onChange={(e) => setAbout({ ...about, sectionLabel: e.target.value })}
            />
          </Field>
          <Field label="Judul (Awal)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleLong}
              value={about.titleBefore}
              onChange={(e) => setAbout({ ...about, titleBefore: e.target.value })}
            />
          </Field>
          <Field label="Judul (Sorotan)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleHighlight}
              value={about.titleHighlight}
              onChange={(e) => setAbout({ ...about, titleHighlight: e.target.value })}
            />
          </Field>
          <Field label="Judul (Akhir)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleLong}
              value={about.titleAfter}
              onChange={(e) => setAbout({ ...about, titleAfter: e.target.value })}
            />
          </Field>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Paragraf Utama">
            <textarea
              className={`${inputCls} min-h-[120px]`}
              maxLength={CMS_LIMITS.paragraph}
              value={about.leadParagraph}
              onChange={(e) => setAbout({ ...about, leadParagraph: e.target.value })}
            />
          </Field>
          <Field label="Paragraf Pendukung">
            <textarea
              className={`${inputCls} min-h-[120px]`}
              maxLength={CMS_LIMITS.paragraph}
              value={about.bodyParagraph}
              onChange={(e) => setAbout({ ...about, bodyParagraph: e.target.value })}
            />
          </Field>
        </div>
        <SaveBar saving={savingAbout} savedAt={aboutSavedAt} onSave={saveAbout} label="Simpan Tentang" />
      </AdminCard>

      <AdminCard
        title="Form Proyek & CTA Kontak"
        description="Ubah teks formulir inquiry serta banner ajakan menghubungi Vektora Digital."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Badge Form">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formBadge}
              value={contact.formBadge}
              onChange={(e) => setContact({ ...contact, formBadge: e.target.value })}
            />
          </Field>
          <Field label="Judul Form">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formTitle}
              value={contact.formTitle}
              onChange={(e) => setContact({ ...contact, formTitle: e.target.value })}
            />
          </Field>
          <Field label="Subjudul Form" className="sm:col-span-2">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formSubtitle}
              value={contact.formSubtitle}
              onChange={(e) => setContact({ ...contact, formSubtitle: e.target.value })}
            />
          </Field>
          <Field label="Label Tombol WhatsApp">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formButton}
              value={contact.formWaButton}
              onChange={(e) => setContact({ ...contact, formWaButton: e.target.value })}
            />
          </Field>
          <Field label="Label Tombol Email">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formButton}
              value={contact.formEmailButton}
              onChange={(e) => setContact({ ...contact, formEmailButton: e.target.value })}
            />
          </Field>
          <Field label="Catatan Waktu Respon" className="sm:col-span-2">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.formResponseNote}
              value={contact.formResponseNote}
              onChange={(e) => setContact({ ...contact, formResponseNote: e.target.value })}
            />
          </Field>
        </div>

        <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Nomor Bagian">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.sectionIndex}
              value={contact.sectionIndex}
              onChange={(e) => setContact({ ...contact, sectionIndex: e.target.value })}
            />
          </Field>
          <Field label="Label Bagian">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.sectionLabel}
              value={contact.sectionLabel}
              onChange={(e) => setContact({ ...contact, sectionLabel: e.target.value })}
            />
          </Field>
          <Field label="Judul Banner (Awal)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleLong}
              value={contact.titleBefore}
              onChange={(e) => setContact({ ...contact, titleBefore: e.target.value })}
            />
          </Field>
          <Field label="Judul Banner (Sorotan)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleHighlight}
              value={contact.titleHighlight}
              onChange={(e) => setContact({ ...contact, titleHighlight: e.target.value })}
            />
          </Field>
          <Field label="Judul Banner (Akhir)">
            <input
              className={inputCls}
              maxLength={CMS_LIMITS.titleLong}
              value={contact.titleAfter}
              onChange={(e) => setContact({ ...contact, titleAfter: e.target.value })}
            />
          </Field>
        </div>

        <SaveBar saving={savingContact} savedAt={contactSavedAt} onSave={saveContact} label="Simpan Kontak" />
      </AdminCard>
    </div>
  );
}

export function SectionHeaderEditorCard({
  section,
  headers,
  uid,
  onSaved,
}: {
  section: "services" | "pricing" | "works" | "process";
  headers: HeadersSettings;
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<HeadersSettings>(headers);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    setForm(headers);
  }, [headers]);

  const titleMap = {
    services: "Judul & Label Bagian Layanan",
    pricing: "Judul, Label & Catatan Bagian Paket Website",
    works: "Judul & Label Bagian Karya",
    process: "Judul & Label Bagian Proses",
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteSetting("headers", form, uid);
      await onSaved();
      setSavedAt(formatNowTime());
      toast.success("Judul bagian berhasil disimpan.");
    } catch (e) {
      toast.error("Gagal menyimpan judul bagian.");
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminCard title={titleMap[section]}>
      {section === "services" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Nomor Bagian">
            <input className={inputCls} maxLength={10} value={form.servicesIndex} onChange={(e) => setForm({ ...form, servicesIndex: e.target.value })} />
          </Field>
          <Field label="Label Bagian">
            <input className={inputCls} maxLength={40} value={form.servicesLabel} onChange={(e) => setForm({ ...form, servicesLabel: e.target.value })} />
          </Field>
          <Field label="Label Tombol Kartu">
            <input className={inputCls} maxLength={50} value={form.serviceCtaLabel} onChange={(e) => setForm({ ...form, serviceCtaLabel: e.target.value })} />
          </Field>
          <Field label="Judul (Awal)">
            <input className={inputCls} maxLength={140} value={form.servicesTitleBefore} onChange={(e) => setForm({ ...form, servicesTitleBefore: e.target.value })} />
          </Field>
          <Field label="Judul (Sorotan Biru)">
            <input className={inputCls} maxLength={80} value={form.servicesTitleHighlight} onChange={(e) => setForm({ ...form, servicesTitleHighlight: e.target.value })} />
          </Field>
          <Field label="Judul (Akhir)">
            <input className={inputCls} maxLength={140} value={form.servicesTitleAfter} onChange={(e) => setForm({ ...form, servicesTitleAfter: e.target.value })} />
          </Field>
        </div>
      )}

      {section === "pricing" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Nomor Bagian">
            <input className={inputCls} maxLength={10} value={form.pricingIndex} onChange={(e) => setForm({ ...form, pricingIndex: e.target.value })} />
          </Field>
          <Field label="Label Bagian">
            <input className={inputCls} maxLength={40} value={form.pricingLabel} onChange={(e) => setForm({ ...form, pricingLabel: e.target.value })} />
          </Field>
          <Field label="Prefix Harga">
            <input className={inputCls} maxLength={30} value={form.pricingPricePrefix} onChange={(e) => setForm({ ...form, pricingPricePrefix: e.target.value })} />
          </Field>
          <Field label="Label Tombol Paket">
            <input className={inputCls} maxLength={50} value={form.pricingCtaLabel} onChange={(e) => setForm({ ...form, pricingCtaLabel: e.target.value })} />
          </Field>
          <Field label="Judul (Awal)">
            <input className={inputCls} maxLength={140} value={form.pricingTitleBefore} onChange={(e) => setForm({ ...form, pricingTitleBefore: e.target.value })} />
          </Field>
          <Field label="Judul (Sorotan Biru)">
            <input className={inputCls} maxLength={80} value={form.pricingTitleHighlight} onChange={(e) => setForm({ ...form, pricingTitleHighlight: e.target.value })} />
          </Field>
          <Field label="Judul (Akhir)" className="sm:col-span-2">
            <input className={inputCls} maxLength={140} value={form.pricingTitleAfter} onChange={(e) => setForm({ ...form, pricingTitleAfter: e.target.value })} />
          </Field>
          <Field label="Catatan Kaki Tabel Paket" className="sm:col-span-2 lg:col-span-4">
            <textarea className={`${inputCls} min-h-[72px]`} maxLength={300} value={form.pricingFootnote} onChange={(e) => setForm({ ...form, pricingFootnote: e.target.value })} />
          </Field>
        </div>
      )}

      {section === "works" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Nomor Bagian">
            <input className={inputCls} maxLength={10} value={form.worksIndex} onChange={(e) => setForm({ ...form, worksIndex: e.target.value })} />
          </Field>
          <Field label="Label Bagian">
            <input className={inputCls} maxLength={40} value={form.worksLabel} onChange={(e) => setForm({ ...form, worksLabel: e.target.value })} />
          </Field>
          <Field label="Label Link Kartu">
            <input className={inputCls} maxLength={40} value={form.workVisitLabel} onChange={(e) => setForm({ ...form, workVisitLabel: e.target.value })} />
          </Field>
          <Field label="Judul (Awal)">
            <input className={inputCls} maxLength={140} value={form.worksTitleBefore} onChange={(e) => setForm({ ...form, worksTitleBefore: e.target.value })} />
          </Field>
          <Field label="Judul (Sorotan Biru)">
            <input className={inputCls} maxLength={80} value={form.worksTitleHighlight} onChange={(e) => setForm({ ...form, worksTitleHighlight: e.target.value })} />
          </Field>
          <Field label="Judul (Akhir)">
            <input className={inputCls} maxLength={140} value={form.worksTitleAfter} onChange={(e) => setForm({ ...form, worksTitleAfter: e.target.value })} />
          </Field>
        </div>
      )}

      {section === "process" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Nomor Bagian">
            <input className={inputCls} maxLength={10} value={form.processIndex} onChange={(e) => setForm({ ...form, processIndex: e.target.value })} />
          </Field>
          <Field label="Label Bagian">
            <input className={inputCls} maxLength={40} value={form.processLabel} onChange={(e) => setForm({ ...form, processLabel: e.target.value })} />
          </Field>
          <Field label="Judul (Awal)">
            <input className={inputCls} maxLength={140} value={form.processTitleBefore} onChange={(e) => setForm({ ...form, processTitleBefore: e.target.value })} />
          </Field>
          <Field label="Judul (Sorotan)">
            <input className={inputCls} maxLength={80} value={form.processTitleHighlight} onChange={(e) => setForm({ ...form, processTitleHighlight: e.target.value })} />
          </Field>
          <Field label="Judul (Akhir)">
            <input className={inputCls} maxLength={140} value={form.processTitleAfter} onChange={(e) => setForm({ ...form, processTitleAfter: e.target.value })} />
          </Field>
        </div>
      )}

      <SaveBar saving={saving} savedAt={savedAt} onSave={handleSave} label="Simpan Judul Bagian" />
    </AdminCard>
  );
}

export function AdminUsersManager({
  ownerUid,
  ownerEmail,
}: {
  ownerUid: string;
  ownerEmail: string;
}) {
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [newUid, setNewUid] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newNote, setNewNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const list = await listAdmins();
      setAdmins(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async () => {
    const uidTrim = newUid.trim();
    const emailTrim = newEmail.trim();
    if (!ID_PATTERN.test(uidTrim)) {
      toast.error("UID Firebase tidak valid (huruf, angka, _ atau -).");
      return;
    }
    if (!EMAIL_PATTERN.test(emailTrim)) {
      toast.error("Format email tidak valid.");
      return;
    }
    setSubmitting(true);
    try {
      await addAdminRecord(uidTrim, emailTrim, newNote, ownerUid);
      setNewUid("");
      setNewEmail("");
      setNewNote("");
      await load();
      toast.success("Admin tambahan berhasil ditambahkan.");
    } catch (e) {
      toast.error("Gagal menambahkan admin.");
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (targetUid: string) => {
    try {
      await removeAdminRecord(targetUid);
      await load();
      toast.success("Akses admin dicabut.");
    } catch (e) {
      toast.error("Gagal mencabut akses admin.");
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="Pemilik Utama (Owner)"
        description="Akun utama yang selalu memiliki akses penuh untuk mengedit website dan mengelola admin lain."
      >
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
            <p className="mt-1 font-semibold">{ownerEmail}</p>
          </div>
          <div className="rounded-lg border border-border bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Firebase UID</p>
            <p className="mt-1 break-all font-mono text-xs">{ownerUid}</p>
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="Admin Tambahan"
        description="Tambahkan UID pengguna Google lain yang diizinkan membuka dan mengedit panel ini."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Firebase UID">
            <input className={inputCls} value={newUid} onChange={(e) => setNewUid(e.target.value)} placeholder="Contoh: aBcDeFg123..." />
          </Field>
          <Field label="Email Google">
            <input className={inputCls} type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="nama@email.com" />
          </Field>
          <Field label="Catatan (Opsional)">
            <input className={inputCls} maxLength={CMS_LIMITS.note} value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Tim desain / editor" />
          </Field>
        </div>
        <div className="mt-4">
          <button
            type="button"
            disabled={submitting}
            onClick={handleAdd}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1948bf] disabled:opacity-60"
          >
            <UserPlus className="size-4" /> Tambah Admin
          </button>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          {loading ? (
            <p className="text-sm text-muted-foreground">Memuat daftar admin...</p>
          ) : admins.length === 0 ? (
            <p className="text-sm text-muted-foreground">Belum ada admin tambahan.</p>
          ) : (
            <ul className="divide-y divide-border">
              {admins.map((a) => (
                <li key={a.uid} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-semibold">{a.email}</p>
                    <p className="font-mono text-xs text-muted-foreground">{a.uid}</p>
                    {a.note && <p className="mt-0.5 text-xs text-muted-foreground">{a.note}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(a.uid)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="size-3.5" /> Cabut Akses
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </AdminCard>
    </div>
  );
}
