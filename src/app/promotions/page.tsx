import type { Metadata } from "next";
import { FileText, MessageCircle } from "lucide-react";
import { companyData, promotionsData } from "@/lib/data";
import { ButtonLink, Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";
import { PromotionsFilter } from "@/components/pages/PromotionsFilter";

export const metadata: Metadata = {
  title: "โปรโมชันและข้อเสนอพิเศษ",
  description: `รวมโปรโมชันออกรถอีซูซุ D-Max, MU-X, รถเพื่อการพาณิชย์ และสิทธิพิเศษศูนย์บริการจาก ${companyData.brandNameTh}`,
};

export default function PromotionsPage() {
  return (
    <>
      <PageHero
        title="โปรโมชันและข้อเสนอพิเศษ"
        description={`อัปเดตแคมเปญออกรถใหม่ ดาวน์เริ่มต้น ดอกเบี้ยพิเศษ และสิทธิประโยชน์ศูนย์บริการจาก ${companyData.brandNameTh} ทุกสาขา`}
        breadcrumbs={[{ label: "โปรโมชัน" }]}
        actions={
          <ButtonLink href="/register?type=quote" variant="primary" size="lg">
            <FileText className="h-4 w-4" />
            ขอใบเสนอราคาเฉพาะคุณ
          </ButtonLink>
        }
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container className="space-y-8">
          <PromotionsFilter promotions={promotionsData} />

          <div className="rounded-2xl border border-line-subtle bg-white p-6 sm:p-8 shadow-card flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                ต้องการเปรียบเทียบเงื่อนไขดาวน์และค่างวดที่เหมาะกับอาชีพของคุณ?
              </h2>
              <p className="text-sm text-ink-secondary">
                แจ้งงบประมาณเงินดาวน์และรุ่นที่สนใจ ทีมที่ปรึกษาการขาย {companyData.brandNameTh} พร้อมจัดทำตารางผ่อนให้ฟรี
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink href="/register?type=quote" variant="primary">
                ขอใบเสนอราคา
              </ButtonLink>
              <ButtonLink
                href={companyData.social.lineUrl}
                variant="line"
                external
              >
                <MessageCircle className="h-4 w-4" />
                สอบถามทาง LINE
              </ButtonLink>
            </div>
          </div>

          <p className="text-xs text-ink-muted text-center">
            * {companyData.priceDisclaimerText} เงื่อนไขสินเชื่อเป็นไปตามการพิจารณาของสถาบันการเงินที่ร่วมรายการ
          </p>
        </Container>
      </section>
    </>
  );
}
