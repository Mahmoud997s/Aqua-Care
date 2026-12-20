import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/product-detail-view";
import { JsonLd } from "@/components/json-ld";
import { catalogProducts } from "@/data/catalog";
import { buildBreadcrumbSchema, buildPageMetadata, buildProductSchema } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) return { title: "Product Not Found" };

  return buildPageMetadata({
    title: `${product.title.ar} | ${product.title.en}`,
    description: `${product.shortDesc.ar} — ${product.capacityRange.ar}.`,
    path: `/products/${product.slug}`,
    image: product.image,
    imageAlt: `${product.title.ar} — ${product.title.en}`,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "الرئيسية", path: "/" },
            { name: "المنتجات", path: "/products" },
            { name: product.title.ar, path: `/products/${product.slug}` },
          ]),
          buildProductSchema(product),
        ]}
      />
      <ProductDetailView product={product} />
    </>
  );
}
