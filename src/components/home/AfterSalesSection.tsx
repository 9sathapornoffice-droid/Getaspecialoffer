import {
  ArrowRight,
  CalendarCheck,
  Check,
  PackageCheck,
  Wrench,
} from "lucide-react";
import { ButtonLink, Container, MotionReveal, SectionHeader } from "@/components/ui";

const SERVICE_PILLARS = [
  {
    id: "periodic-checkup",
    icon: CalendarCheck,
    title: "นัดเช็กระยะตามกำหนด",
    description:
      "เปลี่ยนถ่ายน้ำมันเครื่อง ไส้กรอง และตรวจเช็กความปลอดภัยรอบคันตามรอบไมล์ พร้อมระบบจองคิวล่วงหน้าเพื่อลดเวลารอคอย",
    bullets: [
      "แจ้งประเมินค่าใช้จ่ายชัดเจนก่อนเริ่มงานทุกครั้ง",
      "บันทึกประวัติการดูแลรักษาครบถ้วนเพื่อคงสิทธิ์รับประกัน",
    ],
  },
  {
    id: "general-repair",
    icon: Wrench,
    title: "ซ่อมบำรุงทั่วไปและวิเคราะห์ระบบ",
    description:
      "ดูแลระบบเครื่องยนต์ ช่วงล่าง เบรก ระบบไฟฟ้า และปรับอากาศ โดยทีมช่างผู้เชี่ยวชาญและเครื่องมือวิเคราะห์มาตรฐานศูนย์",
    bullets: [
      "ตรวจวิเคราะห์อาการแม่นยำ ตรงจุด ไม่บานปลาย",
      "ทดสอบความเรียบร้อยก่อนส่งมอบรถคืนทุกคัน",
    ],
  },
  {
    id: "genuine-parts",
    icon: PackageCheck,
    title: "อะไหล่แท้มาตรฐานศูนย์",
    description:
      "คลังอะไหล่แท้และอุปกรณ์ตกแต่งพร้อมให้บริการครบทุกรุ่น เพื่อความทนทาน ความปลอดภัย และมูลค่าขายต่อที่ดีในระยะยาว",
    bullets: [
      "รับประกันคุณภาพงานซ่อมและอะไหล่แท้ตามเงื่อนไขศูนย์บริการ",
      "พร้อมบริการศูนย์ซ่อมตัวถังและสีมาตรฐานครบจบในที่เดียว",
    ],
  },
];

export function AfterSalesSection() {
  return (
    <section
      aria-label="บริการหลังการขาย อีซูซุ ตั้งเซียฮวด"
      className="bg-brand-navy text-ink-inverse py-16 lg:py-24 border-b border-white/10"
    >
      <Container>
        <SectionHeader
          theme="dark"
          title="บริการหลังการขายมาตรฐานศูนย์"
          description="ดูแลรถอีซูซุคู่ใจของคุณตลอดอายุการใช้งาน ด้วยทีมช่างที่ผ่านการอบรม เครื่องมือทันสมัย และอะไหล่แท้ทุกชิ้น"
          action={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/service-booking" variant="primary" size="md">
                <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
                นัดหมายเข้าศูนย์
              </ButtonLink>
              <ButtonLink href="/service" variant="inverse-outline" size="md">
                ดูบริการทั้งหมด
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </ButtonLink>
            </div>
          }
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionReveal key={pillar.id} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-white/15 bg-brand-navy-light/55 p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 text-brand-gold border border-white/15">
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </span>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-ink-inverse-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/10">
                    {pillar.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink-inverse"
                      >
                        <Check
                          className="w-4 h-4 text-brand-gold shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Bottom mobile-friendly conversion bar */}
        <div className="mt-8 rounded-2xl border border-white/15 bg-surface-obsidian/45 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-heading text-lg font-bold text-white">
              จองคิวเช็กระยะล่วงหน้า ลดเวลารอที่ศูนย์บริการ
            </h3>
            <p className="text-sm text-ink-inverse-muted">
              เลือกสาขา วัน และเวลาที่สะดวก เจ้าหน้าที่จะติดต่อยืนยันนัดหมายโดยเร็วที่สุด
            </p>
          </div>
          <ButtonLink
            href="/service-booking"
            variant="primary"
            size="lg"
            className="shrink-0"
          >
            นัดหมายเข้าศูนย์
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
