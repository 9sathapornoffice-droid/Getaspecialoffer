import type { Metadata } from "next";
import {
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { companyData, teamData } from "@/lib/data";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: `รู้จัก ${companyData.brandNameTh} (${companyData.legalNameTh}) ${companyData.authorizedDealerText} พร้อมทีมที่ปรึกษาการขายและศูนย์บริการครบวงจร`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`เกี่ยวกับ ${companyData.brandNameTh}`}
        description={`${companyData.authorizedDealerText} มุ่งมั่นส่งมอบรถยนต์คุณภาพและบริการหลังการขายที่คุณวางใจได้ทุกเส้นทาง`}
        breadcrumbs={[{ label: "เกี่ยวกับเรา" }]}
      />

      {/* Dealership Story & Highlights */}
      <section className="bg-surface-white py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">
                <Award className="h-3.5 w-3.5" />
                ประสบการณ์กว่า {companyData.yearsExperience} ปี (ตั้งแต่ปี {companyData.foundedYear})
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-ink-primary tracking-[-0.02em] leading-tight">
                เติบโตเคียงข้างลูกค้าอีซูซุด้วยความจริงใจและมาตรฐานศูนย์บริการครบวงจร
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
                {companyData.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <ButtonLink href="/branches" variant="navy">
                  <MapPin className="h-4 w-4" />
                  ดูที่ตั้งสาขาทั้งหมด
                </ButtonLink>
                <ButtonLink href="/register?type=test-drive" variant="primary">
                  นัดหมายทดลองขับ
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {companyData.highlights.map((item, idx) => (
                <MotionReveal key={item.label} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-line-subtle bg-surface-canvas p-5 space-y-2">
                    <div className="font-numeric tabular-nums text-2xl sm:text-3xl font-bold text-brand-red">
                      {item.value}
                    </div>
                    <div className="font-heading text-base font-bold text-ink-primary">
                      {item.label}
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="bg-surface-canvas py-16 lg:py-20 border-y border-line-subtle">
        <Container>
          <SectionHeader
            title={`หลักการทำงานของ ${companyData.brandNameTh}`}
            description="ยึดมั่นในความโปร่งใส การดูแลที่จริงจัง และความเข้าใจความต้องการของลูกค้าทุกอาชีพ"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {companyData.values.map((val, idx) => (
              <MotionReveal key={val.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-line-subtle bg-white p-6 shadow-card space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-surface text-brand-navy">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink-primary">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {val.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Sales Team Showcase */}
      <section className="bg-surface-white py-16 lg:py-24">
        <Container>
          <SectionHeader
            title="ทีมที่ปรึกษาการขายของเรา"
            description="พร้อมให้คำแนะนำรุ่นรถ เงื่อนไขไฟแนนซ์ และดูแลตั้งแต่วันจองจนถึงวันส่งมอบรถถึงมือท่าน"
            action={
              <ButtonLink href="/register?type=quote" variant="secondary">
                ขอใบเสนอราคา
              </ButtonLink>
            }
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamData.map((member, idx) => (
              <MotionReveal key={member.id} delay={idx * 0.05}>
                <article className="h-full rounded-2xl border border-line-subtle bg-white shadow-card overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] w-full studio-backdrop overflow-hidden border-b border-line-subtle">
                      <img
                        src={member.photo}
                        alt={member.nameTh}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="navy">{member.branchNameTh}</Badge>
                        <span className="text-xs font-numeric text-ink-muted">
                          ประสบการณ์ {member.experienceYears} ปี
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-ink-primary">
                          {member.nameTh}
                          {member.nicknameTh ? ` (${member.nicknameTh})` : ""}
                        </h3>
                        <p className="text-xs font-medium text-brand-red">
                          {member.roleTh}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {member.specialtyTh}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 grid grid-cols-2 gap-2">
                    <ButtonLink
                      href={member.phoneHref}
                      variant="secondary"
                      size="sm"
                      fullWidth
                    >
                      <Phone className="h-3.5 w-3.5" />
                      โทร
                    </ButtonLink>
                    <ButtonLink
                      href={member.lineUrl}
                      variant="line"
                      size="sm"
                      fullWidth
                      external
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      LINE
                    </ButtonLink>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-line-subtle bg-brand-navy text-ink-inverse p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <ShieldCheck className="h-6 w-6 text-brand-gold shrink-0 mt-1" />
              <div className="space-y-1">
                <div className="font-heading text-lg sm:text-xl font-bold text-ink-inverse">
                  {companyData.legalNameTh}
                </div>
                <p className="text-sm text-ink-inverse-muted">
                  {companyData.authorizedDealerText}
                </p>
              </div>
            </div>
            <ButtonLink href="/contact" variant="primary" size="lg">
              ติดต่อเรา
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
