"use client";

import * as React from "react";
import {
  BadgeCheck,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Quote,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge, Container, SectionHeader } from "@/components/ui";
import { reviewsData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { formatThaiDate } from "./formatThaiDate";

export function DeliveryReviews() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReduced = useReducedMotion();

  const total = reviewsData.length;
  const activeReview = reviewsData[activeIndex] ?? reviewsData[0];

  if (!activeReview) return null;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      aria-label="รีวิวและภาพส่งมอบรถจากลูกค้าจริง"
      className="bg-surface-white py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <SectionHeader
          title="รีวิวและภาพส่งมอบรถ"
          description="เสียงยืนยันจากลูกค้าที่ไว้วางใจออกรถใหม่และรับบริการกับ อีซูซุ ตั้งเซียฮวด"
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="รีวิวก่อนหน้า"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line-strong bg-white text-ink-primary hover:border-brand-navy hover:text-brand-navy transition-colors"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="รีวิวถัดไป"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line-strong bg-white text-ink-primary hover:border-brand-navy hover:text-brand-navy transition-colors"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
          }
        />

        {/* Featured Delivery Showcase */}
        <div className="mt-10 rounded-2xl border border-line-subtle bg-surface-canvas overflow-hidden shadow-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeReview.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Delivery Photo */}
              <div className="lg:col-span-6 relative bg-surface-obsidian aspect-[16/10] lg:aspect-auto lg:min-h-[360px] overflow-hidden">
                <img
                  src={activeReview.photo}
                  alt={`ภาพส่งมอบรถ ${activeReview.modelPurchased} ให้ ${activeReview.customerName}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="success">
                    <BadgeCheck className="w-3.5 h-3.5" strokeWidth={2} />
                    ส่งมอบจริง
                  </Badge>
                </div>
              </div>

              {/* Verified Review Content */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-surface-white flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1 text-brand-gold"
                      aria-label={`คะแนนความพึงพอใจ ${activeReview.rating} จาก 5 ดาว`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={cn(
                            "w-4 h-4",
                            starIdx < activeReview.rating
                              ? "fill-brand-gold text-brand-gold"
                              : "text-line-strong"
                          )}
                          strokeWidth={1.75}
                        />
                      ))}
                    </div>
                    <Quote
                      className="w-7 h-7 text-brand-red/20"
                      strokeWidth={1.75}
                    />
                  </div>

                  <blockquote className="text-base sm:text-lg text-ink-primary leading-relaxed font-medium">
                    &ldquo;{activeReview.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-line-subtle space-y-3">
                  <div>
                    <div className="font-heading text-lg font-bold text-ink-primary">
                      {activeReview.customerName}
                    </div>
                    {activeReview.occupation && (
                      <div className="text-sm text-ink-secondary">
                        {activeReview.occupation}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-secondary">
                    <span className="font-semibold text-brand-navy">
                      {activeReview.modelPurchased}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {activeReview.branchNameTh}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {formatThaiDate(activeReview.deliveryDate)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Review Selector Strip */}
        <div
          className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
          role="tablist"
          aria-label="เลือกรีวิวลูกค้า"
        >
          {reviewsData.map((rev, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "text-left rounded-xl border p-4 transition-colors",
                  isSelected
                    ? "border-brand-navy bg-brand-navy-surface/60"
                    : "border-line-subtle bg-surface-white hover:border-line-strong"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-bold text-ink-primary truncate">
                    {rev.customerName}
                  </span>
                  <span className="text-xs text-ink-muted shrink-0">
                    {rev.branchNameTh}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-secondary truncate">
                  {rev.modelPurchased}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
