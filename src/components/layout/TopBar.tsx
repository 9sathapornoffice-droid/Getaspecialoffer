"use client";

import * as React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Clock, MapPin, Facebook } from "lucide-react";
import { companyData, branchesData } from "@/lib/data";
import { getBangkokOpenStatus, type OpenStatus } from "@/lib/hours";
import { Container } from "@/components/ui/Container";

export function TopBar() {
  const primaryBranch = branchesData[0];
  const [status, setStatus] = React.useState<OpenStatus | null>(null);

  React.useEffect(() => {
    if (!primaryBranch) return;
    const update = () => {
      setStatus(getBangkokOpenStatus(primaryBranch.salesHours));
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [primaryBranch]);

  return (
    <div className="bg-surface-obsidian text-ink-inverse border-b border-line-dark text-xs sm:text-[13px]">
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2">
        {/* Left: Live Bangkok Status & Branch link */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="inline-flex items-center gap-2 shrink-0">
            <span
              className={`h-2 w-2 rounded-full ${
                status === null
                  ? "bg-brand-gold"
                  : status.isOpen
                  ? "bg-emerald-400"
                  : "bg-amber-400"
              }`}
              aria-hidden="true"
            />
            <span className="font-medium text-white">
              {status ? status.labelTh : "ฝ่ายขายเปิดทุกวัน"}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-ink-inverse-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {status
                ? status.detailTh
                : primaryBranch?.salesHours.displayTh ?? "08:00 – 17:30 น."}
            </span>
          </div>

          <Link
            href="/branches"
            className="hidden lg:inline-flex items-center gap-1 text-ink-inverse-muted hover:text-white transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
            <span>{branchesData.length} สาขาให้บริการ</span>
          </Link>
        </div>

        {/* Right: Phone & LINE OA */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={companyData.hotlineHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-brand-gold transition-colors tabular-price"
          >
            <Phone className="h-3.5 w-3.5 text-brand-red-bright" aria-hidden="true" />
            <span>{companyData.hotline}</span>
          </a>

          <a
            href={companyData.social.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-ink-inverse hover:bg-[#1877F2] hover:text-white transition-colors font-medium"
            aria-label="Facebook อีซูซุ ตั้งเซียฮวด"
          >
            <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Facebook</span>
          </a>

          <a
            href={companyData.social.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-brand-line/15 px-2.5 py-1 text-emerald-300 hover:bg-brand-line hover:text-white transition-colors font-medium"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">LINE OA:</span>
            <span className="tabular-price">{companyData.social.lineId}</span>
          </a>
        </div>
      </Container>
    </div>
  );
}
