import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getWhatsAppUrl, trackWhatsAppContact } from "../lib/tracking";

export function FloatingWhatsApp() {
  const { t } = useTranslation();

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppContact("floating_whatsapp")}
      aria-label={t("floating.whatsappAria")}
      className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-50 flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white font-bold shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95 transition-all duration-200"
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
        <MessageCircle className="w-6 h-6 relative" />
      </span>
      <span className="text-sm sm:text-base whitespace-nowrap">
        {t("floating.whatsapp")}
      </span>
    </a>
  );
}
