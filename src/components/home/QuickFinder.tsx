"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, RotateCcw, Search } from "lucide-react";
import { Badge, Button, ButtonLink, Container, SectionHeader } from "@/components/ui";
import { companyData, modelsData } from "@/lib/data";
import { cn, formatBaht } from "@/lib/utils";
import type { VehicleModel } from "@/types/dealer";

type BodyTypeFilter = "all" | "pickup" | "suv" | "commercial";
type BudgetFilter = "all" | "under-700k" | "700k-1m" | "over-1m";

const BODY_TYPE_OPTIONS: { value: BodyTypeFilter; label: string }[] = [
  { value: "all", label: "ทุกประเภท" },
  { value: "pickup", label: "ปิกอัพ (D-MAX)" },
  { value: "suv", label: "รถอเนกประสงค์ SUV (MU-X)" },
  { value: "commercial", label: "รถบรรทุกเพื่อการพาณิชย์" },
];

const BUDGET_OPTIONS: { value: BudgetFilter; label: string }[] = [
  { value: "all", label: "ทุกช่วงงบประมาณ" },
  { value: "under-700k", label: "ไม่เกิน 700,000 บาท" },
  { value: "700k-1m", label: "700,000 – 1,000,000 บาท" },
  { value: "over-1m", label: "1,000,000 บาทขึ้นไป" },
];

function matchesBodyType(model: VehicleModel, bodyType: BodyTypeFilter): boolean {
  if (bodyType === "all") return true;
  if (bodyType === "pickup") return model.category.startsWith("pickup-");
  if (bodyType === "suv") return model.category === "ppv";
  if (bodyType === "commercial") return model.category === "commercial";
  return true;
}

function matchesBudget(model: VehicleModel, budget: BudgetFilter): boolean {
  if (budget === "all") return true;
  const minPrice = model.startingPrice;
  const maxPrice = model.trims.reduce(
    (max, trim) => Math.max(max, trim.price),
    model.startingPrice
  );

  if (budget === "under-700k") return minPrice <= 700000;
  if (budget === "700k-1m") return maxPrice >= 700000 && minPrice <= 1000000;
  if (budget === "over-1m") return maxPrice >= 1000000;
  return true;
}

