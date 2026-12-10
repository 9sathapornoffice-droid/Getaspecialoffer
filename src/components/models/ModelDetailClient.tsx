"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  Cog,
  Compass,
  FileDown,
  FileText,
  Fuel,
  Gauge,
  GitCompareArrows,
  Info,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type { CompanyInfo, VehicleModel } from "@/types/dealer";
import { Badge, Button, ButtonLink, MotionReveal, SectionHeader } from "@/components/ui";
import { cn, formatBaht } from "@/lib/utils";

export interface ModelDetailClientProps {
  model: VehicleModel;
  relatedModels: VehicleModel[];
  company: CompanyInfo;
}

function getFeatureCategories(model: VehicleModel) {
  const isCommercial = model.category === "commercial";
  const isPPV = model.category === "ppv";
  const is4x4 = model.category === "pickup-4x4";

  return [
    {
      title: "สมรรถนะและการขับขี่",
      icon: Gauge,
      items: [
        `ขุมพลัง ${model.specs.engine} ให้กำลังสูงสุด ${model.specs.maxPower} และแรงบิด ${model.specs.maxTorque}`,
        `ส่งกำลังแม่นยำด้วย ${model.specs.transmission} ตอบสนองดีทั้งช่วงออกตัวและเร่งแซง`,
        is4x4
          ? "ระบบขับเคลื่อน 4 ล้อที่ปรับเปลี่ยนโหมดได้คล่องตัว ลุยได้ทุกสภาพเส้นทาง"
          : isCommercial
            ? "ช่วงล่างและโครงสร้างแชสซีส์ออกแบบเพื่อรับน้ำหนักบรรทุกหนักอย่างมั่นคง"
            : isPPV
              ? "ช่วงล่างคอยล์สปริง 5-Link นุ่มนวลทรงตัวดีตลอดการเดินทางไกล"
              : "ช่วงล่างเกาะถนนมั่นคงและประหยัดน้ำมันเชื้อเพลิง รองรับการใช้งานประจำวันและงานบรรทุก",
      ],
    },
    {
      title: "ความปลอดภัยและความมั่นใจ",
      icon: ShieldCheck,
      items: [
        "โครงสร้างตัวถังนิรภัยแข็งแกร่ง พร้อมระบบเบรกที่ตอบสนองแม่นยำ",
        isPPV
          ? "เทคโนโลยีช่วยเตือนและช่วยควบคุมการขับขี่รอบคันเพื่อความปลอดภัยของทุกคนในครอบครัว"
          : isCommercial
            ? "ทัศนวิสัยห้องโดยสารกว้าง มองเห็นชัดเจนในเขตเมืองและพื้นที่จำกัด"
            : "ระบบความปลอดภัยมาตรฐานรอบคัน พร้อมระบบช่วยควบคุมการทรงตัวและกล้องมองหลังในรุ่นที่รองรับ",
        `${model.specs.warranty} พร้อมศูนย์บริการมาตรฐานและอะไหล่แท้ที่ ${"อีซูซุ ตั้งเซียฮวด"}`,
      ],
    },
    {
      title: "ความสะดวกสบายและเทคโนโลยี",
      icon: Sparkles,
      items: model.keyFeatures.slice(0, 3),
    },
  ];
}

