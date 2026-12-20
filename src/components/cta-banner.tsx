"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { companyInfo } from "@/data/catalog";
import { buildWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";

export function CtaBanner() {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const whatsappUrl = buildWhatsAppUrl({
    lang,
    sectionId: "cta",
    currentUrl,
  });

  return (
    <section className="cta-section" id="cta">
      <Reveal className="container">
        <div className="cta-card">
          <Image
            src="/images/banners/enterprise-plant-hero.webp"
            alt={
              lang === "ar"
                ? "محطة تحلية مياه صناعية كبرى من أكوا كير"
                : "Aqua Care large-scale industrial desalination plant"
            }
            fill
            loading="lazy"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="cta-card__overlay" />
          <div className="cta-card__content">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__rule" />
              {lang === "ar" ? "ابدأ مشروعك" : "GET STARTED"}
            </p>
            <h2>
              {lang === "ar" ? (
                <>
                  جاهز لاختيار محطة المياه{" "}
                  <span className="heading-accent">الأنسب لمشروعك؟</span>
                </>
              ) : (
                <>
                  Ready to Size the Right{" "}
                  <span className="heading-accent">Water System for Your Project?</span>
                </>
              )}
            </h2>
            <p>
              {lang === "ar"
                ? "أرسل لنا القدرة المطلوبة وموقع المشروع ليجهّز لك فريقنا الهندسي العرض الفني المناسب."
                : "Share your required capacity and project location to receive a clear engineering proposal."}
            </p>
            <div className="cta-card__actions">
              <Link href="/contact" className="btn btn--white">
                {lang === "ar" ? "اطلب عرض سعر" : "Request a Free Quote"}
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--glass"
              >
                {lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
              </a>
              <a
                href={`tel:+2${companyInfo.phones[0]}`}
                className="btn btn--glass"
                dir="ltr"
              >
                {lang === "ar" ? `اتصل ${companyInfo.phones[0]}` : `Call ${companyInfo.phones[0]}`}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
