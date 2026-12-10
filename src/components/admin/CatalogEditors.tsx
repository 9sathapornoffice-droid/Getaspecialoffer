"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type {
  CustomerReview,
  NewsArticle,
  TeamMember,
} from "@/types/dealer";
import { Button } from "@/components/ui";
import { createId, type ToastItem } from "./admin-types";
import {
  EditorHeader,
  Field,
  FileUploadField,
  StringListEditor,
  inputClassName,
} from "./AdminFields";

function useCollectionEditor<T>(
  collection: string,
  labelTh: string,
  onNotify: (type: ToastItem["type"], message: string) => void
) {
  const [items, setItems] = React.useState<T[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/admin/data/${collection}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (active) setItems(Array.isArray(json.data) ? json.data : []);
      } catch {
        if (active) onNotify("error", `ไม่สามารถโหลด${labelTh}ได้`);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [collection, labelTh, onNotify]);

  const updateItem = (idx: number, patch: Partial<T>) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
    setDirty(true);
  };

  const addItem = (fresh: T) => {
    setItems((prev) => [fresh, ...prev]);
    setDirty(true);
  };

  const removeItem = (idx: number) => {
    if (!window.confirm("ยืนยันการลบรายการนี้ใช่หรือไม่?")) return;
    setItems((prev) => prev.filter((_, i) => i !== idx));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/data/${collection}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || `บันทึก${labelTh}ไม่สำเร็จ`);
        return;
      }
      setDirty(false);
      onNotify("success", `บันทึก${labelTh} (${items.length} รายการ) เรียบร้อย`);
    } catch {
      onNotify("error", `เกิดข้อผิดพลาดในการบันทึก${labelTh}`);
    } finally {
      setSaving(false);
    }
  };

  return {
    items,
    loading,
    saving,
    dirty,
    updateItem,
    addItem,
    removeItem,
    handleSave,
  };
}

