import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  ArrowUpRight,
  Facebook,
  Youtube,
  Film,
  CalendarCheck,
  Calculator,
  Wrench,
} from "lucide-react";
import { companyData, branchesData } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const SITEMAP_VEHICLES = [
  { label: "รุ่นรถอีซูซุทั้งหมด", href: "/models" },
  { label: "โปรโมชันและข้อเสนอพิเศษ", href: "/promotions" },
  { label: "คำนวณค่างวดออนไลน์", href: "/calculator" },
  { label: "เปรียบเทียบรุ่นรถ", href: "/compare" },
];

const SITEMAP_DEALER = [
  { label: "บริการหลังการขายและเช็กระยะ", href: "/service" },
  { label: "นัดหมายเข้าศูนย์บริการ", href: "/service-booking" },
  { label: "สาขาและแผนที่เดินทาง", href: "/branches" },
  { label: "เกี่ยวกับ อีซูซุ ตั้งเซียฮวด", href: "/about" },
  { label: "ติดต่อสอบถาม / จองทดลองขับ", href: "/register" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-obsidian text-ink-inverse pb-20 lg:pb-0">
      {/* Quick Action Strip */}
      <div className="bg-brand-navy border-y border-white/10">
        <Container className="py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-[-0.02em]">
              พร้อมรับข้อเสนอพิเศษหรือจองทดลองขับกับ {companyData.brandNameTh}
            </h2>
            <p className="text-sm text-ink-inverse-muted">
              ปรึกษาเงื่อนไขเงินดาวน์ คำนวณค่างวด หรือนัดหมายเข้าศูนย์บริการได้ทันที ทีมงานพร้อมดูแลทุกวัน
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/register?type=test-drive" variant="primary" size="md">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>จองทดลองขับ</span>
            </ButtonLink>
            <ButtonLink href="/calculator" variant="inverse-outline" size="md">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>คำนวณค่างวด</span>
            </ButtonLink>
            <ButtonLink href="/service-booking" variant="inverse-outline" size="md">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>นัดเช็กระยะ</span>
            </ButtonLink>
          </div>
        </Container>
      </div>

      {/* Main Footer Columns */}
      <Container className="py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              {companyData.logoWhitePath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={companyData.logoWhitePath}
                  alt={companyData.brandNameTh}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red text-white font-heading font-bold text-sm">
                    TSH
                  </div>
                  <div className="leading-tight">
                    <p className="font-heading text-lg font-bold text-white">
                      {companyData.brandNameTh}
                    </p>
                    <p className="text-xs text-brand-gold tracking-wide">
                      {companyData.brandNameEn.toUpperCase()}
                    </p>
                  </div>
                </>
              )}
            </div>

            <p className="text-sm text-ink-inverse-muted leading-relaxed">
              {companyData.shortDescriptionTh}
            </p>

            <div className="space-y-2 pt-1 text-sm">
              <a
                href={companyData.hotlineHref}
                className="flex items-center gap-2.5 text-white hover:text-brand-gold transition-colors tabular-price"
              >
                <Phone className="h-4 w-4 text-brand-red-bright shrink-0" aria-hidden="true" />
                <span>สายด่วนฝ่ายขาย: {companyData.hotline}</span>
              </a>
              <a
                href={`mailto:${companyData.email}`}
                className="flex items-center gap-2.5 text-ink-inverse-muted hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-brand-gold shrink-0" aria-hidden="true" />
                <span>{companyData.email}</span>
              </a>
            </div>

            {/* Social Channels */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={companyData.social.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-line px-3 py-2 text-xs font-semibold text-white hover:bg-brand-line-hover transition-colors"
                aria-label="LINE Official Account"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>LINE</span>
              </a>
              <a
                href={companyData.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-surface-graphite border border-line-dark px-3 py-2 text-xs font-medium text-ink-inverse hover:border-white/30 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              {companyData.social.youtubeUrl && (
                <a
                  href={companyData.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-surface-graphite border border-line-dark px-3 py-2 text-xs font-medium text-ink-inverse hover:border-white/30 hover:text-white transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  <span>YouTube</span>
                </a>
              )}
              {companyData.social.tiktokUrl && (
                <a
                  href={companyData.social.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-surface-graphite border border-line-dark px-3 py-2 text-xs font-medium text-ink-inverse hover:border-white/30 hover:text-white transition-colors"
                  aria-label="TikTok"
                >
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <span>TikTok</span>
                </a>
              )}
            </div>
          </div>

          {/* Sitemap: Vehicles */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-base font-semibold text-white">
              รถยนต์และข้อเสนอ
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITEMAP_VEHICLES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-inverse-muted hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap: Dealer */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-base font-semibold text-white">
              โชว์รูมและบริการ
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITEMAP_DEALER.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-inverse-muted hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-semibold text-white">
                สาขาและเวลาทำการ
              </h3>
              <Link
                href="/branches"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-gold hover:underline"
              >
                <span>ดูทุกสาขา</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-3">
              {branchesData.slice(0, 3).map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-xl bg-surface-graphite border border-line-dark p-3.5 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {branch.nameTh}
                    </p>
                    <a
                      href={branch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-gold hover:underline shrink-0"
                    >
                      แผนที่
                    </a>
                  </div>
                  <p className="flex items-start gap-1.5 text-xs text-ink-inverse-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-ink-inverse-muted" aria-hidden="true" />
                    <span>{branch.addressTh}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-ink-inverse-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {branch.salesHours.displayTh}
                    </span>
                    <a
                      href={branch.phoneHref}
                      className="text-white hover:text-brand-gold tabular-price"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Authorized Dealer Disclaimer & Copyright */}
      <div className="border-t border-line-dark bg-[#0C0E12]">
        <Container className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-ink-inverse-muted">
          <div className="space-y-1">
            <p className="font-medium text-white/90">
              {companyData.authorizedDealerText}
            </p>
            <p>{companyData.priceDisclaimerText}</p>
          </div>
          <div className="space-y-1.5 text-left sm:text-right shrink-0">
            <div className="flex flex-wrap sm:justify-end gap-x-4 gap-y-1">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                นโยบายความเป็นส่วนตัว
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                ข้อกำหนดการใช้งาน
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors">
                นโยบายคุกกี้
              </Link>
              <Link href="/admin" className="text-ink-inverse-muted/70 hover:text-white transition-colors">
                ระบบหลังบ้าน
              </Link>
            </div>
            <p className="tabular-price">
              © {currentYear} {companyData.legalNameTh}. สงวนลิขสิทธิ์
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
