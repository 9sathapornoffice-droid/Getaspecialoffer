import type { Metadata } from "next";
import Link from "next/link";
import { companyData } from "@/lib/data";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์",
  description: `ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์ของ ${companyData.legalNameTh}`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="ข้อกำหนดและเงื่อนไขการใช้งาน"
        description={`เงื่อนไขการใช้งานเว็บไซต์และบริการออนไลน์ของ ${companyData.legalNameTh} (${companyData.brandNameTh})`}
        breadcrumbs={[{ label: "ข้อกำหนดการใช้งาน" }]}
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container>
          <article className="max-w-4xl mx-auto rounded-2xl border border-line-subtle bg-white p-6 sm:p-10 shadow-card space-y-8 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
            <div className="border-b border-line-subtle pb-4 text-xs text-ink-muted">
              ผู้ให้บริการเว็บไซต์: <strong className="text-ink-primary">{companyData.legalNameTh}</strong> ({companyData.authorizedDealerText})
            </div>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                1. ขอบเขตข้อมูลรถยนต์ ราคา และโปรโมชัน
              </h2>
              <p>
                ข้อมูลรุ่นรถ ภาพประกอบ รายละเอียดอุปกรณ์มาตรฐาน ราคาจำหน่าย และแคมเปญส่งเสริมการขายที่แสดงบนเว็บไซต์จัดทำขึ้นเพื่อเป็นข้อมูลเบื้องต้นสำหรับลูกค้า{" "}
                <strong className="text-ink-primary">
                  {companyData.priceDisclaimerText}
                </strong>{" "}
                โปรดตรวจสอบรายละเอียดและเงื่อนไขล่าสุดกับที่ปรึกษาการขายของ {companyData.brandNameTh} ก่อนทำสัญญาจองหรือซื้อขาย
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                2. การคำนวณค่างวดและสินเชื่อรถยนต์
              </h2>
              <p>
                ตัวเลขค่างวด เงินดาวน์ และอัตราดอกเบี้ยที่คำนวณผ่านเครื่องมือบนเว็บไซต์เป็นการประมาณการเบื้องต้นเท่านั้น ผลการอนุมัติสินเชื่อ อัตราดอกเบี้ยจริง และเงื่อนไขการผ่อนชำระขึ้นอยู่กับการพิจารณาของสถาบันการเงินที่ร่วมรายการ
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                3. การนัดหมายทดลองขับและนัดหมายเข้าศูนย์บริการ
              </h2>
              <p>
                การส่งแบบฟอร์มออนไลน์ถือเป็นคำขอนัดหมายเบื้องต้น คิวการทดลองขับหรือคิวเข้าศูนย์บริการจะมีผลสมบูรณ์เมื่อเจ้าหน้าที่ของ {companyData.brandNameTh} ติดต่อยืนยันวันและเวลากับท่านเรียบร้อยแล้ว
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                4. ทรัพย์สินทางปัญญา
              </h2>
              <p>
                ข้อความ งานออกแบบ ภาพถ่ายของโชว์รูม และสื่อเนื้อหาที่จัดทำโดย {companyData.legalNameTh} ได้รับความคุ้มครองตามกฎหมายลิขสิทธิ์ ห้ามคัดลอก ดัดแปลง หรือนำไปใช้เพื่อการพาณิชย์โดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร ส่วนเครื่องหมายการค้าอีซูซุเป็นสิทธิของเจ้าของเครื่องหมายการค้านั้นๆ
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                5. การคุ้มครองข้อมูลส่วนบุคคลและคุกกี้
              </h2>
              <p>
                การใช้งานเว็บไซต์นี้รวมถึงการส่งข้อมูลผ่านแบบฟอร์มออนไลน์อยู่ภายใต้{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                >
                  นโยบายความเป็นส่วนตัว (PDPA)
                </Link>{" "}
                และ{" "}
                <Link
                  href="/cookies"
                  className="font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                >
                  นโยบายคุกกี้
                </Link>{" "}
                ของบริษัท
              </p>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
