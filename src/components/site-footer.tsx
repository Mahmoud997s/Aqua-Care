"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import {
  buildWhatsappUrl,
  catalogProducts,
  companyInfo,
  navigationLinks,
  pick,
} from "@/data/catalog";

export function SiteFooter() {
  const { lang } = useLanguage();
  const logoSrc = lang === "ar" ? "/brand/aquacare-header-ar.svg" : "/brand/aquacare-header-en.svg";
  const whatsappHref = buildWhatsappUrl(
    lang === "ar"
      ? "السلام عليكم، أرغب في الاستفسار عن أنظمة معالجة المياه من أكوا كير."
      : "Hello Aqua Care, I would like to inquire about your water treatment systems.",
  );

  return (
    <footer className="site-footer">
      <div className="container site-footer__upper">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo" aria-label={pick(companyInfo.name, lang)}>
              <Image src={logoSrc} alt={pick(companyInfo.name, lang)} width={172} height={36} />
            </Link>
            <p>{pick(companyInfo.shortDesc, lang)}</p>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__label">{lang === "ar" ? "تصفح" : "EXPLORE"}</h2>
            <ul>
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{pick(item.label, lang)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__label">{lang === "ar" ? "الأنظمة" : "SYSTEMS"}</h2>
            <ul>
              {catalogProducts.map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}`}>{pick(product.title, lang)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__label">{lang === "ar" ? "تواصل معنا" : "GET IN TOUCH"}</h2>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-contact-list__phones" dir="ltr">
                  {companyInfo.phones.map((phone) => (
                    <a href={`tel:+2${phone}`} key={phone}>
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="footer-contact-list__addr">{pick(companyInfo.address, lang)}</li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="footer-accent-link">
                  {lang === "ar" ? "محادثة واتساب مباشرة ←" : "Direct WhatsApp Chat →"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-meta">
          <span>
            © {new Date().getFullYear()} {pick(companyInfo.name, lang)}.{" "}
            {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </span>
          <a href="#top">{lang === "ar" ? "العودة للأعلى ↑" : "Back to top ↑"}</a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        <Image src="/images/banners/hero-plant-1.jpg" alt="" fill loading="lazy" sizes="100vw" />
        <div className="footer-wordmark__overlay" />
        <span className="footer-wordmark__text" dir="ltr">
          {companyInfo.wordmark}
        </span>
      </div>
    </footer>
  );
}
