import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Video, MessageCircle, Building2, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getWhatsAppUrl, trackWhatsAppContact, WHATSAPP_DISPLAY } from "../lib/tracking";

import homeImg from "../assets/home.png";
import maintainceImg from "../assets/maintaince.png";
import trusryImg from "../assets/trusry.png";
import reportsImg from "../assets/reports.png";

export function TrustUs() {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

  const screens = [
    {
      title: t("tour.tab.cashier.title"),
      desc: t("tour.tab.cashier.desc"),
      image: homeImg,
    },
    {
      title: t("tour.tab.maintenance.title"),
      desc: t("tour.tab.maintenance.desc"),
      image: maintainceImg,
    },
    {
      title: t("tour.tab.inventory.title"),
      desc: t("tour.tab.inventory.desc"),
      image: trusryImg,
    },
    {
      title: t("tour.tab.reports.title"),
      desc: t("tour.tab.reports.desc"),
      image: reportsImg,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-background relative overflow-hidden border-t border-border" id="trust-us">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header & Video Call CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-takka-gold)]/15 text-[var(--color-takka-gold)] text-sm font-bold mb-4">
            <Video className="w-4 h-4" />
            {t("trust.badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-5">
            {t("trust.title")}
          </h2>
          <p className="text-lg sm:text-2xl text-foreground/90 font-medium leading-relaxed mb-8">
            {t("trust.subtitle")}
          </p>

          <div className="flex flex-col items-center gap-5">
            <a
              href={getWhatsAppUrl(t("trust.whatsappMsg"))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppContact("trust_video_call")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-[1.02] transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              {t("trust.btn")}
            </a>

            {/* Company Name & WhatsApp Number visibly shown */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm sm:text-base text-muted-foreground bg-card border border-border rounded-2xl px-6 py-3 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <Building2 className="w-4 h-4 text-[var(--color-takka-gold)] shrink-0" />
                <span>{t("trust.companyName")}</span>
              </div>
              <span className="hidden sm:inline text-border">|</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppContact("trust_number_link")}
                className="flex items-center gap-2 font-bold text-[#25D366] hover:underline"
                dir="ltr"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* System Screenshots Grid (from InteractiveTour) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {screens.map((screen, idx) => (
            <motion.button
              key={idx}
              type="button"
              onClick={() => setSelectedImage({ src: screen.image, title: screen.title })}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08 }}
              className="group text-right rtl:text-right ltr:text-left rounded-3xl bg-card border border-border hover:border-[var(--color-takka-gold)]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-9 bg-secondary border-b border-border flex items-center px-4 gap-2 w-full">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="mx-auto text-xs text-muted-foreground font-medium truncate">
                  {screen.title}
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-secondary/30 overflow-hidden">
                <img
                  src={screen.image}
                  alt={screen.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-[var(--color-takka-gold)] transition-colors">
                  {screen.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {screen.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Mobile & Desktop Preview */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-secondary border-b border-border">
                <span className="font-bold text-foreground text-sm sm:text-base">
                  {selectedImage.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="p-1.5 rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full max-h-[80vh] object-contain bg-background"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
