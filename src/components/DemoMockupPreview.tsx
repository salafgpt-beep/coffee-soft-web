import {
  Coffee,
  QrCode,
  Search,
  ShoppingBag,
  Watch,
  Gift,
  Sparkles,
  Calendar,
  Clock,
  Stethoscope,
  CheckCircle2,
} from "lucide-react";
import type { DemoProject } from "../data/demos";

interface DemoMockupPreviewProps {
  theme: DemoProject["theme"];
  title: string;
}

export function DemoMockupPreview({ theme, title }: DemoMockupPreviewProps) {
  if (theme === "dark") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1B120E] via-[#120C09] to-[#0B0806] p-4 sm:p-5 select-none"
      >
        {/* Subtle browser chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E68A2E]/15 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E68A2E]/15 text-[#E68A2E]">
              <Coffee className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold text-white">{title}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#E68A2E]">
            <QrCode className="h-3.5 w-3.5" />
            <span className="font-latin-mono">QR</span>
          </div>
        </div>

        {/* Mock search bar */}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#E68A2E]/20 bg-[#1F1510] px-3 py-1.5 text-[11px] text-[#F7F2EB]/55">
          <Search className="h-3 w-3 text-[#E68A2E]" />
          <span>گەڕان لە مینیو...</span>
        </div>

        {/* Menu item rows */}
        <div className="mt-3 space-y-2">
          {[
            { name: "ئێسپرێسۆی تایبەت", price: "3,000 د.ع" },
            { name: "کافێ لاتێی گەرم", price: "4,500 د.ع" },
            { name: "کاپۆچینۆی کلاسیک", price: "4,000 د.ع" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-lg bg-[#221712]/90 border border-[#6F4E37]/25 px-3 py-2"
            >
              <span className="text-xs font-medium text-[#F7F2EB]">
                {item.name}
              </span>
              <span className="font-latin-mono tabular-nums-clean text-[11px] text-[#E68A2E]">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === "light") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FAF6F0] via-[#F3ECE1] to-[#EAE0D0] p-4 sm:p-5 text-[#1E1612] select-none"
      >
        <div className="flex items-center justify-between border-b border-[#6F4E37]/15 pb-3">
          <span className="text-xs font-bold text-[#1E1612]">{title}</span>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6F4E37]">
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="font-latin-mono tabular-nums-clean">2</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { name: "بۆنی شاهانە", price: "45$", icon: Sparkles },
            { name: "کاتژمێر", price: "68$", icon: Watch },
            { name: "سێتی دیاری", price: "39$", icon: Gift },
          ].map((prod) => {
            const Icon = prod.icon;
            return (
              <div
                key={prod.name}
                className="flex flex-col items-center rounded-lg bg-white/90 border border-[#6F4E37]/12 p-2.5 text-center shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5EDE1] text-[#B86A1E]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-2 text-[11px] font-bold text-[#1E1612] truncate w-full">
                  {prod.name}
                </span>
                <span className="font-latin-mono tabular-nums-clean text-[11px] font-medium text-[#8C5828]">
                  {prod.price}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg bg-[#1E1612] px-3 py-2 text-[11px] text-[#F7F2EB]">
          <span>ناردنی داواکاری بە واتسئەپ</span>
          <span className="font-latin-mono text-[#E68A2E]">→</span>
        </div>
      </div>
    );
  }

  // medical theme
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#ECF7F7] via-[#F5FBFB] to-[#E2F1F2] p-4 sm:p-5 text-[#123338] select-none"
    >
      <div className="flex items-center justify-between border-b border-[#0E6B74]/15 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0E6B74] text-white">
            <Stethoscope className="h-4 w-4" />
          </div>
          <span className="text-xs font-bold text-[#123338]">{title}</span>
        </div>
        <span className="font-latin-mono tabular-nums-clean text-[11px] font-semibold text-[#0E6B74]">
          #A-104
        </span>
      </div>

      <div className="mt-3 space-y-2">
        <div className="rounded-lg bg-white border border-[#0E6B74]/15 p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#123338]">
              دکتۆر ئاراس مەجید
            </span>
            <CheckCircle2 className="h-4 w-4 text-[#0E6B74]" />
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-[#355E64]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#0E6B74]" />
              دووشەممە
            </span>
            <span className="inline-flex items-center gap-1 font-latin-mono tabular-nums-clean">
              <Clock className="h-3 w-3 text-[#0E6B74]" />
              16:30
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-latin-mono tabular-nums-clean">
          <span className="rounded-md bg-white/80 border border-[#0E6B74]/15 py-1 text-[#355E64]">
            15:00
          </span>
          <span className="rounded-md bg-[#0E6B74] py-1 font-semibold text-white">
            16:30
          </span>
          <span className="rounded-md bg-white/80 border border-[#0E6B74]/15 py-1 text-[#355E64]">
            18:00
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center rounded-lg bg-[#0E6B74]/10 py-1.5 text-[11px] font-bold text-[#0E6B74]">
        پسوڵەی نۆرەگرتن ئامادەیە
      </div>
    </div>
  );
}
