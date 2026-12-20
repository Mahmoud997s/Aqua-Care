import type { Metadata } from "next";
import { ProductsCatalog } from "@/components/products-catalog";
import { JsonLd } from "@/components/json-ld";
import { catalogProducts } from "@/data/catalog";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "كاتالوج أنظمة معالجة المياه وقطع الغيار | محطات RO والفلترة والتعقيم",
  description:
    "تصفح كاتالوج أكوا كير الكامل: محطات التناضح العكسي (RO) من 3 حتى 200 م³/يوم، المياه المقطرة Mixed Bed، الفلترة 3 و10 م³/ساعة، إزالة العسر والحديد، التعقيم، وقطع الغيار الأصلية.",
  path: "/products",
  image: "/images/banners/hero-plant-2.jpg",
  imageAlt: "كاتالوج محطات التناضح العكسي وأنظمة معالجة المياه من أكوا كير",
});

export default function ProductsPage() {
  const siteUrl = getSiteUrl();
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Aqua Care Water Treatment Systems & Spare Parts Catalog",
    url: `${siteUrl}/products`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: catalogProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.title.en,
        url: `${siteUrl}/products/${product.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "الرئيسية", path: "/" },
            { name: "المنتجات والكاتالوج", path: "/products" },
          ]),
          collectionSchema,
        ]}
      />
      <ProductsCatalog />
    </>
  );
}
