"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type {
  VehicleCategory,
  VehicleColor,
  VehicleModel,
  VehicleTrim,
} from "@/types/dealer";
import { formatBaht } from "@/lib/utils";
import { Button } from "@/components/ui";
import { createId, type ToastItem } from "./admin-types";
import {
  EditorHeader,
  Field,
  FileUploadField,
  StringListEditor,
  inputClassName,
} from "./AdminFields";

const CATEGORY_OPTIONS: { value: VehicleCategory; label: string }[] = [
  { value: "pickup-4door", label: "รถปิกอัพ 4 ประตู" },
  { value: "pickup-2door", label: "รถปิกอัพ 2 ประตู (Spacecab)" },
  { value: "pickup-single", label: "รถปิกอัพตอนเดียว (Spark)" },
  { value: "pickup-4x4", label: "รถปิกอัพ 4x4 (V-Cross)" },
  { value: "ppv", label: "รถอเนกประสงค์ 7 ที่นั่ง (MU-X)" },
  { value: "commercial", label: "รถบรรทุกเชิงพาณิชย์" },
];

function createEmptyModel(): VehicleModel {
  const id = createId("model");
  return {
    id,
    slug: id,
    name: "ISUZU NEW MODEL",
    nameTh: "อีซูซุ รุ่นใหม่",
    category: "pickup-4door",
    categoryLabelTh: "รถปิกอัพ 4 ประตู",
    taglineTh: "",
    descriptionTh: "",
    startingPrice: 799000,
    monthlyEstimate: 9900,
    featured: false,
    badge: "",
    image: "/assets/placeholders/car-hilander.svg",
    gallery: [],
    brochureUrl: "",
    specs: {
      engine: "2.2 Ddi / 3.0 Ddi",
      maxPower: "",
      maxTorque: "",
      transmission: "เกียร์ธรรมดา / เกียร์อัตโนมัติ",
      fuelType: "ดีเซล",
      warranty: "รับประกัน 3 ปี หรือ 100,000 กม.",
    },
    keyFeatures: [],
    colors: [
      { nameTh: "ขาวมุก", nameEn: "Dolomite White Pearl", hex: "#F4F5F7", extraPrice: 7000 },
    ],
    trims: [
      {
        id: createId("trim"),
        name: "รุ่นมาตรฐาน",
        engine: "2.2 Ddi",
        transmission: "เกียร์ธรรมดา 6 จังหวะ",
        drivetrain: "ขับเคลื่อน 2 ล้อ",
        price: 799000,
        isPopular: true,
      },
    ],
  };
}

