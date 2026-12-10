"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { CompanyInfo } from "@/types/dealer";
import type { ToastItem } from "./admin-types";
import {
  EditorHeader,
  Field,
  FileUploadField,
  StringListEditor,
  inputClassName,
} from "./AdminFields";

export function CompanyEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [data, setData] = React.useState<CompanyInfo | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/data/company", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (active) setData(json.data ?? json);
      } catch {
        if (active) onNotify("error", "ไม่สามารถโหลดข้อมูลบริษัทได้");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [onNotify]);

  const update = (patch: Partial<CompanyInfo>) => {
    setData((prev) => (prev ? { ...prev, ...patch } : prev));
    setDirty(true);
  };

  const updateSocial = (patch: Partial<CompanyInfo["social"]>) => {
    setData((prev) =>
      prev ? { ...prev, social: { ...prev.social, ...patch } } : prev
    );
    setDirty(true);
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data/company", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "บันทึกข้อมูลบริษัทไม่สำเร็จ");
        return;
      }
      setDirty(false);
      onNotify("success", "บันทึกข้อมูลบริษัทและช่องทางโซเชียลเรียบร้อยแล้ว");
    } catch {
      onNotify("error", "เกิดข้อผิดพลาดในการบันทึกข้อมูลบริษัท");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข้อมูลบริษัท...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="ข้อมูลบริษัทและช่องทางโซเชียล"
        description="แก้ไขชื่อบริษัท เบอร์สายด่วน ลิงก์ Facebook / LINE / YouTube / TikTok ภาพหน้าปก และเรื่องราวองค์กร"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
      />

      {/* Core Identity */}
      <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-5">
        <h3 className="font-heading text-base font-bold text-ink-primary">
          ข้อมูลพื้นฐานและติดต่อหลัก
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="ชื่อแบรนด์ (ภาษาไทย)" required>
            <input
              type="text"
              value={data.brandNameTh}
              onChange={(e) => update({ brandNameTh: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="ชื่อแบรนด์ (ภาษาอังกฤษ)" required>
            <input
              type="text"
              value={data.brandNameEn}
              onChange={(e) => update({ brandNameEn: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="ชื่อนิติบุคคล (ภาษาไทย)" required>
            <input
              type="text"
              value={data.legalNameTh}
              onChange={(e) => update({ legalNameTh: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="ชื่อนิติบุคคล (ภาษาอังกฤษ)">
            <input
              type="text"
              value={data.legalNameEn}
              onChange={(e) => update({ legalNameEn: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="เบอร์สายด่วน (แสดงบนหน้าเว็บ)" required>
            <input
              type="text"
              value={data.hotline}
              onChange={(e) => {
                const hotline = e.target.value;
                update({
                  hotline,
                  hotlineHref: `tel:${hotline.replace(/[^0-9+]/g, "")}`,
                });
              }}
              className={`${inputClassName} font-numeric`}
            />
          </Field>
          <Field label="อีเมลติดต่อ">
            <input
              type="email"
              value={data.email}
              onChange={(e) => update({ email: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="เว็บไซต์หลัก (URL)">
            <input
              type="url"
              value={data.websiteUrl}
              onChange={(e) => update({ websiteUrl: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="ปีที่ก่อตั้ง (ค.ศ.)">
              <input
                type="number"
                value={data.foundedYear}
                onChange={(e) =>
                  update({ foundedYear: Number(e.target.value) || 0 })
                }
                className={`${inputClassName} font-numeric`}
              />
            </Field>
            <Field label="ประสบการณ์ (ปี)">
              <input
                type="number"
                value={data.yearsExperience}
                onChange={(e) =>
                  update({ yearsExperience: Number(e.target.value) || 0 })
                }
                className={`${inputClassName} font-numeric`}
              />
            </Field>
          </div>
        </div>

        <Field label="สโลแกน / Tagline">
          <input
            type="text"
            value={data.taglineTh}
            onChange={(e) => update({ taglineTh: e.target.value })}
            className={inputClassName}
          />
        </Field>
        <Field label="คำอธิบายสั้น (SEO & หน้าแรก)">
          <textarea
            rows={2}
            value={data.shortDescriptionTh}
            onChange={(e) => update({ shortDescriptionTh: e.target.value })}
            className={inputClassName}
          />
        </Field>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="ข้อความตัวแทนจำหน่ายอย่างเป็นทางการ (Footer)">
            <input
              type="text"
              value={data.authorizedDealerText}
              onChange={(e) => update({ authorizedDealerText: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="ข้อความเงื่อนไขราคา (Disclaimer)">
            <input
              type="text"
              value={data.priceDisclaimerText}
              onChange={(e) => update({ priceDisclaimerText: e.target.value })}
              className={inputClassName}
            />
          </Field>
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-ink-primary">
          ลิงก์โซเชียลมีเดียและ LINE Official
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Facebook Page URL">
            <input
              type="url"
              value={data.social.facebookUrl}
              onChange={(e) => updateSocial({ facebookUrl: e.target.value })}
              placeholder="https://www.facebook.com/Isuzutsh/"
              className={inputClassName}
            />
          </Field>
          <Field label="LINE Official URL">
            <input
              type="url"
              value={data.social.lineUrl}
              onChange={(e) => updateSocial({ lineUrl: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="LINE ID">
            <input
              type="text"
              value={data.social.lineId}
              onChange={(e) => updateSocial({ lineId: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="YouTube URL">
            <input
              type="url"
              value={data.social.youtubeUrl ?? ""}
              onChange={(e) => updateSocial({ youtubeUrl: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="TikTok URL">
            <input
              type="url"
              value={data.social.tiktokUrl ?? ""}
              onChange={(e) => updateSocial({ tiktokUrl: e.target.value })}
              className={inputClassName}
            />
          </Field>
          <Field label="Instagram URL">
            <input
              type="url"
              value={data.social.instagramUrl ?? ""}
              onChange={(e) => updateSocial({ instagramUrl: e.target.value })}
              className={inputClassName}
            />
          </Field>
        </div>
      </div>

      {/* Brand Assets */}
      <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-ink-primary">
          รูปภาพแบรนด์และภาพหน้าปกหลัก
        </h3>
        <FileUploadField
          label="ภาพหน้าปก Hero หลัก"
          value={data.heroImagePath ?? ""}
          onChange={(url) => update({ heroImagePath: url })}
          onNotify={onNotify}
        />
        <FileUploadField
          label="โลโก้หลัก (พื้นขาว)"
          value={data.logoPath ?? ""}
          onChange={(url) => update({ logoPath: url })}
          onNotify={onNotify}
        />
        <FileUploadField
          label="โลโก้สีขาว (พื้นเข้ม)"
          value={data.logoWhitePath ?? ""}
          onChange={(url) => update({ logoWhitePath: url })}
          onNotify={onNotify}
        />
      </div>

      {/* Story & Highlights & Values */}
      <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-6">
        <StringListEditor
          label="เรื่องราวบริษัท (หน้าเกี่ยวกับเรา)"
          items={data.storyParagraphs}
          onChange={(storyParagraphs) => update({ storyParagraphs })}
          addLabel="เพิ่มย่อหน้า"
          multiline
        />

        {/* Highlights */}
        <div className="space-y-3 pt-4 border-t border-line-subtle">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-primary">
              ตัวเลขความน่าเชื่อถือ (Highlights)
            </span>
            <button
              type="button"
              onClick={() =>
                update({
                  highlights: [
                    ...data.highlights,
                    { label: "", value: "", detail: "" },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-white px-2.5 py-1 text-xs font-medium text-brand-navy hover:border-brand-navy"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มจุดเด่น
            </button>
          </div>
          <div className="space-y-3">
            {data.highlights.map((h, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-2.5 rounded-lg border border-line-subtle bg-surface-canvas p-3 items-start"
              >
                <div className="md:col-span-2">
                  <input
                    type="text"
                    placeholder="เช่น 38+"
                    value={h.value}
                    onChange={(e) => {
                      const next = [...data.highlights];
                      next[idx] = { ...h, value: e.target.value };
                      update({ highlights: next });
                    }}
                    className={`${inputClassName} font-numeric font-bold`}
                  />
                </div>
                <div className="md:col-span-3">
                  <input
                    type="text"
                    placeholder="หัวข้อ"
                    value={h.label}
                    onChange={(e) => {
                      const next = [...data.highlights];
                      next[idx] = { ...h, label: e.target.value };
                      update({ highlights: next });
                    }}
                    className={inputClassName}
                  />
                </div>
                <div className="md:col-span-6">
                  <input
                    type="text"
                    placeholder="คำอธิบาย"
                    value={h.detail}
                    onChange={(e) => {
                      const next = [...data.highlights];
                      next[idx] = { ...h, detail: e.target.value };
                      update({ highlights: next });
                    }}
                    className={inputClassName}
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      update({
                        highlights: data.highlights.filter((_, i) => i !== idx),
                      })
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-white text-ink-muted hover:text-brand-red"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="space-y-3 pt-4 border-t border-line-subtle">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-primary">
              หลักการทำงาน / ค่านิยมองค์กร (Values)
            </span>
            <button
              type="button"
              onClick={() =>
                update({
                  values: [...data.values, { title: "", description: "" }],
                })
              }
              className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-white px-2.5 py-1 text-xs font-medium text-brand-navy hover:border-brand-navy"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มหลักการทำงาน
            </button>
          </div>
          <div className="space-y-3">
            {data.values.map((v, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-2.5 rounded-lg border border-line-subtle bg-surface-canvas p-3 items-start"
              >
                <div className="md:col-span-4">
                  <input
                    type="text"
                    placeholder="หัวข้อ"
                    value={v.title}
                    onChange={(e) => {
                      const next = [...data.values];
                      next[idx] = { ...v, title: e.target.value };
                      update({ values: next });
                    }}
                    className={inputClassName}
                  />
                </div>
                <div className="md:col-span-7">
                  <input
                    type="text"
                    placeholder="คำอธิบาย"
                    value={v.description}
                    onChange={(e) => {
                      const next = [...data.values];
                      next[idx] = { ...v, description: e.target.value };
                      update({ values: next });
                    }}
                    className={inputClassName}
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      update({
                        values: data.values.filter((_, i) => i !== idx),
                      })
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-white text-ink-muted hover:text-brand-red"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
