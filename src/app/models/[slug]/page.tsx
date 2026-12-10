import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { companyData, getModelBySlug, modelsData } from "@/lib/data";
import { Container } from "@/components/ui";
import { ModelDetailClient } from "@/components/models/ModelDetailClient";
import { formatBaht } from "@/lib/utils";

interface ModelDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return modelsData.map((model) => ({
    slug: model.slug,
  }));
}

export async function generateMetadata({
  params,
}: ModelDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    return {
      title: `ไม่พบรุ่นรถ | ${companyData.brandNameTh}`,
    };
  }

  return {
    title: `${model.name} (${model.nameTh}) ราคาเริ่มต้น ${formatBaht(model.startingPrice)} บาท | ${companyData.brandNameTh}`,
    description: `${model.taglineTh} ราคาเริ่มต้น ${formatBaht(model.startingPrice)} บาท ดูตารางรุ่นย่อย สเปกเครื่องยนต์ เลือกสีตัวถัง และคำนวณค่างวดที่ ${companyData.brandNameTh}`,
    openGraph: {
      title: `${model.name} | ${companyData.brandNameTh}`,
      description: model.taglineTh,
      images: [model.image],
    },
  };
}

export default async function ModelDetailPage({ params }: ModelDetailPageProps) {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const prices = model.trims.map((t) => t.price);
  const lowPrice = prices.length > 0 ? Math.min(...prices) : model.startingPrice;
  const highPrice = prices.length > 0 ? Math.max(...prices) : model.startingPrice;

  const vehicleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: model.name,
    alternateName: model.nameTh,
    description: model.descriptionTh,
    brand: {
      "@type": "Brand",
      name: "ISUZU",
    },
    model: model.name,
    bodyType: model.categoryLabelTh,
    image: `${companyData.websiteUrl}${model.image}`,
    fuelType: model.specs.fuelType,
    vehicleTransmission: model.specs.transmission,
    vehicleEngine: {
      "@type": "EngineSpecification",
      name: model.specs.engine,
      fuelType: model.specs.fuelType,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "THB",
      lowPrice,
      highPrice,
      offerCount: model.trims.length,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "AutoDealer",
        name: companyData.brandNameTh,
        url: companyData.websiteUrl,
        telephone: companyData.hotline,
      },
    },
  };

  const relatedModels = modelsData
    .filter((m) => m.slug !== model.slug)
    .slice(0, 3);

  return (
    <div className="bg-surface-canvas pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleJsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-line-subtle bg-white">
        <Container className="py-3.5">
          <nav
            aria-label="เส้นทางหน้าเว็บ"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink-secondary"
          >
            <Link href="/" className="hover:text-brand-red transition-colors">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <Link href="/models" className="hover:text-brand-red transition-colors">
              รุ่นรถทั้งหมด
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <span className="font-medium text-ink-primary">{model.nameTh}</span>
          </nav>
        </Container>
      </div>

      {/* Main Content */}
      <Container className="pt-8 sm:pt-10">
        <ModelDetailClient
          model={model}
          relatedModels={relatedModels}
          company={companyData}
        />
      </Container>
    </div>
  );
}
