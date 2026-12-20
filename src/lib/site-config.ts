const readSetting = (value: string | undefined) => value?.trim() ?? "";

const FALLBACK_SITE_URL = "https://aqua-care-plum.vercel.app";

export function getSiteUrl(): string {
  const raw =
    readSetting(process.env.NEXT_PUBLIC_SITE_URL) ||
    readSetting(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    readSetting(process.env.VERCEL_URL);

  if (!raw) return FALLBACK_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export const siteConfig = {
  name: readSetting(process.env.NEXT_PUBLIC_SITE_NAME) || "AQUA CARE For Water Treatment",
  siteUrl: getSiteUrl(),
  whatsappNumber: readSetting(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
  phones: [
    readSetting(process.env.NEXT_PUBLIC_PHONE_PRIMARY),
    readSetting(process.env.NEXT_PUBLIC_PHONE_SECONDARY),
  ].filter(Boolean),
  email: readSetting(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  socials: [
    { name: "فيسبوك", href: process.env.NEXT_PUBLIC_FACEBOOK_URL },
    { name: "إنستجرام", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
    { name: "تيك توك", href: process.env.NEXT_PUBLIC_TIKTOK_URL },
    { name: "لينكدإن", href: process.env.NEXT_PUBLIC_LINKEDIN_URL },
  ].filter((item): item is { name: string; href: string } => Boolean(item.href)),
};
