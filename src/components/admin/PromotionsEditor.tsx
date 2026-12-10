"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { Promotion } from "@/types/dealer";
import { Button } from "@/components/ui";
import { createId, type ToastItem } from "./admin-types";
import {
  EditorHeader,
  Field,
  FileUploadField,
  StringListEditor,
  inputClassName,
} from "./AdminFields";

const PROMO_CATEGORIES: { value: Promotion["category"]; label: string }[] = [
  { value: "pickup", label: "โปรโมชันรถกระบะ" },
  { value: "ppv", label: "โปรโมชัน MU-X" },
  { value: "commercial", label: "โปรโมชันรถใช้งาน/พาณิชย์" },
  { value: "service", label: "โปรโมชันศูนย์บริการ" },
  { value: "general", label: "โปรโมชันทั่วไป / ไฟแนนซ์" },
];

export function PromotionsEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [items, setItems] = React.useState<Promotion[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/data/promotions", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (active) setItems(Array.isArray(json.data) ? json.data : []);
      } catch {
        if (active) onNotify("error", "ไม่สามารถโหลดข้อมูลโปรโมชันได้");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [onNotify]);

  const updateItem = (idx: number, patch: Partial<Promotion>) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
    setDirty(true);
  };

  const addItem = () => {
    const id = createId("promo");
    const today = new Date().toISOString().slice(0, 10);
    setItems((prev) => [
      {
        id,
        slug: id,
        title: "โปรโมชันใหม่ อีซูซุ ตั้งเซียฮวด",
        subtitle: "",
        category: "pickup",
        categoryLabelTh: "โปรโมชันรถกระบะ",
        highlightValue: "ดาวน์เริ่มต้นพิเศษ",
        highlightLabel: "ผ่อนสบายสูงสุด 84 งวด",
        description: "",
        conditions: ["ราคาและเงื่อนไขอาจเปลี่ยนแปลงโดยไม่ต้องแจ้งล่วงหน้า"],
        validFrom: today,
        validUntil: "2026-12-31",
        featured: true,
        image: "/assets/placeholders/promo-pickup.svg",
        ctaLabel: "ขอใบเสนอราคาโปรนี้",
      },
      ...prev,
    ]);
    setDirty(true);
  };

  const removeItem = (idx: number) => {
    if (!window.confirm("ยืนยันการลบโปรโมชันนี้ใช่หรือไม่?")) return;
    setItems((prev) => prev.filter((_, i) => i !== idx));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data/promotions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "บันทึกโปรโมชันไม่สำเร็จ");
        return;
      }
      setDirty(false);
      onNotify("success", `บันทึกโปรโมชันทั้งหมด (${items.length} รายการ) เรียบร้อย`);
    } catch {
      onNotify("error", "เกิดข้อผิดพลาดในการบันทึกโปรโมชัน");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข้อมูลโปรโมชัน...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการโปรโมชันและแคมเปญ"
        description="เพิ่ม แก้ไข หรือตั้งวันหมดอายุแคมเปญและอัปโหลดรูปโปสเตอร์โปรโมชันใหม่"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button variant="secondary" size="md" onClick={addItem}>
            <Plus className="h-4 w-4" />
            เพิ่มโปรโมชันใหม่
          </Button>
        }
      />

      <div className="space-y-5">
        {items.map((promo, idx) => (
          <article
            key={promo.id}
            className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line-subtle">
              <div className="font-heading text-base font-bold text-ink-primary">
                #{idx + 1} {promo.title || "โปรโมชันใหม่"}
              </div>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(promo.featured)}
                    onChange={(e) =>
                      updateItem(idx, { featured: e.target.checked })
                    }
                    className="h-4 w-4 rounded text-brand-red"
                  />
                  แสดงหน้าแรก
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-brand-red-tint px-2.5 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  ลบ
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="หัวข้อโปรโมชัน" required>
                <input
                  type="text"
                  value={promo.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                  className={inputClassName}
                />
              </Field>
              <Field label="หมวดหมู่">
                <select
                  value={promo.category}
                  onChange={(e) => {
                    const cat = e.target.value as Promotion["category"];
                    const found = PROMO_CATEGORIES.find((c) => c.value === cat);
                    updateItem(idx, {
                      category: cat,
                      categoryLabelTh: found?.label ?? promo.categoryLabelTh,
                    });
                  }}
                  className={inputClassName}
                >
                  {PROMO_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="ข้อความไฮไลต์ (เช่น ดาวน์เริ่ม 10% / ดอกเบี้ยพิเศษ)">
                <input
                  type="text"
                  value={promo.highlightValue}
                  onChange={(e) =>
                    updateItem(idx, { highlightValue: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="ข้อความรองไฮไลต์">
                <input
                  type="text"
                  value={promo.highlightLabel}
                  onChange={(e) =>
                    updateItem(idx, { highlightLabel: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="วันเริ่มต้น (YYYY-MM-DD)">
                <input
                  type="date"
                  value={promo.validFrom}
                  onChange={(e) =>
                    updateItem(idx, { validFrom: e.target.value })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="วันสิ้นสุด (YYYY-MM-DD)">
                <input
                  type="date"
                  value={promo.validUntil}
                  onChange={(e) =>
                    updateItem(idx, { validUntil: e.target.value })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
            </div>

            <Field label="คำอธิบายรายละเอียด">
              <textarea
                rows={2}
                value={promo.description}
                onChange={(e) =>
                  updateItem(idx, { description: e.target.value })
                }
                className={inputClassName}
              />
            </Field>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="ข้อความปุ่ม CTA">
                <input
                  type="text"
                  value={promo.ctaLabel}
                  onChange={(e) =>
                    updateItem(idx, { ctaLabel: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="Slug">
                <input
                  type="text"
                  value={promo.slug}
                  onChange={(e) => updateItem(idx, { slug: e.target.value })}
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
            </div>

            <FileUploadField
              label="รูปแบนเนอร์โปรโมชัน"
              value={promo.image}
              onChange={(image) => updateItem(idx, { image })}
              onNotify={onNotify}
            />

            <StringListEditor
              label="เงื่อนไขแคมเปญ"
              items={promo.conditions}
              onChange={(conditions) => updateItem(idx, { conditions })}
              addLabel="เพิ่มเงื่อนไข"
            />
          </article>
        ))}
      </div>
    </div>
  );
}
