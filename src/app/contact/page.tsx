import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck2,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from "lucide-react";
import { branchesData, companyData } from "@/lib/data";
import { ButtonLink, Container, SectionHeader } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description: `ช่องทางติดต่อ ${companyData.brandNameTh} โทรศัพท์ LINE Official Facebook อีเมล และที่ตั้งโชว์รูมทุกสาขา`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={`ติดต่อ ${companyData.brandNameTh}`}
        description="เลือกช่องทางที่สะดวกที่สุดสำหรับท่าน ทั้งโทรศัพท์ LINE Official โชว์รูมใกล้บ้าน หรือส่งคำขอผ่านระบบออนไลน์ได้ตลอด 24 ชั่วโมง"
        breadcrumbs={[{ label: "ติดต่อเรา" }]}
      />

      {/* Primary Contact Channels */}
      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red-tint text-brand-red">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  สายด่วนโชว์รูม
                </h2>
                <p className="font-numeric tabular-nums text-xl font-bold text-brand-navy">
                  {companyData.hotline}
                </p>
                <p className="text-xs text-ink-secondary">
                  สอบถามรุ่นรถ โปรโมชัน และนัดหมายทดลองขับได้ทุกวัน
                </p>
              </div>
              <ButtonLink href={companyData.hotlineHref} variant="primary" size="sm" fullWidth>
                โทรออกทันที
              </ButtonLink>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-brand-line">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  LINE Official
                </h2>
                <p className="font-numeric text-base font-bold text-ink-primary">
                  {companyData.social.lineId}
                </p>
                <p className="text-xs text-ink-secondary">
                  ส่งข้อความขอตารางผ่อน สอบถามโปรโมชัน หรือจองคิวศูนย์บริการ
                </p>
              </div>
              <ButtonLink
                href={companyData.social.lineUrl}
                variant="line"
                size="sm"
                fullWidth
                external
              >
                เพิ่มเพื่อน LINE
              </ButtonLink>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy-surface text-brand-navy">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  อีเมลติดต่อ
                </h2>
                <p className="font-numeric text-sm font-semibold text-ink-primary break-all">
                  {companyData.email}
                </p>
                <p className="text-xs text-ink-secondary">
                  สำหรับลูกค้าองค์กร งานฟลีทรถบริษัท หรือส่งเอกสารประกอบ
                </p>
              </div>
              <ButtonLink
                href={`mailto:${companyData.email}`}
                variant="secondary"
                size="sm"
                fullWidth
              >
                ส่งอีเมล
              </ButtonLink>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-ink-primary">
                  <Share2 className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  Facebook Official
                </h2>
                <p className="font-numeric text-sm font-bold text-brand-navy">
                  facebook.com/Isuzutsh
                </p>
                <p className="text-xs text-ink-secondary">
                  ติดตามข่าวสาร กิจกรรมส่งมอบรถ และโปรโมชันล่าสุดบนเพจทางการ
                </p>
              </div>
              <ButtonLink
                href={
                  companyData.social.facebookUrl ||
                  "https://www.facebook.com/Isuzutsh/"
                }
                variant="navy"
                size="sm"
                fullWidth
                external
              >
                ไปที่เพจ Facebook
              </ButtonLink>
            </div>
          </div>

          {/* Quick Inquiry Shortcuts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-surface-obsidian text-ink-inverse p-7 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-ink-inverse">
                  สนใจออกรถใหม่หรือทดลองขับ
                </h2>
                <p className="text-sm text-ink-inverse-muted leading-relaxed">
                  เลือกรุ่นรถและสาขาที่สะดวกเพื่อขอใบเสนอราคา ตารางผ่อน หรือนัดหมายทดลองขับออนไลน์
                </p>
              </div>
              <div>
                <ButtonLink href="/register" variant="primary" size="lg">
                  ไปที่แบบฟอร์มจองทดลองขับ / ขอใบเสนอราคา
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-2xl bg-brand-navy text-ink-inverse p-7 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                  <CalendarCheck2 className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-ink-inverse">
                  นัดหมายเข้าศูนย์บริการ
                </h2>
                <p className="text-sm text-ink-inverse-muted leading-relaxed">
                  จองคิวเช็กระยะ ซ่อมทั่วไป หรือเคลมสีและตัวถังล่วงหน้าเพื่อลดเวลารอคอยที่ศูนย์บริการ
                </p>
              </div>
              <div>
                <ButtonLink href="/service-booking" variant="inverse-outline" size="lg">
                  ไปที่แบบฟอร์มนัดหมายเข้าศูนย์
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Branch Directory */}
          <div className="space-y-6">
            <SectionHeader
              title="ที่ตั้งโชว์รูมและศูนย์บริการ"
              description="สามารถเข้าชมรถคันจริงและปรึกษาทีมขายได้ทุกวันตามเวลาทำการของแต่ละสาขา"
              action={
                <ButtonLink href="/branches" variant="secondary">
                  ดูแผนที่และสถานะเปิด-ปิด
                </ButtonLink>
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {branchesData.map((branch) => (
                <article
                  key={branch.id}
                  className="rounded-2xl border border-line-subtle bg-white p-6 shadow-card space-y-4"
                >
                  <h3 className="font-heading text-xl font-bold text-ink-primary">
                    {branch.nameTh}
                  </h3>
                  <div className="space-y-2 text-sm text-ink-secondary">
                    <p className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-1" />
                      <span>
                        {branch.addressTh} อำเภอ{branch.district} จังหวัด
                        {branch.province} {branch.postalCode}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-ink-muted shrink-0" />
                      <span>ฝ่ายขาย: {branch.salesHours.displayTh}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-ink-muted shrink-0" />
                      <span>ศูนย์บริการ: {branch.serviceHours.displayTh}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <ButtonLink href={branch.phoneHref} variant="primary" size="sm">
                      <Phone className="h-3.5 w-3.5" />
                      <span className="font-numeric tabular-nums">
                        {branch.phone}
                      </span>
                    </ButtonLink>
                    <ButtonLink
                      href={branch.googleMapsUrl}
                      variant="secondary"
                      size="sm"
                      external
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      นำทาง
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
