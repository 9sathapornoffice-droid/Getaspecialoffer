"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Cog,
  Gauge,
  GitCompareArrows,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { VehicleModel } from "@/types/dealer";
import { Badge, Button, ButtonLink, MotionReveal } from "@/components/ui";
import { cn, formatBaht } from "@/lib/utils";

type CategoryTabId = "all" | "dmax" | "mux" | "commercial";
type SortOption = "featured" | "price-asc" | "price-desc";

const CATEGORY_TABS: { id: CategoryTabId; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "dmax", label: "รถปิกอัพ D-MAX" },
  { id: "mux", label: "รถอเนกประสงค์ MU-X" },
  { id: "commercial", label: "รถบรรทุกเชิงพาณิชย์" },
];

function matchesCategory(model: VehicleModel, tab: CategoryTabId): boolean {
  if (tab === "all") return true;
  if (tab === "dmax") {
    return (
      model.category === "pickup-4door" ||
      model.category === "pickup-2door" ||
      model.category === "pickup-single" ||
      model.category === "pickup-4x4"
    );
  }
  if (tab === "mux") return model.category === "ppv";
  if (tab === "commercial") return model.category === "commercial";
  return true;
}

export interface ModelCatalogClientProps {
  models: VehicleModel[];
  priceDisclaimer: string;
}

