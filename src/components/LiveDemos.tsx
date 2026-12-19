import { Eye } from "lucide-react";
import { COFFEE_SOFT_DEMOS, type DemoProject } from "../data/demos";
import { DemoMockupPreview } from "./DemoMockupPreview";

interface LiveDemosProps {
  onSelectDemo: (demo: DemoProject) => void;
}

export function LiveDemos({ onSelectDemo }: LiveDemosProps) {
  return (
    <section
      id="demos"
      className="relative border-y border-[#6F4E37]/25 bg-[#140E0B] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E68A2E]">
              پێشانگای نموونەی زیندوو
            </p>
            <h2
              className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              کارەکانمان ڕاستەوخۆ تاقی بکەرەوە
            </h2>
            <p className="mt-3 text-base leading-[1.8] text-[#F7F2EB]/75">
              پێش ئەوەی بڕیار بدەیت، دەتوانیت ئەم نموونانە ڕاستەوخۆ هەر لەناو
              وێبسایتەکەدا بە تەواوی شاشە تاقی بکەیتەوە.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {COFFEE_SOFT_DEMOS.map((demo) => (
            <article
              key={demo.id}
              className="coffee-card flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Mockup preview frame */}
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E68A2E]/20 bg-[#0F0B09]">
                <DemoMockupPreview theme={demo.theme} title={demo.title} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-[#E68A2E]">
                    <span>نموونەی زیندوو</span>
                    <span aria-hidden="true" className="mx-2 text-[#6F4E37]">
                      ·
                    </span>
                    <span className="text-[#F7F2EB]/70">{demo.category}</span>
                  </p>

                  <h3
                    className="mt-2 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {demo.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.8] text-[#F7F2EB]/80">
                    {demo.description}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectDemo(demo)}
                    className="gold-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Eye className="h-4 w-4 shrink-0" />
                    <span>تاقیکردنەوەی زیندوو (Live Demo)</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
