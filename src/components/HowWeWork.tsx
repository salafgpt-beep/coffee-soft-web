const STEPS = [
  {
    number: "01",
    emoji: "☕",
    title: "قسەکردن و تێگەیشتن لە بیرۆکەکەت",
    description:
      "لە واتسئەپ گفتوگۆ لەسەر ئامانج، بەشەکان و شێوازی کارەکەت دەکەین تا باشترین پلان دابنێین.",
  },
  {
    number: "02",
    emoji: "💻",
    title: "دیزاین و درووستکردن",
    description:
      "ڕووکارێکی جوان و مۆدێرن دیزاین دەکەین و بە کۆدی پاک و خێرا درووستی دەکەین، لەگەڵ ناردنی پێشکەوتنەکان بۆت.",
  },
  {
    number: "03",
    emoji: "🚀",
    title: "تاقیکردنەوە و ڕادەستکردن",
    description:
      "لەسەر مۆبایل و کۆمپیوتەر بە وردی تاقی دەکەینەوە، ئینجا ڕادەستت دەکەین و فێرت دەکەین چۆن بە ئاسانی بەکاری بهێنیت.",
  },
] as const;

export function HowWeWork() {
  return (
    <section
      id="process"
      className="relative border-t border-[#6F4E37]/25 bg-[#140E0B] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E68A2E]">شێوازی کارکردنمان</p>
          <h2
            className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            چۆن کار دەکەین؟
          </h2>
          <p className="mt-3 text-base leading-[1.8] text-[#F7F2EB]/75">
            تەنها بە سێ هەنگاوی سادە بیرۆکەکەت دەگەیەنینە بەردەستی کڕیارەکانت.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative coffee-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-latin-mono tabular-nums-clean text-lg font-semibold text-[#E68A2E]">
                  {step.number}
                </span>
                <span className="text-2xl" role="img" aria-hidden="true">
                  {step.emoji}
                </span>
              </div>

              <h3
                className="mt-5 text-lg font-bold text-white sm:text-xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {step.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.85] text-[#F7F2EB]/80">
                {step.description}
              </p>

              {/* Subtle connector line on desktop between steps */}
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute top-1/2 -left-3 h-px w-6 bg-[#E68A2E]/35"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
