import * as React from "react";
import type { Metadata } from "next";
import { Calculator, CarFront } from "lucide-react";
import { companyData, modelsData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { ModelCompareClient } from "@/components/tools/ModelCompareClient";

export const metadata: Metadata = {
  title: `เปรียบเทียบรุ่นรถอีซูซุ | ${companyData.brandNameTh}`,
  description: `เปรียบเทียบสเปก ราคา รุ่นย่อย เครื่องยนต์ ระบบส่งกำลัง และจุดเด่นของรถอีซูซุ D-MAX และ MU-X สูงสุด 3 รุ่นพร้อมกันที่ ${companyData.brandNameTh}`,
};

export default function ComparePage() {
  return (
    <div className="bg-surface-canvas pb-20">
      {/* Header Band */}
      <section className="bg-surface-obsidian text-ink-inverse">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-heading text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl leading-tight">
                เปรียบเทียบรุ่นรถอีซูซุ
              </h1>
              <p className="text-sm sm:text-base text-ink-inverse-muted leading-relaxed">
                เทียบสเปก ราคา เครื่องยนต์ ระบบขับเคลื่อน และจุดเด่นสำคัญแบบเคียงข้างกันได้สูงสุด 3 รุ่นย่อย เพื่อช่วยให้คุณตัดสินใจเลือกรถที่คุ้มค่าและตรงกับการใช้งานมากที่สุด
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/models" variant="inverse-outline" size="md">
                <CarFront className="h-4 w-4" aria-hidden="true" />
                <span>ดูรุ่นรถทั้งหมด</span>
              </ButtonLink>
              <ButtonLink href="/calculator" variant="primary" size="md">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>คำนวณค่างวด</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Comparison Workspace */}
      <section className="pt-8 sm:pt-10">
        <Container>
          <React.Suspense
            fallback={
              <div className="rounded-2xl border border-line-subtle bg-white p-12 text-center text-sm text-ink-secondary shadow-card">
                กำลังโหลดตารางเปรียบเทียบรุ่นรถ...
              </div>
            }
          >
            <ModelCompareClient
              models={modelsData}
              priceDisclaimer={companyData.priceDisclaimerText}
            />
          </React.Suspense>
        </Container>
      </section>
    </div>
  );
}
