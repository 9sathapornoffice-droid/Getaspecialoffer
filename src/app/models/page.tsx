import type { Metadata } from "next";
import { Calculator, GitCompareArrows, PhoneCall } from "lucide-react";
import { companyData, modelsData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { ModelCatalogClient } from "@/components/models/ModelCatalogClient";

export const metadata: Metadata = {
  title: `รุ่นรถอีซูซุทุกรุ่น | ${companyData.brandNameTh}`,
  description: `เลือกชมรุ่นรถอีซูซุ D-MAX, V-CROSS 4x4, MU-X 7 ที่นั่ง และรถบรรทุก ELF พร้อมราคาล่าสุด ตารางรุ่นย่อย และเครื่องมือคำนวณค่างวดจาก ${companyData.brandNameTh}`,
};

export default function ModelsCatalogPage() {
  return (
    <div className="bg-surface-canvas pb-20">
      {/* Architectural Showroom Header Band */}
      <section className="bg-surface-obsidian text-ink-inverse">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-heading text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px] leading-tight">
                รุ่นรถอีซูซุทุกรุ่นที่จำหน่าย
              </h1>
              <p className="text-sm sm:text-base text-ink-inverse-muted leading-relaxed">
                เลือกชมรถปิกอัพอีซูซุ ดีแมคซ์ รถอเนกประสงค์ มิว-เอ็กซ์ และรถบรรทุกเพื่อการพาณิชย์ พร้อมราคาอย่างเป็นทางการ สเปกครบถ้วน และบริการให้คำปรึกษาจากทีมขาย {companyData.brandNameTh}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/compare" variant="inverse-outline" size="md">
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                <span>เปรียบเทียบรุ่นรถ</span>
              </ButtonLink>
              <ButtonLink href="/calculator" variant="primary" size="md">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>คำนวณค่างวด</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Catalog */}
      <section className="pt-8 sm:pt-10">
        <Container>
          <ModelCatalogClient
            models={modelsData}
            priceDisclaimer={companyData.priceDisclaimerText}
          />
        </Container>
      </section>

      {/* Bottom Consultation Band */}
      <section className="mt-14 sm:mt-16">
        <Container>
          <div className="rounded-2xl bg-brand-navy px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  ยังไม่แน่ใจว่ารุ่นไหนเหมาะกับการใช้งานของคุณ?
                </h2>
                <p className="text-sm sm:text-base text-ink-inverse-muted">
                  ปรึกษาที่ปรึกษาการขาย {companyData.brandNameTh} ช่วยคัดรุ่นที่คุ้มค่า พร้อมจัดตารางผ่อนและข้อเสนอพิเศษเฉพาะสาขาให้ทันที
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/register" variant="primary" size="md">
                  ขอใบเสนอราคา / นัดทดลองขับ
                </ButtonLink>
                <ButtonLink
                  href={companyData.hotlineHref}
                  variant="inverse-outline"
                  size="md"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-price">โทร {companyData.hotline}</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
