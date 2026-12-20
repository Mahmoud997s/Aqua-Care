"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CtaBanner } from "@/components/cta-banner";
import { useLanguage } from "@/components/language-provider";
import { EASE_SMOOTH, StaggerGrid, StaggerItem } from "@/components/reveal";
import {
  catalogProducts,
  pick,
  spareParts,
  type ProductCategory,
} from "@/data/catalog";
import { buildWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";

type FilterValue = "all" | ProductCategory | "spare-parts";

const FILTERS: { value: FilterValue; label: { ar: string; en: string } }[] = [
  { value: "all", label: { ar: "الكل", en: "All" } },
  { value: "ro", label: { ar: "التناضح العكسي (RO)", en: "RO Systems" } },
  { value: "di", label: { ar: "المياه المقطرة", en: "Deionized" } },
  { value: "filtration", label: { ar: "الفلترة", en: "Filtration" } },
  { value: "treatment", label: { ar: "العسر والحديد", en: "Softening & Iron" } },
  { value: "sterilization", label: { ar: "التعقيم", en: "Sterilization" } },
  { value: "spare-parts", label: { ar: "قطع الغيار", en: "Spare Parts" } },
];

export function ProductsCatalog() {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const showProducts = activeFilter !== "spare-parts";
  const showSpareParts = activeFilter === "all" || activeFilter === "spare-parts";

  const filteredProducts = activeFilter === "all"
    ? catalogProducts
    : catalogProducts.filter((product) => product.category === activeFilter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lang === "ar" ? "المنتجات" : "Products"}</span>
          </nav>
          <h1 className="page-hero__title">
            {lang === "ar" ? (
              <>
                الأنظمة <span className="heading-accent">والكاتالوج الكامل</span>
              </>
            ) : (
              <>
                Complete <span className="heading-accent">Water Systems Catalog</span>
              </>
            )}
          </h1>
          <p className="page-hero__desc">
            {lang === "ar"
              ? "جميع محطات التحلية والفلترة والمياه المقطرة وإزالة العسر والحديد والتعقيم وقطع الغيار الأصلية المعتمدة في كاتالوج أكوا كير."
              : "Explore our verified RO plants, deionized units, filtration, softeners, iron removal, sterilization systems, and genuine spare parts."}
          </p>
        </div>
      </section>

      <section className="rf-section rf-section--stone">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label={lang === "ar" ? "التصنيفات" : "Categories"}>
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? "filter-pill is-active" : "filter-pill"}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {pick(filter.label, lang)}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            >
              {showProducts ? (
                <StaggerGrid className="rf-services-grid catalog-grid-mt">
                  {filteredProducts.map((product) => {
                    const quoteUrl = buildWhatsAppUrl({
                      lang,
                      itemName: pick(product.title, lang),
                      itemSpecs: pick(product.capacityRange, lang),
                      productSlug: product.slug,
                      currentUrl,
                    });
                    return (
                      <StaggerItem key={product.slug}>
                        <article className="rf-service-card rf-service-card--white">
                          <Link href={`/products/${product.slug}`} className="rf-service-card__media">
                            <span className="rf-index-pill">{product.index}</span>
                            <Image
                              src={product.image}
                              alt={pick(product.title, lang)}
                              fill
                              loading="lazy"
                              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                            />
                          </Link>
                          <div className="rf-service-card__body">
                            <div className="catalog-card__meta">
                              <span className="tag-pill">{pick(product.categoryLabel, lang)}</span>
                              <span className="catalog-card__cap">{pick(product.capacityRange, lang)}</span>
                            </div>
                            <h2>
                              <Link href={`/products/${product.slug}`}>{pick(product.title, lang)}</Link>
                            </h2>
                            <p>{pick(product.shortDesc, lang)}</p>
                            <div className="catalog-card__actions">
                              <Link href={`/products/${product.slug}`} className="btn btn--dark btn--sm">
                                {lang === "ar" ? "التفاصيل" : "View Specs"}
                              </Link>
                              <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
                                {lang === "ar" ? "اطلب سعر" : "Get Quote"}
                              </a>
                            </div>
                          </div>
                        </article>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              ) : null}

              {showSpareParts ? (
                <div className="spare-block" id="spare-parts">
                  <div className="rf-split-head">
                    <div>
                      <p className="eyebrow">
                        <span className="eyebrow__num">SP</span>
                        <span className="eyebrow__rule" />
                        <span>{lang === "ar" ? "قطع الغيار والمستهلكات" : "SPARE PARTS & CONSUMABLES"}</span>
                      </p>
                      <h2 className="rf-h2">
                        {lang === "ar" ? "قطع الغيار الأصلية ومكونات المحطات." : "Original Components & Spare Parts."}
                      </h2>
                    </div>
                    <p className="rf-body">
                      {lang === "ar"
                        ? "جميع مكونات التشغيل والصيانة الدورية بقدرات ومقاسات متنوعة."
                        : "Complete stock of pumps, vessels, valves, media, dosing pumps, UV components, and micron cartridges."}
                    </p>
                  </div>

                  <StaggerGrid className="spare-grid">
                    {spareParts.map((part) => {
                      const inquiryUrl = buildWhatsAppUrl({
                        lang,
                        itemName: pick(part.title, lang),
                        sectionId: "spare-parts",
                        currentUrl,
                      });
                      return (
                        <StaggerItem key={part.id}>
                          <article className="spare-card">
                            <div className="spare-card__media">
                              <Image
                                src={part.image}
                                alt={pick(part.title, lang)}
                                fill
                                loading="lazy"
                                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                              />
                            </div>
                            <div className="spare-card__body">
                              <h3>{pick(part.title, lang)}</h3>
                              <p>{pick(part.description, lang)}</p>
                              <a href={inquiryUrl} target="_blank" rel="noopener noreferrer" className="rf-text-link">
                                <span className="rf-text-link__dot" aria-hidden="true" />
                                <span>{lang === "ar" ? "استفسر عن السعر" : "Request Price"}</span>
                              </a>
                            </div>
                          </article>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGrid>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
