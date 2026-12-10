"use client";

import * as React from "react";
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Wrench,
} from "lucide-react";
import { Badge, ButtonLink, Container, SectionHeader } from "@/components/ui";
import { branchesData } from "@/lib/data";
import { getBangkokOpenStatus, type OpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

export function BranchMapSection() {
  const [selectedBranchId, setSelectedBranchId] = React.useState<string>(
    branchesData[0]?.id ?? ""
  );
  const [openStatus, setOpenStatus] = React.useState<OpenStatus | null>(null);

  const activeBranch = React.useMemo(
    () =>
      branchesData.find((b) => b.id === selectedBranchId) ?? branchesData[0],
    [selectedBranchId]
  );

  React.useEffect(() => {
    if (!activeBranch) return;
    const updateStatus = () => {
      setOpenStatus(getBangkokOpenStatus(activeBranch.salesHours));
    };
    updateStatus();
    const interval = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(interval);
  }, [activeBranch]);

  if (!activeBranch) return null;

  const mapEmbedUrl = activeBranch.coordinates
    ? `https://maps.google.com/maps?q=${activeBranch.coordinates.lat},${activeBranch.coordinates.lng}&z=15&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(
        activeBranch.nameTh
      )}&z=15&output=embed`;

  return (
    <section
      aria-label="แผนที่และสาขา อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-white py-16 lg:py-24"
    >
      <Container>
        <SectionHeader
          title="แผนที่และสาขาใกล้คุณ"
          description="เลือกสาขาที่สะดวกเพื่อตรวจสอบเวลาเปิด-ปิดแบบเรียลไทม์ เส้นทาง และช่องทางติดต่อโชว์รูมโดยตรง"
          action={
            <ButtonLink href="/branches" variant="secondary" size="md">
              ดูรายละเอียดทุกสาขา
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </ButtonLink>
          }
        />

        {/* Branch Switcher Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="เลือกสาขา อีซูซุ ตั้งเซียฮวด"
        >
          {branchesData.map((branch) => {
            const isSelected = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedBranchId(branch.id)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors inline-flex items-center gap-2",
                  isSelected
                    ? "border-brand-navy bg-brand-navy text-white shadow-sm"
                    : "border-line-strong bg-surface-white text-ink-primary hover:border-brand-navy hover:text-brand-navy"
                )}
              >
                <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{branch.shortNameTh}</span>
                {branch.isHeadquarters && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-medium",
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-brand-gold-tint text-brand-gold-muted"
                    )}
                  >
                    สำนักงานใหญ่
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Branch Info + Embedded Map Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Branch Details Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-line-subtle bg-surface-canvas p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {openStatus && (
                    <Badge variant={openStatus.isOpen ? "success" : "neutral"}>
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full",
                          openStatus.isOpen ? "bg-emerald-500" : "bg-ink-muted"
                        )}
                      />
                      {openStatus.labelTh}
                    </Badge>
                  )}
                  {openStatus && (
                    <span className="text-xs text-ink-secondary">
                      {openStatus.detailTh}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary">
                  {activeBranch.nameTh}
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-brand-red shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <div>
                    <dt className="font-semibold text-ink-primary">ที่อยู่</dt>
                    <dd className="text-ink-secondary leading-relaxed">
                      {activeBranch.addressTh} อำเภอ{activeBranch.district}{" "}
                      จังหวัด{activeBranch.province} {activeBranch.postalCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-brand-navy shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-1">
                    <dt className="font-semibold text-ink-primary">เวลาทำการ</dt>
                    <dd className="text-ink-secondary">
                      ฝ่ายขาย: {activeBranch.salesHours.displayTh}
                    </dd>
                    <dd className="text-ink-secondary">
                      ศูนย์บริการ: {activeBranch.serviceHours.displayTh}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-brand-navy shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <div className="space-y-0.5">
                    <dt className="font-semibold text-ink-primary">โทรศัพท์</dt>
                    <dd>
                      <a
                        href={activeBranch.phoneHref}
                        className="tabular-price font-semibold text-brand-navy hover:text-brand-red transition-colors"
                      >
                        {activeBranch.phone}
                      </a>
                      {activeBranch.servicePhone && (
                        <span className="text-ink-secondary">
                          {" "}
                          (ศูนย์บริการ{" "}
                          <a
                            href={`tel:${activeBranch.servicePhone.replace(
                              /[^0-9]/g,
                              ""
                            )}`}
                            className="tabular-price hover:text-brand-red transition-colors"
                          >
                            {activeBranch.servicePhone}
                          </a>
                          )
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                {activeBranch.services.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Wrench
                      className="w-4 h-4 text-brand-navy shrink-0 mt-1"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-semibold text-ink-primary">
                        บริการประจำสาขา
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {activeBranch.services.map((srv) => (
                          <span
                            key={srv}
                            className="rounded-md border border-line-subtle bg-surface-white px-2.5 py-1 text-xs text-ink-secondary"
                          >
                            {srv}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-line-subtle">
              <ButtonLink
                href={activeBranch.googleMapsUrl}
                external
                variant="primary"
                size="md"
              >
                <Navigation className="w-4 h-4" strokeWidth={1.75} />
                นำทาง
              </ButtonLink>
              <ButtonLink
                href={activeBranch.phoneHref}
                variant="navy"
                size="md"
              >
                <Phone className="w-4 h-4" strokeWidth={1.75} />
                โทรสาขา
              </ButtonLink>
              <ButtonLink
                href={activeBranch.lineUrl}
                external
                variant="line"
                size="md"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                LINE
              </ButtonLink>
            </div>
          </div>

          {/* Google Maps Embedded Iframe */}
          <div className="lg:col-span-7 rounded-2xl border border-line-subtle bg-surface-muted overflow-hidden min-h-[340px] lg:min-h-[460px] shadow-card">
            <iframe
              key={activeBranch.id}
              title={`แผนที่ ${activeBranch.nameTh}`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] lg:min-h-[460px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
