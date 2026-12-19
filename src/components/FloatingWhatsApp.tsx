import { BRAND } from "../data/brand";
import { WhatsAppIcon } from "./SocialIcons";

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="پەیوەندی بە واتسئەپ - 07517293262"
      title="پەیوەندی بە واتسئەپ"
      className="gold-button fixed bottom-5 left-5 z-30 flex h-13 w-13 items-center justify-center rounded-full shadow-[0_8px_28px_rgba(230,138,46,0.35)] ring-2 ring-[#0F0B09]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
