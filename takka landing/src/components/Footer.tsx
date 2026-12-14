import { Facebook, MessageCircle, Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";
import logoImg from "../assets/logo.png";
import { getWhatsAppUrl, trackWhatsAppContact, WHATSAPP_DISPLAY } from "../lib/tracking";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="bg-background pt-14 pb-24 sm:pb-10 border-t border-border rtl:text-right ltr:text-left">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-border pb-8 mb-8">
          {/* Branding */}
          <div className="flex flex-col md:items-start items-center gap-3 text-center ltr:md:text-left rtl:md:text-right">
            <div className="flex items-center gap-3 select-none">
              <img
                src={logoImg}
                alt="Takka Logo"
                loading="lazy"
                decoding="async"
                className="h-12 w-auto object-contain rounded-xl shadow-lg border border-border/50"
              />
            </div>
            <p className="font-bold text-foreground text-sm">
              {t("trust.companyName")}
            </p>
            <p className="text-muted-foreground text-sm max-w-xs">
              {t("footer.desc")}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm font-medium text-foreground/80">
            <a href="#features" className="hover:text-[var(--color-takka-gold)] transition-colors">
              {t("nav.features")}
            </a>
            <a href="#pricing" className="hover:text-[var(--color-takka-gold)] transition-colors">
              {t("nav.pricing")}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppContact("footer_sales")}
              className="hover:text-[#25D366] transition-colors flex items-center gap-1.5 font-bold"
            >
              <MessageCircle size={16} className="text-[#25D366]" />
              <span>{t("footer.links.sales")}</span>
              <span dir="ltr" className="text-muted-foreground">({WHATSAPP_DISPLAY})</span>
            </a>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61574502873321"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors border border-border"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://www.instagram.com/takka_techs/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white transition-colors border border-border"
            >
              <Instagram size={18} />
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              onClick={() => trackWhatsAppContact("footer_icon")}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors border border-border"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-center gap-2">
          <span>
            &copy; {currentYear} {t("footer.copy")}
          </span>
          <span className="hidden md:inline">|</span>
          <span className="flex items-center gap-1">
            {t("footer.made")} <span className="text-red-500 text-lg leading-none">♥</span>{" "}
            {t("footer.egypt")}
          </span>
        </div>
      </div>
    </footer>
  );
}
