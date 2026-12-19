import {
  Quote,
  Star,
  Coffee,
  ShoppingBag,
  Stethoscope,
  Eye,
} from "lucide-react";
import { COFFEE_SOFT_DEMOS, type DemoProject } from "../data/demos";

interface TestimonialItem {
  id: string;
  demoId: string;
  author: string;
  role: string;
  business: string;
  city: string;
  quote: string;
  resultLabel: string;
  resultDetail: string;
  icon: typeof Coffee;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-aram",
    demoId: "aram-cafe",
    author: "ئارام حەسەن",
    role: "خاوەنی کافێی ئارام",
    business: "مینیوی دیجیتاڵی QR",
    city: "سلێمانی",
    quote:
      "پێشتر هەر کات نرخێک یان خواردنێک دەگۆڕا دەبوایە مینیو چاپ بکەینەوە. لەو کاتەوەی کۆفی سۆفت مینیوی QRـی بۆ درووست کردین، میوانەکان خۆیان خێرا هەڵدەبژێرن و گۆڕینی نرخەکانیش تەنها چەند چرکەیە.",
    resultLabel: "+35%",
    resultDetail: "خێراتربوونی داواکاری لە ماوەی ٢ مانگدا",
    icon: Coffee,
  },
  {
    id: "t-sadaf",
    demoId: "sadaf-store",
    author: "سۆران عومەر",
    role: "دامەزرێنەری سەدەف ستۆر",
    business: "فرۆشگای ئۆنلاین",
    city: "هەولێر",
    quote:
      "وەرگرتنی داواکاری لە دایرێکتدا ماندووکەر بوو و زۆر جار زانیارییەکان تێکەڵ دەبوون. ئێستا کڕیار لە فرۆشگاکە بۆن و دیارییەکان دەخاتە سەبەتەوە و بە یەک کلیک بە ڕێکوپێکی بۆ واتسئەپمان دەنێرێت.",
    resultLabel: "2×",
    resultDetail: "گەشەی داواکارییە ئۆنلاینەکان لە ٣ مانگدا",
    icon: ShoppingBag,
  },
  {
    id: "t-aso",
    demoId: "aso-dental",
    author: "د. ئاسۆ مەجید",
    role: "بەڕێوەبەری نۆرینگەی ددانی ئاسۆ",
    business: "سیستەمی نۆرەگرتن",
    city: "دهۆک",
    quote:
      "ڕێکخستنی نۆرەی نەخۆشەکان لەسەر دەفتەر کاتی زۆری دەبرد و هەڵەی تێکەڵبوونی تێدا دەبوو. سیستەمی نۆرەگرتنەکەی کۆفی سۆفت وای کرد نەخۆش خۆی پزیشک و کات هەڵبژێرێت و پسوڵەی نۆرە وەربگرێت.",
    resultLabel: "-60%",
    resultDetail: "کەمبوونەوەی قەرەباڵغی تەلەفۆنی نۆرەگرتن",
    icon: Stethoscope,
  },
];

interface TestimonialsProps {
  onSelectDemo: (demo: DemoProject) => void;
}

export function Testimonials({ onSelectDemo }: TestimonialsProps) {
  const handleOpenDemo = (demoId: string) => {
    const found = COFFEE_SOFT_DEMOS.find((item) => item.id === demoId);
    if (found) onSelectDemo(found);
  };

  return (
    <section
      id="testimonials"
      className="relative bg-[#0F0B09] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full gold-glow-bg opacity-50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E68A2E]">
              ڕای کڕیارەکانمان و چیرۆکی سەرکەوتن
            </p>
            <h2
              className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ئەو بزنسانەی متمانەیان بە کۆفی سۆفت کردووە
            </h2>
            <p className="mt-3 text-base leading-[1.8] text-[#F7F2EB]/75">
              ئەزموونی ڕاستەقینەی ئەو خاوەن کارانەی بیرۆکەکەیان لەگەڵ ئێمە کردووە
              بە وێبسایت و سیستەمی کارا.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="coffee-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  {/* Top Row: Subtle quote icon + 5 gold stars */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E68A2E]/25 bg-[#1E1612] text-[#E68A2E]">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div
                      className="flex items-center gap-0.5 text-[#E68A2E]"
                      aria-label="5 لە 5 ئەستێرە"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-[#E68A2E] text-[#E68A2E]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="mt-5 text-[15px] leading-[1.9] text-[#F7F2EB]/90">
                    «{item.quote}»
                  </blockquote>

                  {/* Success Story Outcome Strip */}
                  <div className="mt-6 flex items-baseline gap-3 border-t border-[#6F4E37]/30 pt-4">
                    <span className="font-latin-mono tabular-nums-clean text-2xl font-semibold text-[#E68A2E] shrink-0">
                      {item.resultLabel}
                    </span>
                    <span className="text-xs leading-relaxed text-[#F7F2EB]/75 sm:text-sm">
                      {item.resultDetail}
                    </span>
                  </div>
                </div>

                {/* Author Attribution + Interactive Demo Link */}
                <div className="mt-6 flex flex-col gap-4 border-t border-[#E68A2E]/15 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E68A2E]/40 bg-[#1E1612] text-[#E68A2E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-sm font-bold text-white truncate sm:text-base"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.author}
                      </p>
                      <p className="text-xs text-[#F7F2EB]/65 truncate">
                        <span>{item.role}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#6F4E37]">
                          ·
                        </span>
                        <span>{item.city}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenDemo(item.demoId)}
                    className="inline-flex min-h-[38px] items-center justify-between gap-2 rounded-xl border border-[#E68A2E]/20 bg-[#140E0B] px-3.5 py-2 text-xs font-medium text-[#E68A2E] hover:border-[#E68A2E]/60 hover:bg-[#1E1612] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E68A2E]"
                  >
                    <span>بینینی نموونەی پرۆژەکە</span>
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