export function ModelsEditor({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [models, setModels] = React.useState<VehicleModel[]>([]);
  const [selectedId, setSelectedId] = React.useState<string>("");
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/data/models", { cache: "no-store" });
        if (!res.ok) throw new Error();
        const json = await res.json();
        const list: VehicleModel[] = Array.isArray(json.data)
          ? json.data
          : Array.isArray(json)
            ? json
            : [];
        if (active) {
          setModels(list);
          if (list[0]) setSelectedId(list[0].id);
        }
      } catch {
        if (active) onNotify("error", "ไม่สามารถโหลดข้อมูลรุ่นรถได้");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [onNotify]);

  const current = models.find((m) => m.id === selectedId) ?? models[0] ?? null;

  const updateModel = (id: string, patch: Partial<VehicleModel>) => {
    setModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
    );
    setDirty(true);
  };

  const addModel = () => {
    const fresh = createEmptyModel();
    setModels((prev) => [...prev, fresh]);
    setSelectedId(fresh.id);
    setDirty(true);
  };

  const deleteModel = (id: string) => {
    if (!window.confirm("ยืนยันการลบรุ่นรถนี้ใช่หรือไม่?")) return;
    setModels((prev) => {
      const next = prev.filter((m) => m.id !== id);
      if (selectedId === id) setSelectedId(next[0]?.id ?? "");
      return next;
    });
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data/models", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(models),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        onNotify("error", json.error || "บันทึกข้อมูลรุ่นรถไม่สำเร็จ");
        return;
      }
      setDirty(false);
      onNotify("success", `บันทึกข้อมูลรุ่นรถทั้งหมด (${models.length} รุ่น) เรียบร้อย`);
    } catch {
      onNotify("error", "เกิดข้อผิดพลาดในการบันทึกข้อมูลรุ่นรถ");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        กำลังโหลดข้อมูลรุ่นรถ...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <EditorHeader
        title="จัดการรุ่นรถ ราคา รุ่นย่อย และสีตัวถัง"
        description="เพิ่ม แก้ไข หรือลบรุ่นรถ ราคาเริ่มต้น สเปก โบรชัวร์ PDF รุ่นย่อย (Trims) และสีตัวถัง (Colors)"
        saving={saving}
        dirty={dirty}
        onSave={handleSave}
        extraAction={
          <Button variant="secondary" size="md" onClick={addModel}>
            <Plus className="h-4 w-4" />
            เพิ่มรุ่นรถใหม่
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Model Selector List */}
        <div className="lg:col-span-4 space-y-2">
          {models.map((m) => {
            const isActive = current?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors flex items-center gap-3 ${
                  isActive
                    ? "border-brand-red bg-brand-red-tint/50"
                    : "border-line-subtle bg-white hover:border-line-strong"
                }`}
              >
                <div className="h-12 w-16 shrink-0 rounded-lg studio-backdrop border border-line-subtle overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.nameTh}
                    className="h-full w-full object-contain p-1"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-sm font-bold text-ink-primary truncate">
                    {m.nameTh}
                  </div>
                  <div className="text-xs text-ink-secondary font-numeric tabular-nums">
                    เริ่ม {formatBaht(m.startingPrice)} บ. • {m.trims.length} รุ่นย่อย
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Model Form */}
        {current && (
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-line-subtle">
                <h3 className="font-heading text-lg font-bold text-ink-primary">
                  {current.nameTh}
                </h3>
                <button
                  type="button"
                  onClick={() => deleteModel(current.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-brand-red-tint px-3 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  ลบรุ่นนี้
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="ชื่อรุ่น (ภาษาไทย)" required>
                  <input
                    type="text"
                    value={current.nameTh}
                    onChange={(e) =>
                      updateModel(current.id, { nameTh: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
                <Field label="ชื่อรุ่น (ภาษาอังกฤษ)" required>
                  <input
                    type="text"
                    value={current.name}
                    onChange={(e) =>
                      updateModel(current.id, { name: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
                <Field label="Slug (URL เช่น dmax-hi-lander-4-door)" required>
                  <input
                    type="text"
                    value={current.slug}
                    onChange={(e) =>
                      updateModel(current.id, { slug: e.target.value })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
                <Field label="หมวดหมู่รถ">
                  <select
                    value={current.category}
                    onChange={(e) => {
                      const cat = e.target.value as VehicleCategory;
                      const found = CATEGORY_OPTIONS.find((o) => o.value === cat);
                      updateModel(current.id, {
                        category: cat,
                        categoryLabelTh: found?.label ?? current.categoryLabelTh,
                      });
                    }}
                    className={inputClassName}
                  >
                    {CATEGORY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="ราคาเริ่มต้น (บาท)" required>
                  <input
                    type="number"
                    value={current.startingPrice}
                    onChange={(e) =>
                      updateModel(current.id, {
                        startingPrice: Number(e.target.value) || 0,
                      })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
                <Field label="ค่างวดประมาณการเริ่มต้น (บาท/เดือน)">
                  <input
                    type="number"
                    value={current.monthlyEstimate}
                    onChange={(e) =>
                      updateModel(current.id, {
                        monthlyEstimate: Number(e.target.value) || 0,
                      })
                    }
                    className={`${inputClassName} font-numeric`}
                  />
                </Field>
                <Field label="ป้ายกำกับ (Badge เช่น รุ่นยอดนิยม / ใหม่)">
                  <input
                    type="text"
                    value={current.badge ?? ""}
                    onChange={(e) =>
                      updateModel(current.id, { badge: e.target.value })
                    }
                    className={inputClassName}
                  />
                </Field>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-primary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(current.featured)}
                      onChange={(e) =>
                        updateModel(current.id, { featured: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-line-strong text-brand-red focus:ring-brand-red"
                    />
                    แสดงเป็นรุ่นเด่นในหน้าแรก
                  </label>
                </div>
              </div>

              <Field label="คำโปรยสั้น (Tagline)">
                <input
                  type="text"
                  value={current.taglineTh}
                  onChange={(e) =>
                    updateModel(current.id, { taglineTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>
              <Field label="รายละเอียดรุ่นรถ">
                <textarea
                  rows={3}
                  value={current.descriptionTh}
                  onChange={(e) =>
                    updateModel(current.id, { descriptionTh: e.target.value })
                  }
                  className={inputClassName}
                />
              </Field>

              <FileUploadField
                label="รูปภาพหลักรุ่นรถ (PNG พื้นใสหรือ JPG/WebP)"
                value={current.image}
                onChange={(image) => updateModel(current.id, { image })}
                onNotify={onNotify}
              />

              <FileUploadField
                label="ไฟล์โบรชัวร์ PDF (ถ้ามี)"
                value={current.brochureUrl ?? ""}
                onChange={(brochureUrl) =>
                  updateModel(current.id, { brochureUrl })
                }
                accept="application/pdf"
                kind="pdf"
                onNotify={onNotify}
              />

              {/* Specs */}
              <div className="pt-4 border-t border-line-subtle space-y-3">
                <h4 className="text-xs font-bold text-ink-primary uppercase">
                  สเปกเครื่องยนต์และข้อมูลเทคนิค
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="เครื่องยนต์">
                    <input
                      type="text"
                      value={current.specs.engine}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: { ...current.specs, engine: e.target.value },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                  <Field label="กำลังสูงสุด">
                    <input
                      type="text"
                      value={current.specs.maxPower}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: { ...current.specs, maxPower: e.target.value },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                  <Field label="แรงบิดสูงสุด">
                    <input
                      type="text"
                      value={current.specs.maxTorque}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: {
                            ...current.specs,
                            maxTorque: e.target.value,
                          },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                  <Field label="ระบบส่งกำลัง">
                    <input
                      type="text"
                      value={current.specs.transmission}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: {
                            ...current.specs,
                            transmission: e.target.value,
                          },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                  <Field label="เชื้อเพลิง">
                    <input
                      type="text"
                      value={current.specs.fuelType}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: { ...current.specs, fuelType: e.target.value },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                  <Field label="การรับประกัน">
                    <input
                      type="text"
                      value={current.specs.warranty}
                      onChange={(e) =>
                        updateModel(current.id, {
                          specs: { ...current.specs, warranty: e.target.value },
                        })
                      }
                      className={inputClassName}
                    />
                  </Field>
                </div>
              </div>

              <StringListEditor
                label="จุดเด่นสำคัญ (Key Features)"
                items={current.keyFeatures}
                onChange={(keyFeatures) =>
                  updateModel(current.id, { keyFeatures })
                }
                addLabel="เพิ่มจุดเด่น"
              />
            </div>

            {/* Trims CRUD */}
            <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="font-heading text-base font-bold text-ink-primary">
                    รุ่นย่อยและราคา (Trims — {current.trims.length} รุ่นย่อย)
                  </h4>
                  <p className="text-xs text-ink-muted">
                    ราคาที่แสดงในตารางรุ่นย่อยและเครื่องคำนวณค่างวด
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    const nextTrim: VehicleTrim = {
                      id: createId("trim"),
                      name: "รุ่นย่อยใหม่",
                      engine: current.specs.engine,
                      transmission: "เกียร์อัตโนมัติ",
                      drivetrain: "ขับเคลื่อน 2 ล้อ",
                      price: current.startingPrice,
                      isPopular: false,
                    };
                    updateModel(current.id, {
                      trims: [...current.trims, nextTrim],
                    });
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  เพิ่มรุ่นย่อย
                </Button>
              </div>

              <div className="space-y-3">
                {current.trims.map((trim, idx) => (
                  <div
                    key={trim.id}
                    className="rounded-xl border border-line-subtle bg-surface-canvas p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-5">
                        <Field label="ชื่อรุ่นย่อย">
                          <input
                            type="text"
                            value={trim.name}
                            onChange={(e) => {
                              const next = [...current.trims];
                              next[idx] = { ...trim, name: e.target.value };
                              updateModel(current.id, { trims: next });
                            }}
                            className={inputClassName}
                          />
                        </Field>
                      </div>
                      <div className="sm:col-span-4">
                        <Field label="ราคา (บาท)">
                          <input
                            type="number"
                            value={trim.price}
                            onChange={(e) => {
                              const next = [...current.trims];
                              next[idx] = {
                                ...trim,
                                price: Number(e.target.value) || 0,
                              };
                              updateModel(current.id, { trims: next });
                            }}
                            className={`${inputClassName} font-numeric font-semibold`}
                          />
                        </Field>
                      </div>
                      <div className="sm:col-span-3 flex items-end justify-between gap-2 pb-1">
                        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(trim.isPopular)}
                            onChange={(e) => {
                              const next = [...current.trims];
                              next[idx] = {
                                ...trim,
                                isPopular: e.target.checked,
                              };
                              updateModel(current.id, { trims: next });
                            }}
                            className="h-4 w-4 rounded text-brand-red"
                          />
                          ยอดนิยม
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateModel(current.id, {
                              trims: current.trims.filter((_, i) => i !== idx),
                            })
                          }
                          aria-label="ลบรุ่นย่อย"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-white text-ink-muted hover:text-brand-red"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Field label="เครื่องยนต์">
                        <input
                          type="text"
                          value={trim.engine}
                          onChange={(e) => {
                            const next = [...current.trims];
                            next[idx] = { ...trim, engine: e.target.value };
                            updateModel(current.id, { trims: next });
                          }}
                          className={inputClassName}
                        />
                      </Field>
                      <Field label="เกียร์">
                        <input
                          type="text"
                          value={trim.transmission}
                          onChange={(e) => {
                            const next = [...current.trims];
                            next[idx] = {
                              ...trim,
                              transmission: e.target.value,
                            };
                            updateModel(current.id, { trims: next });
                          }}
                          className={inputClassName}
                        />
                      </Field>
                      <Field label="ระบบขับเคลื่อน">
                        <input
                          type="text"
                          value={trim.drivetrain}
                          onChange={(e) => {
                            const next = [...current.trims];
                            next[idx] = { ...trim, drivetrain: e.target.value };
                            updateModel(current.id, { trims: next });
                          }}
                          className={inputClassName}
                        />
                      </Field>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors CRUD */}
            <div className="rounded-xl border border-line-subtle bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-heading text-base font-bold text-ink-primary">
                  สีตัวถัง (Colors — {current.colors.length} สี)
                </h4>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    const nextColor: VehicleColor = {
                      nameTh: "สีใหม่",
                      nameEn: "New Color",
                      hex: "#D1D5DB",
                      extraPrice: 0,
                    };
                    updateModel(current.id, {
                      colors: [...current.colors, nextColor],
                    });
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  เพิ่มสีตัวถัง
                </Button>
              </div>

              <div className="space-y-2.5">
                {current.colors.map((color, idx) => (
                  <div
                    key={`${color.nameEn}-${idx}`}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 rounded-lg border border-line-subtle bg-surface-canvas p-3 items-center"
                  >
                    <div className="sm:col-span-1 flex items-center">
                      <input
                        type="color"
                        aria-label="เลือกโค้ดสี"
                        value={color.hex}
                        onChange={(e) => {
                          const next = [...current.colors];
                          next[idx] = { ...color, hex: e.target.value };
                          updateModel(current.id, { colors: next });
                        }}
                        className="h-9 w-11 rounded border border-line-strong bg-white cursor-pointer"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        placeholder="ชื่อสีภาษาไทย"
                        value={color.nameTh}
                        onChange={(e) => {
                          const next = [...current.colors];
                          next[idx] = { ...color, nameTh: e.target.value };
                          updateModel(current.id, { colors: next });
                        }}
                        className={inputClassName}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <input
                        type="text"
                        placeholder="ชื่อสีอังกฤษ"
                        value={color.nameEn}
                        onChange={(e) => {
                          const next = [...current.colors];
                          next[idx] = { ...color, nameEn: e.target.value };
                          updateModel(current.id, { colors: next });
                        }}
                        className={inputClassName}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <input
                        type="number"
                        placeholder="บวกเพิ่ม (บาท)"
                        value={color.extraPrice ?? 0}
                        onChange={(e) => {
                          const next = [...current.colors];
                          next[idx] = {
                            ...color,
                            extraPrice: Number(e.target.value) || 0,
                          };
                          updateModel(current.id, { colors: next });
                        }}
                        className={`${inputClassName} font-numeric`}
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          updateModel(current.id, {
                            colors: current.colors.filter((_, i) => i !== idx),
                          })
                        }
                        aria-label="ลบสี"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-white text-ink-muted hover:text-brand-red"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
