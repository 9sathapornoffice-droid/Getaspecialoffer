import type { Metadata } from "next";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Cog,
  Paintbrush,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { branchesData, companyData } from "@/lib/data";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "บริการหลังการขายและศูนย์บริการมาตรฐาน",
  description: `ศูนย์บริการมาตรฐาน ${companyData.brandNameTh} บริการเช็กระยะ ซ่อมทั่วไป ศูนย์ซ่อมตัวถังและสี และอะไหล่แท้มาตรฐานศูนย์ครบวงจร`,
};

const SERVICE_PILLARS = [
  {
    icon: CalendarCheck2,
    title: "บริการเช็กระยะตามกำหนด",
    description:
      "ตรวจเช็กและบำรุงรักษารถยนต์อีซูซุตามตารางระยะทางด้วยเครื่องมือวิเคราะห์ระบบอิเล็กทรอนิกส์มาตรฐาน พร้อมแจ้งประเมินค่าใช้จ่ายชัดเจนก่อนเริ่มงานทุกครั้ง",
    items: [
      "เปลี่ยนถ่ายน้ำมันเครื่องและไส้กรองแท้ตรงรุ่น",
      "ตรวจเช็กระบบเบรก ช่วงล่าง แบตเตอรี่ และระบบไฟส่องสว่าง",
      "บันทึกประวัติการเข้าศูนย์ครบถ้วน ช่วยรักษามูลค่ารถในระยะยาว",
    ],
  },
  {
    icon: Wrench,
    title: "งานซ่อมทั่วไปและวิเคราะห์ปัญหา",
    description:
      "ดูแลงานซ่อมเครื่องยนต์ เกียร์ ช่วงล่าง ระบบแอร์ และระบบไฟฟ้าโดยทีมช่างเทคนิคที่ผ่านการอบรมเฉพาะทางสำหรับรถปิกอัพ PPV และรถบรรทุกอีซูซุ",
    items: [
      "วิเคราะห์อาการแม่นยำด้วยเครื่องมือมาตรฐานโรงงาน",
      "ซ่อมตรงจุด ใช้อะไหล่แท้รับประกันงานซ่อม",
      "ให้คำแนะนำการดูแลรักษาที่เหมาะกับลักษณะการใช้งานจริง",
    ],
  },
  {
    icon: Paintbrush,
    title: "ศูนย์ซ่อมตัวถังและสีมาตรฐาน",
    description:
      "คืนความสมบูรณ์ให้ตัวถังและสีรถด้วยห้องพ่น-อบสีมาตรฐานระบบควบคุมฝุ่น พร้อมบริการประสานงานเคลมประกันภัยชั้นนำอย่างรวดเร็ว",
    items: [
      "ห้องพ่นและอบสีมาตรฐาน สีเรียบเนียนใกล้เคียงโรงงาน",
      "ดัดโครงสร้างและประกอบชิ้นส่วนตัวถังได้มาตรฐานความปลอดภัย",
      "รองรับงานเคลมประกันภัยชั้นนำและงานซ่อมเงินสด",
    ],
  },
  {
    icon: Cog,
    title: "คลังอะไหล่แท้และอุปกรณ์ตกแต่ง",
    description:
      "มั่นใจในความปลอดภัยและความทนทานด้วยอะไหล่แท้มาตรฐานศูนย์บริการ พร้อมอุปกรณ์ตกแต่งตรงรุ่นสำหรับงานใช้งานหนักและรถครอบครัว",
    items: [
      "อะไหล่สิ้นเปลืองและชิ้นส่วนหลักพร้อมให้บริการรวดเร็ว",
      "รับประกันคุณภาพอะไหล่แท้ตามเงื่อนไขศูนย์บริการ",
      "จำหน่ายและติดตั้งอุปกรณ์เสริมมาตรฐานครบวงจร",
    ],
  },
];

const SERVICE_STEPS = [
  {
    step: "นัดหมายล่วงหน้า",
    detail: "เลือกสาขา ประเภทบริการ และวันเวลาที่สะดวกผ่านหน้าเว็บไซต์หรือโทรศัพท์",
  },
  {
    step: "ตรวจรับรถและประเมินราคา",
    detail: "ที่ปรึกษางานบริการตรวจสภาพรถร่วมกับท่านและแจ้งรายการค่าใช้จ่ายอย่างโปร่งใส",
  },
  {
    step: "ดำเนินการโดยช่างผู้เชี่ยวชาญ",
    detail: "ซ่อมบำรุงด้วยเครื่องมือมาตรฐานและอะไหล่แท้ พร้อมตรวจสอบคุณภาพหลังงานเสร็จ",
  },
  {
    step: "ส่งมอบและอธิบายรายการดูแล",
    detail: "ชี้แจงรายละเอียดงานซ่อม อะไหล่ที่เปลี่ยน และกำหนดเช็กระยะครั้งถัดไป",
  },
];

