import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/projects-directory";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "سابقة الأعمال والمشاريع المنفذة (70 مشروعاً في مصر) | Projects",
  description:
    "سجل موثق بأكثر من 70 مشروعاً لمحطات تحلية ومعالجة المياه (5 حتى 500 م³/يوم) منفذة بواسطة أكوا كير في مزارع الدواجن والمصانع والأراضي الزراعية والمشروعات الخيرية بمصر.",
  path: "/projects",
  image: "/images/banners/enterprise-plant-hero.jpg",
  imageAlt: "مشاريع محطات تحلية ومعالجة المياه المنفذة بواسطة أكوا كير في مصر",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "الرئيسية", path: "/" },
          { name: "سابقة الأعمال", path: "/projects" },
        ])}
      />
      <ProjectsDirectory />
    </>
  );
}
