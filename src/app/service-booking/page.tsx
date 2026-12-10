import * as React from "react";
import type { Metadata } from "next";
import {
  CalendarCheck2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Wrench,
} from "lucide-react";
import { branchesData, companyData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";
import { ServiceBookingForm } from "@/components/forms/ServiceBookingForm";

export const metadata: Metadata = {
  title: "นัดหมายเข้าศูนย์บริการ",
  description: `จองคิวเช็กระยะ ซ่อมบำรุง และเคลมสี-ตัวถังล่วงหน้ากับศูนย์บริการมาตรฐาน ${companyData.brandNameTh}`,
};

export default function ServiceBookingPage() {
  return (
    <>
      <PageHero
        title="นัดหมายเข้าศูนย์บริการล่วงหน้า"
        description={`ลดเวลารอคอยด้วยการจองคิวเช็กระยะ ซ่อมทั่วไป หรือเคลมสีและตัวถังล่วงหน้า พร้อมทีมช่างผู้เชี่ยวชาญและอะไหล่แท้มาตรฐานศูนย์ที่ ${companyData.brandNameTh}`}
        breadcrumbs={[
          { label: "บริการหลังการขาย", href: "/service" },
          { label: "นัดหมายเข้าศูนย์บริการ" },
        ]}
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <React.Suspense
                fallback={
                  <div className="rounded-2xl border border-line-subtle bg-white p-8 shadow-card text-sm text-ink-secondary">
                    กำลังโหลดแบบฟอร์มนัดหมายเข้าศูนย์บริการ...
                  </div>
                }
              >
                <ServiceBookingForm />
              </React.Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card space-y-4">
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  เวลาทำการศูนย์บริการ
                </h2>
                <div className="space-y-4">
                  {branchesData.map((branch) => (
                    <div
                      key={branch.id}
                      className="pb-4 last:pb-0 border-b last:border-b-0 border-line-subtle space-y-1.5 text-sm"
                    >
                      <div className="font-semibold text-ink-primary flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-brand-red shrink-0" />
                        <span>{branch.nameTh}</span>
                      </div>
                      <div className="text-ink-secondary flex items-center gap-1.5 text-xs sm:text-sm">
                        <Clock className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                        <span>{branch.serviceHours.displayTh}</span>
                      </div>
                      <a
                        href={branch.phoneHref}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-numeric tabular-nums font-medium text-brand-navy hover:text-brand-red"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0" />
                        <span>{branch.servicePhone ?? branch.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card space-y-3">
                <div className="flex items-center gap-2">
                  <CalendarCheck2 className="h-5 w-5 text-brand-navy" />
                  <h2 className="font-heading text-base font-bold text-ink-primary">
                    คำแนะนำก่อนนำรถเข้ารับบริการ
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-ink-secondary">
                  <li className="flex items-start gap-2">
                    <Wrench className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" />
                    <span>นำสมุดรับประกันและคู่มือเช็กระยะติดรถมาด้วยทุกครั้ง</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Wrench className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" />
                    <span>
                      สำหรับงานเคลมสีและตัวถัง กรุณาเตรียมใบเคลมและสำเนากรมธรรม์ประกันภัย
                    </span>
                  </li>
                </ul>
                <div className="pt-2">
                  <ButtonLink
                    href={companyData.social.lineUrl}
                    variant="line"
                    size="sm"
                    fullWidth
                    external
                  >
                    <MessageCircle className="h-4 w-4" />
                    สอบถามคิวศูนย์บริการทาง LINE
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
