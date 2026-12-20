"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import type { Lang } from "@/components/language-provider";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

const DEFAULT_WHATSAPP = "201098816777";

export type WhatsAppInquiryInput = {
  lang: Lang;
  itemName?: string;
  itemSpecs?: string;
  sectionId?: string;
  productSlug?: string;
  currentUrl?: string;
};

export function getWhatsAppNumber(): string {
  const num = (siteConfig.whatsappNumber || DEFAULT_WHATSAPP).replace(/\D/g, "");
  return num || DEFAULT_WHATSAPP;
}

export function buildRawWhatsAppUrl(message: string): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
}

export function useCurrentPageUrl(): string {
  const pathname = usePathname() || "/";
  const fallback = pathname === "/" ? getSiteUrl() : `${getSiteUrl()}${pathname}`;

  return useSyncExternalStore(
    subscribeToLocation,
    () => window.location.href,
    () => fallback,
  );
}

export function buildWhatsAppUrl({
  lang,
  itemName,
  itemSpecs,
  sectionId,
  productSlug,
  currentUrl,
}: WhatsAppInquiryInput): string {
  const base =
    currentUrl ||
    (typeof window !== "undefined" ? window.location.href : getSiteUrl());

  let exactUrl = base;
  try {
    const parsed = new URL(base);
    if (productSlug) {
      parsed.searchParams.set("product", productSlug);
    }
    if (sectionId) {
      parsed.hash = sectionId.startsWith("#") ? sectionId.slice(1) : sectionId;
    }
    exactUrl = parsed.toString();
  } catch {
    exactUrl = base;
  }

  const specsPart = itemSpecs?.trim() ? ` (${itemSpecs.trim()})` : "";
  const message = itemName?.trim()
    ? lang === "ar"
      ? `السلام عليكم، أرغب في الاستفسار بخصوص: ${itemName.trim()}${specsPart} — رابط الصفحة: ${exactUrl}`
      : `Hello, I would like to inquire about: ${itemName.trim()}${specsPart} — Page link: ${exactUrl}`
    : lang === "ar"
      ? `السلام عليكم، أرغب في الاستفسار عن أنظمة معالجة المياه من أكوا كير — رابط الصفحة: ${exactUrl}`
      : `Hello Aqua Care, I would like to inquire about your water treatment systems — Page link: ${exactUrl}`;

  return buildRawWhatsAppUrl(message);
}
