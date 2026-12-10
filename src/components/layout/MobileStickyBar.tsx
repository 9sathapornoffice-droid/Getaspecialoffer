"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { companyData } from "@/lib/data";

export function MobileStickyBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-line-subtle shadow-sticky"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label="แถบติดต่อด่วน"
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2">
        <a
          href={companyData.hotlineHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-surface-canvas border border-line-subtle py-2 text-ink-primary active:bg-surface-muted transition-colors"
        >
          <Phone className="h-4 w-4 text-brand-red" aria-hidden="true" />
          <span className="text-xs font-semibold">โทร</span>
        </a>

        <a
          href={companyData.social.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-brand-line py-2 text-white active:bg-brand-line-hover transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="text-xs font-semibold">LINE</span>
        </a>

        <Link
          href="/register?type=test-drive"
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-brand-red py-2 text-white active:bg-brand-red-hover transition-colors"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span className="text-xs font-semibold">จองทดลองขับ</span>
        </Link>
      </div>
    </div>
  );
}
