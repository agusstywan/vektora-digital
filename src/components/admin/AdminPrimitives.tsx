import { useEffect, useState, type ReactNode } from "react";
import { Check, Image as ImageIcon, Loader2, Save, Trash2 } from "lucide-react";
import { isSafeImageUrl } from "@/lib/cms-schema";

export const inputCls =
  "w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-muted";

export function AdminCard({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-white shadow-[0_2px_12px_rgba(20,35,65,0.03)]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4 md:px-6">
        <div>
          <h2 className="text-base font-bold tracking-tight text-foreground">{title}</h2>
          {description && <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-foreground">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] leading-4 text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function SaveBar({
  saving,
  savedAt,
  error,
  onSave,
  label = "Simpan Perubahan",
}: {
  saving: boolean;
  savedAt?: string | null;
  error?: string | null;
  onSave: () => void;
  label?: string;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <div className="min-h-[1.25rem] text-xs">
        {error ? (
          <span className="font-medium text-red-600" role="alert">
            {error}
          </span>
        ) : savedAt ? (
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
            <Check className="size-3.5" /> Tersimpan pukul {savedAt}
          </span>
        ) : (
          <span className="text-muted-foreground">Perubahan akan langsung tampil di website setelah disimpan.</span>
        )}
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={onSave}
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1948bf] disabled:opacity-60"
      >
        {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
        {saving ? "Menyimpan..." : label}
      </button>
    </div>
  );
}

export function ImagePreview({
  src,
  alt,
  bg = "#f8fafc",
  aspect = "aspect-[7/5]",
  contain = false,
}: {
  src: string;
  alt: string;
  bg?: string;
  aspect?: string;
  contain?: boolean;
}) {
  const safe = src.trim() && isSafeImageUrl(src.trim()) ? src.trim() : "";
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [safe]);

  return (
    <div
      className={`flex ${aspect} w-full items-center justify-center overflow-hidden rounded-lg border border-border`}
      style={{ backgroundColor: bg }}
    >
      {safe && !failed ? (
        <img
          src={safe}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`size-full ${contain ? "object-contain p-3" : "object-cover object-top"}`}
        />
      ) : (
        <div className="flex flex-col items-center gap-1.5 p-3 text-center text-muted-foreground">
          <ImageIcon className="size-5" />
          <span className="text-[11px]">
            {failed ? "Gambar gagal dimuat" : "Tidak ada gambar"}
          </span>
        </div>
      )}
    </div>
  );
}

export function ConfirmDeleteButton({
  onConfirm,
  disabled = false,
}: {
  onConfirm: () => void;
  disabled?: boolean;
}) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          Yakin Hapus
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="rounded-lg border border-border bg-white px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
        >
          Batal
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => setConfirming(true)}
      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
    >
      <Trash2 className="size-3.5" /> Hapus
    </button>
  );
}

export function formatNowTime(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
