"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Copy,
  FileText,
  Info,
  MessageCircle,
  PhoneCall,
  RotateCcw,
} from "lucide-react";
import type { CompanyInfo, VehicleModel } from "@/types/dealer";
import { Badge, Button, ButtonLink } from "@/components/ui";
import { cn, formatBaht } from "@/lib/utils";

const DOWN_PAYMENT_PRESETS = [15, 20, 25, 30];
const TERM_OPTIONS = [48, 60, 72, 84];
const INTEREST_PRESETS = [1.99, 2.59, 2.95, 3.49];

export interface InstallmentCalculatorClientProps {
  models: VehicleModel[];
  company: CompanyInfo;
}

export function InstallmentCalculatorClient({
  models,
  company,
}: InstallmentCalculatorClientProps) {
  const searchParams = useSearchParams();

  const initialModel = React.useMemo(() => {
    const slugParam = searchParams.get("model");
    return models.find((m) => m.slug === slugParam) ?? models[0];
  }, [models, searchParams]);

  const initialTrim = React.useMemo(() => {
    const trimParam = searchParams.get("trim");
    return (
      initialModel.trims.find((t) => t.id === trimParam) ??
      initialModel.trims.find((t) => t.isPopular) ??
      initialModel.trims[0]
    );
  }, [initialModel, searchParams]);

  const [selectedModelSlug, setSelectedModelSlug] = React.useState(
    initialModel.slug
  );
  const [selectedTrimId, setSelectedTrimId] = React.useState(
    initialTrim?.id ?? ""
  );
  const [selectedColorIdx, setSelectedColorIdx] = React.useState(0);

  const [downMode, setDownMode] = React.useState<"percent" | "baht">("percent");
  const [downPercent, setDownPercent] = React.useState<number>(20);
  const [downBahtInput, setDownBahtInput] = React.useState<number>(
    Math.round((initialTrim?.price ?? initialModel.startingPrice) * 0.2)
  );
  const [termMonths, setTermMonths] = React.useState<number>(72);
  const [interestRate, setInterestRate] = React.useState<number>(2.95);
  const [copied, setCopied] = React.useState(false);

  // Sync if URL query params change
  const paramModel = searchParams.get("model");
  const paramTrim = searchParams.get("trim");
  React.useEffect(() => {
    if (!paramModel) return;
    const foundModel = models.find((m) => m.slug === paramModel);
    if (!foundModel) return;
    setSelectedModelSlug(foundModel.slug);
    const foundTrim =
      foundModel.trims.find((t) => t.id === paramTrim) ??
      foundModel.trims.find((t) => t.isPopular) ??
      foundModel.trims[0];
    if (foundTrim) {
      setSelectedTrimId(foundTrim.id);
      setDownBahtInput(Math.round(foundTrim.price * (downPercent / 100)));
    }
    setSelectedColorIdx(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramModel, paramTrim, models]);

  const selectedModel =
    models.find((m) => m.slug === selectedModelSlug) ?? models[0];
  const selectedTrim =
    selectedModel.trims.find((t) => t.id === selectedTrimId) ??
    selectedModel.trims[0];
  const selectedColor =
    selectedModel.colors[selectedColorIdx] ?? selectedModel.colors[0];

  const baseVehiclePrice = selectedTrim?.price ?? selectedModel.startingPrice;
  const colorExtraPrice = selectedColor?.extraPrice ?? 0;
  const totalVehiclePrice = baseVehiclePrice + colorExtraPrice;

  // Derived financial values (Thai flat-rate auto loan standard)
  const effectiveDownPayment = React.useMemo(() => {
    if (downMode === "percent") {
      const clampedPct = Math.min(Math.max(downPercent, 0), 80);
      return Math.round((totalVehiclePrice * clampedPct) / 100);
    }
    return Math.min(Math.max(Math.round(downBahtInput), 0), totalVehiclePrice);
  }, [downMode, downPercent, downBahtInput, totalVehiclePrice]);

  const effectiveDownPercent =
    totalVehiclePrice > 0
      ? Number(((effectiveDownPayment / totalVehiclePrice) * 100).toFixed(1))
      : 0;

  const loanAmount = Math.max(0, totalVehiclePrice - effectiveDownPayment);
  const years = termMonths / 12;
  const safeRate = Number.isFinite(interestRate)
    ? Math.min(Math.max(interestRate, 0), 20)
    : 0;
  const totalInterest = Math.round(loanAmount * (safeRate / 100) * years);
  const totalPayable = loanAmount + totalInterest;
  const monthlyPayment =
    termMonths > 0 ? Math.round(totalPayable / termMonths) : 0;

  const handleModelChange = (slug: string) => {
    const nextModel = models.find((m) => m.slug === slug);
    if (!nextModel) return;
    setSelectedModelSlug(nextModel.slug);
    const nextTrim =
      nextModel.trims.find((t) => t.isPopular) ?? nextModel.trims[0];
    setSelectedTrimId(nextTrim?.id ?? "");
    setSelectedColorIdx(0);
    if (downMode === "baht" && nextTrim) {
      setDownBahtInput(Math.round(nextTrim.price * (downPercent / 100)));
    }
  };

  const handleTrimChange = (trimId: string) => {
    setSelectedTrimId(trimId);
    const nextTrim = selectedModel.trims.find((t) => t.id === trimId);
    if (downMode === "baht" && nextTrim) {
      setDownBahtInput(
        Math.round((nextTrim.price + colorExtraPrice) * (downPercent / 100))
      );
    }
  };

  const handleSwitchDownMode = (mode: "percent" | "baht") => {
    if (mode === downMode) return;
    if (mode === "baht") {
      setDownBahtInput(effectiveDownPayment);
    } else {
      setDownPercent(Math.round(effectiveDownPercent));
    }
    setDownMode(mode);
  };

  const handleDownPresetClick = (pct: number) => {
    setDownPercent(pct);
    setDownBahtInput(Math.round((totalVehiclePrice * pct) / 100));
  };

  const handleReset = () => {
    setDownMode("percent");
    setDownPercent(20);
    setDownBahtInput(Math.round(totalVehiclePrice * 0.2));
    setTermMonths(72);
    setInterestRate(2.95);
  };

  // Summary text for /register handoff & LINE share
  const calculationSummaryText = React.useMemo(() => {
    return [
      `สรุปผลคำนวณค่างวด — ${company.brandNameTh}`,
      `รุ่นรถ: ${selectedModel.name} (${selectedTrim?.name ?? ""})`,
      `สีตัวถัง: ${selectedColor?.nameTh ?? "-"}${
        colorExtraPrice > 0 ? ` (+${formatBaht(colorExtraPrice)} บาท)` : ""
      }`,
      `ราคารถรวมสี: ${formatBaht(totalVehiclePrice)} บาท`,
      `เงินดาวน์: ${formatBaht(effectiveDownPayment)} บาท (${effectiveDownPercent}%)`,
      `ยอดจัดไฟแนนซ์: ${formatBaht(loanAmount)} บาท`,
      `ระยะเวลาผ่อน: ${termMonths} งวด | ดอกเบี้ย: ${safeRate}% ต่อปี`,
      `ค่างวดโดยประมาณ: ${formatBaht(monthlyPayment)} บาท/เดือน`,
    ].join("\n");
  }, [
    company.brandNameTh,
    selectedModel.name,
    selectedTrim?.name,
    selectedColor?.nameTh,
    colorExtraPrice,
    totalVehiclePrice,
    effectiveDownPayment,
    effectiveDownPercent,
    loanAmount,
    termMonths,
    safeRate,
    monthlyPayment,
  ]);

  const registerHref = React.useMemo(() => {
    const summaryLine = `${selectedModel.name} (${selectedTrim?.name ?? ""}) สี${
      selectedColor?.nameTh ?? ""
    } | ดาวน์ ${formatBaht(effectiveDownPayment)} บาท (${effectiveDownPercent}%) | ผ่อน ${termMonths} งวด ดอกเบี้ย ${safeRate}% ประมาณ ${formatBaht(monthlyPayment)} บาท/เดือน`;

    const params = new URLSearchParams({
      type: "quote",
      model: selectedModel.slug,
      trim: selectedTrim?.id ?? "",
      color: selectedColor?.nameTh ?? "",
      downPayment: String(effectiveDownPayment),
      term: String(termMonths),
      interest: String(safeRate),
      monthly: String(monthlyPayment),
      note: summaryLine,
      summary: summaryLine,
    });
    return `/register?${params.toString()}`;
  }, [
    selectedModel.slug,
    selectedModel.name,
    selectedTrim?.id,
    selectedTrim?.name,
    selectedColor?.nameTh,
    effectiveDownPayment,
    effectiveDownPercent,
    termMonths,
    safeRate,
    monthlyPayment,
  ]);

  const lineShareUrl = React.useMemo(() => {
    return `https://line.me/R/share?text=${encodeURIComponent(
      calculationSummaryText
    )}`;
  }, [calculationSummaryText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(calculationSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Interactive Calculator Controls */}
      <div className="space-y-6 lg:col-span-7">
        {/* Step 1: Vehicle & Color Selection */}
        <div className="rounded-2xl border border-line-subtle bg-white p-5 sm:p-7 shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle pb-4">
            <h2 className="font-heading text-xl font-bold text-ink-primary">
              เลือกรุ่นรถและสีตัวถัง
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-brand-red transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ตั้งค่าเริ่มต้น</span>
            </button>
          </div>

          {/* Selected Vehicle Preview Strip */}
          <div className="studio-backdrop flex flex-col gap-4 rounded-xl border border-line-subtle p-4 sm:flex-row sm:items-center">
            <div className="h-24 w-full sm:h-24 sm:w-40 shrink-0">
              <img
                src={selectedModel.image}
                alt={selectedModel.nameTh}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <Badge variant="navy">{selectedModel.categoryLabelTh}</Badge>
              <p className="mt-1.5 font-heading text-lg font-bold text-ink-primary truncate">
                {selectedModel.name}
              </p>
              <p className="text-xs text-ink-secondary truncate">
                {selectedTrim?.name} • {selectedTrim?.engine} •{" "}
                {selectedTrim?.transmission}
              </p>
              <Link
                href={`/models/${selectedModel.slug}`}
                className="mt-1.5 inline-block text-xs font-semibold text-brand-red hover:underline"
              >
                ดูรายละเอียดรุ่นนี้
              </Link>
            </div>
          </div>

          {/* Model & Trim Selects */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="calc-model"
                className="mb-1.5 block text-sm font-semibold text-ink-primary"
              >
                รุ่นรถอีซูซุ
              </label>
              <select
                id="calc-model"
                value={selectedModel.slug}
                onChange={(e) => handleModelChange(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-line-strong bg-white px-3.5 text-sm font-medium text-ink-primary focus:border-brand-red focus:outline-none"
              >
                {models.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name} ({m.categoryLabelTh})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-trim"
                className="mb-1.5 block text-sm font-semibold text-ink-primary"
              >
                รุ่นย่อย
              </label>
              <select
                id="calc-trim"
                value={selectedTrim?.id ?? ""}
                onChange={(e) => handleTrimChange(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-line-strong bg-white px-3.5 text-sm font-medium text-ink-primary focus:border-brand-red focus:outline-none"
              >
                {selectedModel.trims.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {formatBaht(t.price)} บาท
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Exterior Color Selector */}
          {selectedModel.colors.length > 0 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-sm font-semibold text-ink-primary">
                  สีตัวถังภายนอก
                </span>
                {selectedColor && (
                  <span className="text-xs font-medium text-ink-secondary">
                    {selectedColor.nameTh}
                    {colorExtraPrice > 0 ? (
                      <span className="tabular-price ml-1 font-semibold text-brand-red">
                        (+{formatBaht(colorExtraPrice)} บาท)
                      </span>
                    ) : (
                      <span className="ml-1 text-ink-muted">(ไม่มีค่าใช้จ่ายเพิ่ม)</span>
                    )}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {selectedModel.colors.map((color, idx) => {
                  const isSelected = idx === selectedColorIdx;
                  const isLight =
                    color.hex.toLowerCase() === "#f4f5f7" ||
                    color.hex.toLowerCase() === "#f7f7f7" ||
                    color.hex.toLowerCase() === "#f7f8fa" ||
                    color.hex.toLowerCase() === "#ffffff";

                  return (
                    <button
                      key={color.nameEn}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      aria-label={`เลือกสี ${color.nameTh}${
                        color.extraPrice
                          ? ` เพิ่ม ${formatBaht(color.extraPrice)} บาท`
                          : ""
                      }`}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                        isSelected
                          ? "border-brand-red bg-brand-red-tint text-ink-primary ring-1 ring-brand-red/20"
                          : "border-line-subtle bg-surface-canvas text-ink-secondary hover:border-line-strong"
                      )}
                    >
                      <span
                        className="flex h-5 w-5 items-center justify-center rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      >
                        {isSelected && (
                          <Check
                            className={cn(
                              "h-3 w-3 stroke-[2.5]",
                              isLight ? "text-ink-primary" : "text-white"
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span>{color.nameTh}</span>
                      {color.extraPrice ? (
                        <span className="tabular-price text-brand-red font-semibold">
                          +{formatBaht(color.extraPrice)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Step 2: Financing Parameters */}
        <div className="rounded-2xl border border-line-subtle bg-white p-5 sm:p-7 shadow-card space-y-6">
          <h2 className="font-heading text-xl font-bold text-ink-primary border-b border-line-subtle pb-4">
            กำหนดเงื่อนไขเงินดาวน์และระยะเวลาผ่อน
          </h2>

          {/* Down Payment */}
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="calc-down-input"
                className="text-sm font-semibold text-ink-primary"
              >
                เงินดาวน์
              </label>

              {/* Toggle % / Baht */}
              <div
                role="group"
                aria-label="รูปแบบการระบุเงินดาวน์"
                className="inline-flex rounded-lg border border-line-subtle bg-surface-canvas p-1"
              >
                <button
                  type="button"
                  onClick={() => handleSwitchDownMode("percent")}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-semibold transition-colors",
                    downMode === "percent"
                      ? "bg-white text-ink-primary shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  เปอร์เซ็นต์ (%)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchDownMode("baht")}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-semibold transition-colors",
                    downMode === "baht"
                      ? "bg-white text-ink-primary shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  จำนวนเงิน (บาท)
                </button>
              </div>
            </div>

            {/* Quick Presets 15% / 20% / 25% / 30% */}
            <div className="grid grid-cols-4 gap-2">
              {DOWN_PAYMENT_PRESETS.map((pct) => {
                const isSelected = Math.abs(effectiveDownPercent - pct) < 0.6;
                return (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => handleDownPresetClick(pct)}
                    className={cn(
                      "tabular-price min-h-[42px] rounded-lg border text-sm font-semibold transition-colors",
                      isSelected
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-line-subtle bg-surface-canvas text-ink-primary hover:border-line-strong"
                    )}
                  >
                    {pct}%
                  </button>
                );
              })}
            </div>

            {/* Numeric Input + Slider */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-center">
              <div className="relative">
                <input
                  id="calc-down-input"
                  type="number"
                  min={0}
                  max={downMode === "percent" ? 80 : totalVehiclePrice}
                  step={downMode === "percent" ? 1 : 5000}
                  value={downMode === "percent" ? downPercent : downBahtInput}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isNaN(val)) return;
                    if (downMode === "percent") {
                      setDownPercent(Math.min(Math.max(val, 0), 80));
                    } else {
                      setDownBahtInput(
                        Math.min(Math.max(val, 0), totalVehiclePrice)
                      );
                    }
                  }}
                  className="tabular-price min-h-[46px] w-full rounded-lg border border-line-strong bg-white px-4 pr-14 text-base font-bold text-ink-primary focus:border-brand-red focus:outline-none"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
                  {downMode === "percent" ? "%" : "บาท"}
                </span>
              </div>

              <div className="text-sm text-ink-secondary">
                {downMode === "percent" ? (
                  <span>
                    คิดเป็นเงินดาวน์{" "}
                    <strong className="tabular-price text-ink-primary">
                      {formatBaht(effectiveDownPayment)} บาท
                    </strong>
                  </span>
                ) : (
                  <span>
                    คิดเป็นสัดส่วน{" "}
                    <strong className="tabular-price text-ink-primary">
                      {effectiveDownPercent}%
                    </strong>{" "}
                    ของราคารถ
                  </span>
                )}
              </div>
            </div>

            <input
              type="range"
              aria-label="เลื่อนปรับเงินดาวน์"
              min={downMode === "percent" ? 5 : 0}
              max={
                downMode === "percent"
                  ? 70
                  : Math.round(totalVehiclePrice * 0.7)
              }
              step={downMode === "percent" ? 1 : 5000}
              value={
                downMode === "percent"
                  ? Math.min(Math.max(downPercent, 5), 70)
                  : Math.min(
                      Math.max(downBahtInput, 0),
                      Math.round(totalVehiclePrice * 0.7)
                    )
              }
              onChange={(e) => {
                const val = Number(e.target.value);
                if (downMode === "percent") {
                  setDownPercent(val);
                } else {
                  setDownBahtInput(val);
                }
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-[#E11D24]"
            />
          </div>

          {/* Term Pills (48, 60, 72, 84) */}
          <div className="space-y-2.5 border-t border-line-subtle pt-5">
            <span className="block text-sm font-semibold text-ink-primary">
              ระยะเวลาผ่อนชำระ
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {TERM_OPTIONS.map((months) => {
                const isSelected = termMonths === months;
                return (
                  <button
                    key={months}
                    type="button"
                    onClick={() => setTermMonths(months)}
                    aria-pressed={isSelected}
                    className={cn(
                      "min-h-[48px] rounded-xl border px-3 py-2 text-center transition-all",
                      isSelected
                        ? "border-brand-navy bg-brand-navy text-white shadow-sm"
                        : "border-line-subtle bg-surface-canvas text-ink-primary hover:border-line-strong"
                    )}
                  >
                    <span className="tabular-price block font-heading text-base font-bold">
                      {months} เดือน
                    </span>
                    <span
                      className={cn(
                        "block text-[11px]",
                        isSelected ? "text-ink-inverse-muted" : "text-ink-muted"
                      )}
                    >
                      ({months / 12} ปี)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interest Rate Input */}
          <div className="space-y-3 border-t border-line-subtle pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="calc-interest"
                className="text-sm font-semibold text-ink-primary"
              >
                อัตราดอกเบี้ยต่อปี (% ต่อปี)
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                {INTEREST_PRESETS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setInterestRate(rate)}
                    className={cn(
                      "tabular-price rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                      Math.abs(interestRate - rate) < 0.001
                        ? "border-brand-red bg-brand-red-tint text-brand-red font-semibold"
                        : "border-line-subtle bg-surface-canvas text-ink-secondary hover:border-line-strong"
                    )}
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>

            <div className="relative max-w-xs">
              <input
                id="calc-interest"
                type="number"
                min={0}
                max={20}
                step={0.05}
                value={interestRate}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setInterestRate(Number.isNaN(val) ? 0 : val);
                }}
                className="tabular-price min-h-[46px] w-full rounded-lg border border-line-strong bg-white px-4 pr-16 text-base font-bold text-ink-primary focus:border-brand-red focus:outline-none"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
                % / ปี
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              * อัตราดอกเบี้ยจริงขึ้นอยู่กับเงื่อนไขไฟแนนซ์ โปรโมชั่นประจำเดือน และคุณสมบัติผู้เช่าซื้อ
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Live Breakdown Summary Card */}
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-2xl bg-surface-obsidian text-white shadow-card-hover">
          {/* Primary Monthly Result */}
          <div className="border-b border-line-dark p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-inverse-muted">
                ค่างวดต่อเดือนโดยประมาณ
              </span>
              <Badge variant="dark" className="tabular-price">
                ผ่อน {termMonths} งวด
              </Badge>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-2">
              <span className="tabular-price font-heading text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-white">
                {formatBaht(monthlyPayment)}
              </span>
              <span className="text-base font-medium text-ink-inverse-muted">
                บาท / เดือน
              </span>
            </div>

            <p className="mt-2 text-xs text-ink-inverse-muted">
              {selectedModel.name} • {selectedTrim?.name}
            </p>
          </div>

          {/* Breakdown Rows */}
          <div className="p-6 sm:p-7 space-y-4">
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-inverse-muted">ราคารถรวมสี</dt>
                <dd className="tabular-price font-semibold text-white">
                  {formatBaht(totalVehiclePrice)} บาท
                </dd>
              </div>
              {colorExtraPrice > 0 && selectedColor && (
                <div className="flex items-center justify-between gap-4 text-xs">
                  <dt className="text-ink-inverse-muted pl-3">
                    (รวมค่าสี {selectedColor.nameTh})
                  </dt>
                  <dd className="tabular-price text-brand-gold">
                    +{formatBaht(colorExtraPrice)} บาท
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-inverse-muted">
                  เงินดาวน์ ({effectiveDownPercent}%)
                </dt>
                <dd className="tabular-price font-semibold text-white">
                  {formatBaht(effectiveDownPayment)} บาท
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-inverse-muted">ยอดจัดไฟแนนซ์</dt>
                <dd className="tabular-price font-semibold text-white">
                  {formatBaht(loanAmount)} บาท
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-inverse-muted">
                  ดอกเบี้ยรวม ({safeRate}% × {years} ปี)
                </dt>
                <dd className="tabular-price font-semibold text-white">
                  {formatBaht(totalInterest)} บาท
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line-dark pt-3">
                <dt className="font-medium text-ink-inverse">
                  ยอดผ่อนชำระรวมตลอดสัญญา
                </dt>
                <dd className="tabular-price font-heading text-base font-bold text-white">
                  {formatBaht(totalPayable)} บาท
                </dd>
              </div>
            </dl>

            {/* Primary CTAs */}
            <div className="space-y-2.5 pt-3">
              <ButtonLink href={registerHref} variant="primary" size="lg" fullWidth>
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>ส่งผลให้ที่ปรึกษา</span>
              </ButtonLink>

              <ButtonLink
                href={lineShareUrl}
                variant="line"
                size="md"
                fullWidth
                external
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>แชร์ผลทาง LINE</span>
              </ButtonLink>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Button
                  variant="inverse-outline"
                  size="sm"
                  fullWidth
                  onClick={handleCopySummary}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>คัดลอกแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>คัดลอกสรุปผล</span>
                    </>
                  )}
                </Button>
                <ButtonLink
                  href={company.hotlineHref}
                  variant="inverse-outline"
                  size="sm"
                  fullWidth
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>โทรสอบถาม</span>
                </ButtonLink>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2 rounded-xl bg-surface-graphite p-3.5 text-xs text-ink-inverse-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
              <p className="leading-relaxed">
                ผลการคำนวณเป็นการประมาณการเบื้องต้นแบบอัตราดอกเบี้ยคงที่ (Flat Rate) ยังไม่รวมประกันภัย ค่าจดทะเบียน และแคมเปญส่วนลดพิเศษ{" "}
                <span className="text-ink-inverse font-medium">
                  {company.priceDisclaimerText}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
