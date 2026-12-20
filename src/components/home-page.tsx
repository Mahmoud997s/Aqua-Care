"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icon";
import { useLanguage } from "@/components/language-provider";
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from "@/components/reveal";
import { buildWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";
import {
  catalogProducts,
  companyInfo,
  faqItems,
  featuredProjectCards,
  pick,
  processSteps,
  sectorsServed,
  trustHighlights,
} from "@/data/catalog";

export function HomePage() {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* 01 — HERO */}
      <section className="rf-hero">
        <div className="container">
          <motion.h1
            className="rf-hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
          >
            {lang === "ar" ? (
              <>
                محطات مياه أقوى تبدأ{" "}
                <span className="heading-accent">مع الفريق الهندسي الصح.</span>
              </>
            ) : (
              <>
                Stronger Water Systems{" "}
                <span className="heading-accent">Start With the Right Team.</span>
              </>
            )}
          </motion.h1>

          <motion.div
            className="rf-hero__subgrid"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE_SMOOTH }}
          >
            <div className="rf-hero__meta">
              <p className="eyebrow">
                <span className="eyebrow__num">01</span>
                <span className="eyebrow__rule" />
                <span>
                  {lang === "ar" ? "حلول هندسية لمشروعك" : "WATER BUILT AROUND YOU"}
                </span>
              </p>
              <p className="rf-hero__tagline">
                {lang === "ar"
                  ? "تصميم واضح. تنفيذ دقيق. محطات تحلية ومعالجة موثوقة."
                  : "Clear engineering. Careful builds. Reliable water plants."}
              </p>
            </div>

            <div className="rf-hero__actions-col">
              <p className="rf-hero__desc">{pick(companyInfo.shortDesc, lang)}</p>
              <div className="rf-btn-row">
                <Link href="/contact" className="btn btn--dark">
                  {lang === "ar" ? "اطلب عرض سعر مجاني" : "Request a Free Quote"}
                </Link>
                <Link href="/products" className="btn btn--outline">
                  {lang === "ar" ? "استعرض الأنظمة والكاتالوج" : "Explore Our Systems"}
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="rf-hero__gallery"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.65, ease: EASE_SMOOTH }}
          >
            <div className="rf-hero__photo rf-hero__photo--wide">
              <Image
                src="/images/banners/hero-plant-1.webp"
                alt={
                  lang === "ar"
                    ? "محطة تحلية مياه صناعية متكاملة من أكوا كير داخل صالة التشغيل"
                    : "Aqua Care industrial RO desalination plant inside a modern facility"
                }
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 56vw"
              />
              <Link href="/contact" className="rf-glass-badge">
                {lang === "ar" ? "عرض سعر مجاني" : "Free Quote"}
              </Link>
              <div className="rf-hero__chips">
                <span className="rf-chip">{lang === "ar" ? "التناضح العكسي RO" : "RO Desalination"}</span>
                <span className="rf-chip">{lang === "ar" ? "الفلترة والتنقية" : "Filtration"}</span>
                <span className="rf-chip">{lang === "ar" ? "أنظمة التعقيم" : "Sterilization"}</span>
              </div>
            </div>

            <div className="rf-hero__photo rf-hero__photo--studio">
              <Image
                src="/images/banners/hero-plant-2.webp"
                alt={
                  lang === "ar"
                    ? "وحدة التناضح العكسي الصناعية (BWRO) من أكوا كير"
                    : "Aqua Care featured industrial BWRO desalination skid"
                }
                fill
                priority
                sizes="(max-width: 1023px) 50vw, 22vw"
              />
            </div>

            <div className="rf-hero__photo">
              <Image
                src="/images/team/team-engineers-logo.webp"
                alt={
                  lang === "ar"
                    ? "فريق أكوا كير الهندسي المتخصص"
                    : "Aqua Care specialized engineering team"
                }
                fill
                priority
                sizes="(max-width: 1023px) 50vw, 22vw"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="rf-trust">
        <StaggerGrid className="container rf-trust__grid">
          {trustHighlights.map((item, idx) => (
            <StaggerItem className="rf-trust__item" key={idx}>
              <span className="rf-trust__icon" aria-hidden="true">
                <Icon name="check" />
              </span>
              <span>{pick(item, lang)}</span>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 02 — APPROACH */}
      <Reveal>
        <section className="rf-section rf-section--white">
          <div className="container rf-approach">
            <div className="rf-approach__copy">
              <p className="eyebrow">
                <span className="eyebrow__num">02</span>
                <span className="eyebrow__rule" />
                <span>{lang === "ar" ? "منهج أكوا كير" : "THE AQUA CARE APPROACH"}</span>
              </p>
              <h2 className="rf-h2">
                {lang === "ar" ? (
                  <>
                    استشارة هندسية واضحة.{" "}
                    <span className="heading-accent">ومحطة تعتمد عليها لسنوات.</span>
                  </>
                ) : (
                  <>
                    Engineering Advice You Understand.{" "}
                    <span className="heading-accent">Plants You Can Rely On.</span>
                  </>
                )}
              </h2>
              <p className="rf-body">
                {lang === "ar"
                  ? "نصمّم وننفّذ حلول تحلية ومعالجة المياه بناءً على احتياج مشروعك الفعلي وجودة مياه المصدر، مع دعم فني مستمر بعد التسليم."
                  : "We design and execute desalination and water treatment systems matched to your feedwater chemistry and sector demands, backed by continuous support."}
              </p>
              <div className="rf-btn-row">
                <Link href="/about" className="btn btn--dark">
                  {lang === "ar" ? "تعرّف على أكوا كير" : "Get to Know Aqua Care"}
                </Link>
              </div>

              <div className="rf-hairline-list">
                {companyInfo.pillars.map((pillar) => (
                  <div className="rf-hairline-list__row" key={pillar.title.en}>
                    <h3>{pick(pillar.title, lang)}</h3>
                    <p>{pick(pillar.description, lang)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rf-approach__media">
              <Image
                src="/images/banners/about-plant-banner.webp"
                alt={
                  lang === "ar"
                    ? "منظومة معالجة وتحلية مياه متكاملة من أكوا كير"
                    : "Integrated Aqua Care water treatment and desalination facility"
                }
                fill
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 48vw"
              />
              <div className="rf-photo-caption">
                <strong>
                  {lang === "ar" ? "محطة تحلية مياه جوفية — قنا" : "Groundwater RO Plant — Qena"}
                </strong>
                <span>
                  {lang === "ar" ? "250 م³/يوم • مشروع موثق بالكاتالوج" : "250 m³/day • Catalog Project"}
                </span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 03 — PRODUCTS / SYSTEMS */}
      <Reveal>
        <section className="rf-section rf-section--white rf-section--bt" id="products">
          <div className="container">
            <div className="rf-split-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__num">03</span>
                  <span className="eyebrow__rule" />
                  <span>{lang === "ar" ? "الأنظمة والمنتجات" : "WHAT WE BUILD"}</span>
                </p>
                <h2 className="rf-h2">
                  {lang === "ar" ? (
                    <>
                      حلول معالجة المياه{" "}
                      <span className="heading-accent">لكل مرحلة من مشروعك.</span>
                    </>
                  ) : (
                    <>
                      Water Solutions{" "}
                      <span className="heading-accent">for Every Stage of Your Operation.</span>
                    </>
                  )}
                </h2>
              </div>
              <p className="rf-body">
                {lang === "ar"
                  ? "اختر النظام المناسب من كاتالوج أكوا كير: محطات التناضح العكسي من 3 حتى 200 م³/يوم، المياه المقطرة، الفلترة، إزالة العسر والحديد، والتعقيم."
                  : "Explore our verified catalog: RO plants from 3 to 200 m³/day, deionized water, filtration, softening, iron removal, and sterilization."}
              </p>
            </div>

            <StaggerGrid className="rf-services-grid">
              {catalogProducts.map((product) => (
                <StaggerItem key={product.slug}>
                  <article className="rf-service-card">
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
                      <h3>
                        <Link href={`/products/${product.slug}`}>{pick(product.title, lang)}</Link>
                      </h3>
                      <p>{pick(product.shortDesc, lang)}</p>
                      <div className="rf-card-links">
                        <Link href={`/products/${product.slug}`} className="rf-text-link">
                          <span className="rf-text-link__dot" aria-hidden="true" />
                          <span>{lang === "ar" ? "استعرض المواصفات" : "Learn More"}</span>
                        </Link>
                        <a
                          href={buildWhatsAppUrl({
                            lang,
                            itemName: pick(product.title, lang),
                            itemSpecs: pick(product.capacityRange, lang),
                            sectionId: "products",
                            productSlug: product.slug,
                            currentUrl,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rf-text-link rf-text-link--accent"
                        >
                          <span>{lang === "ar" ? "واتساب" : "WhatsApp"}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <div className="rf-center-cta">
              <Link href="/products" className="btn btn--dark">
                {lang === "ar" ? "عرض الكاتالوج وقطع الغيار" : "View All Systems & Parts"}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 04 — VALUES / WHY US */}
      <Reveal>
        <section className="rf-section rf-section--stone">
          <div className="container rf-why">
            <div className="rf-why__left">
              <p className="eyebrow">
                <span className="eyebrow__num">04</span>
                <span className="eyebrow__rule" />
                <span>{lang === "ar" ? "قيم أكوا كير" : "BETTER ENGINEERING"}</span>
              </p>
              <h2 className="rf-h2">
                {lang === "ar" ? (
                  <>
                    جودة التنفيذ مهمة.{" "}
                    <span className="heading-accent">وطريقة المتابعة لا تقل أهمية.</span>
                  </>
                ) : (
                  <>
                    Strong Equipment Matters.{" "}
                    <span className="heading-accent">So Does How It Is Delivered.</span>
                  </>
                )}
              </h2>
              <div className="rf-why__media">
                <Image
                  src="/images/team/team-technicians-logo.webp"
                  alt={
                    lang === "ar"
                      ? "فنيو أكوا كير أثناء فحص وتشغيل المحطة"
                      : "Aqua Care field technicians inspecting a treatment plant"
                  }
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 44vw"
                />
              </div>
            </div>

            <StaggerGrid className="rf-why__grid">
              {companyInfo.values.map((val) => (
                <StaggerItem key={val.index}>
                  <article className="rf-value-card">
                    <div className="rf-value-card__top">
                      <span className="rf-icon-circle" aria-hidden="true">
                        <Icon name={val.icon} />
                      </span>
                      <span className="rf-value-card__num">{val.index}</span>
                    </div>
                    <h3>{pick(val.title, lang)}</h3>
                    <p>{pick(val.description, lang)}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </Reveal>

      {/* 05 — FEATURED PROJECTS */}
      <Reveal>
        <section className="rf-section rf-section--white">
          <div className="container">
            <div className="rf-split-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__num">05</span>
                  <span className="eyebrow__rule" />
                  <span>{lang === "ar" ? "سابقة الأعمال" : "RECENT WORK"}</span>
                </p>
                <h2 className="rf-h2">
                  {lang === "ar" ? (
                    <>
                      مشاريع موثقة{" "}
                      <span className="heading-accent">تعكس دقة تنفيذنا.</span>
                    </>
                  ) : (
                    <>
                      Projects That Show{" "}
                      <span className="heading-accent">How We Work.</span>
                    </>
                  )}
                </h2>
              </div>
              <p className="rf-body">
                {lang === "ar"
                  ? "أكثر من 70 مشروعاً منفذاً في مزارع الدواجن والمصانع والأراضي الزراعية والمشروعات الخيرية في مختلف محافظات مصر."
                  : "Over 70 documented plants serving poultry farms, factories, agriculture, and charity stations across Egypt."}
              </p>
            </div>

            <StaggerGrid className="rf-projects-grid">
              {featuredProjectCards.map((project) => (
                <StaggerItem key={project.id}>
                  <Link href="/projects" className="rf-project-card">
                    <Image
                      src={project.image}
                      alt={pick(project.title, lang)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 33vw"
                    />
                    <div className="rf-project-card__overlay" />
                    <span className="rf-project-card__tag">{pick(project.tag, lang)}</span>
                    <div className="rf-project-card__caption">
                      <h3>{pick(project.title, lang)}</h3>
                      <p>
                        {pick(project.location, lang)} · {pick(project.capacity, lang)}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <div className="rf-center-cta">
              <Link href="/projects" className="btn btn--dark">
                {lang === "ar" ? "عرض جميع المشاريع (70)" : "View All 70 Projects"}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 06 — DARK PROCESS BAND */}
      <Reveal>
        <section className="rf-section rf-section--dark">
          <div className="container">
            <div className="rf-split-head">
              <div>
                <p className="eyebrow eyebrow--light">
                  <span className="eyebrow__num">06</span>
                  <span className="eyebrow__rule" />
                  <span>{lang === "ar" ? "كيف تعمل المحطة" : "HOW IT WORKS"}</span>
                </p>
                <h2 className="rf-h2 rf-h2--light">
                  {lang === "ar" ? (
                    <>
                      تسلسل هندسي واضح{" "}
                      <span className="heading-accent">من مياه المصدر حتى المياه المنتجة.</span>
                    </>
                  ) : (
                    <>
                      A Clear Process{" "}
                      <span className="heading-accent">From Raw Feedwater to Pure Output.</span>
                    </>
                  )}
                </h2>
              </div>
              <p className="rf-body rf-body--light">
                {lang === "ar"
                  ? "أربع مراحل رئيسية تحمي الأغشية وتضمن استقرار جودة المياه وكفاءة التشغيل."
                  : "Four engineered stages designed to protect membranes, stabilize flow, and deliver dependable water quality."}
              </p>
            </div>

            <StaggerGrid className="rf-steps-grid">
              {processSteps.map((step) => (
                <StaggerItem key={step.number}>
                  <article className="rf-step">
                    <span className="rf-step__num">{step.number}</span>
                    <h3>{pick(step.title, lang)}</h3>
                    <p>{pick(step.description, lang)}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </Reveal>

      {/* 07 — SECTORS SERVED */}
      <Reveal>
        <section className="rf-section rf-section--white" id="sectors">
          <div className="container">
            <div className="rf-split-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__num">07</span>
                  <span className="eyebrow__rule" />
                  <span>{lang === "ar" ? "القطاعات المخدومة" : "SECTORS SERVED"}</span>
                </p>
                <h2 className="rf-h2">
                  {lang === "ar" ? (
                    <>
                      نخدم سبعة قطاعات حيوية{" "}
                      <span className="heading-accent">بخبرة ميدانية.</span>
                    </>
                  ) : (
                    <>
                      Seven Critical Sectors{" "}
                      <span className="heading-accent">Backed by Field Experience.</span>
                    </>
                  )}
                </h2>
              </div>
              <p className="rf-body">
                {lang === "ar"
                  ? "تصميم الأنظمة يراعي خصوصية كل قطاع سواء للاستخدام الزراعي أو الصناعي أو الطبي أو مياه الشرب."
                  : "Every system is configured around the quality requirements and operating demands of its sector."}
              </p>
            </div>

            <StaggerGrid className="rf-sectors-grid">
              {sectorsServed.map((sector) => (
                <StaggerItem key={sector.id}>
                  <article className="rf-sector-card">
                    <div className="rf-sector-card__media">
                      <Image
                        src={sector.image}
                        alt={pick(sector.title, lang)}
                        fill
                        loading="lazy"
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      />
                    </div>
                    <div className="rf-sector-card__body">
                      <div className="rf-sector-card__top">
                        <span className="rf-sector-card__icon" aria-hidden="true">
                          <Icon name={sector.icon} />
                        </span>
                        <span className="rf-value-card__num">{sector.index}</span>
                      </div>
                      <h3>{pick(sector.title, lang)}</h3>
                      <p>{pick(sector.description, lang)}</p>
                      <a
                        href={buildWhatsAppUrl({
                          lang,
                          itemName: pick(sector.title, lang),
                          sectionId: "sectors",
                          currentUrl,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rf-text-link"
                      >
                        <span className="rf-text-link__dot" aria-hidden="true" />
                        <span>{lang === "ar" ? "استفسر عبر واتساب" : "Inquire on WhatsApp"}</span>
                      </a>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </Reveal>

      {/* 08 — FAQ ACCORDION */}
      <Reveal>
        <section className="rf-section rf-section--stone">
          <div className="container rf-faq">
            <div className="rf-faq__left">
              <p className="eyebrow">
                <span className="eyebrow__num">08</span>
                <span className="eyebrow__rule" />
                <span>{lang === "ar" ? "الأسئلة الشائعة" : "COMMON QUESTIONS"}</span>
              </p>
              <h2 className="rf-h2">
                {lang === "ar" ? (
                  <>
                    إجابات سريعة{" "}
                    <span className="heading-accent">قبل أن تتواصل معنا.</span>
                  </>
                ) : (
                  <>
                    Answers{" "}
                    <span className="heading-accent">Before You Pick Up the Phone.</span>
                  </>
                )}
              </h2>
              <p className="rf-body">
                {lang === "ar"
                  ? "أكثر الأسئلة تكراراً عن قدرات المحطات ونسب الأملاح وقطع الغيار وخدمات ما بعد البيع."
                  : "Straightforward answers covering plant capacities, salinity limits, spare parts, and support."}
              </p>
              <Link href="/contact" className="btn btn--outline">
                {lang === "ar" ? "اطرح سؤالك علينا" : "Ask Us a Question"}
              </Link>
            </div>

            <div className="rf-faq__list">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="rf-faq__item" key={idx}>
                    <button
                      type="button"
                      className="rf-faq__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{pick(item.q, lang)}</span>
                      <span className={isOpen ? "rf-faq__plus is-open" : "rf-faq__plus"} aria-hidden="true">
                        +
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          className="rf-faq__panel"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                        >
                          <p>{pick(item.a, lang)}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      <CtaBanner />
    </>
  );
}
