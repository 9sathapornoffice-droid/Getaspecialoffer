import type { Metadata } from "next";
import { Kanit, Noto_Sans_Thai, Inter } from "next/font/google";
import "./globals.css";
import { companyData, branchesData } from "@/lib/data";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["600", "700"],
  variable: "--font-kanit",
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${companyData.brandNameTh} | โชว์รูมและศูนย์บริการอีซูซุครบวงจร`,
    template: `%s | ${companyData.brandNameTh}`,
  },
  description: companyData.shortDescriptionTh,
  keywords: [
    "อีซูซุ ตั้งเซียฮวด",
    "Isuzu Tang Sia Huat",
    "โชว์รูมอีซูซุ",
    "ISUZU D-MAX",
    "ISUZU MU-X",
    "โปรโมชันอีซูซุ",
    "คำนวณค่างวดอีซูซุ",
    "ศูนย์บริการอีซูซุ",
  ],
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: companyData.brandNameTh,
    title: `${companyData.brandNameTh} | โชว์รูมและศูนย์บริการอีซูซุครบวงจร`,
    description: companyData.shortDescriptionTh,
  },
};

function buildAutoDealerJsonLd() {
  const hq = branchesData[0];
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: companyData.brandNameTh,
    alternateName: companyData.brandNameEn,
    legalName: companyData.legalNameTh,
    description: companyData.shortDescriptionTh,
    url: companyData.websiteUrl,
    telephone: companyData.hotline,
    email: companyData.email,
    brand: {
      "@type": "Brand",
      name: "ISUZU",
    },
    sameAs: [
      companyData.social.facebookUrl,
      companyData.social.lineUrl,
      companyData.social.youtubeUrl,
      companyData.social.tiktokUrl,
    ].filter(Boolean),
    address: hq
      ? {
          "@type": "PostalAddress",
          streetAddress: hq.addressTh,
          addressLocality: hq.district,
          addressRegion: hq.province,
          postalCode: hq.postalCode,
          addressCountry: "TH",
        }
      : undefined,
    department: branchesData.map((b) => ({
      "@type": "AutoDealer",
      name: b.nameTh,
      telephone: b.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.addressTh,
        addressLocality: b.district,
        addressRegion: b.province,
        postalCode: b.postalCode,
        addressCountry: "TH",
      },
    })),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildAutoDealerJsonLd();

  return (
    <html
      lang="th"
      className={`${kanit.variable} ${notoSansThai.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink-primary font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <TopBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
        <FloatingWidgets />
      </body>
    </html>
  );
}
