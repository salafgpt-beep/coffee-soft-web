import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "duration",
    question: "ماوەی درووستکردنی وێبسایت یان ئەپ چەندە؟",
    answer:
      "بە گوێرەی قەبارەی پرۆژەکە دەگۆڕێت؛ مینیوی دیجیتاڵی و لاندینگ پەیج بە گشتی لە ٣ تا ٧ ڕۆژدا تەواو دەبێت، فرۆشگای ئۆنلاین و سیستەمی تایبەتیش لە ١ تا ٤ هەفتەدا ڕادەست دەکرێت.",
  },
  {
    id: "mobile",
    question: "ئایا وێبسایتەکە لەگەڵ هەموو مۆبایلەکان دەگونجێت؟",
    answer:
      "بەڵێ ١٠٠٪. هەموو پرۆژەکانمان بە شێوازی Mobile-First درووست دەکەین، بۆیە لەسەر مۆبایل، تابلێت و کۆمپیوتەر بە جوانی و بەبێ هیچ کێشەیەک کار دەکەن.",
  },
  {
    id: "editing",
    question: "دواتر چۆن دەتوانم زانیاری، نرخ یان وێنەکان بگۆڕم؟",
    answer:
      "بە گوێرەی ویستی خۆت دەتوانین پانێڵی بەڕێوەبردنی سادەت بۆ دابنێین تا خۆت بە چەند کلیکێک نرخ و کاڵاکان بگۆڕیت، یان هەر کات ویستت تیمەکەمان بە خێرایی گۆڕانکارییەکانت بۆ ئەنجام دەدات.",
  },
  {
    id: "support",
    question: "ئایا دوای ڕادەستکردن پشتگیری و هاوکاری هەیە؟",
    answer:
      "بەڵێ، دوای ڕادەستکردن تاوەکو یەک مانگ بە خۆڕایی لەگەڵت دەبین بۆ چاودێریکردنی تەکنیکی، چارەسەرکردنی هەر کێشەیەکی چاوەڕواننەکراو و وەڵامدانەوەی پرسیارەکانت لە ڕێگەی واتسئەپ.",
  },
] as const;

export function FAQ() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="relative border-t border-[#6F4E37]/25 bg-[#0F0B09] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium text-[#E68A2E]">پرسیارە باوەکان</p>
          <h2
            className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            وەڵامی پرسیارە گرنگەکانت
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E68A2E]/20 rounded-2xl border border-[#E68A2E]/25 bg-[#1A130F]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full min-h-[60px] items-center justify-between gap-4 px-5 py-4 text-right transition-colors hover:bg-[#1E1612] sm:px-6 sm:py-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E68A2E]"
                >
                  <span
                    className="text-base font-bold text-white sm:text-lg"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#E68A2E] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 pb-5 pt-0 text-[15px] leading-[1.85] text-[#F7F2EB]/80 sm:px-6 sm:pb-6"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