export function QuickFinder() {
  const [bodyType, setBodyType] = React.useState<BodyTypeFilter>("all");
  const [selectedSlug, setSelectedSlug] = React.useState<string>("all");
  const [budget, setBudget] = React.useState<BudgetFilter>("all");

  const availableModelsForType = React.useMemo(
    () => modelsData.filter((m) => matchesBodyType(m, bodyType)),
    [bodyType]
  );

  const handleBodyTypeChange = (nextType: BodyTypeFilter) => {
    setBodyType(nextType);
    if (selectedSlug !== "all") {
      const stillValid = modelsData.some(
        (m) => m.slug === selectedSlug && matchesBodyType(m, nextType)
      );
      if (!stillValid) {
        setSelectedSlug("all");
      }
    }
  };

  const filteredModels = React.useMemo(() => {
    return availableModelsForType.filter((model) => {
      if (selectedSlug !== "all" && model.slug !== selectedSlug) return false;
      return matchesBudget(model, budget);
    });
  }, [availableModelsForType, selectedSlug, budget]);

  const hasActiveFilter =
    bodyType !== "all" || selectedSlug !== "all" || budget !== "all";

  const handleReset = () => {
    setBodyType("all");
    setSelectedSlug("all");
    setBudget("all");
  };

  return (
    <section
      aria-label="ค้นหารุ่นรถอีซูซุที่เหมาะกับคุณ"
      className="bg-surface-canvas py-14 lg:py-20 border-b border-line-subtle"
    >
      <Container>
        <SectionHeader
          title="ค้นหารถอีซูซุที่ใช่ใน 3 ขั้นตอน"
          description="เลือกประเภทรถ รุ่นที่สนใจ และงบประมาณ ระบบจะคัดกรองรุ่นรถพร้อมราคาเริ่มต้นให้ทันที"
          action={
            hasActiveFilter ? (
              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
                ล้างตัวกรอง
              </Button>
            ) : undefined
          }
        />

        {/* 3-Step Interactive Filter Bar */}
        <div className="mt-8 rounded-2xl border border-line-subtle bg-surface-white p-5 sm:p-6 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {/* Step 1: Body Type */}
            <div className="space-y-2">
              <label
                htmlFor="quick-finder-type"
                className="flex items-center gap-2 text-sm font-semibold text-ink-primary"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-semibold tabular-price">
                  1
                </span>
                ประเภทรถ
              </label>
              <select
                id="quick-finder-type"
                value={bodyType}
                onChange={(e) =>
                  handleBodyTypeChange(e.target.value as BodyTypeFilter)
                }
                className="w-full min-h-[46px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              >
                {BODY_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Model */}
            <div className="space-y-2">
              <label
                htmlFor="quick-finder-model"
                className="flex items-center gap-2 text-sm font-semibold text-ink-primary"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-semibold tabular-price">
                  2
                </span>
                รุ่นรถ
              </label>
              <select
                id="quick-finder-model"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full min-h-[46px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              >
                <option value="all">
                  ทุกรุ่นในประเภทนี้ ({availableModelsForType.length} รุ่น)
                </option>
                {availableModelsForType.map((model) => (
                  <option key={model.id} value={model.slug}>
                    {model.nameTh}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Budget */}
            <div className="space-y-2">
              <label
                htmlFor="quick-finder-budget"
                className="flex items-center gap-2 text-sm font-semibold text-ink-primary"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-navy text-white text-xs font-semibold tabular-price">
                  3
                </span>
                งบประมาณ
              </label>
              <select
                id="quick-finder-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value as BudgetFilter)}
                className="w-full min-h-[46px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Category Pills for fast 1-tap mobile filtering */}
          <div className="mt-4 pt-4 border-t border-line-subtle flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {BODY_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleBodyTypeChange(opt.value)}
                  className={cn(
                    "min-h-[36px] rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors",
                    bodyType === opt.value
                      ? "bg-brand-red text-white"
                      : "bg-surface-canvas text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary">
              พบ{" "}
              <span className="tabular-price font-semibold text-ink-primary">
                {filteredModels.length}
              </span>{" "}
              รุ่นที่ตรงกับเงื่อนไข
            </p>
          </div>
        </div>

        {/* Live Filtered Results */}
        {filteredModels.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-line-subtle bg-surface-white p-10 text-center space-y-4">
            <div className="mx-auto inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-canvas text-ink-secondary">
              <Search className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-ink-primary">
                ไม่พบรุ่นรถที่ตรงกับช่วงงบประมาณที่เลือก
              </h3>
              <p className="text-sm text-ink-secondary">
                ลองปรับช่วงงบประมาณหรือล้างตัวกรองเพื่อดูรุ่นรถอีซูซุทั้งหมดที่พร้อมให้บริการ
              </p>
            </div>
            <Button variant="secondary" size="md" onClick={handleReset}>
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
              แสดงรุ่นรถทั้งหมด
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredModels.map((model) => (
              <article
                key={model.id}
                className="group rounded-2xl border border-line-subtle bg-surface-white overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
              >
                <Link
                  href={`/models/${model.slug}`}
                  className="relative block studio-backdrop aspect-[16/10] p-4 overflow-hidden"
                >
                  <div className="absolute top-3 left-3 z-10">
                    <Badge variant="navy">{model.categoryLabelTh}</Badge>
                  </div>
                  <img
                    src={model.image}
                    alt={model.nameTh}
                    className="w-full h-full object-contain transition-transform duration-500 ease-expo-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <Link
                      href={`/models/${model.slug}`}
                      className="block font-heading text-lg font-bold text-ink-primary group-hover:text-brand-red transition-colors"
                    >
                      {model.nameTh}
                    </Link>
                    <p className="text-sm text-ink-secondary line-clamp-2">
                      {model.taglineTh}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-end justify-between gap-2 pt-3 border-t border-line-subtle">
                      <div>
                        <span className="block text-xs text-ink-secondary">
                          ราคาเริ่มต้น
                        </span>
                        <span className="tabular-price text-xl font-bold text-ink-primary">
                          {formatBaht(model.startingPrice)}{" "}
                          <span className="text-sm font-medium text-ink-secondary">
                            บาท
                          </span>
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs text-ink-secondary">
                          ผ่อนเริ่มต้น
                        </span>
                        <span className="tabular-price text-sm font-semibold text-brand-red">
                          {formatBaht(model.monthlyEstimate)} บ./ด.
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <ButtonLink
                        href={`/models/${model.slug}`}
                        variant="navy"
                        size="sm"
                      >
                        ดูรายละเอียด
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </ButtonLink>
                      <ButtonLink
                        href={`/calculator?model=${model.slug}`}
                        variant="secondary"
                        size="sm"
                      >
                        <Calculator className="w-3.5 h-3.5" strokeWidth={1.75} />
                        คำนวณค่างวด
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-5 text-xs text-ink-muted">
          *{companyData.priceDisclaimerText} ค่างวดผ่อนเริ่มต้นคำนวณเบื้องต้นเพื่อประกอบการพิจารณาเท่านั้น
        </p>
      </Container>
    </section>
  );
}
