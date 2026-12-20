import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "أكوا كير لأنظمة معالجة وتحلية المياه في مصر | محطات RO الصناعية",
  description:
    "تصميم وتنفيذ محطات تحلية المياه (التناضح العكسي RO من 3 حتى 500 م³/يوم) وأنظمة الفلترة والمياه المقطرة وإزالة العسر والحديد والتعقيم للمزارع والمصانع في مصر.",
  path: "/",
  image: "/images/banners/hero-plant-1.jpg",
  imageAlt: "محطة تحلية مياه صناعية من أكوا كير — AQUA CARE Industrial RO Plant",
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildFaqSchema()} />
      <HomePage />
    </>
  );
}