export default function ServicePage() {
  return (
    <>
      <PageHero
        title="บริการหลังการขายครบวงจร"
        description={`ดูแลรถอีซูซุของท่านตลอดอายุการใช้งานโดยทีมช่างผู้เชี่ยวชาญ อะไหล่แท้มาตรฐานศูนย์ และระบบนัดหมายล่วงหน้าที่ ${companyData.brandNameTh}`}
        breadcrumbs={[{ label: "บริการหลังการขาย" }]}
        actions={
          <>
            <ButtonLink href="/service-booking" variant="primary" size="lg">
              <CalendarCheck2 className="h-5 w-5" />
              นัดหมายเข้าศูนย์บริการ
            </ButtonLink>
            <ButtonLink
              href={companyData.hotlineHref}
              variant="inverse-outline"
              size="lg"
            >
              <Phone className="h-4 w-4" />
              โทร {companyData.hotline}
            </ButtonLink>
          </>
        }
      />

      {/* Core Services Grid */}
      <section className="bg-surface-white py-16 lg:py-24">
        <Container>
          <SectionHeader
            title="งานบริการมาตรฐานที่พร้อมดูแลรถทุกคัน"
            description="ครบทุกงานซ่อมบำรุงตั้งแต่เช็กระยะตามกำหนด งานซ่อมเครื่องยนต์และช่วงล่าง ไปจนถึงศูนย์ซ่อมตัวถังและสีมาตรฐาน"
            action={
              <ButtonLink href="/service-booking" variant="navy">
                จองคิวล่วงหน้า
              </ButtonLink>
            }
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((service, index) => {
              const Icon = service.icon;
              return (
                <MotionReveal key={service.title} delay={index * 0.05}>
                  <article className="h-full rounded-2xl border border-line-subtle bg-surface-canvas p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-ink-primary">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                        {service.description}
                      </p>
                    </div>
                    <ul className="space-y-2 border-t border-line-subtle pt-4 text-sm text-ink-secondary">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Process Strip */}
      <section className="bg-surface-canvas py-16 lg:py-20 border-y border-line-subtle">
        <Container>
          <SectionHeader
            title="ขั้นตอนเข้ารับบริการที่สะดวกและโปร่งใส"
            description="วางแผนการเข้าศูนย์ได้ล่วงหน้า แจ้งประเมินราคาก่อนซ่อมทุกครั้งเพื่อความสบายใจของเจ้าของรถ"
          />
          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="rounded-xl border border-line-subtle bg-white p-5 shadow-card space-y-2.5"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red-tint text-brand-red font-numeric font-bold text-sm">
                  {idx + 1}
                </div>
                <h3 className="font-heading text-base font-bold text-ink-primary">
                  {item.step}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Service Center Hours & Booking CTA */}
      <section className="bg-surface-white py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="navy">
                <ShieldCheck className="h-3.5 w-3.5" />
                ศูนย์บริการมาตรฐาน {companyData.brandNameTh}
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary tracking-[-0.02em]">
                เวลาเปิดทำการศูนย์บริการทุกสาขา
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {branchesData.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-xl border border-line-subtle bg-surface-canvas p-5 space-y-2"
                  >
                    <h3 className="font-heading font-bold text-base text-ink-primary">
                      {branch.nameTh}
                    </h3>
                    <p className="text-sm text-ink-secondary flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-brand-red shrink-0" />
                      <span>{branch.serviceHours.displayTh}</span>
                    </p>
                    <p className="text-sm font-numeric tabular-nums text-brand-navy font-medium">
                      โทร {branch.servicePhone ?? branch.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-surface-obsidian text-ink-inverse p-7 sm:p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-ink-inverse">
                จองคิวล่วงหน้า ลดเวลารอคอย
              </h3>
              <p className="text-sm leading-relaxed text-ink-inverse-muted">
                นัดหมายออนไลน์ได้ตลอด 24 ชั่วโมง เจ้าหน้าที่ฝ่ายบริการจะติดต่อกลับเพื่อยืนยันวันและเวลาพร้อมจัดเตรียมอะไหล่ให้ตรงรุ่นรถของท่าน
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <ButtonLink
                  href="/service-booking"
                  variant="primary"
                  size="lg"
                  fullWidth
                >
                  <CalendarCheck2 className="h-5 w-5" />
                  นัดหมายเข้าศูนย์ตอนนี้
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
