"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { Icon } from "@/components/icon";
import { EASE_SMOOTH } from "@/components/reveal";
import { companyInfo, navigationLinks, pick } from "@/data/catalog";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const logoSrc = lang === "ar" ? "/brand/aquacare-header-ar.svg" : "/brand/aquacare-header-en.svg";

  return (
    <div className="chrome-top">
      <div className="announcement-bar">
        <div className="container announcement-bar__inner">
          <span className="announcement-bar__text--desktop">
            {lang === "ar"
              ? "تحتاج استشارة فنية أو صيانة عاجلة؟ فريق الدعم الفني متاح 24 ساعة."
              : "Need urgent water treatment support? Our engineering team is available 24/7."}
          </span>
          <span className="announcement-bar__text--mobile">
            {lang === "ar" ? "دعم فني 24 ساعة" : "24/7 Technical Support"}
          </span>
          <Link href="/contact" className="announcement-bar__link">
            <span className="announcement-bar__text--desktop">
              {lang === "ar" ? "تواصل مع فريقنا" : "Talk to Our Team"}
            </span>
            <span className="announcement-bar__text--mobile">
              {lang === "ar" ? "تواصل مع فريقنا" : "Contact Us"}
            </span>
          </Link>
        </div>
      </div>

      <header className="site-header">
        <div className="site-header__inner container">
          <Link href="/" className="brand" aria-label={pick(companyInfo.name, lang)}>
            <Image src={logoSrc} alt={pick(companyInfo.name, lang)} width={172} height={36} priority />
          </Link>

          <nav className="desktop-nav" aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
            {navigationLinks.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={isActive(item.href) ? "is-active" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {pick(item.label, lang)}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            >
              {lang === "ar" ? "EN" : "عربي"}
            </button>
            <Link className="btn btn--dark btn--sm header-cta" href="/contact">
              {lang === "ar" ? "اطلب عرض سعر" : "Get a Free Quote"}
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              className="mobile-nav container"
              id="mobile-navigation"
              aria-label={lang === "ar" ? "التنقل للموبايل" : "Mobile navigation"}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            >
              {navigationLinks.map((item) => (
                <Link
                  href={item.href}
                  key={item.href}
                  className={isActive(item.href) ? "is-active" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {pick(item.label, lang)}
                </Link>
              ))}
              <Link className="btn btn--dark" href="/contact" onClick={() => setMenuOpen(false)}>
                {lang === "ar" ? "اطلب عرض سعر" : "Get a Free Quote"}
              </Link>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </div>
  );
}
