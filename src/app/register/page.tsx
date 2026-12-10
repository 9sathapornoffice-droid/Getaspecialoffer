import * as React from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { branchesData, companyData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "จองทดลองขับ / ขอใบเสนอราคา",
  description: `ลงทะเบียนจองทดลองขับหรือขอใบเสนอราคารถยนต์อีซูซุทุกรุ่นกับ ${companyData.brandNameTh} พร้อมรับคำปรึกษาเรื่องเงินดาวน์และค่างวดฟรี`,
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        title="จองทดลองขับและขอใบเสนอราคา"
        description={`กรอกข้อมูลเพื่อรับข้อเสนอพิเศษ ตารางผ่อน หรือนัดหมายทดลองขับรถยนต์อีซูซุทุกรุ่นที่ ${companyData.brandNameTh} ที่ปรึกษาการขายพร้อมดูแลทุกขั้นตอน`}
        breadcrumbs={[{ label: "จองทดลองขับ / ขอใบเสนอราคา" }]}
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <React.Suspense
                fallback={
                  <div className="rounded-2xl border border-line-subtle bg-white p-8 shadow-card text-sm text-ink-secondary">
                    กำลังโหลดแบบฟอร์มลงทะเบียน...
                  </div>
                }
              >
                <LeadForm />
              </React.Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card space-y-4">
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  สิทธิประโยชน์เมื่อลงทะเบียนออนไลน์
                </h2>
                <ul className="space-y-3 text-sm text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>
                      คำนวณตารางผ่อนและเงินดาวน์เฉพาะบุคคลตามงบประมาณและอาชีพจริง
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>
                      จัดเตรียมรถทดลองขับรุ่นที่ต้องการไว้รอที่สาขา ลดเวลารอคอย
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>
                      ประเมินราคารถเก่าแลกใหม่ฟรี ไม่มีค่าใช้จ่าย
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-line-subtle bg-brand-navy text-ink-inverse p-6 space-y-4">
                <div className="flex items-center gap-2 text-brand-gold">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="font-heading font-semibold text-base text-ink-inverse">
                    ต้องการสอบถามเร่งด่วน
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-inverse-muted">
                  ติดต่อทีมที่ปรึกษาการขาย {companyData.brandNameTh} ได้โดยตรงผ่านโทรศัพท์หรือ LINE Official
                </p>
                <div className="space-y-2.5 pt-1">
                  <ButtonLink
                    href={companyData.hotlineHref}
                    variant="primary"
                    fullWidth
                  >
                    <Phone className="h-4 w-4" />
                    โทร {companyData.hotline}
                  </ButtonLink>
                  <ButtonLink
                    href={companyData.social.lineUrl}
                    variant="line"
                    fullWidth
                    external
                  >
                    <MessageCircle className="h-4 w-4" />
                    แชท LINE {companyData.social.lineId}
                  </ButtonLink>
                </div>
                <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs text-ink-inverse-muted">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      ฝ่ายขาย: {branchesData[0]?.salesHours.displayTh ?? "เปิดทุกวัน 08:00 – 17:30 น."}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