export function ModelDetailClient({
  model,
  relatedModels,
  company,
}: ModelDetailClientProps) {
  const galleryImages = React.useMemo(() => {
    const imgs = [model.image, ...(model.gallery ?? [])].filter(Boolean);
    return Array.from(new Set(imgs));
  }, [model.image, model.gallery]);

  const defaultTrim = React.useMemo(() => {
    return model.trims.find((t) => t.isPopular) ?? model.trims[0];
  }, [model.trims]);

  const [activeImageIdx, setActiveImageIdx] = React.useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = React.useState(0);
  const [selectedTrimId, setSelectedTrimId] = React.useState(defaultTrim?.id ?? "");
  const [showBrochureNotice, setShowBrochureNotice] = React.useState(false);

  const selectedColor = model.colors[selectedColorIdx] ?? model.colors[0];
  const colorExtraPrice = selectedColor?.extraPrice ?? 0;

  const selectedTrim =
    model.trims.find((t) => t.id === selectedTrimId) ?? defaultTrim;

  const displayedPrice = (selectedTrim?.price ?? model.startingPrice) + colorExtraPrice;

  const uniqueDrivetrains = React.useMemo(() => {
    const set = new Set(model.trims.map((t) => t.drivetrain));
    return Array.from(set).join(" / ");
  }, [model.trims]);

  const featureCategories = React.useMemo(() => getFeatureCategories(model), [model]);

  const hasValidBrochure =
    Boolean(model.brochureUrl) &&
    model.brochureUrl !== "#" &&
    !model.brochureUrl?.includes("placeholder");

  const calculatorHref = `/calculator?model=${model.slug}${
    selectedTrim ? `&trim=${selectedTrim.id}` : ""
  }`;
  const registerHref = `/register?model=${model.slug}${
    selectedTrim ? `&trim=${selectedTrim.id}` : ""
  }`;
  const compareHref = `/compare?models=${model.slug}`;

  return (
    <div className="space-y-14 lg:space-y-20">
      {/* Main Showroom Hero Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive Image Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="studio-backdrop relative overflow-hidden rounded-2xl border border-line-subtle p-6 sm:p-10 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">{model.categoryLabelTh}</Badge>
                {model.badge && <Badge variant="red">{model.badge}</Badge>}
              </div>
              {selectedColor && (
                <div className="inline-flex items-center gap-2 rounded-full border border-line-subtle bg-white/90 px-3 py-1 text-xs font-medium text-ink-primary shadow-sm">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span>{selectedColor.nameTh}</span>
                </div>
              )}
            </div>

            <div className="relative mx-auto mt-4 aspect-[16/10] w-full max-w-2xl">
              <img
                src={galleryImages[activeImageIdx] ?? model.image}
                alt={`${model.nameTh} — ${selectedColor?.nameTh ?? ""}`}
                className="h-full w-full object-contain transition-all duration-300"
              />
            </div>

            {/* Subtle color tint indicator bar at bottom of showcase */}
            {selectedColor && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle/80 pt-3 text-xs text-ink-secondary">
                <span>
                  สีที่เลือก: <strong className="text-ink-primary">{selectedColor.nameTh}</strong>{" "}
                  ({selectedColor.nameEn})
                </span>
                <span className="tabular-price font-semibold text-ink-primary">
                  {colorExtraPrice > 0
                    ? `เพิ่ม +${formatBaht(colorExtraPrice)} บาท`
                    : "ไม่มีค่าสีเพิ่มเติม"}
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail Strip (when multiple gallery images exist) */}
          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {galleryImages.map((src, idx) => {
                const isActive = idx === activeImageIdx;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`ดูภาพมุมที่ ${idx + 1}`}
                    aria-pressed={isActive}
                    className={cn(
                      "studio-backdrop h-16 w-24 shrink-0 overflow-hidden rounded-xl border p-1.5 transition-all",
                      isActive
                        ? "border-brand-red ring-2 ring-brand-red/20"
                        : "border-line-subtle hover:border-line-strong opacity-80 hover:opacity-100"
                    )}
                  >
                    <img
                      src={src}
                      alt={`${model.nameTh} ภาพที่ ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Title, Live Price, Color Selector, Trim Picker & Action Bar */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <h1 className="font-heading text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl leading-tight">
              {model.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-brand-navy">
              {model.nameTh}
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
              {model.descriptionTh}
            </p>
          </div>

          {/* Live Price Display */}
          <div className="rounded-2xl border border-line-subtle bg-white p-5 shadow-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-ink-muted">
                {selectedTrim ? `ราคารุ่นย่อย ${selectedTrim.name}` : "ราคาเริ่มต้น"}
                {colorExtraPrice > 0 ? " (รวมค่าสีพิเศษ)" : ""}
              </span>
              {selectedTrim?.isPopular && <Badge variant="gold">รุ่นย่อยยอดนิยม</Badge>}
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="tabular-price font-heading text-3xl sm:text-4xl font-bold text-ink-primary">
                {formatBaht(displayedPrice)}
              </span>
              <span className="text-base font-medium text-ink-secondary">บาท</span>
            </div>

            {colorExtraPrice > 0 && (
              <p className="mt-1.5 text-xs text-brand-navy">
                ราคารถ{" "}
                <span className="tabular-price font-semibold">
                  {formatBaht(selectedTrim?.price ?? model.startingPrice)}
                </span>{" "}
                บาท + ค่าสี {selectedColor?.nameTh}{" "}
                <span className="tabular-price font-semibold">
                  +{formatBaht(colorExtraPrice)}
                </span>{" "}
                บาท
              </p>
            )}

            <p className="mt-2 text-xs text-ink-muted">
              ผ่อนเริ่มต้นประมาณ{" "}
              <span className="tabular-price font-semibold text-brand-red">
                {formatBaht(model.monthlyEstimate)} บาท/เดือน
              </span>{" "}
              • {company.priceDisclaimerText}
            </p>

            {/* Quick Trim Switcher */}
            {model.trims.length > 1 && (
              <div className="mt-4 border-t border-line-subtle pt-4">
                <label
                  htmlFor="detail-trim-select"
                  className="block text-xs font-semibold text-ink-secondary mb-1.5"
                >
                  เลือกรุ่นย่อยเพื่อดูราคาทันที
                </label>
                <select
                  id="detail-trim-select"
                  value={selectedTrim?.id ?? ""}
                  onChange={(e) => setSelectedTrimId(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-line-strong bg-surface-canvas px-3.5 text-sm font-medium text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                >
                  {model.trims.map((trim) => (
                    <option key={trim.id} value={trim.id}>
                      {trim.name} — {formatBaht(trim.price)} บาท
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Interactive Color Selector */}
            {model.colors.length > 0 && (
              <div className="mt-4 border-t border-line-subtle pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink-secondary">
                    เลือกสีตัวถัง ({model.colors.length} สี)
                  </span>
                  {selectedColor && (
                    <span className="text-xs font-medium text-ink-primary">
                      {selectedColor.nameTh}
                      {colorExtraPrice > 0 && (
                        <span className="tabular-price ml-1 text-brand-red font-semibold">
                          (+{formatBaht(colorExtraPrice)} บาท)
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {model.colors.map((color, idx) => {
                    const isSelected = idx === selectedColorIdx;
                    const isLightSwatch =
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
                        title={`${color.nameTh}${
                          color.extraPrice
                            ? ` (+${formatBaht(color.extraPrice)} บาท)`
                            : ""
                        }`}
                        className={cn(
                          "relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2",
                          isSelected
                            ? "scale-110 border-brand-red ring-2 ring-brand-red/20"
                            : "border-black/15 hover:scale-105"
                        )}
                        style={{ backgroundColor: color.hex }}
                      >
                        {isSelected && (
                          <Check
                            className={cn(
                              "h-4 w-4 stroke-[2.5]",
                              isLightSwatch ? "text-ink-primary" : "text-white"
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <ButtonLink href={registerHref} variant="primary" size="lg" fullWidth>
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>ขอใบเสนอราคา</span>
              </ButtonLink>
              <ButtonLink href={calculatorHref} variant="navy" size="lg" fullWidth>
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>คำนวณค่างวด</span>
              </ButtonLink>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <ButtonLink href={compareHref} variant="secondary" size="md" fullWidth>
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                <span>เปรียบเทียบรุ่น</span>
              </ButtonLink>

              {hasValidBrochure ? (
                <ButtonLink
                  href={model.brochureUrl!}
                  variant="secondary"
                  size="md"
                  fullWidth
                  external
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>ดาวน์โหลดโบรชัวร์ PDF</span>
                </ButtonLink>
              ) : (
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => setShowBrochureNotice((prev) => !prev)}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>ดาวน์โหลดโบรชัวร์ PDF</span>
                </Button>
              )}
            </div>

            {/* Graceful Brochure Notice (when placeholder / not yet uploaded) */}
            {showBrochureNotice && !hasValidBrochure && (
              <div
                role="status"
                className="rounded-xl border border-brand-navy/20 bg-brand-navy-surface/70 p-4 text-sm text-ink-primary"
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <p className="font-semibold text-brand-navy">
                      กำลังอัปเดตไฟล์โบรชัวร์ PDF รุ่นล่าสุดของ {model.name}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary">
                      คุณสามารถขอรับไฟล์โบรชัวร์และตารางผ่อนฉบับเต็มได้ทันทีผ่าน LINE OA หรือฝากข้อมูลให้ที่ปรึกษาการขาย {company.brandNameTh} ส่งให้โดยตรง
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <ButtonLink
                        href={company.social.lineUrl}
                        variant="line"
                        size="sm"
                        external
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ขอโบรชัวร์ทาง LINE</span>
                      </ButtonLink>
                      <ButtonLink href={registerHref} variant="secondary" size="sm">
                        <span>ขอผ่านแบบฟอร์ม</span>
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Key Specs Summary Strip */}
      <MotionReveal>
        <section aria-labelledby="specs-heading">
          <div className="rounded-2xl bg-surface-obsidian p-6 sm:p-8 text-white">
            <h2
              id="specs-heading"
              className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white mb-6"
            >
              ข้อมูลจำเพาะหลักของ {model.name}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              <div className="border-b border-line-dark pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-inverse-muted">
                  <Gauge className="h-4 w-4 text-brand-red-bright" aria-hidden="true" />
                  <span>เครื่องยนต์</span>
                </div>
                <p className="mt-2 font-heading text-base font-semibold text-white">
                  {model.specs.engine}
                </p>
              </div>

              <div className="border-b border-line-dark pb-4 sm:border-b-0 lg:border-r sm:pb-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-inverse-muted">
                  <Zap className="h-4 w-4 text-brand-red-bright" aria-hidden="true" />
                  <span>กำลังสูงสุด</span>
                </div>
                <p className="mt-2 tabular-price font-heading text-base font-semibold text-white">
                  {model.specs.maxPower}
                </p>
              </div>

              <div className="border-b border-line-dark pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-inverse-muted">
                  <Fuel className="h-4 w-4 text-brand-red-bright" aria-hidden="true" />
                  <span>แรงบิดสูงสุด</span>
                </div>
                <p className="mt-2 tabular-price font-heading text-base font-semibold text-white">
                  {model.specs.maxTorque}
                </p>
              </div>

              <div className="border-b border-line-dark pb-4 sm:border-b-0 lg:border-r sm:pb-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-inverse-muted">
                  <Cog className="h-4 w-4 text-brand-red-bright" aria-hidden="true" />
                  <span>ระบบส่งกำลัง</span>
                </div>
                <p className="mt-2 font-heading text-base font-semibold text-white">
                  {model.specs.transmission}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-ink-inverse-muted">
                  <Compass className="h-4 w-4 text-brand-red-bright" aria-hidden="true" />
                  <span>ระบบขับเคลื่อน</span>
                </div>
                <p className="mt-2 font-heading text-base font-semibold text-white">
                  {uniqueDrivetrains}
                </p>
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Trims & Pricing Table */}
      <MotionReveal>
        <section id="trims-pricing" aria-labelledby="trims-heading" className="space-y-6">
          <SectionHeader
            title={`ตารางรุ่นย่อยและราคา ${model.name}`}
            description={
              colorExtraPrice > 0 && selectedColor
                ? `แสดงราคารวมสีที่เลือก (${selectedColor.nameTh} +${formatBaht(colorExtraPrice)} บาท) สามารถเปลี่ยนสีด้านบนเพื่อดูราคาเปรียบเทียบได้ทันที`
                : "เลือกดูรายละเอียดรุ่นย่อย พร้อมลิงก์คำนวณค่างวดและขอใบเสนอราคาแยกตามรุ่นย่อย"
            }
          />

          <div className="overflow-hidden rounded-2xl border border-line-subtle bg-white shadow-card">
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line-subtle bg-surface-canvas text-xs font-semibold text-ink-secondary">
                    <th className="px-6 py-4">รุ่นย่อย</th>
                    <th className="px-4 py-4">เครื่องยนต์</th>
                    <th className="px-4 py-4">ระบบส่งกำลัง</th>
                    <th className="px-4 py-4">ระบบขับเคลื่อน</th>
                    <th className="px-4 py-4 text-right">ราคาจำหน่าย (บาท)</th>
                    <th className="px-6 py-4 text-right">ดำเนินการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle text-sm">
                  {model.trims.map((trim) => {
                    const totalTrimPrice = trim.price + colorExtraPrice;
                    const isSelected = trim.id === selectedTrim?.id;
                    return (
                      <tr
                        key={trim.id}
                        className={cn(
                          "transition-colors hover:bg-surface-canvas/70",
                          isSelected && "bg-brand-red-tint/40"
                        )}
                      >
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedTrimId(trim.id)}
                              className="text-left font-heading font-semibold text-ink-primary hover:text-brand-red transition-colors"
                            >
                              {trim.name}
                            </button>
                            {trim.isPopular && <Badge variant="gold">ยอดนิยม</Badge>}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-ink-secondary">{trim.engine}</td>
                        <td className="px-4 py-4 text-ink-secondary">
                          {trim.transmission}
                        </td>
                        <td className="px-4 py-4 text-ink-secondary">
                          {trim.drivetrain}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="tabular-price font-heading text-base font-bold text-ink-primary">
                            {formatBaht(totalTrimPrice)}
                          </span>
                          {colorExtraPrice > 0 && (
                            <span className="block tabular-price text-xs text-ink-muted">
                              (ราคารถ {formatBaht(trim.price)})
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <ButtonLink
                              href={`/calculator?model=${model.slug}&trim=${trim.id}`}
                              variant="secondary"
                              size="sm"
                            >
                              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>คำนวณค่างวด</span>
                            </ButtonLink>
                            <ButtonLink
                              href={`/register?model=${model.slug}&trim=${trim.id}`}
                              variant="primary"
                              size="sm"
                            >
                              <span>ขอใบเสนอราคา</span>
                            </ButtonLink>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Trim Rows */}
            <div className="divide-y divide-line-subtle md:hidden">
              {model.trims.map((trim) => {
                const totalTrimPrice = trim.price + colorExtraPrice;
                return (
                  <div key={trim.id} className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-heading text-base font-bold text-ink-primary">
                          {trim.name}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {trim.engine} • {trim.transmission} • {trim.drivetrain}
                        </p>
                      </div>
                      {trim.isPopular && <Badge variant="gold">ยอดนิยม</Badge>}
                    </div>

                    <div className="flex items-baseline justify-between border-t border-line-subtle pt-3">
                      <span className="text-xs text-ink-muted">ราคาจำหน่าย</span>
                      <div className="text-right">
                        <span className="tabular-price font-heading text-xl font-bold text-ink-primary">
                          {formatBaht(totalTrimPrice)} บาท
                        </span>
                        {colorExtraPrice > 0 && (
                          <span className="block tabular-price text-xs text-ink-muted">
                            รวมค่าสี +{formatBaht(colorExtraPrice)} บาท
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <ButtonLink
                        href={`/calculator?model=${model.slug}&trim=${trim.id}`}
                        variant="secondary"
                        size="sm"
                        fullWidth
                      >
                        คำนวณค่างวด
                      </ButtonLink>
                      <ButtonLink
                        href={`/register?model=${model.slug}&trim=${trim.id}`}
                        variant="primary"
                        size="sm"
                        fullWidth
                      >
                        ขอใบเสนอราคา
                      </ButtonLink>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-ink-muted">
            * {company.priceDisclaimerText} ราคานี้เป็นราคาจำหน่ายมาตรฐาน ยังไม่รวมอุปกรณ์ตกแต่งเพิ่มเติมและค่าจดทะเบียน
          </p>
        </section>
      </MotionReveal>

      {/* Feature Highlights Grid (Performance, Safety, Comfort/Tech) */}
      <MotionReveal>
        <section aria-labelledby="features-heading" className="space-y-6">
          <SectionHeader
            title={`จุดเด่นสำคัญของ ${model.nameTh}`}
            description="ออกแบบเพื่อตอบโจทย์การใช้งานจริงทั้งด้านสมรรถนะ ความปลอดภัย และความสะดวกสบายตลอดทุกเส้นทาง"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featureCategories.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy-surface text-brand-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-ink-primary">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </MotionReveal>

      {/* Related Models */}
      {relatedModels.length > 0 && (
        <MotionReveal>
          <section aria-labelledby="related-heading" className="space-y-6">
            <SectionHeader
              title="รุ่นรถอีซูซุอื่นที่น่าสนใจ"
              description="เลือกชมหรือเปรียบเทียบสเปกกับรุ่นอื่นเพื่อหาคันที่ลงตัวที่สุด"
              action={
                <ButtonLink href="/models" variant="secondary" size="sm">
                  <span>ดูรุ่นรถทั้งหมด</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedModels.map((rel) => (
                <article
                  key={rel.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line-subtle bg-white shadow-card transition-all hover:shadow-card-hover"
                >
                  <Link
                    href={`/models/${rel.slug}`}
                    className="studio-backdrop block aspect-[16/10] border-b border-line-subtle p-4"
                  >
                    <img
                      src={rel.image}
                      alt={rel.nameTh}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-brand-navy">
                      {rel.categoryLabelTh}
                    </p>
                    <Link
                      href={`/models/${rel.slug}`}
                      className="mt-1 font-heading text-lg font-bold text-ink-primary hover:text-brand-red transition-colors"
                    >
                      {rel.name}
                    </Link>
                    <p className="mt-2 tabular-price text-base font-bold text-ink-primary">
                      เริ่มต้น {formatBaht(rel.startingPrice)} บาท
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2 pt-2">
                      <ButtonLink
                        href={`/models/${rel.slug}`}
                        variant="secondary"
                        size="sm"
                        fullWidth
                      >
                        ดูรายละเอียด
                      </ButtonLink>
                      <ButtonLink
                        href={`/compare?models=${model.slug},${rel.slug}`}
                        variant="ghost"
                        size="sm"
                        fullWidth
                      >
                        เปรียบเทียบ
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </MotionReveal>
      )}
    </div>
  );
}
