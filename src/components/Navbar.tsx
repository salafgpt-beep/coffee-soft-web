import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { BRAND } from "../data/brand";
import { WhatsAppIcon } from "./SocialIcons";

const NAV_LINKS = [
  { href: "#services", label: "خزمەتگوزارییەکان" },
  { href: "#demos", label: "نموونەی کار" },
  { href: "#process", label: "شێوازی کار" },
  { href: "#contact", label: "پەیوەندی" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#0F0B09]/88 backdrop-blur-md border-b border-[#E68A2E]/20"
          : "bg-[#0F0B09]/65 backdrop-blur-md border-b border-[#6F4E37]/25"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1 (Right in RTL): Logo & Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E68A2E] rounded-lg"
          aria-label="کۆفی سۆفت - سەرەتا"
        >
          {!logoError ? (
            <img
              src={BRAND.logoSrc}
              alt="لۆگۆی کۆفی سۆفت"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full object-cover ring-1 ring-[#E68A2E]/50"
            />
          ) : (
            <span className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-[#1A130F] ring-1 ring-[#E68A2E]/50 text-[#E68A2E] font-bold text-sm">
              CS
            </span>
          )}
          <span
            className="text-lg md:text-xl font-bold text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2 (Center): 4 Single-line Navigation Links */}
        <nav
          aria-label="بەشەکانی وێبسایت"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F7F2EB]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E68A2E] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E68A2E] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3 (Left in RTL): Primary WhatsApp CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-button inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>داوای نرخ بکە</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "داخستنی لیست" : "کردنەوەی لیست"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E68A2E]/30 bg-[#1A130F] text-[#F7F2EB] hover:border-[#E68A2E] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          aria-label="لیستی مۆبایل"
          className="md:hidden border-t border-[#E68A2E]/20 bg-[#0F0B09]/95 backdrop-blur-lg px-4 py-3"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F7F2EB] hover:bg-[#1E1612] hover:text-[#E68A2E] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
