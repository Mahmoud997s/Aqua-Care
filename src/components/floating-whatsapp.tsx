"use client";

import { Icon } from "@/components/icon";
import { useLanguage } from "@/components/language-provider";
import { buildWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const href = buildWhatsAppUrl({
    lang,
    currentUrl,
  });

  return (
    <a
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
    >
      <Icon name="water" />
      <span>WhatsApp</span>
    </a>
  );
}
