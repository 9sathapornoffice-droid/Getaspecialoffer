"use client";

import * as React from "react";
import {
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui";
import type { ToastItem } from "./admin-types";

export const inputClassName =
  "w-full min-h-[40px] rounded-lg border border-line-strong bg-white px-3 py-2 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 disabled:bg-surface-muted";

export function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-ink-primary">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-ink-muted">{hint}</p>}
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = "กรอกข้อความ...",
  addLabel = "เพิ่มรายการ",
  multiline = false,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
  multiline?: boolean;
}) {
  const updateItem = (idx: number, value: string) => {
    const copy = [...items];
    copy[idx] = value;
    onChange(copy);
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => {
    onChange([...items, ""]);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink-primary">{label}</span>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-white px-2.5 py-1 text-xs font-medium text-brand-navy hover:border-brand-navy transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          {addLabel}
        </button>
      </div>
      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line-strong bg-surface-canvas px-3 py-2.5 text-xs text-ink-muted">
          ยังไม่มีรายการ กดปุ่ม &ldquo;{addLabel}&rdquo; เพื่อเพิ่ม
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              {multiline ? (
                <textarea
                  rows={2}
                  value={item}
                  placeholder={placeholder}
                  onChange={(e) => updateItem(idx, e.target.value)}
                  className={inputClassName}
                />
              ) : (
                <input
                  type="text"
                  value={item}
                  placeholder={placeholder}
                  onChange={(e) => updateItem(idx, e.target.value)}
                  className={inputClassName}
                />
              )}
              <button
                type="button"
                onClick={() => removeItem(idx)}
                aria-label="ลบรายการนี้"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line-subtle bg-white text-ink-muted hover:border-red-200 hover:bg-brand-red-tint hover:text-brand-red transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FileUploadField({
  label,
  value,
  onChange,
  accept = "image/png,image/jpeg,image/webp",
  kind = "image",
  hint,
  onNotify,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  kind?: "image" | "pdf";
  hint?: string;
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [uploading, setUploading] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.url) {
        onNotify("error", json.error || "อัปโหลดไฟล์ไม่สำเร็จ");
        return;
      }
      onChange(json.url);
      onNotify("success", `อัปโหลดไฟล์เรียบร้อย (${file.name})`);
    } catch {
      onNotify("error", "ไม่สามารถเชื่อมต่อระบบอัปโหลดได้");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-ink-primary">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        {kind === "image" ? (
          <div className="h-16 w-24 shrink-0 rounded-lg border border-line-subtle studio-backdrop overflow-hidden flex items-center justify-center">
            {value ? (
              <img
                src={value}
                alt={label}
                className="h-full w-full object-contain p-1"
              />
            ) : (
              <ImageIcon className="h-5 w-5 text-ink-muted" />
            )}
          </div>
        ) : (
          <div className="h-10 w-10 shrink-0 rounded-lg border border-line-subtle bg-surface-canvas flex items-center justify-center text-brand-navy">
            <FileText className="h-5 w-5" />
          </div>
        )}

        <div className="flex-1 w-full space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={
                kind === "pdf"
                  ? "/assets/docs/catalog.pdf"
                  : "/assets/uploads/image.webp"
              }
              className={inputClassName}
            />
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1.5 min-h-[40px] rounded-lg border border-brand-navy bg-brand-navy-surface px-3.5 text-xs font-semibold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{uploading ? "กำลังอัปโหลด..." : "อัปโหลด"}</span>
            </button>
          </div>
          {hint && <p className="text-[11px] text-ink-muted">{hint}</p>}
        </div>
      </div>
    </div>
  );
}

export function EditorHeader({
  title,
  description,
  saving,
  dirty,
  onSave,
  extraAction,
}: {
  title: string;
  description: string;
  saving: boolean;
  dirty?: boolean;
  onSave: () => void;
  extraAction?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-line-subtle">
      <div className="space-y-1">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-ink-secondary">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        {extraAction}
        <Button
          variant="primary"
          size="md"
          disabled={saving}
          onClick={onSave}
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              กำลังบันทึก...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              {dirty ? "บันทึกการเปลี่ยนแปลง*" : "บันทึกข้อมูล"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 shadow-card-hover text-sm ${
            toast.type === "success"
              ? "bg-white border-emerald-200 text-ink-primary"
              : toast.type === "error"
                ? "bg-brand-red-tint border-red-200 text-brand-red-deep"
                : "bg-white border-line-strong text-ink-primary"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
          )}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="ปิดการแจ้งเตือน"
            className="text-ink-muted hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
