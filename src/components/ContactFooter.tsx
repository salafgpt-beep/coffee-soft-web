import { useState } from "react";
import { Phone, ArrowUpLeft } from "lucide-react";
import { BRAND } from "../data/brand";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons";

export function ContactFooter() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer
      id="contact"
      className="relative border-t border-[#E68A2E]/20 bg-[#0F0B09] pt-16 pb-10 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Quick Contact Card */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E68A2E]/30 bg-gradient-to-br from-[#1E1612] via-[#1A130F] to-[#120C09] p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full gold-glow-bg blur-2xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E68A2E]">
                پەیوەندیی خێرا
              </p>
              <h2
                className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                ئامادەیت بیرۆکەکەت دەست پێ بکەیت؟
              </h2>
              <p className="mt-3 max-w-xl text-base leading-[1.85] text-[#F7F2EB]/80">
                پەیوەندیمان پێوە بکە لە ڕێگەی واتسئەپ بۆ ڕاوێژکاریی بێ بەرامبەر
                و وەرگرتنی نرخ بۆ پرۆژەکەت.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-bold whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>نامە بنێرە لە واتسئەپ</span>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="gold-outline-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-base font-medium whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E68A2E]"
                >
                  <Phone className="h-4 w-4 text-[#E68A2E] shrink-0" />
                  <span className="font-latin-mono tabular-nums-clean">
                    {BRAND.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-[#E68A2E]/25 bg-[#0F0B09]/70 px-5 py-3.5 transition-colors hover:border-[#E68A2E] hover:bg-[#1E1612]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1A130F] text-[#E68A2E] border border-[#E68A2E]/25">
                    <TikTokIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">تیکتۆک</p>
                    <p className="font-latin-mono text-xs text-[#F7F2EB]/70">
                      {BRAND.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpLeft className="h-4 w-4 text-[#E68A2E] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-[#E68A2E]/25 bg-[#0F0B09]/70 px-5 py-3.5 transition-colors hover:border-[#E68A2E] hover:bg-[#1E1612]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1A130F] text-[#E68A2E] border border-[#E68A2E]/25">
                    <FacebookIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">فەیسبووک</p>
                    <p className="font-latin-mono text-xs text-[#F7F2EB]/70">
                      {BRAND.englishName}
                    </p>
                  </div>
                </div>
                <ArrowUpLeft className="h-4 w-4 text-[#E68A2E] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#6F4E37]/25 pt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            {!logoError ? (
              <img
                src={BRAND.logoSrc}
                alt="لۆگۆی کۆفی سۆفت"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 w-9 rounded-full object-cover ring-1 ring-[#E68A2E]/45"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A130F] text-xs font-bold text-[#E68A2E] ring-1 ring-[#E68A2E]/45">
                CS
              </span>
            )}
            <div>
              <p
                className="text-sm font-bold text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {BRAND.name}
              </p>
              <p className="font-latin-mono text-xs text-[#F7F2EB]/60">
                {BRAND.handle}
              </p>
            </div>
          </div>

          <nav
            aria-label="لینکەکانی خوارەوەی پەڕە"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#F7F2EB]/70"
          >
            <a href="#services" className="hover:text-[#E68A2E] transition-colors">
              خزمەتگوزارییەکان
            </a>
            <a href="#demos" className="hover:text-[#E68A2E] transition-colors">
              نموونەی کار
            </a>
            <a href="#process" className="hover:text-[#E68A2E] transition-colors">
              شێوازی کار
            </a>
            <a href="#faq" className="hover:text-[#E68A2E] transition-colors">
              پرسیارە باوەکان
            </a>
          </nav>

          <p className="text-xs text-[#F7F2EB]/55 tabular-nums-clean">
            © {new Date().getFullYear()} {BRAND.name} — هەموو مافەکان پارێزراون.
          </p>
        </div>
      </div>
    </footer>
  );
}
