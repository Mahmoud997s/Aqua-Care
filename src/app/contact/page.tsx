import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "اتصل بنا واطلب عرض سعر فني | Contact AQUA CARE Egypt",
  description:
    "تواصل مع فريق أكوا كير الهندسي في المقطم، القاهرة لطلب عرض سعر لمحطات التناضح العكسي (RO) وأنظمة الفلترة والتعقيم وقطع الغيار والدعم الفني على مدار 24 ساعة.",
  path: "/contact",
  image: "/images/team/team-field-banner.jpg",
  imageAlt: "فريق أكوا كير الهندسي للدعم الفني وعروض الأسعار في مصر",
});

export default function ContactPage() {
  const siteUrl = getSiteUrl();
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact AQUA CARE For Water Treatment",
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@id": `${siteUrl}/#organization`,
    },
  };

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "الرئيسية", path: "/" },
            { name: "اتصل بنا", path: "/contact" },
          ]),
          contactPageSchema,
        ]}
      />
      <ContactView />
    </>
  );
}
