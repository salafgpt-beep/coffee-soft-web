export const BRAND = {
  name: "کۆفی سۆفت",
  englishName: "Coffee Soft",
  handle: "@coffee.soft.krd",
  phoneDisplay: "07517293262",
  phoneHref: "tel:+9647517293262",
  whatsappBase: "https://wa.me/9647517293262",
  whatsappUrl:
    "https://wa.me/9647517293262?text=سڵاو%20کۆفی%20سۆفت،%20دەمەوێت%20زانیاری%20وەربگرم%20دەربارەی%20درووستکردنی%20وێبسایت%20یان%20ئەپ",
  tiktokUrl: "https://www.tiktok.com/@coffee.soft.krd",
  facebookUrl: "https://www.facebook.com/share/1F4vsp4Bnk/",
  logoSrc: "/assets/aistudio/image_229be0f5.png",
  heroWorkspaceSrc: "/assets/aistudio/image_58afd13d.png",
} as const;

export function buildWhatsAppDemoUrl(demoTitle: string): string {
  const message = `سڵاو کۆفی سۆفت، نموونەی «${demoTitle}»ـم تاقیکردەوە و دەمەوێت پرۆژەیەکی هاوشێوە درووست بکەم.`;
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppServiceUrl(serviceTitle: string): string {
  const message = `سڵاو کۆفی سۆفت، دەمەوێت زانیاری و نرخ بزانم دەربارەی: ${serviceTitle}`;
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}
