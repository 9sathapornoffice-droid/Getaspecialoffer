import type { Metadata } from "next";
import {
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { branchesData, companyData } from "@/lib/data";
import type { Branch } from "@/types/dealer";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { PageHero } from "@/components/pages/PageHero";
import { BranchLiveStatus } from "@/components/pages/BranchLiveStatus";

export const metadata: Metadata = {
  title: "สาขาของเราและแผนที่โชว์รูม",
  description: `ที่ตั้งโชว์รูมและศูนย์บริการ ${companyData.brandNameTh} ทุกสาขา พร้อมเวลาทำการ สถานะเปิด-ปิดแบบเรียลไทม์ เบอร์โทร และแผนที่นำทาง Google Maps`,
};

function getMapEmbedUrl(branch: Branch): string {
  if (branch.coordinates) {
    return `https://maps.google.com/maps?q=${branch.coordinates.lat},${branch.coordinates.lng}&z=15&output=embed`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    `${branch.nameTh} ${branch.province}`
  )}&z=15&output=embed`;
}

function buildBranchesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": branchesData.map((branch) => ({
      "@type": "LocalBusiness",
      "@id": `${companyData.websiteUrl}/branches#${branch.slug}`,
      name: branch.nameTh,
      url: `${companyData.websiteUrl}/branches`,
      telephone: branch.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.addressTh,
        addressLocality: branch.district,
        addressRegion: branch.province,
        postalCode: branch.postalCode,
        addressCountry: "TH",
      },
      ...(branch.coordinates
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: branch.coordinates.lat,
              longitude: branch.coordinates.lng,
            },
          }
        : {}),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].filter((_, idx) => branch.salesHours.daysOpen.includes((idx + 1) % 7)),
          opens: branch.salesHours.open,
          closes: branch.salesHours.close,
        },
      ],
      hasMap: branch.googleMapsUrl,
    })),
  };
}

export default function BranchesPage() {
  const jsonLd = buildBranchesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title="สาขาและโชว์รูมของเรา"
        description={`ค้นหาโชว์รูมและศูนย์บริการ ${companyData.brandNameTh} ใกล้บ้านคุณ พร้อมตรวจสอบสถานะเปิดทำการและกดนำทางได้ทันที`}
        breadcrumbs={[{ label: "สาขาของเรา" }]}
        actions={
          <ButtonLink href="/register?type=test-drive" variant="primary" size="lg">
            นัดหมายทดลองขับที่สาขา
          </ButtonLink>
        }
      />

      <section className="bg-surface-canvas py-12 lg:py-16">
        <Container className="space-y-8">
          {branchesData.map((branch) => (
            <article
              key={branch.id}
              id={branch.slug}
              className="rounded-2xl border border-line-subtle bg-white shadow-card overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Branch Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {branch.isHeadquarters && (
                        <Badge variant="red">สำนักงานใหญ่</Badge>
                      )}
                      <Badge variant="navy">จังหวัด{branch.province}</Badge>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-ink-primary">
                        {branch.nameTh}
                      </h2>
                      <p className="flex items-start gap-2 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                        <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-1" />
                        <span>
                          {branch.addressTh} อำเภอ{branch.district} จังหวัด
                          {branch.province} {branch.postalCode}
                        </span>
                      </p>
                    </div>

                    {/* Live Open/Closed Status */}
                    <BranchLiveStatus
                      salesHours={branch.salesHours}
                      serviceHours={branch.serviceHours}
                    />

                    {/* Services Offered */}
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                        บริการที่พร้อมให้บริการในสาขานี้
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-ink-secondary">
                        {branch.services.map((service) => (
                          <li key={service} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-brand-navy shrink-0 mt-0.5" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Contact & Action Buttons */}
                  <div className="pt-5 border-t border-line-subtle flex flex-wrap items-center gap-3">
                    <ButtonLink href={branch.phoneHref} variant="primary">
                      <Phone className="h-4 w-4" />
                      <span className="font-numeric tabular-nums">
                        โทร {branch.phone}
                      </span>
                    </ButtonLink>
                    <ButtonLink
                      href={branch.googleMapsUrl}
                      variant="navy"
                      external
                    >
                      <Navigation className="h-4 w-4" />
                      นำทาง Google Maps
                    </ButtonLink>
                    <ButtonLink href={branch.lineUrl} variant="line" external>
                      <MessageCircle className="h-4 w-4" />
                      แชท LINE
                    </ButtonLink>
                    <ButtonLink
                      href={`/service-booking?branch=${branch.id}`}
                      variant="secondary"
                    >
                      <CalendarCheck2 className="h-4 w-4" />
                      นัดเข้าศูนย์สาขานี้
                    </ButtonLink>
                  </div>
                </div>

                {/* Embedded Map */}
                <div className="lg:col-span-5 min-h-[300px] lg:min-h-full bg-surface-muted border-t lg:border-t-0 lg:border-l border-line-subtle">
                  <iframe
                    title={`แผนที่ ${branch.nameTh}`}
                    src={getMapEmbedUrl(branch)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full min-h-[300px]"
                  />
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
