import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { LanguageProvider } from "@/components/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { buildWhatsappUrl, companyInfo } from "@/data/catalog";
import { buildOrganizationSchema, SITE_KEYWORDS } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-config";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "أكوا كير لأنظمة معالجة وتحلية المياه في مصر | AQUA CARE",
    template: "%s | AQUA CARE",
  },
  description:
    "شركة أكوا كير لتصميم وتنفيذ محطات تحلية المياه (التناضح العكسي RO من 3 حتى 500 م³/يوم) وأنظمة الفلترة والمياه المقطرة وإزالة العسر والحديد والتعقيم في مصر بخبرة تتجاوز 15 عاماً وأكثر من 70 مشروعاً.",
  keywords: SITE_KEYWORDS,
  authors: [{ name: companyInfo.name.en, url: siteUrl }],
  creator: companyInfo.name.en,
  publisher: companyInfo.name.en,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "AQUA CARE | أكوا كير لأنظمة معالجة المياه",
    url: siteUrl,
    title: "أكوا كير لأنظمة معالجة وتحلية المياه في مصر | AQUA CARE",
    description:
      "محطات التناضح العكسي (RO) من 3 حتى 500 م³/يوم، أنظمة الفلترة والمياه المقطرة وإزالة العسر والحديد والتعقيم وقطع الغيار الأصلية بخبرة 15+ عاماً.",
    images: [
      {
        url: "/images/banners/hero-plant-1.jpg",
        width: 2720,
        height: 1530,
        alt: "محطة تحلية مياه صناعية من أكوا كير — AQUA CARE RO Desalination Plant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أكوا كير لأنظمة معالجة وتحلية المياه في مصر | AQUA CARE",
    description:
      "تصميم وتوريد وتركيب محطات التناضح العكسي (RO) وأنظمة معالجة المياه الصناعية والزراعية في مصر بخبرة تتجاوز 15 عاماً.",
    images: ["/images/banners/hero-plant-1.jpg"],
  },
  icons: {
    icon: [
      { url: "/brand/aquacare-icon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const whatsappHref = buildWhatsappUrl("السلام عليكم، أرغب في الاستفسار عن أنظمة معالجة المياه من أكوا كير.");

  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`}>
      <body data-lang="ar">
        <JsonLd data={buildOrganizationSchema()} />
        <MotionProvider>
          <LanguageProvider>
            <SiteHeader />
            <main id="top">{children}</main>
            <SiteFooter />
            <a
              className="floating-whatsapp"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <Icon name="water" />
              <span>WhatsApp</span>
            </a>
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
