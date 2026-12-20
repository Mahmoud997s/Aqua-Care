"use client";

import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icon";
import { useLanguage } from "@/components/language-provider";
import { StaggerGrid, StaggerItem } from "@/components/reveal";
import { companyInfo, pick } from "@/data/catalog";

export function AboutView() {
  const { lang } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lang === "ar" ? "من نحن" : "About"}</span>
          </nav>
          <h1 className="page-hero__title">
            {lang === "ar" ? "عن شركة أكوا كير" : "About Aqua Care"}
          </h1>
          <p className="page-hero__desc">{pick(companyInfo.shortDesc, lang)}</p>
        </div>
      </section>

      <section className="rf-section rf-section--white">
        <div className="container rf-approach">
          <div className="rf-approach__copy">
            <p className="eyebrow">
              <span className="eyebrow__num">01</span>
              <span className="eyebrow__rule" />
              <span>{lang === "ar" ? "نبذة عن الشركة" : "WHO WE ARE"}</span>
            </p>
            <h2 className="rf-h2">
              {lang === "ar" ? (
                <>
                  خبرة منذ {companyInfo.experienceYears} عاماً{" "}
                  <span className="heading-accent">في معالجة وتحلية المياه.</span>
                </>
              ) : (
                <>
                  {companyInfo.experienceYears}+ Years{" "}
                  <span className="heading-accent">in Water Treatment &amp; Desalination.</span>
                </>
              )}
            </h2>
            <p className="rf-body">
              {lang === "ar"
                ? "تقدم شركة أكوا كير حلولاً هندسية متكاملة تشمل التصميم والتوريد والتركيب والتشغيل لمحطات التناضح العكسي (RO) ووحدات الفلترة والمياه المقطرة وإزالة العسر والحديد والتعقيم."
                : "Aqua Care delivers end-to-end engineering, supply, installation, and commissioning for RO plants, deionized systems, filtration, softening, iron removal, and disinfection."}
            </p>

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
                  : "Aqua Care integrated water treatment plant"
              }
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="rf-section rf-section--stone">
        <div className="container">
          <p className="eyebrow">
            <span className="eyebrow__num">02</span>
            <span className="eyebrow__rule" />
            <span>{lang === "ar" ? "قيم الشركة" : "COMPANY VALUES"}</span>
          </p>
          <h2 className="rf-h2">
            {lang === "ar" ? "المبادئ التي نعمل بها في كل مشروع." : "Principles Behind Every Plant."}
          </h2>

          <StaggerGrid className="rf-why__grid rf-why__grid--4">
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

      <section className="rf-section rf-section--white">
        <div className="container">
          <div className="rf-split-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__num">03</span>
                <span className="eyebrow__rule" />
                <span>{lang === "ar" ? "فريق العمل" : "AQUA CARE TEAM"}</span>
              </p>
              <h2 className="rf-h2">
                {lang === "ar" ? (
                  <>
                    كوادر هندسية وفنية{" "}
                    <span className="heading-accent">متخصصة في التنفيذ.</span>
                  </>
                ) : (
                  <>
                    Engineers &amp; Technicians{" "}
                    <span className="heading-accent">Behind Every Build.</span>
                  </>
                )}
              </h2>
            </div>
            <p className="rf-body">
              {lang === "ar"
                ? "نجاح أي مشروع لا يُقاس بالمعدات فقط، بل بالعقول والخبرة التي تصمم وتنفذ وتتابع التشغيل."
                : "Project success isn't measured by hardware alone, but by the people designing, installing, and supporting it."}
            </p>
          </div>

          <div className="team-banner">
            <Image
              src="/images/team/team-field-banner.webp"
              alt={
                lang === "ar"
                  ? "مهندسو أكوا كير أثناء معاينة وتشغيل محطة تحلية ميدانية"
                  : "Aqua Care engineers inspecting an outdoor water treatment plant"
              }
              fill
              loading="lazy"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>

          <StaggerGrid className="team-grid">
            {companyInfo.team.map((member) => (
              <StaggerItem key={member.title.en}>
                <article className="team-card">
                  <div className="team-card__media">
                    <Image
                      src={member.image}
                      alt={pick(member.title, lang)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 33vw"
                    />
                  </div>
                  <div className="team-card__body">
                    <h3>{pick(member.title, lang)}</h3>
                    <p>{pick(member.description, lang)}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="rf-section rf-section--dark">
        <div className="container">
          <div className="rf-split-head">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__num">04</span>
                <span className="eyebrow__rule" />
                <span>{lang === "ar" ? "خدمة ما بعد البيع" : "AFTER-SALES SUPPORT"}</span>
              </p>
              <h2 className="rf-h2 rf-h2--light">
                {lang === "ar" ? (
                  <>
                    علاقتنا لا تنتهي عند التركيب..{" "}
                    <span className="heading-accent">بل تبدأ من هنا.</span>
                  </>
                ) : (
                  <>
                    Our Commitment{" "}
                    <span className="heading-accent">Begins at Handover.</span>
                  </>
                )}
              </h2>
            </div>
            <p className="rf-body rf-body--light">
              {lang === "ar"
                ? "نضمن استمرارية تشغيل محطاتك بأعلى كفاءة عبر أربعة محاور دعم أساسية."
                : "Four ongoing support pillars keeping your water systems dependable around the clock."}
            </p>
          </div>

          <StaggerGrid className="rf-steps-grid">
            {companyInfo.afterSales.map((service) => (
              <StaggerItem key={service.number}>
                <article className="rf-step">
                  <span className="rf-step__num">{service.number}</span>
                  <h3>{pick(service.title, lang)}</h3>
                  <p>{pick(service.description, lang)}</p>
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
