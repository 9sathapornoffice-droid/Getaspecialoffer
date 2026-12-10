import type { Metadata } from "next";
import Link from "next/link";
import { companyData } from "@/lib/data";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "นโยบายคุกกี้ (Cookie Policy)",
  description: `รายละเอียดการใช้งานคุกกี้และการตั้งค่าความยินยอมบนเว็บไซต์ ${companyData.brandNameTh}`,
};

export default function CookiesPage() {
  return (
    <>
      <PageHero
        title="นโยบายคุกกี้ (Cookie Policy)"
        description={`อธิบายประเภทคุกกี้ที่เว็บไซต์ ${companyData.brandNameTh} ใช้งาน วัตถุประสงค์ และวิธีจัดการการตั้งค่าคุกกี้ของท่าน`}
        breadcrumbs={[{ label: "นโยบายคุกกี้" }]}
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container>
          <article className="max-w-4xl mx-auto rounded-2xl border border-line-subtle bg-white p-6 sm:p-10 shadow-card space-y-8 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                1. คุกกี้คืออะไร
              </h2>
              <p>
                คุกกี้ (Cookies) คือไฟล์ข้อความขนาดเล็กหรือข้อมูลที่จัดเก็บบนเบราว์เซอร์หรืออุปกรณ์ของท่านเมื่อเข้าชมเว็บไซต์ เพื่อช่วยให้เว็บไซต์ทำงานได้อย่างถูกต้อง จดจำการตั้งค่า และช่วยให้ผู้ให้บริการสามารถพัฒนาประสบการณ์การใช้งานให้ดียิ่งขึ้น
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                2. ประเภทของคุกกี้ที่เว็บไซต์ใช้งาน
              </h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-line-subtle bg-surface-canvas p-4 space-y-1">
                  <h3 className="font-heading text-base font-bold text-ink-primary">
                    คุกกี้ที่มีความจำเป็นอย่างยิ่ง (Strictly Necessary Cookies)
                  </h3>
                  <p className="text-sm">
                    จำเป็นต่อการทำงานพื้นฐานของเว็บไซต์ เช่น การบันทึกสถานะความยินยอมคุกกี้ในอุปกรณ์ของท่าน การนำทางระหว่างหน้า และการส่งแบบฟอร์มติดต่ออย่างปลอดภัย
                  </p>
                </div>

                <div className="rounded-xl border border-line-subtle bg-surface-canvas p-4 space-y-1">
                  <h3 className="font-heading text-base font-bold text-ink-primary">
                    คุกกี้เพื่อการวิเคราะห์และปรับปรุงประสิทธิภาพ (Analytics Cookies)
                  </h3>
                  <p className="text-sm">
                    ช่วยให้บริษัทเข้าใจพฤติกรรมการเข้าชมเว็บไซต์โดยรวม เช่น รุ่นรถหรือโปรโมชันที่ได้รับความสนใจ เพื่อนำไปปรับปรุงเนื้อหาและบริการให้ตรงความต้องการของลูกค้ามากขึ้น (ทำงานเมื่อท่านให้ความยินยอมเท่านั้น)
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                3. การจัดการและปฏิเสธคุกกี้
              </h2>
              <p>
                ท่านสามารถเลือกยอมรับทั้งหมดหรือเลือกเฉพาะคุกกี้ที่จำเป็นผ่านแถบแจ้งเตือนคุกกี้บนเว็บไซต์ได้ และสามารถลบหรือปิดกั้นคุกกี้ได้ทุกเมื่อผ่านการตั้งค่าของเว็บเบราว์เซอร์ที่ท่านใช้งาน (Chrome, Safari, Edge, Firefox) ทั้งนี้ การปิดคุกกี้บางประเภทอาจส่งผลต่อการทำงานบางส่วนของเว็บไซต์
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                4. ข้อมูลเพิ่มเติม
              </h2>
              <p>
                ศึกษารายละเอียดการคุ้มครองข้อมูลส่วนบุคคลเพิ่มเติมได้ที่{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                >
                  นโยบายความเป็นส่วนตัว (PDPA)
                </Link>{" "}
                หรือติดต่อ {companyData.legalNameTh} โทร{" "}
                <a
                  href={companyData.hotlineHref}
                  className="font-numeric font-medium text-brand-navy hover:text-brand-red underline underline-offset-2"
                >
                  {companyData.hotline}
                </a>
              </p>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
