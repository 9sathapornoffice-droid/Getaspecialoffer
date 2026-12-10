"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";
import { companyData, modelsData, promotionsData, reviewsData } from "@/lib/data";
import { cn, formatBaht } from "@/lib/utils";

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  detailHref: string;
  detailLabel: string;
  quoteHref: string;
  quoteLabel: string;
  tagLabel: string;
  tagIcon: "model" | "promo" | "trust";
  hasPrice: boolean;
}

function buildSlides(): HeroSlide[] {
  const hiLander = modelsData.find((m) => m.slug === "dmax-hi-lander-4-door") ?? modelsData[0];
  const mux = modelsData.find((m) => m.slug === "isuzu-mu-x") ?? modelsData[1];
  const featuredPromo = promotionsData.find((p) => p.featured) ?? promotionsData[0];
  const topReview = reviewsData[0];

  const slides: HeroSlide[] = [];

  if (hiLander) {
    slides.push({
      id: "slide-hilander",
      title: hiLander.nameTh,
      subtitle: hiLander.taglineTh,
      image: hiLander.image,
      imageAlt: hiLander.nameTh,
      metrics: [
        { label: "ราคาเริ่มต้น", value: `${formatBaht(hiLander.startingPrice)} บาท` },
        { label: "ผ่อนเริ่มต้น", value: `${formatBaht(hiLander.monthlyEstimate)} บ./ด.` },
        { label: "กำลังสูงสุด", value: hiLander.specs.maxPower },
      ],
      detailHref: `/models/${hiLander.slug}`,
      detailLabel: "ดูรายละเอียด",
      quoteHref: `/register?model=${hiLander.slug}&type=quote`,
      quoteLabel: "ขอใบเสนอราคา",
      tagLabel: hiLander.badge ?? "รุ่นยอดนิยม",
      tagIcon: "model",
      hasPrice: true,
    });
  }

  if (mux) {
    slides.push({
      id: "slide-mux",
      title: mux.nameTh,
      subtitle: mux.taglineTh,
      image: mux.image,
      imageAlt: mux.nameTh,
      metrics: [
        { label: "ราคาเริ่มต้น", value: `${formatBaht(mux.startingPrice)} บาท` },
        { label: "ผ่อนเริ่มต้น", value: `${formatBaht(mux.monthlyEstimate)} บ./ด.` },
        { label: "เกียร์", value: mux.specs.transmission },
      ],
      detailHref: `/models/${mux.slug}`,
      detailLabel: "ดูรายละเอียด",
      quoteHref: `/register?model=${mux.slug}&type=quote`,
      quoteLabel: "ขอใบเสนอราคา",
      tagLabel: mux.badge ?? "รถครอบครัว 7 ที่นั่ง",
      tagIcon: "model",
      hasPrice: true,
    });
  }

  if (featuredPromo) {
    slides.push({
      id: "slide-promo",
      title: featuredPromo.title,
      subtitle: featuredPromo.subtitle,
      image: featuredPromo.image,
      imageAlt: featuredPromo.title,
      metrics: [
        { label: "ข้อเสนอเด่น", value: featuredPromo.highlightValue },
        { label: "เงื่อนไขพิเศษ", value: featuredPromo.highlightLabel },
      ],
      detailHref: "/promotions",
      detailLabel: "ดูรายละเอียด",
      quoteHref: `/register?type=quote&note=${encodeURIComponent(featuredPromo.title)}`,
      quoteLabel: "ขอใบเสนอราคา",
      tagLabel: featuredPromo.categoryLabelTh,
      tagIcon: "promo",
      hasPrice: true,
    });
  }

  slides.push({
    id: "slide-delivery",
    title: `มั่นใจทุกการส่งมอบกับ ${companyData.brandNameTh}`,
    subtitle:
      topReview?.quote ??
      "ดูแลตั้งแต่เลือกซื้อ วางแผนไฟแนนซ์ ไปจนถึงศูนย์บริการเช็กระยะและอะไหล่แท้มาตรฐานครบวงจร",
    image: topReview?.photo ?? "/assets/placeholders/review-delivery.svg",
    imageAlt: `ภาพส่งมอบรถ ${companyData.brandNameTh}`,
    metrics: [
      { label: "ประสบการณ์", value: `${companyData.yearsExperience}+ ปี` },
      { label: "อนุมัติไฟแนนซ์", value: "1–3 วันทำการ" },
      { label: "ส่งมอบล่าสุด", value: topReview?.modelPurchased ?? "ISUZU D-MAX" },
    ],
    detailHref: "/about",
    detailLabel: "ดูรายละเอียด",
    quoteHref: "/register?type=test-drive",
    quoteLabel: "ขอใบเสนอราคา",
    tagLabel: "รีวิวส่งมอบจริง",
    tagIcon: "trust",
    hasPrice: false,
  });

  return slides;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider() {
  const slides = React.useMemo(() => buildSlides(), []);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReduced = useReducedMotion();

  const totalSlides = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];

  const goToSlide = React.useCallback(
    (index: number) => {
      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handleNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  React.useEffect(() => {
    if (isPaused || prefersReduced || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, totalSlides]);

  if (!activeSlide) return null;

  return (
    <section
      aria-label="ไฮไลต์รุ่นรถและข้อเสนอพิเศษ อีซูซุ ตั้งเซียฮวด"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative overflow-hidden bg-surface-obsidian text-ink-inverse studio-backdrop-dark border-b border-line-dark"
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <Container className="relative z-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[460px] lg:min-h-[500px]">
          {/* Left editorial copy column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.15] text-white">
                  {activeSlide.title}
                </h1>

                <p className="text-base sm:text-lg text-ink-inverse-muted leading-relaxed max-w-xl">
                  {activeSlide.subtitle}
                </p>

                {/* Metrics strip */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-white/10">
                  {activeSlide.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="text-xs text-ink-inverse-muted">
                        {metric.label}
                      </div>
                      <div className="tabular-price text-base sm:text-lg font-semibold text-white">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ButtonLink
                    href={activeSlide.quoteHref}
                    variant="primary"
                    size="lg"
                  >
                    {activeSlide.quoteLabel}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </ButtonLink>
                  <ButtonLink
                    href={activeSlide.detailHref}
                    variant="inverse-outline"
                    size="lg"
                  >
                    {activeSlide.detailLabel}
                  </ButtonLink>
                </div>

                {activeSlide.hasPrice && (
                  <p className="text-xs text-ink-inverse-muted/80">
                    *{companyData.priceDisclaimerText}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right studio showcase column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.02 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl border border-white/10 bg-surface-graphite/80 p-5 sm:p-7 overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-ink-inverse">
                    {activeSlide.tagIcon === "promo" && (
                      <Tag className="w-3.5 h-3.5 text-brand-red-bright" strokeWidth={1.75} />
                    )}
                    {activeSlide.tagIcon === "model" && (
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.75} />
                    )}
                    {activeSlide.tagIcon === "trust" && (
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.75} />
                    )}
                    {activeSlide.tagLabel}
                  </span>
                  <span className="tabular-price text-xs font-medium text-ink-inverse-muted">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(totalSlides).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full flex items-center justify-center rounded-xl bg-gradient-to-b from-white/[0.06] to-transparent overflow-hidden">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    className="w-full h-full object-contain p-2 sm:p-4 select-none"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom slider navigation controls */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="เลือกสไลด์">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`สไลด์ที่ ${idx + 1}: ${slide.title}`}
                  onClick={() => goToSlide(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 ease-expo-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 focus-visible:ring-offset-surface-obsidian",
                    isActive
                      ? "w-10 bg-brand-red"
                      : "w-2.5 bg-white/25 hover:bg-white/45"
                  )}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="สไลด์ก่อนหน้า"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-surface-graphite text-white hover:bg-white/10 hover:border-white/30 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="สไลด์ถัดไป"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-surface-graphite text-white hover:bg-white/10 hover:border-white/30 transition-colors"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
