import { useState } from "react";
import { ArrowDownLeft, Coffee } from "lucide-react";
import { BRAND } from "../data/brand";
import { WhatsAppIcon } from "./SocialIcons";

export function Hero() {
  const [bgError, setBgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#6F4E37]/30 bg-[#0F0B09]"
    >
      {/* Official Coffee Soft atmospheric background */}
      {!bgError && (
        <img
          src={BRAND.heroWorkspaceSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-35 sm:opacity-40"
        />
      )}

      {/* Measured espresso scrim ensuring crisp RTL readability across all viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0F0B09] via-[#0F0B09]/92 to-[#0F0B09]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0B09] via-transparent to-[#0F0B09]/55"
      />

      {/* Subtle warm circular brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full gold-glow-bg blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Right Column (RTL Start): Copy & CTAs */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="mb-4 text-sm font-medium text-[#E68A2E]">
            <span>{BRAND.name}</span>
            <span aria-hidden="true" className="mx-2 text-[#6F4E37]">
              ·
            </span>
            <span className="font-latin-mono text-[#F7F2EB]/80">
              {BRAND.englishName}
            </span>
          </p>

          <h1
            className="text-[clamp(2.15rem,4.4vw,3.65rem)] font-bold leading-[1.3] text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            بیرۆکەکەت دەکەین بە{" "}
            <span className="block text-[#E68A2E] sm:inline">
              وێبسایت و ئەپ
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-[1.9] text-[#F7F2EB]/90 sm:text-lg">
            لە کۆفی سۆفت لەگەڵ کوپێک قاوەی گەرم گوێ لە بیرۆکەکەت دەگرین و
            دەیکەین بە وێبسایتی خێرا، مینیوی دیجیتاڵی، فرۆشگای ئۆنلاین یان
            سیستەمی زیرەک بە زمانی کوردی و گونجاو بۆ مۆبایل و کۆمپیوتەر.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-bold whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>داواکاری بە واتسئەپ</span>
            </a>

            <a
              href="#demos"
              className="gold-outline-button inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-medium whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E68A2E]"
            >
              <span>نموونەی کارەکانمان</span>
              <ArrowDownLeft className="h-4 w-4 text-[#E68A2E] shrink-0" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#6F4E37]/40 pt-6 text-sm text-[#F7F2EB]/75">
            <span>گونجاو بۆ مۆبایل</span>
            <span aria-hidden="true" className="text-[#6F4E37]">
              ·
            </span>
            <span>خێرا و پارێزراو</span>
            <span aria-hidden="true" className="text-[#6F4E37]">
              ·
            </span>
            <span>پشتگیری بەردەوام</span>
          </div>
        </div>

        {/* Left Column (RTL End): Signature Official Circular Logo */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex flex-col items-center">
            {/* Soft radial halo behind the circular logo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -m-6 rounded-full gold-glow-bg blur-2xl"
            />

            <div className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 overflow-hidden rounded-full bg-[#0F0B09] ring-2 ring-[#E68A2E]/45 shadow-[0_0_55px_rgba(230,138,46,0.22)]">
              {!logoError ? (
                <img
                  src={BRAND.logoSrc}
                  alt="لۆگۆی فەرمی کۆفی سۆفت - Coffee Soft"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full rounded-full object-cover scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#1A130F] text-[#E68A2E]">
                  <Coffee className="h-12 w-12" />
                  <span className="text-lg font-bold">{BRAND.name}</span>
                </div>
              )}
            </div>

            <p className="relative mt-5 font-latin-mono text-sm font-medium text-[#E68A2E]/90">
              {BRAND.handle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
