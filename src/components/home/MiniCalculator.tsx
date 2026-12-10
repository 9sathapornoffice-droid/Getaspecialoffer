"use client";

import * as React from "react";
import { ArrowRight, Calculator, FileText } from "lucide-react";
import { ButtonLink, Container, SectionHeader } from "@/components/ui";
import { companyData, modelsData } from "@/lib/data";
import { cn, formatBaht } from "@/lib/utils";

const TERMS = [48, 60, 72, 84] as const;
const DOWN_PERCENT_PRESETS = [10, 15, 20, 25, 30] as const;

export function MiniCalculator() {
  const defaultModel = modelsData[0];

  const [selectedModelSlug, setSelectedModelSlug] = React.useState<string>(
    defaultModel?.slug ?? "custom"
  );
  const [price, setPrice] = React.useState<number>(
    defaultModel?.startingPrice ?? 865000
  );
  const [downMode, setDownMode] = React.useState<"percent" | "thb">("percent");
  const [downPercent, setDownPercent] = React.useState<number>(20);
  const [downThbInput, setDownThbInput] = React.useState<number>(
    Math.round((defaultModel?.startingPrice ?? 865000) * 0.2)
  );
  const [termMonths, setTermMonths] = React.useState<number>(72);
  const [interestRate, setInterestRate] = React.useState<number>(2.85);

  const selectedModel = React.useMemo(
    () => modelsData.find((m) => m.slug === selectedModelSlug),
    [selectedModelSlug]
  );

  const handleModelChange = (slug: string) => {
    setSelectedModelSlug(slug);
    if (slug !== "custom") {
      const found = modelsData.find((m) => m.slug === slug);
      if (found) {
        setPrice(found.startingPrice);
        if (downMode === "percent") {
          setDownThbInput(Math.round((found.startingPrice * downPercent) / 100));
        }
      }
    }
  };

  const handlePriceChange = (raw: string) => {
    const numeric = Number(raw.replace(/[^0-9]/g, ""));
    const safePrice = Number.isFinite(numeric) ? Math.min(numeric, 10000000) : 0;
    setSelectedModelSlug("custom");
    setPrice(safePrice);
    if (downMode === "percent") {
      setDownThbInput(Math.round((safePrice * downPercent) / 100));
    }
  };

  const effectiveDownThb =
    downMode === "percent"
      ? Math.round((price * downPercent) / 100)
      : Math.min(Math.max(0, downThbInput), price);

  const effectiveDownPercent =
    price > 0 ? Math.round((effectiveDownThb / price) * 1000) / 10 : 0;

  const loanAmount = Math.max(0, price - effectiveDownThb);
  const safeRate = Math.max(0, Math.min(interestRate, 25));
  const totalInterest = loanAmount * (safeRate / 100) * (termMonths / 12);
  const monthlyPayment =
    termMonths > 0 ? Math.round((loanAmount + totalInterest) / termMonths) : 0;

  const registerNote = `${
    selectedModel ? selectedModel.nameTh : "ประเมินราคารถเอง"
  } | ราคารถ ${formatBaht(price)} บ. | ดาวน์ ${formatBaht(
    effectiveDownThb
  )} บ. (${effectiveDownPercent}%) | ผ่อน ${termMonths} งวด | ดอกเบี้ย ${safeRate}% | ประมาณ ${formatBaht(
    monthlyPayment
  )} บ./ด.`;

  const fullCalcHref =
    selectedModelSlug !== "custom"
      ? `/calculator?model=${selectedModelSlug}`
      : "/calculator";

  const registerHref =
    selectedModelSlug !== "custom"
      ? `/register?model=${selectedModelSlug}&type=quote&note=${encodeURIComponent(
          registerNote
        )}`
      : `/register?type=quote&note=${encodeURIComponent(registerNote)}`;

  return (
    <section
      aria-label="เครื่องคำนวณค่างวดแบบย่อ"
      className="bg-surface-obsidian text-ink-inverse py-16 lg:py-24 border-b border-line-dark"
    >
      <Container>
        <SectionHeader
          theme="dark"
          title="คำนวณค่างวดเบื้องต้น"
          description="ทดลองปรับเงินดาวน์ ระยะเวลาผ่อน และอัตราดอกเบี้ย เพื่อวางแผนค่างวดให้เหมาะกับงบประมาณของคุณ"
          action={
            <ButtonLink href={fullCalcHref} variant="inverse-outline" size="md">
              <Calculator className="w-4 h-4" strokeWidth={1.75} />
              เปิดเครื่องคำนวณเต็มรูปแบบ
            </ButtonLink>
          }
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Interactive Controls (Dark Graphite) */}
          <div className="lg:col-span-7 rounded-2xl border border-line-dark bg-surface-graphite p-6 sm:p-8 space-y-6">
            {/* Model & Price Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="mini-calc-model"
                  className="block text-sm font-medium text-ink-inverse"
                >
                  เลือกรุ่นรถ
                </label>
                <select
                  id="mini-calc-model"
                  value={selectedModelSlug}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="w-full min-h-[46px] rounded-lg border border-white/15 bg-surface-obsidian px-3.5 py-2.5 text-sm text-white focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/30"
                >
                  {modelsData.map((m) => (
                    <option key={m.id} value={m.slug}>
                      {m.nameTh} ({formatBaht(m.startingPrice)} บ.)
                    </option>
                  ))}
                  <option value="custom">กำหนดราคารถเอง</option>
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="mini-calc-price"
                  className="block text-sm font-medium text-ink-inverse"
                >
                  ราคารถ (บาท)
                </label>
                <input
                  id="mini-calc-price"
                  type="text"
                  inputMode="numeric"
                  value={price > 0 ? formatBaht(price) : ""}
                  onChange={(e) => handlePriceChange(e.target.value)}
                  placeholder="เช่น 865,000"
                  className="tabular-price w-full min-h-[46px] rounded-lg border border-white/15 bg-surface-obsidian px-3.5 py-2.5 text-sm font-semibold text-white placeholder:text-ink-inverse-muted/60 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/30"
                />
              </div>
            </div>

            {/* Down Payment Mode & Input */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-medium text-ink-inverse">
                  เงินดาวน์
                </label>
                <div className="inline-flex rounded-lg border border-white/15 bg-surface-obsidian p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setDownMode("percent")}
                    className={cn(
                      "rounded-md px-3 py-1.5 font-medium transition-colors",
                      downMode === "percent"
                        ? "bg-brand-red text-white"
                        : "text-ink-inverse-muted hover:text-white"
                    )}
                  >
                    เปอร์เซ็นต์ (%)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDownMode("thb");
                      setDownThbInput(effectiveDownThb);
                    }}
                    className={cn(
                      "rounded-md px-3 py-1.5 font-medium transition-colors",
                      downMode === "thb"
                        ? "bg-brand-red text-white"
                        : "text-ink-inverse-muted hover:text-white"
                    )}
                  >
                    จำนวนเงิน (บาท)
                  </button>
                </div>
              </div>

              {downMode === "percent" ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-5 gap-2">
                    {DOWN_PERCENT_PRESETS.map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setDownPercent(pct)}
                        className={cn(
                          "tabular-price min-h-[42px] rounded-lg border text-sm font-semibold transition-colors",
                          downPercent === pct
                            ? "border-brand-red bg-brand-red text-white"
                            : "border-white/15 bg-surface-obsidian text-ink-inverse hover:border-white/35"
                        )}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-ink-inverse-muted">
                    <span>คิดเป็นเงินดาวน์</span>
                    <span className="tabular-price font-semibold text-white">
                      {formatBaht(effectiveDownThb)} บาท
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <input
                    aria-label="จำนวนเงินดาวน์ (บาท)"
                    type="text"
                    inputMode="numeric"
                    value={downThbInput > 0 ? formatBaht(downThbInput) : ""}
                    onChange={(e) => {
                      const val = Number(e.target.value.replace(/[^0-9]/g, ""));
                      setDownThbInput(Number.isFinite(val) ? val : 0);
                    }}
                    placeholder="ระบุจำนวนเงินดาวน์"
                    className="tabular-price w-full min-h-[46px] rounded-lg border border-white/15 bg-surface-obsidian px-3.5 py-2.5 text-sm font-semibold text-white focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/30"
                  />
                  <div className="text-xs text-ink-inverse-muted">
                    คิดเป็น{" "}
                    <span className="tabular-price font-semibold text-white">
                      {effectiveDownPercent}%
                    </span>{" "}
                    ของราคารถ
                  </div>
                </div>
              )}
            </div>

            {/* Term & Interest Rate */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-8 space-y-2">
                <span className="block text-sm font-medium text-ink-inverse">
                  ระยะเวลาผ่อนชำระ (งวด)
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {TERMS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTermMonths(m)}
                      className={cn(
                        "tabular-price min-h-[44px] rounded-lg border text-sm font-semibold transition-colors",
                        termMonths === m
                          ? "border-brand-red bg-brand-red text-white"
                          : "border-white/15 bg-surface-obsidian text-ink-inverse hover:border-white/35"
                      )}
                    >
                      {m} งวด
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-4 space-y-2">
                <label
                  htmlFor="mini-calc-rate"
                  className="block text-sm font-medium text-ink-inverse"
                >
                  ดอกเบี้ย (% ต่อปี)
                </label>
                <input
                  id="mini-calc-rate"
                  type="number"
                  step="0.05"
                  min="0"
                  max="15"
                  value={interestRate}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    setInterestRate(Number.isFinite(parsed) ? parsed : 0);
                  }}
                  className="tabular-price w-full min-h-[44px] rounded-lg border border-white/15 bg-surface-obsidian px-3.5 py-2 text-sm font-semibold text-white focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/30"
                />
              </div>
            </div>
          </div>

          {/* Right High-Contrast Crisp White Result Sheet */}
          <div className="lg:col-span-5 rounded-2xl bg-surface-white text-ink-primary p-6 sm:p-8 shadow-card-hover flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-ink-secondary">
                  ค่างวดประมาณการต่อเดือน
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="tabular-price font-heading text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-brand-red">
                    {formatBaht(monthlyPayment)}
                  </span>
                  <span className="text-base font-medium text-ink-secondary">
                    บาท / เดือน
                  </span>
                </div>
              </div>

              <dl className="divide-y divide-line-subtle border-y border-line-subtle text-sm">
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-ink-secondary">ราคารถ</dt>
                  <dd className="tabular-price font-semibold text-ink-primary">
                    {formatBaht(price)} บาท
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-ink-secondary">
                    เงินดาวน์ ({effectiveDownPercent}%)
                  </dt>
                  <dd className="tabular-price font-semibold text-ink-primary">
                    {formatBaht(effectiveDownThb)} บาท
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-ink-secondary">ยอดจัดไฟแนนซ์</dt>
                  <dd className="tabular-price font-semibold text-ink-primary">
                    {formatBaht(loanAmount)} บาท
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-ink-secondary">
                    ผ่อนชำระ {termMonths} งวด • ดอกเบี้ย {safeRate}%/ปี
                  </dt>
                  <dd className="tabular-price font-semibold text-brand-navy">
                    ดอกเบี้ยรวม {formatBaht(totalInterest)} บ.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <ButtonLink href={registerHref} variant="primary" size="lg" fullWidth>
                <FileText className="w-4 h-4" strokeWidth={1.75} />
                ขอใบเสนอราคาตามแผนนี้
              </ButtonLink>
              <ButtonLink href={fullCalcHref} variant="secondary" size="md" fullWidth>
                คำนวณแบบละเอียด (เลือกรุ่นย่อยและสี)
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </ButtonLink>
              <p className="text-xs text-ink-muted leading-relaxed">
                *{companyData.priceDisclaimerText} ผลคำนวณเป็นการประมาณการเบื้องต้น
                เงื่อนไขจริงขึ้นอยู่กับการอนุมัติของสถาบันการเงิน
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
