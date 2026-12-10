import * as React from "react";
import type { Metadata } from "next";
import { CarFront, GitCompareArrows } from "lucide-react";
import { companyData, modelsData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { InstallmentCalculatorClient } from "@/components/tools/InstallmentCalculatorClient";

export const metadata: Metadata = {
  title: `คำนวณค่างวดรถอีซูซุ | ${companyData.brandNameTh}`,
  description: `คำนวณค่างวดรถอีซูซุ D-MAX, V-CROSS 4x4, MU-X และ ELF แบบละเอียด ปรับเงินดาวน์ อัตราดอกเบี้ย และจำนวนงวด 48-84 เดือน พร้อมส่งผลให้ที่ปรึกษาการขาย ${companyData.brandNameTh}`,
};

export default function CalculatorPage() {
  return (
    <div className="bg-surface-canvas pb-20">
      {/* Header Band */}
      <section className="bg-surface-obsidian text-ink-inverse">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-heading text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl leading-tight">
                คำนวณค่างวดรถอีซูซุ
              </h1>
              <p className="text-sm sm:text-base text-ink-inverse-muted leading-relaxed">
                วางแผนการออกรถด้วยตัวเองได้ทันที เลือกรุ่นรถ รุ่นย่อย สีตัวถัง เงินดาวน์ และระยะเวลาผ่อนชำระ พร้อมส่งสรุปผลให้ที่ปรึกษาการขาย {companyData.brandNameTh} จัดข้อเสนอพิเศษให้คุณ
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/models" variant="inverse-outline" size="md">
                <CarFront className="h-4 w-4" aria-hidden="true" />
                <span>ดูรุ่นรถทั้งหมด</span>
              </ButtonLink>
              <ButtonLink href="/compare" variant="inverse-outline" size="md">
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                <span>เปรียบเทียบรุ่นรถ</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Calculator Workspace */}
      <section className="pt-8 sm:pt-10">
        <Container>
          <React.Suspense
            fallback={
              <div className="rounded-2xl border border-line-subtle bg-white p-12 text-center text-sm text-ink-secondary shadow-card">
                กำลังโหลดเครื่องมือคำนวณค่างวด...
              </div>
            }
          >
            <InstallmentCalculatorClient
              models={modelsData}
              company={companyData}
            />
          </React.Suspense>
        </Container>
      </section>
    </div>
  );
}
