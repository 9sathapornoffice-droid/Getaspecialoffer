"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { Branch } from "@/types/dealer";
import { Button } from "@/components/ui";
import { createId, type ToastItem } from "./admin-types";
import {
  EditorHeader,
  Field,
  FileUploadField,
  StringListEditor,
  inputClassName,
} from "./AdminFields";

const DAY_LABELS = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];

export function BranchesEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [branches, setBranches] = React.useState<Branch[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/data/branches", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (active) setBranches(Array.isArray(json.data) ? json.data : []);
      } catch {
        if (active) onNotify("error", "ไม่สามารถโหลดข้อมูลสาขาได้");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [onNotify]);

  const updateBranch = (idx: number, patch: Partial<Branch>) => {
    setBranches((prev) =>
      prev.map((b, i) => (i === idx ? { ...b, ...patch } : b))
    );
    setDirty(true);
  };

  const toggleDay = (
    idx: number,
    target: "salesHours" | "serviceHours",
    day: number
  ) => {
    const branch = branches[idx];
    const current = branch[target].daysOpen;
    const nextDays = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day].sort((a, b) => a - b);
    updateBranch(idx, {
      [target]: { ...branch[target], daysOpen: nextDays },
    });
  };

  const addBranch = () => {
    const id = createId("branch");
    setBranches((prev) => [
      ...prev,
      {
        id,
        slug: id,
        nameTh: "อีซูซุ ตั้งเซียฮวด สาขาใหม่",
        shortNameTh: "สาขาใหม่",
        isHeadquarters: false,
        addressTh: "",
        district: "",
        province: "นครปฐม",
        postalCode: "73000",
        phone: "098-289-6888",
        phoneHref: "tel:0982896888",
        servicePhone: "098-289-6888",
        lineUrl: "https://line.me/R/ti/p/@ISUZUTSH",
        googleMapsUrl: "https://maps.google.com/?q=Isuzu+Tang+Sia+Huat",
        coordinates: { lat: 13.8199, lng: 100.0622 },
        salesHours: {
          open: "08:00",
          close: "17:00",
          daysOpen: [1, 2, 3, 4, 5, 6],
          displayTh: "จันทร์ – เสาร์ 08:00 – 17:00 น.",
        },
        serviceHours: {
          open: "08:00",
          close: "17:00",
          daysOpen: [1, 2, 3, 4, 5, 6],
          displayTh: "จันทร์ – เสาร์ 08:00 – 17:00 น.",
        },
        services: ["โชว์รูมจำหน่ายรถใหม่ทุกรุ่น", "ศูนย์บริการเช็กระยะและซ่อมบำรุง"],
        image: "/assets/placeholders/branch-showroom.svg",
      },
    ]);
    setDirty(true);
  };

  const removeBranch = (idx: number) => {
    if (!window.confirm("ยืนยันการลบสาขานี้ใช่หรือไม่?")) return;
    setBranches((prev) => prev.filter((_, i) => i !== idx));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data/branches", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(branches),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "บันทึกข้อมูลสาขาไม่สำเร็จ");
        return;
      }
      setDirty(false);
      onNotify("success", `บันทึกข้อมูลสาขาทั้งหมด (${branches.length} สาขา) เรียบร้อย`);
    } catch {
      onNotify("error", "เกิดข้อผิดพลาดในการบันทึกข้อมูลสาขา");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข้อมูลสาขา...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการสาขาและเวลาทำการ"
        description="แก้ไขที่อยู่ เบอร์โทร พิกัดแผนที่ Google Maps และเวลาเปิด-ปิดของแต่ละสาขา"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button variant="secondary" size="md" onClick={addBranch}>
            <Plus className="h-4 w-4" />
            เพิ่มสาขาใหม่
          </Button>
        }
      />

      <div className="space-y-5">
        {branches.map((branch, idx) => (
          <article
            key={branch.id}
            className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line-subtle">
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {branch.nameTh}
              </h3>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(branch.isHeadquarters)}
                    onChange={(e) =>
                      updateBranch(idx, { isHeadquarters: e.target.checked })
                    }
                    className="h-4 w-4 rounded text-brand-red"
                  />
                  สำนักงานใหญ่
                </label>
                <button
                  type="button"
                  onClick={() => removeBranch(idx)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-brand-red-tint px-2.5 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  ลบสาขา
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="ชื่อสาขา (เต็ม)" required>
                <input
                  type="text"
                  value={branch.nameTh}
                  onChange={(e) =>
                    updateBranch(idx, { nameTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="ชื่อย่อสาขา">
                <input
                  type="text"
                  value={branch.shortNameTh}
                  onChange={(e) =>
                    updateBranch(idx, { shortNameTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="ที่อยู่ (เลขที่ / หมู่ / ถนน / ตำบล)">
                <input
                  type="text"
                  value={branch.addressTh}
                  onChange={(e) =>
                    updateBranch(idx, { addressTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <div className="grid grid-cols-3 gap-2.5">
                <Field label="อำเภอ">
                  <input
                    type="text"
                    value={branch.district}
                    onChange={(e) =>
                      updateBranch(idx, { district: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
                <Field label="จังหวัด">
                  <input
                    type="text"
                    value={branch.province}
                    onChange={(e) =>
                      updateBranch(idx, { province: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
                <Field label="รหัสไปรษณีย์">
                  <input
                    type="text"
                    value={branch.postalCode}
                    onChange={(e) =>
                      updateBranch(idx, { postalCode: e.target.value })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
              </div>
              <Field label="เบอร์โทรฝ่ายขาย">
                <input
                  type="text"
                  value={branch.phone}
                  onChange={(e) =>
                    updateBranch(idx, {
                      phone: e.target.value,
                      phoneHref: `tel:${e.target.value.replace(/[^0-9+]/g, "")}`,
                    })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="เบอร์โทรศูนย์บริการ">
                <input
                  type="text"
                  value={branch.servicePhone ?? ""}
                  onChange={(e) =>
                    updateBranch(idx, { servicePhone: e.target.value })
                  }
                  className={`${inputClassName} font-numeric`}
                />
              </Field>
              <Field label="Google Maps URL">
                <input
                  type="url"
                  value={branch.googleMapsUrl}
                  onChange={(e) =>
                    updateBranch(idx, { googleMapsUrl: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="ละติจูด (Lat)">
                  <input
                    type="number"
                    step="0.0001"
                    value={branch.coordinates?.lat ?? ""}
                    onChange={(e) =>
                      updateBranch(idx, {
                        coordinates: {
                          lat: Number(e.target.value) || 0,
                          lng: branch.coordinates?.lng ?? 100,
                        },
                      })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
                <Field label="ลองจิจูด (Lng)">
                  <input
                    type="number"
                    step="0.0001"
                    value={branch.coordinates?.lng ?? ""}
                    onChange={(e) =>
                      updateBranch(idx, {
                        coordinates: {
                          lat: branch.coordinates?.lat ?? 13.8,
                          lng: Number(e.target.value) || 0,
                        },
                      })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
              </div>
            </div>

            {/* Hours */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(["salesHours", "serviceHours"] as const).map((key) => {
                const hrs = branch[key];
                const title =
                  key === "salesHours" ? "เวลาทำการฝ่ายขาย" : "เวลาทำการศูนย์บริการ";
                return (
                  <div
                    key={key}
                    className="rounded-lg border border-line-subtle bg-surface-canvas p-4 space-y-3"
                  >
                    <div className="text-xs font-bold text-ink-primary">
                      {title}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <Field label="เปิด (HH:mm)">
                        <input
                          type="text"
                          value={hrs.open}
                          onChange={(e) =>
                            updateBranch(idx, {
                              [key]: { ...hrs, open: e.target.value },
                            })
                          }
                          className={`${inputClassName} font-numeric`}
                        />
                      </Field>
                      <Field label="ปิด (HH:mm)">
                        <input
                          type="text"
                          value={hrs.close}
                          onChange={(e) =>
                            updateBranch(idx, {
                              [key]: { ...hrs, close: e.target.value },
                            })
                          }
                          className={`${inputClassName} font-numeric`}
                        />
                      </Field>
                    </div>
                    <Field label="ข้อความแสดงเวลาทำการ">
                      <input
                        type="text"
                        value={hrs.displayTh}
                        onChange={(e) =>
                          updateBranch(idx, {
                            [key]: { ...hrs, displayTh: e.target.value },
                          })
                        }
                        className={inputClassName}
                      />
                    </Field>
                    <div className="flex flex-wrap gap-1.5">
                      {DAY_LABELS.map((dLabel, dIdx) => {
                        const checked = hrs.daysOpen.includes(dIdx);
                        return (
                          <button
                            key={dLabel}
                            type="button"
                            onClick={() => toggleDay(idx, key, dIdx)}
                            className={`rounded-md px-2.5 py-1 text-xs font-semibold border transition-colors ${
                              checked
                                ? "bg-brand-navy text-white border-brand-navy"
                                : "bg-white text-ink-muted border-line-subtle"
                            }`}
                          >
                            {dLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <FileUploadField
              label="รูปภาพโชว์รูมสาขา"
              value={branch.image ?? ""}
              onChange={(image) => updateBranch(idx, { image })}
              onNotify={onNotify}
            />

            <StringListEditor
              label="บริการที่เปิดให้บริการในสาขานี้"
              items={branch.services}
              onChange={(services) => updateBranch(idx, { services })}
              addLabel="เพิ่มบริการ"
            />
          </article>
        ))}
      </div>
    </div>
  );
}