/* =========================== 6. TEAM EDITOR =========================== */
export function TeamEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const {
    items,
    loading,
    saving,
    dirty,
    updateItem,
    addItem,
    removeItem,
    handleSave,
  } = useCollectionEditor<TeamMember>("team", "ทีมที่ปรึกษาการขาย", onNotify);

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข้อมูลทีมขาย...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการทีมที่ปรึกษาการขาย"
        description="เพิ่ม แก้ไข หรืออัปโหลดรูปภาพทีมขาย เบอร์ติดต่อ และลิงก์ LINE ประจำตัว"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button
            variant="secondary"
            size="md"
            onClick={() =>
              addItem({
                id: createId("sales"),
                nameTh: "คุณที่ปรึกษาการขาย",
                nicknameTh: "",
                roleTh: "ที่ปรึกษาการขาย",
                branchId: "hq",
                branchNameTh: "สำนักงานใหญ่",
                experienceYears: 5,
                phone: "098-289-6888",
                phoneHref: "tel:0982896888",
                lineId: "@ISUZUTSH",
                lineUrl: "https://line.me/R/ti/p/@ISUZUTSH",
                specialtyTh: "ให้คำปรึกษาออกรถอีซูซุและวางแผนไฟแนนซ์",
                photo: "/assets/placeholders/team-avatar.svg",
              })
            }
          >
            <Plus className="h-4 w-4" />
            เพิ่มที่ปรึกษาการขาย
          </Button>
        }
      />

      <div className="space-y-5">
        {items.map((member, idx) => (
          <article
            key={member.id}
            className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-line-subtle">
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {member.nameTh}
                {member.nicknameTh ? ` (${member.nicknameTh})` : ""}
              </h3>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-brand-red-tint px-2.5 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                ลบ
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field label="ชื่อ-นามสกุล" required>
                <input
                  type="text"
                  value={member.nameTh}
                  onChange={(e) => updateItem(idx, { nameTh: e.target.value })}
                  className={inputClassName}
                />
              </Field>
              <Field label="ชื่อเล่น">
                <input
                  type="text"
                  value={member.nicknameTh}
                  onChange={(e) =>
                    updateItem(idx, { nicknameTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="ตำแหน่ง">
                <input
                  type="text"
                  value={member.roleTh}
                  onChange={(e) => updateItem(idx, { roleTh: e.target.value })}
                  className={inputClassName}
                />
              </Field>
              <Field label="ประจำสาขา">
                <input
                  type="text"
                  value={member.branchNameTh}
                  onChange={(e) =>
                    updateItem(idx, { branchNameTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="เบอร์โทรศัพท์">
                <input
                  type="text"
                  value={member.phone}
                  onChange={(e) =>
                    updateItem(idx, {
                      phone: e.target.value,
                      phoneHref: `tel:${e.target.value.replace(/[^0-9+]/g, "")}`,
                    })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="ประสบการณ์ (ปี)">
                <input
                  type="number"
                  value={member.experienceYears}
                  onChange={(e) =>
                    updateItem(idx, {
                      experienceYears: Number(e.target.value) || 0,
                    })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="LINE ID">
                <input
                  type="text"
                  value={member.lineId}
                  onChange={(e) => updateItem(idx, { lineId: e.target.value })}
                  className={inputClassName}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label="LINE URL">
                  <input
                    type="url"
                    value={member.lineUrl}
                    onChange={(e) =>
                      updateItem(idx, { lineUrl: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
              </div>
            </div>

            <Field label="ความเชี่ยวชาญ / คำแนะนำตัว">
              <input
                type="text"
                value={member.specialtyTh}
                onChange={(e) =>
                  updateItem(idx, { specialtyTh: e.target.value })
                }
                className={inputClassName}
              />
            </Field>

            <FileUploadField
              label="รูปโปรไฟล์ที่ปรึกษาการขาย"
              value={member.photo}
              onChange={(photo) => updateItem(idx, { photo })}
              onNotify={onNotify}
            />
          </article>
        ))}
      </div>
    </div>
  );
}

/* =========================== 7. REVIEWS EDITOR =========================== */
export function ReviewsEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const {
    items,
    loading,
    saving,
    dirty,
    updateItem,
    addItem,
    removeItem,
    handleSave,
  } = useCollectionEditor<CustomerReview>(
    "reviews",
    "รีวิวส่งมอบรถลูกค้า",
    onNotify
  );

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดรีวิวลูกค้า...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการรีวิวและภาพส่งมอบรถ"
        description="เพิ่มภาพส่งมอบรถลูกค้าจริง ความประทับใจ และรุ่นรถที่ออกกับ อีซูซุ ตั้งเซียฮวด"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button
            variant="secondary"
            size="md"
            onClick={() =>
              addItem({
                id: createId("review"),
                customerName: "คุณลูกค้า",
                occupation: "",
                modelPurchased: "ISUZU D-MAX Hi-Lander",
                branchNameTh: "สำนักงานใหญ่",
                rating: 5,
                quote: "บริการประทับใจ แนะนำเงื่อนไขชัดเจน ออกรถง่ายครับ",
                deliveryDate: new Date().toISOString().slice(0, 10),
                photo: "/assets/placeholders/delivery-review.svg",
              })
            }
          >
            <Plus className="h-4 w-4" />
            เพิ่มรีวิวส่งมอบรถ
          </Button>
        }
      />

      <div className="space-y-5">
        {items.map((rev, idx) => (
          <article
            key={rev.id}
            className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-line-subtle">
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {rev.customerName} — {rev.modelPurchased}
              </h3>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-brand-red-tint px-2.5 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                ลบ
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field label="ชื่อลูกค้า" required>
                <input
                  type="text"
                  value={rev.customerName}
                  onChange={(e) =>
                    updateItem(idx, { customerName: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="อาชีพ (ไม่บังคับ)">
                <input
                  type="text"
                  value={rev.occupation ?? ""}
                  onChange={(e) =>
                    updateItem(idx, { occupation: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="รุ่นรถที่ส่งมอบ">
                <input
                  type="text"
                  value={rev.modelPurchased}
                  onChange={(e) =>
                    updateItem(idx, { modelPurchased: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="สาขาที่รับรถ">
                <input
                  type="text"
                  value={rev.branchNameTh}
                  onChange={(e) =>
                    updateItem(idx, { branchNameTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="วันที่ส่งมอบ">
                <input
                  type="date"
                  value={rev.deliveryDate}
                  onChange={(e) =>
                    updateItem(idx, { deliveryDate: e.target.value })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="คะแนนดาว (1–5)">
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={rev.rating}
                  onChange={(e) =>
                    updateItem(idx, {
                      rating: Math.min(5, Math.max(1, Number(e.target.value) || 5)),
                    })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
            </div>

            <Field label="ข้อความรีวิวลูกค้า">
              <textarea
                rows={2}
                value={rev.quote}
                onChange={(e) => updateItem(idx, { quote: e.target.value })}
                className={inputClassName}
              />
            </Field>

            <FileUploadField
              label="ภาพส่งมอบรถลูกค้า"
              value={rev.photo}
              onChange={(photo) => updateItem(idx, { photo })}
              onNotify={onNotify}
            />
          </article>
        ))}
      </div>
    </div>
  );
}

/* =========================== 8. NEWS EDITOR =========================== */
const NEWS_CATEGORIES: { value: NewsArticle["category"]; label: string }[] = [
  { value: "news", label: "ข่าวสารโชว์รูม" },
  { value: "activity", label: "กิจกรรมลูกค้า" },
  { value: "promotion", label: "ข่าวโปรโมชัน" },
  { value: "tips", label: "เกร็ดความรู้ดูแลรถ" },
];

export function NewsEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const {
    items,
    loading,
    saving,
    dirty,
    updateItem,
    addItem,
    removeItem,
    handleSave,
  } = useCollectionEditor<NewsArticle>("news", "บทความและข่าวสาร", onNotify);

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข่าวสารและบทความ...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการบทความและข่าวสาร"
        description="เผยแพร่ข่าวกิจกรรม เกร็ดความรู้ดูแลรถอีซูซุ และอัปเดตข่าวสารโชว์รูม"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              const id = createId("news");
              addItem({
                id,
                slug: id,
                title: "หัวข้อบทความใหม่",
                excerpt: "",
                category: "news",
                categoryLabelTh: "ข่าวสารโชว์รูม",
                publishedAt: new Date().toISOString().slice(0, 10),
                image: "/assets/placeholders/news-cover.svg",
                content: [""],
              });
            }}
          >
            <Plus className="h-4 w-4" />
            เพิ่มบทความใหม่
          </Button>
        }
      />

      <div className="space-y-5">
        {items.map((article, idx) => (
          <article
            key={article.id}
            className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-line-subtle">
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {article.title}
              </h3>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-brand-red-tint px-2.5 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                ลบ
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Field label="หัวข้อบทความ" required>
                  <input
                    type="text"
                    value={article.title}
                    onChange={(e) =>
                      updateItem(idx, { title: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
              </div>
              <Field label="หมวดหมู่">
                <select
                  value={article.category}
                  onChange={(e) => {
                    const cat = e.target.value as NewsArticle["category"];
                    const found = NEWS_CATEGORIES.find((c) => c.value === cat);
                    updateItem(idx, {
                      category: cat,
                      categoryLabelTh: found?.label ?? article.categoryLabelTh,
                    });
                  }}
                  className={inputClassName}
                >
                  {NEWS_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="วันที่เผยแพร่">
                <input
                  type="date"
                  value={article.publishedAt}
                  onChange={(e) =>
                    updateItem(idx, { publishedAt: e.target.value })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label="Slug">
                  <input
                    type="text"
                    value={article.slug}
                    onChange={(e) => updateItem(idx, { slug: e.target.value })}
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
              </div>
            </div>

            <Field label="ข้อความเกริ่นนำ (Excerpt)">
              <textarea
                rows={2}
                value={article.excerpt}
                onChange={(e) => updateItem(idx, { excerpt: e.target.value })}
                className={inputClassName}
              />
            </Field>

            <FileUploadField
              label="ภาพหน้าปกบทความ"
              value={article.image}
              onChange={(image) => updateItem(idx, { image })}
              onNotify={onNotify}
            />

            <StringListEditor
              label="เนื้อหาบทความ (แยกตามย่อหน้า)"
              items={article.content}
              onChange={(content) => updateItem(idx, { content })}
              addLabel="เพิ่มย่อหน้า"
              multiline
            />
          </article>
        ))}
      </div>
    </div>
  );
}
