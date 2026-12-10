import { Award, CheckCircle2, Clock, ShieldCheck, Wrench } from "lucide-react";
import { ButtonLink, Container, MotionReveal, SectionHeader } from "@/components/ui";
import { companyData } from "@/lib/data";

const HIGHLIGHT_ICONS = [Award, CheckCircle2, Wrench, Clock] as const;

export function WhyUs() {
  return (
    <section
      aria-label="ทำไมต้องซื้อกับ อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-white py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Authority Column */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            <SectionHeader
              title="ทำไมต้องออกรถกับ อีซูซุ ตั้งเซียฮวด"
              description={companyData.shortDescriptionTh}
            />

            <div className="inline-flex items-center gap-2 rounded-lg bg-brand-navy-surface px-3.5 py-2.5 text-xs sm:text-sm font-medium text-brand-navy">
              <ShieldCheck className="w-4 h-4 shrink-0 text-brand-navy" strokeWidth={1.75} />
              <span>{companyData.authorizedDealerText}</span>
            </div>

            {/* Dealer Values as clean typographic rows (no nested cards) */}
            <div className="divide-y divide-line-subtle border-y border-line-subtle">
              {companyData.values.map((val) => (
                <div key={val.title} className="py-4 space-y-1">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-ink-primary">
                    {val.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <ButtonLink href="/about" variant="navy" size="md">
                รู้จัก อีซูซุ ตั้งเซียฮวด
              </ButtonLink>
              <ButtonLink href="/register?type=quote" variant="secondary" size="md">
                ปรึกษาการออกรถฟรี
              </ButtonLink>
            </div>
          </MotionReveal>

          {/* Right 2x2 Dealership Strengths Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {companyData.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <MotionReveal key={item.label} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-line-subtle bg-surface-canvas p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-navy text-white">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <span className="h-1.5 w-8 rounded-full bg-brand-gold/60" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <div className="tabular-price font-heading text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-brand-navy">
                        {item.value}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-ink-primary">
                        {item.label}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
