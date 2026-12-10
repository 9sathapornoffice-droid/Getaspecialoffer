"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  Check,
  FileText,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import type { VehicleModel, VehicleTrim } from "@/types/dealer";
import { Badge, Button, ButtonLink } from "@/components/ui";
import { cn, formatBaht } from "@/lib/utils";

interface CompareSlot {
  modelSlug: string;
  trimId: string;
}

interface ResolvedSlot {
  slotIndex: number;
  model: VehicleModel;
  trim: VehicleTrim;
}

function getDefaultTrimId(model: VehicleModel): string {
  return (model.trims.find((t) => t.isPopular) ?? model.trims[0])?.id ?? "";
}

function getSafetySummary(model: VehicleModel): string {
  switch (model.category) {
    case "ppv":
      return "โครงสร้างนิรภัย, ถุงลมนิรภัยรอบคัน, ระบบช่วยเตือนและช่วยควบคุมการขับขี่รอบคัน, กล้องมองหลัง";
    case "pickup-4x4":
      return "ระบบควบคุมการทรงตัว, ระบบช่วยขับขี่บนทางลาดชัน, กล้องมองหลังและระบบช่วยเตือนความปลอดภัยรอบคัน";
    case "commercial":
      return "โครงสร้างหัวเก๋งนิรภัย, ระบบเบรกมาตรฐานรถบรรทุก, ทัศนวิสัยห้องโดยสารมุมกว้าง";
    default:
      return "โครงสร้างตัวถังนิรภัย, ระบบเบรก ABS/EBD, ถุงลมนิรภัยคู่หน้า และกล้องมองหลังในรุ่นที่รองรับ";
  }
}

export interface ModelCompareClientProps {
  models: VehicleModel[];
  priceDisclaimer: string;
}

