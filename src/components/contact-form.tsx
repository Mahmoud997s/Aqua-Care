"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CustomSelect } from "@/components/custom-select";
import { useLanguage } from "@/components/language-provider";
import {
  catalogProducts,
  pick,
  sectorsServed,
} from "@/data/catalog";
import { buildRawWhatsAppUrl, useCurrentPageUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const { lang } = useLanguage();
  const currentUrl = useCurrentPageUrl();
  const searchParams = useSearchParams();
  const preselectedSlug = searchParams.get("product") ?? "";

  const productOptions = useMemo(
    () => [
      ...catalogProducts.map((p) => ({ value: p.slug, label: pick(p.title, lang) })),
      {
        value: "spare-parts",
        label: lang === "ar" ? "قطع الغيار والمستهلكات" : "Spare Parts & Consumables",
      },
      {
        value: "maintenance",
        label: lang === "ar" ? "صيانة أو دعم فني" : "Maintenance & Technical Support",
      },
    ],
    [lang],
  );

  const initialProduct = productOptions.some((o) => o.value === preselectedSlug)
    ? preselectedSlug
    : productOptions[0].value;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState<string>(sectorsServed[0].id);
  const [product, setProduct] = useState<string>(initialProduct);
  const [capacity, setCapacity] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState("");

  const sectorOptions = useMemo(
    () => sectorsServed.map((item) => ({ value: item.id, label: pick(item.title, lang) })),
    [lang],
  );

  const selectedProductLabel =
    productOptions.find((o) => o.value === product)?.label ?? productOptions[0].label;
  const selectedSectorLabel = pick(
    sectorsServed.find((s) => s.id === sector)?.title ?? sectorsServed[0].title,
    lang,
  );

  const message = useMemo(() => {
    const lines =
      lang === "ar"
        ? [
            "السلام عليكم شركة أكوا كير، أرغب في طلب عرض سعر:",
            `• النظام المطلوب: ${selectedProductLabel}`,
            `• القطاع: ${selectedSectorLabel}`,
          ]
        : [
            "Hello Aqua Care, I would like to request a quote:",
            `• System: ${selectedProductLabel}`,
            `• Sector: ${selectedSectorLabel}`,
          ];
    if (capacity.trim())
      lines.push(lang === "ar" ? `• القدرة المطلوبة: ${capacity.trim()}` : `• Capacity: ${capacity.trim()}`);
    if (location.trim())
      lines.push(lang === "ar" ? `• الموقع: ${location.trim()}` : `• Location: ${location.trim()}`);
    if (name.trim())
      lines.push(lang === "ar" ? `• الاسم: ${name.trim()}` : `• Name: ${name.trim()}`);
    if (phone.trim())
      lines.push(lang === "ar" ? `• الهاتف: ${phone.trim()}` : `• Phone: ${phone.trim()}`);
    if (notes.trim())
      lines.push(lang === "ar" ? `• ملاحظات: ${notes.trim()}` : `• Notes: ${notes.trim()}`);
    lines.push(lang === "ar" ? `• رابط الصفحة: ${currentUrl}` : `• Page link: ${currentUrl}`);
    return lines.join("\n");
  }, [lang, selectedProductLabel, selectedSectorLabel, capacity, location, name, phone, notes, currentUrl]);

  const showToast = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(""), 3000);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(buildRawWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      showToast(lang === "ar" ? "تم نسخ ملخص الطلب بنجاح." : "Request summary copied.");
    } catch {
      showToast(lang === "ar" ? "تعذر النسخ تلقائياً." : "Unable to copy automatically.");
    }
  };

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>{lang === "ar" ? "نموذج طلب عرض سعر" : "Request a Free Quote"}</h2>
        <p className="contact-form__lead">
          {lang === "ar"
            ? "املأ البيانات التالية لإرسال طلبك مباشرة عبر واتساب لفريق الهندسة والمبيعات."
            : "Fill in your project details to send your engineering quote request directly via WhatsApp."}
        </p>

        <div className="form-grid">
          <label>
            {lang === "ar" ? "الاسم أو اسم الشركة" : "Name or Company"}
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={lang === "ar" ? "مثال: م. أحمد / شركة ..." : "e.g., Eng. Ahmed / Company"}
            />
          </label>

          <label>
            {lang === "ar" ? "رقم الموبايل" : "Phone Number"}
            <input
              type="tel"
              dir="ltr"
              required
              inputMode="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="01xxxxxxxxx"
            />
          </label>

          <div className="form-field">
            <label id="sector-select-label" htmlFor="sector-select">
              {lang === "ar" ? "القطاع" : "Sector"}
            </label>
            <CustomSelect
              id="sector-select"
              labelledBy="sector-select-label"
              value={sector}
              options={sectorOptions}
              onChange={setSector}
            />
          </div>

          <div className="form-field">
            <label id="product-select-label" htmlFor="product-select">
              {lang === "ar" ? "النظام المطلوب" : "Required System"}
            </label>
            <CustomSelect
              id="product-select"
              labelledBy="product-select-label"
              value={product}
              options={productOptions}
              onChange={setProduct}
            />
          </div>

          <label>
            {lang === "ar" ? "القدرة المطلوبة (اختياري)" : "Capacity (optional)"}
            <input
              type="text"
              value={capacity}
              onChange={(event) => setCapacity(event.target.value)}
              placeholder={lang === "ar" ? "مثال: 50 م³/يوم" : "e.g., 50 m³/day"}
            />
          </label>

          <label>
            {lang === "ar" ? "المحافظة / الموقع" : "Location / Governorate"}
            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder={lang === "ar" ? "مثال: وادي النطرون، قنا، 6 أكتوبر" : "e.g., Wadi El-Natrun, Qena"}
            />
          </label>

          <label className="form-grid__full">
            {lang === "ar" ? "ملاحظات أو نسبة الأملاح إن وجدت" : "Notes or Feedwater Salinity (optional)"}
            <textarea
              rows={4}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={
                lang === "ar"
                  ? "اكتب أي تفاصيل عن مصدر المياه أو الاستخدام المطلوب..."
                  : "Share details about your water source or application..."
              }
            />
          </label>
        </div>

        <div className="rf-btn-row contact-form__actions">
          <button type="submit" className="btn btn--dark">
            {lang === "ar" ? "إرسال الطلب عبر واتساب" : "Send via WhatsApp"}
          </button>
          <button type="button" className="btn btn--outline" onClick={handleCopy}>
            {lang === "ar" ? "نسخ ملخص الطلب" : "Copy Summary"}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {toast ? (
          <motion.div
            className="toast-message"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
