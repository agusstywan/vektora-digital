import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp, Loader2, Plus, Save, Star, X } from "lucide-react";
import { toast } from "sonner";
import {
  CMS_LIMITS,
  slugifyId,
  validatePackage,
  validateProcessStep,
  validateService,
  validateWork,
  type PackageItem,
  type ProcessStepItem,
  type ServiceItem,
  type WorkItem,
} from "@/lib/cms-schema";
import {
  deletePackageItem,
  deleteProcessStepItem,
  deleteServiceItem,
  deleteWorkItem,
  savePackageItem,
  saveProcessStepItem,
  saveServiceItem,
  saveWorkItem,
} from "@/lib/cms-client";
import { AdminCard, ConfirmDeleteButton, Field, ImagePreview, inputCls } from "./AdminPrimitives";

function swapOrder<T extends { order: number }>(list: T[], fromIdx: number, toIdx: number): [T, T] | null {
  const a = list[fromIdx];
  const b = list[toIdx];
  if (!a || !b) return null;
  const orderA = a.order === b.order ? fromIdx : a.order;
  const orderB = a.order === b.order ? toIdx : b.order;
  return [
    { ...a, order: orderB },
    { ...b, order: orderA },
  ];
}

export function ServicesEditor({
  items,
  uid,
  onSaved,
}: {
  items: ServiceItem[];
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [list, setList] = useState<ServiceItem[]>(items);
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setList(items);
  }, [items]);

  const updateLocal = (id: string, patch: Partial<ServiceItem>) => {
    setList((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const addNew = () => {
    const nextOrder = list.length > 0 ? Math.max(...list.map((i) => i.order)) + 1 : 0;
    const item: ServiceItem = {
      id: slugifyId(`layanan-${Date.now()}`, "layanan"),
      title: "Layanan Baru",
      desc: "Tuliskan deskripsi singkat layanan di sini.",
      image: "",
      order: nextOrder,
    };
    setList((prev) => [...prev, item]);
    setExpandedId(item.id);
  };

  const saveOne = async (item: ServiceItem) => {
    const vErr = validateService(item);
    if (vErr) {
      toast.error(vErr);
      return;
    }
    setBusyId(item.id);
    try {
      await saveServiceItem(item, uid);
      await onSaved();
      toast.success(`Layanan "${item.title}" tersimpan.`);
    } catch (e) {
      toast.error("Gagal menyimpan layanan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const removeOne = async (id: string) => {
    setBusyId(id);
    try {
      await deleteServiceItem(id);
      await onSaved();
      toast.success("Layanan dihapus.");
    } catch (e) {
      toast.error("Gagal menghapus layanan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const swapped = swapOrder(list, idx, idx + dir);
    if (!swapped) return;
    setBusyId(swapped[0].id);
    try {
      await Promise.all([saveServiceItem(swapped[0], uid), saveServiceItem(swapped[1], uid)]);
      await onSaved();
    } catch (e) {
      toast.error("Gagal mengubah urutan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminCard
      title={`Daftar Layanan (${list.length})`}
      description="Edit setiap kartu layanan, gambar (rasio 7:5), deskripsi, dan urutan tampil."
      actions={
        <button
          type="button"
          onClick={addNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1948bf]"
        >
          <Plus className="size-4" /> Tambah Layanan
        </button>
      }
    >
      <div className="space-y-3">
        {list.map((item, idx) => {
          const open = expandedId === item.id;
          const busy = busyId === item.id;
          return (
            <div key={item.id} className="overflow-hidden rounded-xl border border-border bg-slate-50/50">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : item.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-sm font-bold text-foreground">{item.title || "Tanpa Judul"}</span>
                  {open ? <ChevronUp className="size-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="size-4 shrink-0 text-muted-foreground" />}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0 || busy}
                    onClick={() => move(idx, -1)}
                    aria-label="Naikkan urutan"
                    className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === list.length - 1 || busy}
                    onClick={() => move(idx, 1)}
                    aria-label="Turunkan urutan"
                    className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>
              </div>
              {open && (
                <div className="grid gap-5 border-t border-border p-4 md:grid-cols-12">
                  <div className="space-y-4 md:col-span-8">
                    <Field label="Judul Layanan">
                      <input
                        className={inputCls}
                        maxLength={CMS_LIMITS.serviceTitle}
                        value={item.title}
                        onChange={(e) => updateLocal(item.id, { title: e.target.value })}
                      />
                    </Field>
                    <Field label="Deskripsi Layanan">
                      <textarea
                        className={`${inputCls} min-h-[100px]`}
                        maxLength={CMS_LIMITS.descLong}
                        value={item.desc}
                        onChange={(e) => updateLocal(item.id, { desc: e.target.value })}
                      />
                    </Field>
                    <Field label="URL Gambar (Rasio 7:5)" hint="Kosongkan untuk slot kosong, atau isi /images/layanan/... atau https://...">
                      <input
                        className={inputCls}
                        maxLength={CMS_LIMITS.url}
                        value={item.image}
                        onChange={(e) => updateLocal(item.id, { image: e.target.value })}
                      />
                    </Field>
                  </div>
                  <div className="md:col-span-4">
                    <ImagePreview src={item.image} alt={item.title} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 md:col-span-12">
                    <ConfirmDeleteButton disabled={busy} onConfirm={() => removeOne(item.id)} />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => saveOne(item)}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-[#1948bf] disabled:opacity-60"
                    >
                      {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                      Simpan Layanan
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AdminCard>
  );
}

export function PackagesEditor({
  items,
  uid,
  onSaved,
}: {
  items: PackageItem[];
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [list, setList] = useState<PackageItem[]>(items);
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);
  const [newFeature, setNewFeature] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setList(items);
  }, [items]);

  const updateLocal = (id: string, patch: Partial<PackageItem>) => {
    setList((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const addNew = () => {
    const nextOrder = list.length > 0 ? Math.max(...list.map((i) => i.order)) + 1 : 0;
    const item: PackageItem = {
      id: slugifyId(`paket-${Date.now()}`, "paket"),
      name: "PAKET BARU",
      price: "Rp500.000",
      domain: ".com",
      admin: false,
      summary: "Ringkasan singkat paket website.",
      features: ["1 Landing Page"],
      note: "",
      featured: false,
      order: nextOrder,
    };
    setList((prev) => [...prev, item]);
    setExpandedId(item.id);
  };

  const saveOne = async (item: PackageItem) => {
    const vErr = validatePackage(item);
    if (vErr) {
      toast.error(vErr);
      return;
    }
    setBusyId(item.id);
    try {
      await savePackageItem(item, uid);
      await onSaved();
      toast.success(`Paket "${item.name}" tersimpan.`);
    } catch (e) {
      toast.error("Gagal menyimpan paket.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const removeOne = async (id: string) => {
    setBusyId(id);
    try {
      await deletePackageItem(id);
      await onSaved();
      toast.success("Paket dihapus.");
    } catch (e) {
      toast.error("Gagal menghapus paket.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const swapped = swapOrder(list, idx, idx + dir);
    if (!swapped) return;
    setBusyId(swapped[0].id);
    try {
      await Promise.all([savePackageItem(swapped[0], uid), savePackageItem(swapped[1], uid)]);
      await onSaved();
    } catch (e) {
      toast.error("Gagal mengubah urutan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminCard
      title={`Daftar Paket Website (${list.length})`}
      description="Kelola nama paket, harga, domain, dashboard admin, status unggulan, catatan, dan daftar fitur."
      actions={
        <button
          type="button"
          onClick={addNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1948bf]"
        >
          <Plus className="size-4" /> Tambah Paket
        </button>
      }
    >
      <div className="space-y-3">
        {list.map((item, idx) => {
          const open = expandedId === item.id;
          const busy = busyId === item.id;
          return (
            <div key={item.id} className="overflow-hidden rounded-xl border border-border bg-slate-50/50">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : item.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-sm font-bold text-foreground">{item.name}</span>
                  <span className="text-xs font-semibold text-primary">{item.price}</span>
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#172b57] px-2 py-0.5 text-[10px] font-bold text-white">
                      <Star className="size-2.5" /> Unggulan
                    </span>
                  )}
                  {open ? <ChevronUp className="size-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="size-4 shrink-0 text-muted-foreground" />}
                </button>
                <div className="flex items-center gap-1">
                  <button type="button" disabled={idx === 0 || busy} onClick={() => move(idx, -1)} aria-label="Naikkan urutan" className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button type="button" disabled={idx === list.length - 1 || busy} onClick={() => move(idx, 1)} aria-label="Turunkan urutan" className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>
              </div>
              {open && (
                <div className="space-y-4 border-t border-border p-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Nama Paket">
                      <input className={inputCls} maxLength={CMS_LIMITS.pkgName} value={item.name} onChange={(e) => updateLocal(item.id, { name: e.target.value })} />
                    </Field>
                    <Field label="Harga">
                      <input className={inputCls} maxLength={CMS_LIMITS.pkgPrice} value={item.price} onChange={(e) => updateLocal(item.id, { price: e.target.value })} />
                    </Field>
                    <Field label="Domain">
                      <input className={inputCls} maxLength={CMS_LIMITS.pkgDomain} value={item.domain} onChange={(e) => updateLocal(item.id, { domain: e.target.value })} />
                    </Field>
                  </div>
                  <div className="flex flex-wrap gap-6">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        className="size-4 rounded border-border text-primary accent-primary"
                        checked={item.admin}
                        onChange={(e) => updateLocal(item.id, { admin: e.target.checked })}
                      />
                      Termasuk Dashboard Admin
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        className="size-4 rounded border-border text-primary accent-primary"
                        checked={item.featured}
                        onChange={(e) => updateLocal(item.id, { featured: e.target.checked })}
                      />
                      Tandai Sebagai Kartu Unggulan (Gelap)
                    </label>
                  </div>
                  <Field label="Ringkasan Paket">
                    <textarea className={`${inputCls} min-h-[68px]`} maxLength={CMS_LIMITS.pkgSummary} value={item.summary} onChange={(e) => updateLocal(item.id, { summary: e.target.value })} />
                  </Field>
                  <Field label="Catatan Miring (Opsional)">
                    <input className={inputCls} maxLength={CMS_LIMITS.pkgNote} value={item.note} onChange={(e) => updateLocal(item.id, { note: e.target.value })} placeholder="Contoh: Cocok buat langkah awal bisnis, jadi 2–3 hari aja!" />
                  </Field>
                  <div className="rounded-lg border border-border bg-white p-4">
                    <p className="text-xs font-semibold text-foreground">
                      Daftar Fitur ({item.features.length}/{CMS_LIMITS.pkgFeaturesMax})
                    </p>
                    <div className="mt-3 space-y-2">
                      {item.features.map((feat, fi) => (
                        <div key={fi} className="flex items-center gap-2">
                          <input
                            className={inputCls}
                            maxLength={CMS_LIMITS.pkgFeatureItem}
                            value={feat}
                            onChange={(e) => {
                              const next = [...item.features];
                              next[fi] = e.target.value;
                              updateLocal(item.id, { features: next });
                            }}
                          />
                          <button
                            type="button"
                            aria-label="Hapus fitur"
                            onClick={() =>
                              updateLocal(item.id, {
                                features: item.features.filter((_, idx2) => idx2 !== fi),
                              })
                            }
                            className="rounded-lg border border-border p-2.5 text-muted-foreground hover:border-red-200 hover:text-red-600"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    {item.features.length < CMS_LIMITS.pkgFeaturesMax && (
                      <div className="mt-3 flex gap-2">
                        <input
                          className={inputCls}
                          maxLength={CMS_LIMITS.pkgFeatureItem}
                          placeholder="Tambah fitur baru..."
                          value={newFeature}
                          onChange={(e) => setNewFeature(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && newFeature.trim()) {
                              e.preventDefault();
                              updateLocal(item.id, {
                                features: [...item.features, newFeature.trim()],
                              });
                              setNewFeature("");
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!newFeature.trim()) return;
                            updateLocal(item.id, {
                              features: [...item.features, newFeature.trim()],
                            });
                            setNewFeature("");
                          }}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold hover:border-primary hover:text-primary"
                        >
                          <Plus className="size-4" /> Tambah
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <ConfirmDeleteButton disabled={busy} onConfirm={() => removeOne(item.id)} />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => saveOne(item)}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-[#1948bf] disabled:opacity-60"
                    >
                      {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                      Simpan Paket
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AdminCard>
  );
}

export function WorksEditor({
  items,
  uid,
  onSaved,
}: {
  items: WorkItem[];
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [list, setList] = useState<WorkItem[]>(items);
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setList(items);
  }, [items]);

  const updateLocal = (id: string, patch: Partial<WorkItem>) => {
    setList((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const addNew = () => {
    const nextOrder = list.length > 0 ? Math.max(...list.map((i) => i.order)) + 1 : 0;
    const item: WorkItem = {
      id: slugifyId(`karya-${Date.now()}`, "karya"),
      name: "Brand Baru",
      url: "https://",
      cat: "Business",
      logo: "",
      bg: "#ffffff",
      order: nextOrder,
    };
    setList((prev) => [...prev, item]);
    setExpandedId(item.id);
  };

  const saveOne = async (item: WorkItem) => {
    const vErr = validateWork(item);
    if (vErr) {
      toast.error(vErr);
      return;
    }
    setBusyId(item.id);
    try {
      await saveWorkItem(item, uid);
      await onSaved();
      toast.success(`Karya "${item.name}" tersimpan.`);
    } catch (e) {
      toast.error("Gagal menyimpan karya.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const removeOne = async (id: string) => {
    setBusyId(id);
    try {
      await deleteWorkItem(id);
      await onSaved();
      toast.success("Karya dihapus.");
    } catch (e) {
      toast.error("Gagal menghapus karya.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const swapped = swapOrder(list, idx, idx + dir);
    if (!swapped) return;
    setBusyId(swapped[0].id);
    try {
      await Promise.all([saveWorkItem(swapped[0], uid), saveWorkItem(swapped[1], uid)]);
      await onSaved();
    } catch (e) {
      toast.error("Gagal mengubah urutan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminCard
      title={`Daftar Karya & Portofolio (${list.length})`}
      description="Tambahkan atau ubah brand klien, kategori, link website, logo, dan warna latar kotak logo."
      actions={
        <button
          type="button"
          onClick={addNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1948bf]"
        >
          <Plus className="size-4" /> Tambah Karya
        </button>
      }
    >
      <div className="space-y-3">
        {list.map((item, idx) => {
          const open = expandedId === item.id;
          const busy = busyId === item.id;
          return (
            <div key={item.id} className="overflow-hidden rounded-xl border border-border bg-slate-50/50">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : item.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-sm font-bold text-foreground">{item.name}</span>
                  <span className="hidden text-xs text-muted-foreground sm:inline">{item.cat}</span>
                  {open ? <ChevronUp className="size-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="size-4 shrink-0 text-muted-foreground" />}
                </button>
                <div className="flex items-center gap-1">
                  <button type="button" disabled={idx === 0 || busy} onClick={() => move(idx, -1)} aria-label="Naikkan urutan" className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button type="button" disabled={idx === list.length - 1 || busy} onClick={() => move(idx, 1)} aria-label="Turunkan urutan" className="rounded-md border border-border p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>
              </div>
              {open && (
                <div className="grid gap-5 border-t border-border p-4 md:grid-cols-12">
                  <div className="space-y-4 md:col-span-8">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Nama Brand / Klien">
                        <input className={inputCls} maxLength={CMS_LIMITS.workName} value={item.name} onChange={(e) => updateLocal(item.id, { name: e.target.value })} />
                      </Field>
                      <Field label="Kategori">
                        <input className={inputCls} maxLength={CMS_LIMITS.workCat} value={item.cat} onChange={(e) => updateLocal(item.id, { cat: e.target.value })} />
                      </Field>
                    </div>
                    <Field label="URL Website / Instagram" hint="Harus diawali https:// atau http://">
                      <input className={inputCls} maxLength={CMS_LIMITS.url} value={item.url} onChange={(e) => updateLocal(item.id, { url: e.target.value })} />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field label="URL Logo" hint="Kosongkan untuk tampilan tipografi" className="sm:col-span-2">
                        <input className={inputCls} maxLength={CMS_LIMITS.url} value={item.logo} onChange={(e) => updateLocal(item.id, { logo: e.target.value })} placeholder="/images/karya/... atau https://..." />
                      </Field>
                      <Field label="Warna Latar (Hex)">
                        <div className="flex gap-2">
                          <input
                            type="color"
                            aria-label="Pilih warna latar"
                            className="h-[42px] w-11 shrink-0 cursor-pointer rounded-lg border border-border bg-white p-1"
                            value={/^#([0-9a-fA-F]{6})$/.test(item.bg) ? item.bg : "#ffffff"}
                            onChange={(e) => updateLocal(item.id, { bg: e.target.value })}
                          />
                          <input className={inputCls} maxLength={CMS_LIMITS.hexColor} value={item.bg} onChange={(e) => updateLocal(item.id, { bg: e.target.value })} placeholder="#ffffff" />
                        </div>
                      </Field>
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <ImagePreview src={item.logo} alt={`Logo ${item.name}`} bg={item.bg || "#f1f4f9"} aspect="aspect-[4/3]" contain />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 md:col-span-12">
                    <ConfirmDeleteButton disabled={busy} onConfirm={() => removeOne(item.id)} />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => saveOne(item)}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-[#1948bf] disabled:opacity-60"
                    >
                      {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                      Simpan Karya
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AdminCard>
  );
}

export function ProcessEditor({
  items,
  uid,
  onSaved,
}: {
  items: ProcessStepItem[];
  uid: string;
  onSaved: () => Promise<void>;
}) {
  const [list, setList] = useState<ProcessStepItem[]>(items);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setList(items);
  }, [items]);

  const updateLocal = (id: string, patch: Partial<ProcessStepItem>) => {
    setList((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const addNew = () => {
    const nextOrder = list.length > 0 ? Math.max(...list.map((i) => i.order)) + 1 : 0;
    const item: ProcessStepItem = {
      id: slugifyId(`proses-${Date.now()}`, "proses"),
      title: "Tahap Baru",
      desc: "Jelaskan apa yang dilakukan pada tahap ini.",
      order: nextOrder,
    };
    setList((prev) => [...prev, item]);
  };

  const saveOne = async (item: ProcessStepItem) => {
    const vErr = validateProcessStep(item);
    if (vErr) {
      toast.error(vErr);
      return;
    }
    setBusyId(item.id);
    try {
      await saveProcessStepItem(item, uid);
      await onSaved();
      toast.success(`Tahap "${item.title}" tersimpan.`);
    } catch (e) {
      toast.error("Gagal menyimpan tahap proses.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const removeOne = async (id: string) => {
    setBusyId(id);
    try {
      await deleteProcessStepItem(id);
      await onSaved();
      toast.success("Tahap proses dihapus.");
    } catch (e) {
      toast.error("Gagal menghapus tahap proses.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const swapped = swapOrder(list, idx, idx + dir);
    if (!swapped) return;
    setBusyId(swapped[0].id);
    try {
      await Promise.all([saveProcessStepItem(swapped[0], uid), saveProcessStepItem(swapped[1], uid)]);
      await onSaved();
    } catch (e) {
      toast.error("Gagal mengubah urutan.");
      console.error(e);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminCard
      title={`Tahap Proses Kerja (${list.length})`}
      description="Ubah setiap langkah alur kerja dan urutannya."
      actions={
        <button
          type="button"
          onClick={addNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1948bf]"
        >
          <Plus className="size-4" /> Tambah Tahap
        </button>
      }
    >
      <div className="space-y-4">
        {list.map((item, idx) => {
          const busy = busyId === item.id;
          return (
            <div key={item.id} className="rounded-xl border border-border bg-slate-50/50 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-primary">
                  <span className="flex size-7 items-center justify-center rounded-md bg-blue-50">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  Tahap {idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button type="button" disabled={idx === 0 || busy} onClick={() => move(idx, -1)} aria-label="Naikkan urutan" className="rounded-md border border-border bg-white p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button type="button" disabled={idx === list.length - 1 || busy} onClick={() => move(idx, 1)} aria-label="Turunkan urutan" className="rounded-md border border-border bg-white p-1.5 hover:bg-muted disabled:opacity-40">
                    <ArrowDown className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-12">
                <Field label="Judul Tahap" className="md:col-span-4">
                  <input className={inputCls} maxLength={CMS_LIMITS.processTitle} value={item.title} onChange={(e) => updateLocal(item.id, { title: e.target.value })} />
                </Field>
                <Field label="Deskripsi" className="md:col-span-8">
                  <textarea className={`${inputCls} min-h-[76px]`} maxLength={CMS_LIMITS.descLong} value={item.desc} onChange={(e) => updateLocal(item.id, { desc: e.target.value })} />
                </Field>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <ConfirmDeleteButton disabled={busy} onConfirm={() => removeOne(item.id)} />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => saveOne(item)}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-[#1948bf] disabled:opacity-60"
                >
                  {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                  Simpan Tahap
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AdminCard>
  );
}
