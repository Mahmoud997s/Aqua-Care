"use client";

import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icon";
import { useLanguage } from "@/components/language-provider";
import { StaggerGrid, StaggerItem } from "@/components/reveal";
import {
  catalogProducts,
  pick,
  roModels,
  type ProductItem,
} from "@/data/catalog";
import { buildWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";

type ProductDetailViewProps = {
  product: ProductItem;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const isRo = product.slug === "ro-systems";
  const related = catalogProducts.filter((item) => item.slug !== product.slug).slice(0, 3);
  const whatsappUrl = buildWhatsAppUrl({
    lang,
    itemName: pick(product.title, lang),
    itemSpecs: pick(product.capacityRange, lang),
    productSlug: product.slug,
    currentUrl,
  });

  return (
    <>
      <section className="page-hero page-hero--light">
        <div className="container">
          <nav className="breadcrumb breadcrumb--light" aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">{lang === "ar" ? "المنتجات" : "Products"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{pick(product.title, lang)}</span>
          </nav>
        </div>
      </section>

      <section className="rf-section rf-section--white rf-section--pt-sm">
        <div className="container">
          <div className="product-detail">
            <div className="product-detail__media">
              <Image
                src={product.image}
                alt={pick(product.title, lang)}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 48vw"
              />
            </div>

            <div className="product-detail__info">
              <div className="product-detail__badges">
                <span className="tag-pill tag-pill--dark">{pick(product.categoryLabel, lang)}</span>
                <span className="tag-pill">{pick(product.capacityRange, lang)}</span>
              </div>
              <h1 className="detail-title">{pick(product.title, lang)}</h1>
              <p className="detail-desc">{pick(product.description, lang)}</p>

              <h2>{lang === "ar" ? "أبرز المميزات" : "Key Highlights"}</h2>
              <ul className="check-list">
                {product.highlights.map((item, idx) => (
                  <li key={idx}>
                    <span className="rf-trust__icon rf-trust__icon--sm" aria-hidden="true">
                      <Icon name="check" />
                    </span>
                    <span>{pick(item, lang)}</span>
                  </li>
                ))}
              </ul>

              <h2>{lang === "ar" ? "القطاعات والاستخدامات المناسبة" : "Recommended Applications"}</h2>
              <div className="tag-list">
                {product.applications.map((app, idx) => (
                  <span className="tag-pill" key={idx}>
                    {pick(app, lang)}
                  </span>
                ))}
              </div>

              <div className="rf-btn-row detail-actions">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
                  {lang === "ar" ? "اطلب عرض سعر عبر واتساب" : "Get Quote on WhatsApp"}
                </a>
                <Link
                  href={`/contact?product=${encodeURIComponent(product.slug)}`}
                  className="btn btn--outline"
                >
                  {lang === "ar" ? "نموذج طلب عرض سعر" : "Request Proposal Form"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isRo ? (
        <section className="rf-section rf-section--stone" id="ro-models">
          <div className="container">
            <div className="rf-split-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__num">RO</span>
                  <span className="eyebrow__rule" />
                  <span>{lang === "ar" ? "جدول المقارنة الهندسي" : "ENGINEERING SPECIFICATIONS"}</span>
                </p>
                <h2 className="rf-h2">
                  {lang === "ar"
                    ? "مواصفات محطات التناضح العكسي (3 – 200 م³/يوم)."
                    : "Standard RO Plants Comparison (3 – 200 m³/day)."}
                </h2>
              </div>
              <p className="rf-body">
                {lang === "ar"
                  ? "البيانات الفنية القياسية المعتمدة في الكاتالوج لكل قدرة، مع إمكانية تنفيذ قدرات خاصة حتى 500 م³/يوم."
                  : "Standard catalog ratings per capacity, with custom engineering available up to 500 m³/day."}
              </p>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{lang === "ar" ? "القدرة الإنتاجية" : "Capacity"}</th>
                    <th>{lang === "ar" ? "أقصى أملاح (TDS)" : "Max TDS"}</th>
                    <th>{lang === "ar" ? "القدرة الكهربائية" : "Power"}</th>
                    <th>{lang === "ar" ? "عدد الأغشية" : "Membranes"}</th>
                    <th>{lang === "ar" ? "مقاس الأغشية" : "Size"}</th>
                    <th>{lang === "ar" ? "عرض السعر" : "Quote"}</th>
                  </tr>
                </thead>
                <tbody>
                  {roModels.map((model) => {
                    const modelWhatsapp = buildWhatsAppUrl({
                      lang,
                      itemName: `${pick(product.title, lang)} — ${pick(model.capacity, lang)}`,
                      itemSpecs: `TDS ${model.maxTds}, ${pick(model.membranes, lang)} (${pick(model.membraneSize, lang)})`,
                      sectionId: "ro-models",
                      productSlug: product.slug,
                      currentUrl,
                    });
                    return (
                      <tr key={model.capacityNum}>
                        <td className="data-table__client">{pick(model.capacity, lang)}</td>
                        <td dir="ltr" className="data-table__ltr">{model.maxTds}</td>
                        <td>{pick(model.power, lang)}</td>
                        <td>{pick(model.membranes, lang)}</td>
                        <td>{pick(model.membraneSize, lang)}</td>
                        <td>
                          <a href={modelWhatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
                            {lang === "ar" ? "اطلب سعر" : "Quote"}
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <StaggerGrid className="ro-gallery">
              {roModels.map((model) => (
                <StaggerItem key={model.capacityNum}>
                  <figure className="ro-gallery__item">
                    <div className="ro-gallery__media">
                      <Image
                        src={model.image}
                        alt={pick(model.capacity, lang)}
                        fill
                        loading="lazy"
                        sizes="(max-width: 767px) 100vw, 33vw"
                      />
                    </div>
                    <figcaption>
                      <strong>{pick(model.capacity, lang)}</strong>
                      <span>
                        {pick(model.membranes, lang)} · {pick(model.membraneSize, lang)}
                      </span>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      ) : product.subSystems && product.subSystems.length > 0 ? (
        <section className="rf-section rf-section--stone">
          <div className="container">
            <p className="eyebrow">
              <span className="eyebrow__num">01</span>
              <span className="eyebrow__rule" />
              <span>{lang === "ar" ? "المواصفات الفنية" : "TECHNICAL SPECIFICATIONS"}</span>
            </p>
            <h2 className="rf-h2">
              {lang === "ar" ? "الموديلات والأنظمة المتوفرة." : "Available Configurations."}
            </h2>

            <StaggerGrid className="subsystems-grid">
              {product.subSystems.map((sub) => (
                <StaggerItem key={sub.name.en}>
                  <article className="subsystem-card">
                    {sub.image ? (
                      <div className="subsystem-card__media">
                        <Image
                          src={sub.image}
                          alt={pick(sub.name, lang)}
                          fill
                          loading="lazy"
                          sizes="(max-width: 767px) 100vw, 50vw"
                        />
                      </div>
                    ) : null}
                    <div className="subsystem-card__header">
                      <h3>{pick(sub.name, lang)}</h3>
                      {sub.code ? (
                        <span className="tag-pill" dir="ltr">
                          {sub.code}
                        </span>
                      ) : null}
                    </div>
                    <p>{pick(sub.summary, lang)}</p>
                    <dl className="spec-dl">
                      {sub.specs.map((spec) => (
                        <div key={spec.label.en}>
                          <dt>{pick(spec.label, lang)}</dt>
                          <dd>{pick(spec.value, lang)}</dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      ) : null}

      <section className="rf-section rf-section--white">
        <div className="container">
          <div className="rf-split-head">
            <h2 className="rf-h2">
              {lang === "ar" ? "أنظمة أخرى من أكوا كير" : "More Systems From Aqua Care"}
            </h2>
            <Link href="/products" className="btn btn--outline">
              {lang === "ar" ? "العودة للكاتالوج" : "Back to Catalog"}
            </Link>
          </div>
          <StaggerGrid className="rf-services-grid">
            {related.map((item) => (
              <StaggerItem key={item.slug}>
                <article className="rf-service-card">
                  <Link href={`/products/${item.slug}`} className="rf-service-card__media">
                    <span className="rf-index-pill">{item.index}</span>
                    <Image
                      src={item.image}
                      alt={pick(item.title, lang)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 33vw"
                    />
                  </Link>
                  <div className="rf-service-card__body">
                    <h3>
                      <Link href={`/products/${item.slug}`}>{pick(item.title, lang)}</Link>
                    </h3>
                    <p>{pick(item.shortDesc, lang)}</p>
                    <Link href={`/products/${item.slug}`} className="rf-text-link">
                      <span className="rf-text-link__dot" aria-hidden="true" />
                      <span>{lang === "ar" ? "استعرض المواصفات" : "Learn More"}</span>
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
