import { useEffect, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import type { DemoProject } from "../data/demos";
import { buildWhatsAppDemoUrl } from "../data/brand";
import { WhatsAppIcon } from "./SocialIcons";

interface LiveDemoModalProps {
  demo: DemoProject | null;
  onClose: () => void;
}

export function LiveDemoModal({ demo, onClose }: LiveDemoModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!demo) return;

    setIsLoading(true);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [demo, onClose]);

  if (!demo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`نموونەی زیندوو: ${demo.title}`}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col overflow-hidden bg-[#0F0B09]"
    >
      {/* Compact Sticky Top Bar */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E68A2E]/25 bg-[#1A130F] px-3 py-2 sm:px-5 sm:py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E68A2E]/35 bg-[#0F0B09] px-3 py-2 text-xs font-bold text-[#F7F2EB] hover:border-[#E68A2E] hover:text-[#E68A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5 sm:text-sm"
          >
            <ArrowRight className="h-4 w-4 shrink-0" />
            <span>گەڕانەوە بۆ کۆفی سۆفت</span>
          </button>

          <div className="hidden md:flex items-center gap-2 min-w-0 border-r border-[#6F4E37]/40 pr-3">
            <span
              className="text-sm font-bold text-white truncate"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {demo.title}
            </span>
            <span aria-hidden="true" className="text-[#6F4E37]">
              ·
            </span>
            <span className="text-xs text-[#F7F2EB]/65 truncate">
              {demo.category}
            </span>
          </div>
        </div>

        <a
          href={buildWhatsAppDemoUrl(demo.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-button inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">داوای هاوشێوەی ئەمە لە واتسئەپ</span>
          <span className="sm:hidden">داوای هاوشێوە</span>
        </a>
      </header>

      {/* Edge-to-Edge Fullscreen Iframe */}
      <div className="relative flex-1 w-full overflow-hidden bg-white">
        {isLoading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0F0B09] px-6 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#E68A2E]" />
            <p className="text-sm font-medium text-[#F7F2EB]">
              بارکردنی نموونەی زیندوو ({demo.title})...
            </p>
          </div>
        )}

        <iframe
          key={demo.url}
          src={demo.url}
          title={`نموونەی زیندووی ${demo.title}`}
          onLoad={() => setIsLoading(false)}
          className="block h-full w-full border-0 bg-white"
          allow="clipboard-write; fullscreen"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    </div>
  );
}
