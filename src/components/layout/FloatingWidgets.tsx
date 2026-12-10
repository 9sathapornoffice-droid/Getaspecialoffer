"use client";

import * as React from "react";
import Link from "next/link";
import { Phone, MessageCircle, ShieldCheck, X, Facebook } from "lucide-react";
import { companyData } from "@/lib/data";

const CONSENT_STORAGE_KEY = "tsh_pdpa_cookie_consent_v1";

interface ConsentRecord {
  status: "accepted" | "essential_only";
  timestamp: string;
}

export function FloatingWidgets() {
  const [showConsent, setShowConsent] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setShowConsent(true);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const saveConsent = (status: ConsentRecord["status"]) => {
    const record: ConsentRecord = {
      status,
      timestamp: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
    setShowConsent(false);
  };

  return (
    <>
      {/* Desktop Floating LINE & Call Action Stack */}
      <div
        className="hidden lg:flex fixed right-5 bottom-6 z-40 flex-col gap-2.5"
        aria-label="ปุ่มติดต่อด่วน"
      >
        <a
          href={companyData.social.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full bg-brand-line pl-3.5 pr-4 py-2.5 text-white shadow-card-hover hover:bg-brand-line-hover transition-all duration-200 ease-expo-out"
          aria-label={`แชท LINE ${companyData.social.lineId}`}
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold whitespace-nowrap">
            แชท LINE
          </span>
        </a>

        <a
          href={companyData.social.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full bg-[#1877F2] pl-3.5 pr-4 py-2.5 text-white shadow-card-hover hover:bg-[#1465D1] transition-all duration-200 ease-expo-out"
          aria-label="Facebook อีซูซุ ตั้งเซียฮวด"
        >
          <Facebook className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold whitespace-nowrap">
            Facebook
          </span>
        </a>

        <a
          href={companyData.hotlineHref}
          className="group flex items-center gap-2.5 rounded-full bg-surface-obsidian border border-white/15 pl-3.5 pr-4 py-2.5 text-white shadow-card-hover hover:bg-brand-red hover:border-brand-red transition-all duration-200 ease-expo-out"
          aria-label={`โทร ${companyData.hotline}`}
        >
          <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold tabular-price whitespace-nowrap">
            {companyData.hotline}
          </span>
        </a>
      </div>

      {/* PDPA Cookie Consent Banner */}
      {showConsent && (
        <div
          role="dialog"
          aria-label="การตั้งค่าคุกกี้ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)"
          className="fixed bottom-20 lg:bottom-5 left-4 right-4 lg:left-5 lg:right-auto lg:max-w-lg z-50 rounded-2xl bg-surface-obsidian text-ink-inverse border border-line-dark shadow-card-hover p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-brand-gold">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-heading text-sm font-semibold text-white">
                  การใช้คุกกี้และการคุ้มครองข้อมูลส่วนบุคคล (PDPA)
                </p>
                <button
                  type="button"
                  onClick={() => saveConsent("essential_only")}
                  className="text-ink-inverse-muted hover:text-white p-0.5 rounded"
                  aria-label="ปิดหน้าต่างแจ้งเตือนคุกกี้"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xs text-ink-inverse-muted leading-relaxed">
                เว็บไซต์ {companyData.brandNameTh} ใช้คุกกี้ที่จำเป็นต่อการทำงานของระบบและช่วยพัฒนาประสบการณ์การเลือกดูรุ่นรถและโปรโมชันให้เหมาะสมกับคุณ{" "}
                <Link href="/cookies" className="text-brand-gold underline hover:text-white">
                  อ่านนโยบายคุกกี้
                </Link>
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => saveConsent("accepted")}
                  className="rounded-lg bg-brand-red px-4 py-2 text-xs font-semibold text-white hover:bg-brand-red-hover transition-colors"
                >
                  ยอมรับทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={() => saveConsent("essential_only")}
                  className="rounded-lg bg-surface-graphite border border-line-dark px-3.5 py-2 text-xs font-medium text-ink-inverse hover:border-white/30 transition-colors"
                >
                  เฉพาะคุกกี้ที่จำเป็น
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