export function ModelCatalogClient({
  models,
  priceDisclaimer,
}: ModelCatalogClientProps) {
  const [activeTab, setActiveTab] = React.useState<CategoryTabId>("all");
  const [sortBy, setSortBy] = React.useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = React.useState("");

  const tabCounts = React.useMemo(() => {
    return CATEGORY_TABS.reduce<Record<CategoryTabId, number>>(
      (acc, tab) => {
        acc[tab.id] = models.filter((m) => matchesCategory(m, tab.id)).length;
        return acc;
      },
      { all: 0, dmax: 0, mux: 0, commercial: 0 }
    );
  }, [models]);

  const filteredModels = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = models.filter((model) => {
      if (!matchesCategory(model, activeTab)) return false;
      if (!query) return true;

      const haystack = [
        model.name,
        model.nameTh,
        model.categoryLabelTh,
        model.taglineTh,
        model.specs.engine,
        ...model.trims.map((t) => t.name),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.startingPrice - b.startingPrice;
      if (sortBy === "price-desc") return b.startingPrice - a.startingPrice;
      // featured first, then startingPrice ascending
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      return a.startingPrice - b.startingPrice;
    });
  }, [models, activeTab, sortBy, searchQuery]);

  const hasActiveFilter = activeTab !== "all" || searchQuery.trim() !== "" || sortBy !== "featured";

  const handleReset = () => {
    setActiveTab("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="rounded-2xl border border-line-subtle bg-white p-4 sm:p-5 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="หมวดหมู่รุ่นรถอีซูซุ"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const count = tabCounts[tab.id];
              if (tab.id === "commercial" && count === 0) return null;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "bg-brand-red text-white shadow-sm"
                      : "bg-surface-canvas text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "tabular-price rounded-full px-2 py-0.5 text-xs font-semibold",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-white text-ink-secondary border border-line-subtle"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหารุ่นรถ เช่น D-MAX, MU-X, 4x4..."
                aria-label="ค้นหารุ่นรถ"
                className="min-h-[44px] w-full rounded-lg border border-line-strong bg-white pl-10 pr-9 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="ล้างคำค้นหา"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:bg-surface-muted hover:text-ink-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="เรียงลำดับรุ่นรถ"
                className="min-h-[44px] w-full appearance-none rounded-lg border border-line-strong bg-white pl-10 pr-9 text-sm font-medium text-ink-primary focus:border-brand-red focus:outline-none sm:w-auto"
              >
                <option value="featured">เรียงตาม: รุ่นแนะนำ</option>
                <option value="price-asc">ราคา: ต่ำไปสูง</option>
                <option value="price-desc">ราคา: สูงไปต่ำ</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active filter bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle pt-3 text-sm text-ink-secondary">
          <p>
            แสดงผล{" "}
            <span className="tabular-price font-semibold text-ink-primary">
              {filteredModels.length}
            </span>{" "}
            จากทั้งหมด{" "}
            <span className="tabular-price font-semibold text-ink-primary">
              {models.length}
            </span>{" "}
            รุ่นรถ
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-medium text-brand-red hover:text-brand-red-hover underline"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          )}
        </div>
      </div>

      {/* Model Grid or Empty State */}
      {filteredModels.length === 0 ? (
        <div className="rounded-2xl border border-line-subtle bg-white px-6 py-16 text-center shadow-card">
          <p className="font-heading text-xl font-bold text-ink-primary">
            ไม่พบรุ่นรถที่ตรงกับเงื่อนไขการค้นหา
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
            ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่ &ldquo;ทั้งหมด&rdquo; เพื่อดูรุ่นรถอีซูซุทุกรุ่นที่มีจำหน่ายที่ อีซูซุ ตั้งเซียฮวด
          </p>
          <div className="mt-6 flex justify-center">
            <Button variant="primary" onClick={handleReset}>
              แสดงรุ่นรถทั้งหมด
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredModels.map((model, idx) => (
            <MotionReveal key={model.id} delay={Math.min(idx * 0.05, 0.2)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line-subtle bg-white shadow-card transition-all duration-300 ease-expo-out hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover">
                {/* Studio Showcase Area */}
                <Link
                  href={`/models/${model.slug}`}
                  className="studio-backdrop relative block aspect-[16/10] w-full overflow-hidden border-b border-line-subtle p-5"
                >
                  <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
                    <Badge variant="navy">{model.categoryLabelTh}</Badge>
                    {model.badge && <Badge variant="red">{model.badge}</Badge>}
                  </div>
                  <img
                    src={model.image}
                    alt={model.nameTh}
                    className="h-full w-full object-contain pt-6 transition-transform duration-500 ease-expo-out group-hover:scale-[1.04]"
                  />
                </Link>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div>
                    <Link
                      href={`/models/${model.slug}`}
                      className="block group-hover:text-brand-red transition-colors"
                    >
                      <h2 className="font-heading text-xl font-bold tracking-[-0.015em] text-ink-primary group-hover:text-brand-red transition-colors">
                        {model.name}
                      </h2>
                      <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                        {model.nameTh}
                      </p>
                    </Link>

                    <p className="mt-2.5 line-clamp-2 text-sm text-ink-secondary">
                      {model.taglineTh}
                    </p>
                  </div>

                  {/* Engine & Spec Highlights */}
                  <div className="mt-4 grid grid-cols-1 gap-2 border-y border-line-subtle py-3.5 text-xs sm:text-sm text-ink-secondary">
                    <div className="flex items-center gap-2">
                      <Gauge
                        className="h-4 w-4 shrink-0 text-brand-navy"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {model.specs.engine} • {model.specs.maxPower}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Cog
                        className="h-4 w-4 shrink-0 text-brand-navy"
                        aria-hidden="true"
                      />
                      <span className="truncate">{model.specs.transmission}</span>
                    </div>
                  </div>

                  {/* Color Swatches Preview + Trim Count */}
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" aria-label="สีตัวถังที่มีให้เลือก">
                      {model.colors.map((color) => (
                        <span
                          key={color.nameEn}
                          title={color.nameTh}
                          className="h-4 w-4 rounded-full border border-black/15 shadow-sm"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                      <span className="ml-1 text-xs text-ink-muted">
                        {model.colors.length} สี
                      </span>
                    </div>
                    <span className="text-xs font-medium text-brand-navy">
                      มีให้เลือก {model.trims.length} รุ่นย่อย
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs text-ink-muted">ราคาเริ่มต้น</p>
                      <p className="tabular-price font-heading text-2xl font-bold text-ink-primary">
                        {formatBaht(model.startingPrice)}{" "}
                        <span className="text-sm font-medium text-ink-secondary">
                          บาท
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-ink-muted">ผ่อนเริ่มต้นประมาณ</p>
                      <p className="tabular-price text-sm font-semibold text-brand-red">
                        {formatBaht(model.monthlyEstimate)} บ./เดือน
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-col gap-2.5 pt-1">
                    <ButtonLink
                      href={`/models/${model.slug}`}
                      variant="primary"
                      size="md"
                      fullWidth
                    >
                      <span>ดูรายละเอียดและตารางราคา</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                    <div className="grid grid-cols-2 gap-2">
                      <ButtonLink
                        href={`/compare?models=${model.slug}`}
                        variant="secondary"
                        size="sm"
                        fullWidth
                      >
                        <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>เปรียบเทียบ</span>
                      </ButtonLink>
                      <ButtonLink
                        href={`/calculator?model=${model.slug}`}
                        variant="secondary"
                        size="sm"
                        fullWidth
                      >
                        <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>คำนวณค่างวด</span>
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-center text-xs text-ink-muted">
        * {priceDisclaimer} ค่างวดเริ่มต้นเป็นการประมาณการเบื้องต้น สามารถคำนวณตามเงื่อนไขจริงได้ในหน้าคำนวณค่างวด
      </p>
    </div>
  );
}
