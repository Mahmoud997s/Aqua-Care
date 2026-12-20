import type { Metadata } from "next";
import {
  catalogProducts,
  companyInfo,
  faqItems,
  type ProductItem,
} from "@/data/catalog";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

export const SITE_KEYWORDS: string[] = [
  "محطات تحلية المياه في مصر",
  "أنظمة معالجة المياه الصناعية",
  "محطات التناضح العكسي RO",
  "أكوا كير لمعالجة المياه",
  "محطات تحلية مياه الآبار",
  "محطات تحلية لمزارع الدواجن",
  "أنظمة المياه المقطرة Mixed Bed",
  "أنظمة فلترة المياه الصناعية",
  "إزالة عسر المياه سوفتنر",
  "إزالة الحديد والمنجنيز من مياه الآبار",
  "أنظمة تعقيم المياه UV والأوزون",
  "قطع غيار محطات التحلية في مصر",
  "Water treatment systems Egypt",
  "RO desalination plants Egypt",
  "Brackish water RO plants BWRO",
  "Industrial water filtration Egypt",
  "Deionized water Mixed Bed Egypt",
  "Water softeners Egypt",
  "Iron and manganese removal systems",
  "UV and ozone water sterilization",
  "AQUA CARE For Water Treatment",
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/og-cover.jpg",
  imageAlt = "أكوا كير لأنظمة معالجة وتحلية المياه — AQUA CARE Water Treatment",
}: PageMetaInput): Metadata {
  const siteUrl = getSiteUrl();
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const ogImageUrl = /^https?:\/\//i.test(image) ? image : `${siteUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "AQUA CARE | أكوا كير لأنظمة معالجة المياه",
      locale: "ar_EG",
      alternateLocale: ["en_US"],
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  const siteUrl = getSiteUrl();
  const sameAs = siteConfig.socials.map((s) => s.href);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${siteUrl}/#organization`,
        name: companyInfo.name.en,
        alternateName: [companyInfo.name.ar, "AQUA CARE", "أكوا كير لمعالجة المياه"],
        url: siteUrl,
        logo: `${siteUrl}/brand/aquacare-header-en.svg`,
        image: `${siteUrl}/images/banners/hero-plant-1.webp`,
        description: `${companyInfo.shortDesc.en} ${companyInfo.shortDesc.ar}`,
        telephone: companyInfo.phones.map((p) => `+2${p}`),
        areaServed: {
          "@type": "Country",
          name: "Egypt",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Al-Batal St. off Central St., Khattab Tower, 4th District, Middle Plateau, Mokattam",
          addressLocality: "Cairo",
          addressRegion: "Cairo Governorate",
          addressCountry: "EG",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+2${companyInfo.phones[0]}`,
            contactType: "sales",
            areaServed: "EG",
            availableLanguage: ["Arabic", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: `+2${companyInfo.phones[1]}`,
            contactType: "technical support",
            areaServed: "EG",
            availableLanguage: ["Arabic", "English"],
          },
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Water Treatment & Desalination Systems Catalog",
          itemListElement: catalogProducts.map((product, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: product.title.en,
              alternateName: product.title.ar,
              description: product.shortDesc.en,
              url: `${siteUrl}/products/${product.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "AQUA CARE For Water Treatment | أكوا كير لأنظمة معالجة المياه",
        inLanguage: ["ar-EG", "en-US"],
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    ],
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: `${item.q.ar} (${item.q.en})`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${item.a.ar} ${item.a.en}`,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function buildProductSchema(product: ProductItem) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/products/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.title.en,
    alternateName: product.title.ar,
    description: `${product.description.en} ${product.description.ar}`,
    image: `${siteUrl}${product.image}`,
    category: product.categoryLabel.en,
    brand: {
      "@type": "Brand",
      name: "AQUA CARE",
    },
    manufacturer: {
      "@id": `${siteUrl}/#organization`,
    },
    url,
    additionalProperty: product.highlights.map((h, i) => ({
      "@type": "PropertyValue",
      name: `Feature ${i + 1}`,
      value: h.en,
    })),
  };
}
