"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Tag,
} from "lucide-react";
import type { Promotion } from "@/types/dealer";
import { Badge, ButtonLink } from "@/components/ui";

type FilterTabId = "all" | "pickup" | "ppv" | "service" | "finance";

const FILTER_TABS: { id: FilterTabId; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "pickup", label: "รถปิกอัพ" },
  { id: "ppv", label: "รถอเนกประสงค์" },
  { id: "service", label: "บริการหลังการขาย" },
  { id: "finance", label: "ไฟแนนซ์" },
];

function formatThaiDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function isExpired(validUntil: string): boolean {
  const end = new Date(`${validUntil}T23:59:59+07:00`);
  return !Number.isNaN(end.getTime()) && end.getTime() < Date.now();
}

function matchesFilter(promo: Promotion, tab: FilterTabId): boolean {
  if (tab === "all") return true;
  if (tab === "pickup") {
    return promo.category === "pickup" || promo.category === "commercial";
  }
  if (tab === "ppv") return promo.category === "ppv";
  if (tab === "service") return promo.category === "service";
  if (tab === "finance") {
    const text = `${promo.title} ${promo.subtitle} ${promo.highlightValue} ${promo.highlightLabel} ${promo.description}`;
    return (
      promo.category === "general" ||
      /ดาวน์|ผ่อน|ดอกเบี้ย|ไฟแนนซ์|สินเชื่อ/.test(text)
    );
  }
  return true;
}

export interface PromotionsFilterProps {
  promotions: Promotion[];
}

export function PromotionsFilter({ promotions }: PromotionsFilterProps) {
  const [activeTab, setActiveTab] = React.useState<FilterTabId>("all");

  const filtered = React.useMemo(
    () => promotions.filter((p) => matchesFilter(p, activeTab)),
    [promotions, activeTab]
  );

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="หมวดหมู่โปรโมชัน"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const count = promotions.filter((p) =>
            matchesFilter(p, tab.id)
          ).length;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-brand-red text-white border-brand-red shadow-sm"
                  : "bg-white text-ink-secondary border-line-subtle hover:border-line-strong hover:text-ink-primary"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-numeric tabular-nums text-xs rounded-full px-2 py-0.5 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-surface-muted text-ink-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Promotions Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line-subtle bg-white p-10 text-center space-y-2">
          <p className="font-heading text-lg font-semibold text-ink-primary">
            ยังไม่มีโปรโมชันในหมวดหมู่นี้ขณะนี้
          </p>
          <p className="text-sm text-ink-secondary">
            เลือกดูโปรโมชันทั้งหมดหรือสอบถามข้อเสนอพิเศษล่าสุดกับที่ปรึกษาการขายได้โดยตรง
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((promo) => {
            const expired = isExpired(promo.validUntil);
            const ctaHref =
              promo.category === "service"
                ? "/service-booking"
                : `/register?type=quote&note=${encodeURIComponent(
                    `สนใจโปรโมชัน: ${promo.title}`
                  )}${
                    promo.applicableModelSlugs?.[0]
                      ? `&model=${encodeURIComponent(
                          promo.applicableModelSlugs[0]
                        )}`
                      : ""
                  }`;

            return (
              <article
                key={promo.id}
                className="rounded-2xl border border-line-subtle bg-white shadow-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Visual Banner */}
                  <div className="relative aspect-[16/9] w-full bg-surface-obsidian overflow-hidden">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                      <Badge variant="red">{promo.categoryLabelTh}</Badge>
                      {promo.featured && (
                        <Badge variant="gold">ข้อเสนอแนะนำ</Badge>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="rounded-xl bg-brand-navy-surface border border-brand-navy/10 px-4 py-3 flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-brand-red shrink-0" />
                        <span className="font-heading text-lg sm:text-xl font-bold text-brand-navy">
                          {promo.highlightValue}
                        </span>
                      </div>
                      <span className="text-xs sm:text-sm text-ink-secondary">
                        {promo.highlightLabel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-ink-primary leading-snug">
                        {promo.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {promo.description}
                      </p>
                    </div>

                    {/* Conditions */}
                    <div className="space-y-2 pt-1">
                      <div className="text-xs font-semibold text-ink-primary">
                        เงื่อนไขแคมเปญ
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary">
                        {promo.conditions.map((cond) => (
                          <li key={cond} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-navy shrink-0 mt-1" />
                            <span>{cond}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="px-6 py-4 bg-surface-canvas border-t border-line-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-ink-secondary font-numeric">
                    <CalendarClock className="h-4 w-4 text-ink-muted shrink-0" />
                    <span>
                      {expired
                        ? `สิ้นสุดเมื่อ ${formatThaiDate(promo.validUntil)}`
                        : `ระยะเวลา: ${formatThaiDate(promo.validFrom)} – ${formatThaiDate(promo.validUntil)}`}
                    </span>
                  </div>
                  <ButtonLink href={ctaHref} variant="primary" size="sm">
                    {promo.ctaLabel || "ขอใบเสนอราคา"}
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
