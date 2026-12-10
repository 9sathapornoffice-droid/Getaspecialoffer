import type { Metadata } from "next";
import Link from "next/link";
import { companyData } from "@/lib/data";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว (PDPA)",
  description: `นโยบายคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) ของ ${companyData.legalNameTh}`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="นโยบายความเป็นส่วนตัว (PDPA)"
        description={`${companyData.legalNameTh} ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของลูกค้าและผู้เยี่ยมชมเว็บไซต์ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562`}
        breadcrumbs={[{ label: "นโยบายความเป็นส่วนตัว" }]}
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container>
          <article className="max-w-4xl mx-auto rounded-2xl border border-line-subtle bg-white p-6 sm:p-10 shadow-card space-y-8 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
            <div className="border-b border-line-subtle pb-4 text-xs text-ink-muted">
              ผู้ควบคุมข้อมูลส่วนบุคคล: <strong className="text-ink-primary">{companyData.legalNameTh}</strong> • อัปเดตล่าสุด: 2026
            </div>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                1. ข้อมูลส่วนบุคคลที่บริษัทเก็บรวบรวม
              </h2>
              <p>
                เมื่อท่านใช้งานเว็บไซต์ ลงทะเบียนจองทดลองขับ ขอใบเสนอราคา หรือนัดหมายเข้าศูนย์บริการกับ{" "}
                {companyData.brandNameTh} บริษัทอาจเก็บรวบรวมข้อมูลส่วนบุคคลเท่าที่จำเป็น ดังนี้
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>ข้อมูลระบุตัวตนและการติดต่อ เช่น ชื่อ-นามสกุล เบอร์โทรศัพท์ อีเมล หรือบัญชี LINE</li>
                <li>ข้อมูลเกี่ยวกับความสนใจรถยนต์ เช่น รุ่นรถที่สนใจ สาขาที่สะดวก วันและเวลาที่นัดหมาย</li>
                <li>ข้อมูลรถยนต์สำหรับการเข้ารับบริการ เช่น รุ่นรถ หมายเลขทะเบียนรถ เลขไมล์ และรายการซ่อมบำรุง</li>
                <li>ข้อมูลบันทึกความยินยอม (วันและเวลาที่กดยินยอม PDPA) และข้อมูลคุกกี้การใช้งานเว็บไซต์</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                2. วัตถุประสงค์ในการเก็บรวบรวมและใช้ข้อมูล
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>เพื่อติดต่อกลับ ให้คำปรึกษา จัดทำใบเสนอราคา และนัดหมายการทดลองขับรถยนต์อีซูซุ</li>
                <li>เพื่อยืนยันคิวนัดหมายเข้าศูนย์บริการ จัดเตรียมอะไหล่ และติดตามผลการซ่อมบำรุง</li>
                <li>เพื่อประสานงานสินเชื่อรถยนต์หรือการประกันภัยตามคำร้องขอของลูกค้า</li>
                <li>เพื่อปรับปรุงคุณภาพการให้บริการของโชว์รูมและศูนย์บริการให้ตรงความต้องการมากยิ่งขึ้น</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                3. การเปิดเผยข้อมูลส่วนบุคคล
              </h2>
              <p>
                บริษัทจะไม่จำหน่ายหรือเปิดเผยข้อมูลส่วนบุคคลของท่านแก่บุคคลภายนอกโดยไม่ได้รับความยินยอม เว้นแต่เป็นกรณีที่จำเป็นต่อการให้บริการตามคำขอของท่าน เช่น การประสานงานกับสถาบันการเงิน บริษัทประกันภัย หรือหน่วยงานตามที่กฎหมายกำหนด
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                4. ระยะเวลาการเก็บรักษาและความปลอดภัยของข้อมูล
              </h2>
              <p>
                บริษัทจัดเก็บข้อมูลส่วนบุคคลไว้เท่าที่จำเป็นตามวัตถุประสงค์ที่แจ้งไว้ หรือตามระยะเวลาที่กฎหมายกำหนด พร้อมมีมาตรการรักษาความมั่นคงปลอดภัยทั้งด้านเทคนิคและการบริหารจัดการ เพื่อป้องกันการเข้าถึง ใช้ หรือเปิดเผยข้อมูลโดยมิชอบ
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                5. สิทธิของเจ้าของข้อมูลส่วนบุคคล
              </h2>
              <p>
                ท่านมีสิทธิขอเข้าถึง ขอรับสำเนา ขอแก้ไขข้อมูลให้ถูกต้อง ขอถอนความยินยอม ขอระงับการใช้ หรือขอให้ลบ/ทำลายข้อมูลส่วนบุคคลของท่านได้ตามเงื่อนไขของ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562
              </p>
            </section>

            <section className="space-y-3 rounded-xl bg-surface-canvas border border-line-subtle p-5">
              <h2 className="font-heading text-lg font-bold text-ink-primary">
                6. ช่องทางติดต่อเกี่ยวกับข้อมูลส่วนบุคคล
              </h2>
              <p>
                หากท่านมีคำถามหรือประสงค์ใช้สิทธิเกี่ยวกับข้อมูลส่วนบุคคล สามารถติดต่อ{" "}
                <strong className="text-ink-primary">{companyData.legalNameTh}</strong> ได้ที่:
              </p>
              <ul className="space-y-1 text-sm">
                <li>
                  โทรศัพท์:{" "}
                  <a
                    href={companyData.hotlineHref}
                    className="font-numeric font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                  >
                    {companyData.hotline}
                  </a>
                </li>
                <li>
                  อีเมล:{" "}
                  <a
                    href={`mailto:${companyData.email}`}
                    className="font-numeric font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                  >
                    {companyData.email}
                  </a>
                </li>
                <li>
                  นโยบายที่เกี่ยวข้อง:{" "}
                  <Link
                    href="/cookies"
                    className="font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                  >
                    นโยบายคุกกี้
                  </Link>{" "}
                  และ{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                  >
                    ข้อกำหนดการใช้งาน
                  </Link>
                </li>
              </ul>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