export function ModelCompareClient({
  models,
  priceDisclaimer,
}: ModelCompareClientProps) {
  const searchParams = useSearchParams();
  const [onlyDifferences, setOnlyDifferences] = React.useState(false);

  const buildInitialSlots = React.useCallback((): CompareSlot[] => {
    const param = searchParams.get("models");
    const slugs = param
      ? param
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    const matchedModels = slugs
      .map((slug) => models.find((m) => m.slug === slug))
      .filter((m): m is VehicleModel => Boolean(m))
      .slice(0, 3);

    if (matchedModels.length >= 2) {
      return matchedModels.map((m) => ({
        modelSlug: m.slug,
        trimId: getDefaultTrimId(m),
      }));
    }

    if (matchedModels.length === 1) {
      const first = matchedModels[0];
      const second =
        models.find((m) => m.slug !== first.slug && m.featured) ??
        models.find((m) => m.slug !== first.slug) ??
        first;
      return [
        { modelSlug: first.slug, trimId: getDefaultTrimId(first) },
        { modelSlug: second.slug, trimId: getDefaultTrimId(second) },
      ];
    }

    // Default 2 popular models for instant comparison
    const defaultFirst = models[0];
    const defaultSecond =
      models.find((m) => m.category === "ppv") ?? models[1] ?? models[0];
    return [
      { modelSlug: defaultFirst.slug, trimId: getDefaultTrimId(defaultFirst) },
      { modelSlug: defaultSecond.slug, trimId: getDefaultTrimId(defaultSecond) },
    ];
  }, [models, searchParams]);

  const [slots, setSlots] = React.useState<CompareSlot[]>(buildInitialSlots);

  // Sync if user navigates with a different ?models= query
  const queryKey = searchParams.get("models") ?? "";
  React.useEffect(() => {
    setSlots(buildInitialSlots());
  }, [queryKey, buildInitialSlots]);

  const resolvedSlots: ResolvedSlot[] = React.useMemo(() => {
    return slots
      .map((slot, idx) => {
        const model = models.find((m) => m.slug === slot.modelSlug) ?? models[0];
        if (!model) return null;
        const trim =
          model.trims.find((t) => t.id === slot.trimId) ??
          model.trims[0];
        if (!trim) return null;
        return { slotIndex: idx, model, trim };
      })
      .filter((item): item is ResolvedSlot => item !== null);
  }, [slots, models]);

  const handleModelChange = (slotIdx: number, newSlug: string) => {
    const newModel = models.find((m) => m.slug === newSlug);
    if (!newModel) return;
    setSlots((prev) =>
      prev.map((slot, idx) =>
        idx === slotIdx
          ? { modelSlug: newModel.slug, trimId: getDefaultTrimId(newModel) }
          : slot
      )
    );
  };

  const handleTrimChange = (slotIdx: number, newTrimId: string) => {
    setSlots((prev) =>
      prev.map((slot, idx) =>
        idx === slotIdx ? { ...slot, trimId: newTrimId } : slot
      )
    );
  };

  const handleAddSlot = () => {
    if (slots.length >= 3) return;
    const usedSlugs = new Set(slots.map((s) => s.modelSlug));
    const nextModel =
      models.find((m) => !usedSlugs.has(m.slug)) ?? models[0];
    if (!nextModel) return;
    setSlots((prev) => [
      ...prev,
      { modelSlug: nextModel.slug, trimId: getDefaultTrimId(nextModel) },
    ]);
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (slots.length <= 2) return;
    setSlots((prev) => prev.filter((_, idx) => idx !== slotIdx));
  };

  const handleReset = () => {
    setOnlyDifferences(false);
    setSlots(buildInitialSlots());
  };

  const comparisonRows = React.useMemo(() => {
    const rows: {
      id: string;
      label: string;
      values: string[];
      isPrice?: boolean;
      isList?: boolean;
      listValues?: string[][];
    }[] = [
      {
        id: "price",
        label: "ราคาจำหน่าย",
        values: resolvedSlots.map((s) => `${formatBaht(s.trim.price)} บาท`),
        isPrice: true,
      },
      {
        id: "monthly",
        label: "ผ่อนเริ่มต้นประมาณ",
        values: resolvedSlots.map(
          (s) => `${formatBaht(s.model.monthlyEstimate)} บาท/เดือน`
        ),
        isPrice: true,
      },
      {
        id: "category",
        label: "ประเภทรถ",
        values: resolvedSlots.map((s) => s.model.categoryLabelTh),
      },
      {
        id: "engine",
        label: "เครื่องยนต์",
        values: resolvedSlots.map((s) => s.trim.engine),
      },
      {
        id: "power",
        label: "กำลังสูงสุด",
        values: resolvedSlots.map((s) => s.model.specs.maxPower),
      },
      {
        id: "torque",
        label: "แรงบิดสูงสุด",
        values: resolvedSlots.map((s) => s.model.specs.maxTorque),
      },
      {
        id: "transmission",
        label: "ระบบส่งกำลัง",
        values: resolvedSlots.map((s) => s.trim.transmission),
      },
      {
        id: "drivetrain",
        label: "ระบบขับเคลื่อน",
        values: resolvedSlots.map((s) => s.trim.drivetrain),
      },
      {
        id: "fuel",
        label: "เชื้อเพลิง",
        values: resolvedSlots.map((s) => s.model.specs.fuelType),
      },
      {
        id: "safety",
        label: "ระบบความปลอดภัย",
        values: resolvedSlots.map((s) => getSafetySummary(s.model)),
      },
      {
        id: "colors",
        label: "สีตัวถังที่มีให้เลือก",
        values: resolvedSlots.map(
          (s) =>
            `${s.model.colors.length} สี (${s.model.colors
              .map((c) => c.nameTh)
              .join(", ")})`
        ),
      },
      {
        id: "warranty",
        label: "การรับประกัน",
        values: resolvedSlots.map((s) => s.model.specs.warranty),
      },
      {
        id: "features",
        label: "จุดเด่นสำคัญ",
        values: resolvedSlots.map((s) => s.model.keyFeatures.join(" | ")),
        isList: true,
        listValues: resolvedSlots.map((s) => s.model.keyFeatures),
      },
    ];

    return rows.map((row) => {
      const uniqueValues = new Set(row.values);
      const isDifferent = uniqueValues.size > 1;
      return { ...row, isDifferent };
    });
  }, [resolvedSlots]);

  const visibleRows = onlyDifferences
    ? comparisonRows.filter((row) => row.isDifferent)
    : comparisonRows;

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line-subtle bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 shadow-card">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-3 select-none">
            <input
              type="checkbox"
              checked={onlyDifferences}
              onChange={(e) => setOnlyDifferences(e.target.checked)}
              className="h-5 w-5 rounded border-line-strong text-brand-red focus:ring-brand-red accent-[#E11D24]"
            />
            <span className="text-sm font-semibold text-ink-primary">
              แสดงเฉพาะจุดที่ต่างกัน
            </span>
          </label>
          <span className="text-xs text-ink-muted">
            กำลังเปรียบเทียบ{" "}
            <strong className="tabular-price text-ink-primary">
              {resolvedSlots.length}
            </strong>{" "}
            / 3 รุ่น
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {slots.length < 3 && (
            <Button variant="navy" size="sm" onClick={handleAddSlot}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>เพิ่มรุ่นที่ 3</span>
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>รีเซ็ตการเปรียบเทียบ</span>
          </Button>
        </div>
      </div>

      {/* Comparison Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-line-subtle bg-white shadow-card">
        <table className="w-full min-w-[740px] border-collapse text-left">
          {/* Sticky Column Headers */}
          <thead className="sticky top-16 lg:top-[72px] z-20 bg-white shadow-sm">
            <tr className="border-b border-line-subtle align-top">
              <th className="w-44 sm:w-52 bg-surface-canvas p-4 sm:p-5 align-middle">
                <p className="font-heading text-base font-bold text-ink-primary">
                  หัวข้อเปรียบเทียบ
                </p>
                <p className="mt-1 text-xs font-normal text-ink-secondary">
                  เลือกรุ่นรถและรุ่นย่อยได้สูงสุด 3 คันพร้อมกัน
                </p>
              </th>

              {resolvedSlots.map((slot) => (
                <th
                  key={`${slot.slotIndex}-${slot.model.slug}`}
                  className="min-w-[230px] border-l border-line-subtle bg-white p-4 sm:p-5 font-normal"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="navy">รุ่นที่ {slot.slotIndex + 1}</Badge>
                      {slots.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(slot.slotIndex)}
                          aria-label={`ลบรุ่นที่ ${slot.slotIndex + 1}`}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-ink-muted hover:bg-brand-red-tint hover:text-brand-red transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>นำออก</span>
                        </button>
                      )}
                    </div>

                    {/* Model Selector */}
                    <div className="space-y-2">
                      <select
                        aria-label={`เลือกรุ่นรถ ช่องที่ ${slot.slotIndex + 1}`}
                        value={slot.model.slug}
                        onChange={(e) =>
                          handleModelChange(slot.slotIndex, e.target.value)
                        }
                        className="min-h-[40px] w-full rounded-lg border border-line-strong bg-surface-canvas px-3 text-sm font-semibold text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                      >
                        {models.map((m) => (
                          <option key={m.slug} value={m.slug}>
                            {m.name}
                          </option>
                        ))}
                      </select>

                      {/* Trim Selector */}
                      <select
                        aria-label={`เลือกรุ่นย่อย ช่องที่ ${slot.slotIndex + 1}`}
                        value={slot.trim.id}
                        onChange={(e) =>
                          handleTrimChange(slot.slotIndex, e.target.value)
                        }
                        className="min-h-[38px] w-full rounded-lg border border-line-subtle bg-white px-3 text-xs font-medium text-ink-secondary focus:border-brand-red focus:outline-none"
                      >
                        {slot.model.trims.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name} ({formatBaht(t.price)} บ.)
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Car Image */}
                    <Link
                      href={`/models/${slot.model.slug}`}
                      className="studio-backdrop block aspect-[16/9] overflow-hidden rounded-xl border border-line-subtle p-3"
                    >
                      <img
                        src={slot.model.image}
                        alt={slot.model.nameTh}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    {/* Price & Quick CTAs */}
                    <div>
                      <p className="tabular-price font-heading text-xl font-bold text-ink-primary">
                        {formatBaht(slot.trim.price)}{" "}
                        <span className="text-xs font-medium text-ink-secondary">
                          บาท
                        </span>
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                        <ButtonLink
                          href={`/calculator?model=${slot.model.slug}&trim=${slot.trim.id}`}
                          variant="secondary"
                          size="sm"
                          fullWidth
                          className="px-2 text-xs"
                        >
                          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>คำนวณผ่อน</span>
                        </ButtonLink>
                        <ButtonLink
                          href={`/register?model=${slot.model.slug}&trim=${slot.trim.id}`}
                          variant="primary"
                          size="sm"
                          fullWidth
                          className="px-2 text-xs"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>ขอราคา</span>
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line-subtle text-sm">
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={resolvedSlots.length + 1}
                  className="px-6 py-12 text-center text-ink-secondary"
                >
                  รุ่นรถและรุ่นย่อยที่เลือกมีข้อมูลเหมือนกันทุกหัวข้อ ลองเปลี่ยนรุ่นย่อยหรือปิดตัวกรอง &ldquo;แสดงเฉพาะจุดที่ต่างกัน&rdquo;
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className={cn(
                    "transition-colors",
                    row.isDifferent && onlyDifferences
                      ? "bg-brand-gold-tint/35"
                      : "hover:bg-surface-canvas/60"
                  )}
                >
                  <th
                    scope="row"
                    className="bg-surface-canvas/80 px-4 py-4 sm:px-5 font-semibold text-ink-primary align-top"
                  >
                    <div className="flex items-center gap-2">
                      <span>{row.label}</span>
                      {row.isDifferent && (
                        <span
                          title="มีความแตกต่างระหว่างรุ่นที่เลือก"
                          className="h-2 w-2 shrink-0 rounded-full bg-brand-red"
                        />
                      )}
                    </div>
                  </th>

                  {row.isList && row.listValues
                    ? row.listValues.map((features, idx) => (
                        <td
                          key={`${row.id}-${idx}`}
                          className={cn(
                            "border-l border-line-subtle px-4 py-4 sm:px-5 align-top",
                            row.isDifferent && "bg-brand-red-tint/20"
                          )}
                        >
                          <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                            {features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))
                    : row.values.map((val, idx) => (
                        <td
                          key={`${row.id}-${idx}`}
                          className={cn(
                            "border-l border-line-subtle px-4 py-4 sm:px-5 align-top text-ink-secondary",
                            row.isPrice &&
                              "tabular-price font-heading font-bold text-ink-primary text-base",
                            row.isDifferent && "bg-brand-red-tint/20 text-ink-primary"
                          )}
                        >
                          {val}
                        </td>
                      ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Legend & Disclaimer */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-ink-muted">
        <p className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-red" />
          <span>จุดสีแดงแสดงหัวข้อที่มีความแตกต่างกันระหว่างรุ่นที่เลือก</span>
        </p>
        <p>* {priceDisclaimer}</p>
      </div>
    </div>
  );
}
