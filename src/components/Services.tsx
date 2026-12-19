import {
  ShoppingBag,
  QrCode,
  CalendarCheck,
  Smartphone,
  ArrowUpLeft,
} from "lucide-react";
import { buildWhatsAppServiceUrl } from "../data/brand";

const SERVICES = [
  {
    number: "01",
    title: "وێبسایتی بزنس و فرۆشگای ئۆنلاین",
    description:
      "وێبسایتی فەرمی بۆ کۆمپانیا و فرۆشگاکەت لەگەڵ سەبەتەی کڕین، پیشاندانی کاڵاکان و ناردنی داواکاری ڕاستەوخۆ بۆ واتسئەپ.",
    icon: ShoppingBag,
    highlights: ["دیزاینی تایبەت بە براندەکەت", "سەبەتە و داواکاری خێرا"],
  },
  {
    number: "02",
    title: "مینیوی دیجیتاڵی کافێ و ڕێستۆرانت (QR)",
    description:
      "مینیویەکی جوان و خێرا کە میوان بە سکانی کۆدی QR دەیکاتەوە؛ بە نرخ و وێنەی خواردنەکان و گۆڕینی نرخ لە هەر کاتێکدا.",
    icon: QrCode,
    highlights: ["کردنەوەی خێرا بێ داگرتن", "بەش بەش و گەڕانی ئاسان"],
  },
  {
    number: "03",
    title: "سیستەمی حجزکردن و کارگێڕی",
    description:
      "سیستەمی نۆرەگرتنی ئەلیکترۆنی بۆ نۆرینگە، سەنتەر و سالۆنەکان لەگەڵ ڕێکخستنی کات و دەرکردنی پسوڵەی نۆرە.",
    icon: CalendarCheck,
    highlights: ["ڕێگری لە تێکەڵبوونی نۆرە", "بەڕێوەبردنی ئاسانی کاتەکان"],
  },
  {
    number: "04",
    title: "ئەپڵیکەیشنی مۆبایل و سیستەمی زیرەک",
    description:
      "درووستکردنی ئەپڵیکەیشن و سیستەمی زیرەکی ئۆتۆماتیکی بۆ ئاسانکردنی کاری ڕۆژانە و پەیوەندییەکانت لەگەڵ کڕیار.",
    icon: Smartphone,
    highlights: ["کارکردن لەسەر مۆبایل و کۆمپیوتەر", "ئەزموونێکی سادە و خێرا"],
  },
] as const;

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-[#0F0B09] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E68A2E]">خزمەتگوزارییەکانمان</p>
          <h2
            className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            چارەسەری دیجیتاڵی ڕوون بۆ گەشەی کارەکەت
          </h2>
          <p className="mt-3 text-base leading-[1.8] text-[#F7F2EB]/75">
            هەر پرۆژەیەک بە گوێرەی پێداویستی بزنسەکەت درووست دەکەین؛ بە دیزاینێکی
            ڕێک، خێرایی بەرز و بەکارهێنانێکی زۆر ئاسان.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.number}
                className="coffee-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E1612] border border-[#E68A2E]/30 text-[#E68A2E]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-latin-mono tabular-nums-clean text-sm font-medium text-[#6F4E37]">
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className="mt-5 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.85] text-[#F7F2EB]/80">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#6F4E37]/30 pt-4">
                  <p className="text-xs text-[#F7F2EB]/65 sm:text-sm">
                    <span>{service.highlights[0]}</span>
                    <span aria-hidden="true" className="mx-2 text-[#6F4E37]">
                      ·
                    </span>
                    <span>{service.highlights[1]}</span>
                  </p>

                  <a
                    href={buildWhatsAppServiceUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E68A2E] hover:text-[#f0973e] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>پرسیار دەربارەی نرخ</span>
                    <ArrowUpLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
