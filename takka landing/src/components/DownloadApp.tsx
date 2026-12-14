import { motion } from "motion/react";
import { Monitor, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DESKTOP_DOWNLOAD_URL, MOBILE_DOWNLOAD_URL } from "../lib/tracking";

export function DownloadApp() {
  const { t } = useTranslation();

  return (
    <section className="py-16 sm:py-20 bg-secondary/40 border-y border-border relative overflow-hidden" id="download">
      <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl font-bold text-foreground mb-4">
            {t("download.title")}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("download.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={DESKTOP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-lg h-14 sm:h-16 px-8 bg-card hover:bg-[var(--color-takka-gold)] border border-[var(--color-takka-gold)] text-[var(--color-takka-gold)] hover:text-[var(--color-takka-navy)] transition-all duration-300 rounded-2xl flex items-center justify-center gap-3 font-bold shadow-sm"
            >
              <Monitor className="w-5 h-5" />
              {t("nav.downloadDesktop")}
            </a>

            <a
              href={MOBILE_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-lg h-14 sm:h-16 px-8 bg-card hover:bg-[var(--color-takka-gold)] border border-[var(--color-takka-gold)] text-[var(--color-takka-gold)] hover:text-[var(--color-takka-navy)] transition-all duration-300 rounded-2xl flex items-center justify-center gap-3 font-bold shadow-sm"
            >
              <Smartphone className="w-5 h-5" />
              {t("nav.downloadMobile")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
