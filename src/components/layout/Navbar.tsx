"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { companyData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "รุ่นรถ", href: "/models" },
  { label: "โปรโมชัน", href: "/promotions" },
  { label: "คำนวณค่างวด", href: "/calculator" },
  { label: "บริการหลังการขาย", href: "/service" },
  { label: "สาขาของเรา", href: "/branches" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "ติดต่อ", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-line-subtle shadow-nav">
      <Container className="flex h-16 lg:h-[72px] items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-md"
          aria-label={`${companyData.brandNameTh} หน้าหลัก`}
        >
          {companyData.logoPath ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={companyData.logoPath}
              alt={companyData.brandNameTh}
              className="h-9 lg:h-10 w-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red text-white font-heading font-bold text-sm tracking-tight shadow-sm">
                TSH
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-base sm:text-lg font-bold text-ink-primary tracking-[-0.02em] group-hover:text-brand-red transition-colors">
                  {companyData.brandNameTh}
                </span>
                <span className="text-[11px] font-medium text-brand-navy tracking-wide">
                  {companyData.brandNameEn.toUpperCase()}
                </span>
              </div>
            </div>
          )}
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className="hidden xl:flex items-center gap-0.5"
          aria-label="เมนูหลัก"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 rounded-lg text-[14px] font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "text-brand-red bg-brand-red-tint/70 font-semibold"
                    : "text-ink-primary hover:text-brand-red hover:bg-surface-canvas"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA & Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ButtonLink
            href="/register"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex font-semibold px-4"
          >
            รับข้อเสนอ / จองทดลองขับ
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-subtle text-ink-primary hover:bg-surface-canvas transition-colors"
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile / Tablet Full-Screen Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden fixed inset-0 top-[101px] sm:top-[105px] z-50 bg-white overflow-y-auto border-t border-line-subtle"
        >
          <Container className="py-6 pb-28 flex flex-col gap-6">
            <nav className="flex flex-col divide-y divide-line-subtle" aria-label="เมนูมือถือ">
              <Link
                href="/"
                className={cn(
                  "flex items-center justify-between py-3.5 text-base font-medium",
                  pathname === "/" ? "text-brand-red font-semibold" : "text-ink-primary"
                )}
              >
                <span>หน้าแรก</span>
                <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </Link>
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-base font-medium",
                      isActive ? "text-brand-red font-semibold" : "text-ink-primary"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-3 pt-2">
              <ButtonLink
                href="/register"
                variant="primary"
                size="lg"
                fullWidth
              >
                รับข้อเสนอ / จองทดลองขับ
              </ButtonLink>

              <div className="grid grid-cols-2 gap-3">
                <ButtonLink
                  href={companyData.hotlineHref}
                  variant="secondary"
                  size="md"
                  fullWidth
                >
                  <Phone className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span>โทรสอบถาม</span>
                </ButtonLink>
                <ButtonLink
                  href={companyData.social.lineUrl}
                  external
                  variant="line"
                  size="md"
                  fullWidth
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>แชท LINE</span>
                </ButtonLink>
              </div>
            </div>

            <p className="text-xs text-ink-muted text-center pt-2">
              {companyData.authorizedDealerText}
            </p>
          </Container>
        </div>
      )}
    </header>
  );
}
