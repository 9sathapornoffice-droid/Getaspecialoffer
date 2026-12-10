"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Cog,
  Fuel,
  Gauge,
  Check,
} from "lucide-react";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { companyData, modelsData } from "@/lib/data";
import { cn, formatBaht } from "@/lib/utils";

type PopularTab = "dmax" | "mux";

export function PopularModels() {
  const [activeTab, setActiveTab] = React.useState<PopularTab>("dmax");

  const dmaxModels = React.useMemo(
    () => modelsData.filter((m) => m.category.startsWith("pickup-")),
    []
  );

  const muxModels = React.useMemo(
    () => modelsData.filter((m) => m.category === "ppv"),
    []
  );

  const muxPrimary = muxModels[0];

  return (
    <section
      aria-label="รุ่นรถยอดนิยม อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-white py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            title="รุ่นรถยอดนิยม"
            description="เปรียบเทียบรุ่นรถกระบะ ISUZU D-MAX และรถอเนกประสงค์ 7 ที่นั่ง ISUZU MU-X พร้อมราคาเริ่มต้นและสเปกเด่น"
          />

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Tab Switcher */}
            <div
              role="tablist"
              aria-label="เลือกกลุ่มรุ่นรถ"
              className="inline-flex rounded-xl border border-line-subtle bg-surface-canvas p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "dmax"}
                onClick={() => setActiveTab("dmax")}
                className={cn(
                  "min-h-[40px] rounded-lg px-5 py-2 text-sm font-semibold transition-colors",
                  activeTab === "dmax"
                    ? "bg-brand-red text-white shadow-sm"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                D-MAX ({dmaxModels.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "mux"}
                onClick={() => setActiveTab("mux")}
                className={cn(
                  "min-h-[40px] rounded-lg px-5 py-2 text-sm font-semibold transition-colors",
                  activeTab === "mux"
                    ? "bg-brand-red text-white shadow-sm"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                MU-X ({muxPrimary?.trims.length ?? muxModels.length} รุ่นย่อย)
              </button>
            </div>

            <ButtonLink href="/models" variant="secondary" size="sm">
              ดูรุ่นรถทั้งหมด
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </ButtonLink>
          </div>
        </div>

        {/* D-MAX Tab */}
        {activeTab === "dmax" && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {dmaxModels.map((model, index) => (
              <MotionReveal key={model.id} delay={index * 0.06}>
                <article className="group h-full rounded-2xl border border-line-subtle bg-surface-white shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden flex flex-col">
                  <Link
                    href={`/models/${model.slug}`}
                    className="relative block studio-backdrop aspect-[16/9] p-6 overflow-hidden"
                  >
                    <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                      {model.badge ? (
                        <Badge variant="red">{model.badge}</Badge>
                      ) : (
                        <span />
                      )}
                      <Badge variant="neutral">{model.categoryLabelTh}</Badge>
                    </div>
                    <img
                      src={model.image}
                      alt={model.nameTh}
                      className="w-full h-full object-contain transition-transform duration-500 ease-expo-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/models/${model.slug}`}
                            className="font-heading text-xl font-bold text-ink-primary group-hover:text-brand-red transition-colors"
                          >
                            {model.nameTh}
                          </Link>
                          <p className="mt-1 text-sm text-ink-secondary">
                            {model.taglineTh}
                          </p>
                        </div>
                      </div>

                      {/* Quick spec highlights */}
                      <dl className="grid grid-cols-3 gap-2 pt-3 border-t border-line-subtle text-xs">
                        <div className="space-y-0.5">
                          <dt className="flex items-center gap-1 text-ink-muted">
                            <Fuel className="w-3.5 h-3.5" strokeWidth={1.75} />
                            เครื่องยนต์
                          </dt>
                          <dd className="font-medium text-ink-primary">
                            {model.specs.engine}
                          </dd>
                        </div>
                        <div className="space-y-0.5">
                          <dt className="flex items-center gap-1 text-ink-muted">
                            <Gauge className="w-3.5 h-3.5" strokeWidth={1.75} />
                            กำลังสูงสุด
                          </dt>
                          <dd className="font-medium text-ink-primary">
                            {model.specs.maxPower}
                          </dd>
                        </div>
                        <div className="space-y-0.5">
                          <dt className="flex items-center gap-1 text-ink-muted">
                            <Cog className="w-3.5 h-3.5" strokeWidth={1.75} />
                            เกียร์
                          </dt>
                          <dd className="font-medium text-ink-primary">
                            {model.specs.transmission}
                          </dd>
                        </div>
                      </dl>

                      {/* Color swatches */}
                      {model.colors.length > 0 && (
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-xs text-ink-muted">สีตัวถัง:</span>
                          <div className="flex items-center gap-1.5">
                            {model.colors.map((c) => (
                              <span
                                key={c.nameEn}
                                title={c.nameTh}
                                className="w-4 h-4 rounded-full border border-line-strong"
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-line-subtle">
                      <div className="flex items-baseline justify-between gap-3">
                        <div>
                          <span className="text-xs text-ink-secondary block">
                            ราคาเริ่มต้น
                          </span>
                          <span className="tabular-price text-2xl font-bold text-ink-primary">
                            {formatBaht(model.startingPrice)}{" "}
                            <span className="text-sm font-medium text-ink-secondary">
                              บาท
                            </span>
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-ink-secondary block">
                            ผ่อนเริ่มต้น
                          </span>
                          <span className="tabular-price text-sm font-semibold text-brand-red">
                            {formatBaht(model.monthlyEstimate)} บ./ด.
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <ButtonLink
                          href={`/models/${model.slug}`}
                          variant="primary"
                          size="md"
                        >
                          ดูรายละเอียด
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                        </ButtonLink>
                        <ButtonLink
                          href={`/calculator?model=${model.slug}`}
                          variant="secondary"
                          size="md"
                        >
                          <Calculator className="w-4 h-4" strokeWidth={1.75} />
                          คำนวณค่างวด
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}

        {/* MU-X Tab — Flagship Editorial Layout with Trim Breakdown */}
        {activeTab === "mux" && muxPrimary && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Flagship MU-X showcase */}
            <div className="lg:col-span-7 rounded-2xl border border-line-subtle bg-surface-white shadow-card overflow-hidden flex flex-col">
              <Link
                href={`/models/${muxPrimary.slug}`}
                className="relative block studio-backdrop aspect-[16/10] p-6 sm:p-8"
              >
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                  {muxPrimary.badge && (
                    <Badge variant="red">{muxPrimary.badge}</Badge>
                  )}
                  <Badge variant="navy">{muxPrimary.categoryLabelTh}</Badge>
                </div>
                <img
                  src={muxPrimary.image}
                  alt={muxPrimary.nameTh}
                  className="w-full h-full object-contain"
                />
              </Link>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
                    {muxPrimary.nameTh}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {muxPrimary.descriptionTh}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {muxPrimary.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-ink-primary"
                      >
                        <Check
                          className="w-4 h-4 text-brand-red shrink-0 mt-1"
                          strokeWidth={2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-line-subtle">
                  <div>
                    <span className="text-xs text-ink-secondary block">
                      ราคาเริ่มต้น
                    </span>
                    <span className="tabular-price text-2xl sm:text-3xl font-bold text-ink-primary">
                      {formatBaht(muxPrimary.startingPrice)}{" "}
                      <span className="text-base font-medium text-ink-secondary">
                        บาท
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <ButtonLink
                      href={`/models/${muxPrimary.slug}`}
                      variant="primary"
                      size="md"
                    >
                      ดูรายละเอียด
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </ButtonLink>
                    <ButtonLink
                      href={`/calculator?model=${muxPrimary.slug}`}
                      variant="secondary"
                      size="md"
                    >
                      <Calculator className="w-4 h-4" strokeWidth={1.75} />
                      คำนวณค่างวด
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>

            {/* MU-X Trim Lineup List */}
            <div className="lg:col-span-5 rounded-2xl border border-line-subtle bg-surface-canvas p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-heading text-xl font-bold text-ink-primary">
                  รุ่นย่อยและราคา {muxPrimary.name}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  เลือกรุ่นย่อยเพื่อคำนวณค่างวดหรือเปรียบเทียบอุปกรณ์ได้ทันที
                </p>

                <div className="mt-5 divide-y divide-line-subtle">
                  {muxPrimary.trims.map((trim) => (
                    <div
                      key={trim.id}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm sm:text-base text-ink-primary">
                            {trim.name}
                          </span>
                          {trim.isPopular && (
                            <Badge variant="gold">ยอดนิยม</Badge>
                          )}
                        </div>
                        <p className="text-xs text-ink-secondary">
                          {trim.engine} • {trim.drivetrain}
                        </p>
                      </div>
                      <div className="text-right shrink-0 space-y-1">
                        <div className="tabular-price text-base font-bold text-ink-primary">
                          {formatBaht(trim.price)} บ.
                        </div>
                        <Link
                          href={`/calculator?model=${muxPrimary.slug}&trim=${trim.id}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:underline"
                        >
                          คำนวณรุ่นนี้
                          <ArrowRight className="w-3 h-3" strokeWidth={2} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <ButtonLink
                href={`/register?model=${muxPrimary.slug}&type=test-drive`}
                variant="navy"
                size="md"
                fullWidth
              >
                นัดทดลองขับ ISUZU MU-X
              </ButtonLink>
            </div>
          </div>
        )}

        <p className="mt-6 text-xs text-ink-muted">
          *{companyData.priceDisclaimerText}
        </p>
      </Container>
    </section>
  );
}
