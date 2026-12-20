"use client";

import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { useLanguage } from "@/components/language-provider";
import { buildWhatsappUrl, companyInfo, pick } from "@/data/catalog";

export function ContactView() {
  const { lang } = useLanguage();
  const whatsappHref = buildWhatsappUrl(
    lang === "ar"
      ? "السلام عليكم، أرغب في الاستفسار وطلب عرض سعر من شركة أكوا كير."
      : "Hello Aqua Care, I would like to request a quote.",
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lang === "ar" ? "اتصل بنا" : "Contact"}</span>
          </nav>
          <h1 className="page-hero__title">
            {lang === "ar" ? "اتصل بنا" : "Contact Our Team"}
          </h1>
          <p className="page-hero__desc">
            {lang === "ar"
              ? "فريقنا الهندسي والمبيعات جاهز للرد على استفساراتكم وتجهيز عروض الأسعار الفنية لمشروعكم."
              : "Our engineering and sales team is ready to answer your questions and prepare a tailored proposal."}
          </p>
        </div>
      </section>

      <section className="rf-section rf-section--stone">
        <div className="container contact-layout">
          <aside className="contact-info">
            <h2>{lang === "ar" ? "بيانات التواصل المباشر" : "Direct Contact Details"}</h2>
            <p className="contact-info__lead">
              {lang === "ar"
                ? "يمكنكم التواصل هاتفياً أو عبر واتساب طوال أيام الأسبوع لخدمات المبيعات والدعم الفني."
                : "Reach us by phone or WhatsApp throughout the week for quotes and technical support."}
            </p>

            <div className="contact-info__items">
              <div className="contact-info__item">
                <span className="rf-icon-circle" aria-hidden="true">
                  <Icon name="phone" />
                </span>
                <div>
                  <strong>{lang === "ar" ? "أرقام الهواتف" : "Phone Numbers"}</strong>
                  <div className="contact-phones" dir="ltr">
                    {companyInfo.phones.map((phone) => (
                      <a href={`tel:+2${phone}`} key={phone}>
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-info__item">
                <span className="rf-icon-circle" aria-hidden="true">
                  <Icon name="pin" />
                </span>
                <div>
                  <strong>{lang === "ar" ? "العنوان الرسمي" : "Headquarters"}</strong>
                  <p>{pick(companyInfo.address, lang)}</p>
                </div>
              </div>

              <div className="contact-info__item">
                <span className="rf-icon-circle" aria-hidden="true">
                  <Icon name="shield" />
                </span>
                <div>
                  <strong>{lang === "ar" ? "الدعم الفني" : "24/7 Support"}</strong>
                  <p>
                    {lang === "ar"
                      ? "دعم فني متاح على مدار 24 ساعة للحالات الطارئة والمتابعة الدورية."
                      : "Round-the-clock technical support for urgent guidance and scheduled visits."}
                  </p>
                </div>
              </div>
            </div>

            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn--dark btn--wide">
              {lang === "ar" ? "محادثة واتساب مباشرة" : "Chat on WhatsApp"}
            </a>
          </aside>

          <Suspense fallback={<div className="contact-form">{lang === "ar" ? "جاري التحميل..." : "Loading..."}</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
