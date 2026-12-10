import { ArrowRight, CalendarClock, CheckCircle2 } from "lucide-react";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { companyData, promotionsData } from "@/lib/data";
import { formatThaiDate } from "./formatThaiDate";

export function MonthlyPromotions() {
  const [heroPromo, ...otherPromos] = promotionsData;

  return (
    <section
      aria-label="โปรโมชันประจำเดือน อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-canvas py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <SectionHeader
          title="โปรโมชันประจำเดือน"
          description="ข้อเสนอพิเศษสำหรับลูกค้าออกรถใหม่และลูกค้านัดหมายศูนย์บริการที่ อีซูซุ ตั้งเซียฮวด ทุกสาขา"
          action={
            <ButtonLink href="/promotions" variant="secondary" size="md">
              ดูโปรโมชันทั้งหมด
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </ButtonLink>
          }
        />

        {heroPromo && (
          <MotionReveal className="mt-10">
            <article className="rounded-2xl border border-line-subtle bg-surface-white shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative studio-backdrop p-6 flex items-center justify-center min-h-[240px]">
                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                  <Badge variant="red">{heroPromo.categoryLabelTh}</Badge>
                  <Badge variant="neutral">
                    <CalendarClock className="w-3.5 h-3.5" strokeWidth={1.75} />
                    ถึง {formatThaiDate(heroPromo.validUntil)}
                  </Badge>
                </div>
                <img
                  src={heroPromo.image}
                  alt={heroPromo.title}
                  className="w-full max-h-[240px] object-contain pt-8 lg:pt-6"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="tabular-price font-heading text-2xl sm:text-3xl font-bold text-brand-red">
                      {heroPromo.highlightValue}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-brand-navy">
                      {heroPromo.highlightLabel}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary leading-snug">
                    {heroPromo.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {heroPromo.description}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {heroPromo.conditions.slice(0, 2).map((cond) => (
                      <li
                        key={cond}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-brand-navy shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line-subtle">
                  <ButtonLink
                    href={`/register?type=quote&note=${encodeURIComponent(
                      heroPromo.title
                    )}`}
                    variant="primary"
                    size="md"
                  >
                    {heroPromo.ctaLabel}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </ButtonLink>
                  <ButtonLink href="/promotions" variant="secondary" size="md">
                    ดูเงื่อนไขทั้งหมด
                  </ButtonLink>
                </div>
              </div>
            </article>
          </MotionReveal>
        )}

        {/* Companion Promotions Grid */}
        {otherPromos.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPromos.map((promo, idx) => (
              <MotionReveal key={promo.id} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-line-subtle bg-surface-white shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden flex flex-col">
                  <div className="relative studio-backdrop aspect-[16/9] p-4 flex items-center justify-center">
                    <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                      <Badge variant="navy">{promo.categoryLabelTh}</Badge>
                      <Badge variant="neutral">
                        <CalendarClock
                          className="w-3 h-3"
                          strokeWidth={1.75}
                        />
                        ถึง {formatThaiDate(promo.validUntil)}
                      </Badge>
                    </div>
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-contain pt-6"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div>
                        <div className="tabular-price font-heading text-xl font-bold text-brand-red">
                          {promo.highlightValue}
                        </div>
                        <div className="text-xs font-medium text-brand-navy">
                          {promo.highlightLabel}
                        </div>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-ink-primary leading-snug">
                        {promo.title}
                      </h3>
                      <p className="text-sm text-ink-secondary line-clamp-2">
                        {promo.subtitle}
                      </p>
                      {promo.conditions[0] && (
                        <p className="text-xs text-ink-muted">
                          • {promo.conditions[0]}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-line-subtle flex items-center justify-between gap-2">
                      <ButtonLink
                        href={
                          promo.category === "service"
                            ? "/service-booking"
                            : `/register?type=quote&note=${encodeURIComponent(
                                promo.title
                              )}`
                        }
                        variant="primary"
                        size="sm"
                        fullWidth
                      >
                        {promo.ctaLabel}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}

        <p className="mt-6 text-xs text-ink-muted">
          *{companyData.priceDisclaimerText}
        </p>
      </Container>
    </section>
  );
}
