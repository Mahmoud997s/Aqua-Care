import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "عن شركة أكوا كير لمعالجة المياه | خبرة 15+ عاماً في مصر",
  description:
    "تعرّف على شركة أكوا كير لأنظمة معالجة وتحلية المياه: خبرة تتجاوز 15 عاماً في تصميم وتنفيذ محطات RO وخدمات ما بعد البيع والصيانة والدعم الفني 24 ساعة في مصر.",
  path: "/about",
  image: "/images/banners/about-plant-banner.jpg",
  imageAlt: "منظومة معالجة وتحلية مياه متكاملة من شركة أكوا كير",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "الرئيسية", path: "/" },
          { name: "من نحن", path: "/about" },
        ])}
      />
      <AboutView />
    </>
  );
}
