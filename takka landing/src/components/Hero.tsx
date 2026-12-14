import { motion, useScroll, useTransform } from "motion/react";
import { MessageCircle } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { getWhatsAppUrl, trackWhatsAppContact } from "../lib/tracking";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-background"
    >
      {/* Dynamic Glowing Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[var(--color-takka-navy-light)]/20 dark:from-[var(--color-takka-navy-light)]/60 to-transparent" />
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] bg-[var(--color-takka-gold)]/20 rounded-full blur-[150px]"
        />
      </motion.div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-right rtl:lg:text-right ltr:lg:text-left flex flex-col items-center lg:items-start z-20">
            <Magnetic strength={0.2}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block mb-5 px-5 py-2 rounded-full border border-[var(--color-takka-gold)]/30 bg-background/30 backdrop-blur-md shadow-[0_0_30px_rgba(212,175,55,0.2)]"
              >
                <span className="text-[var(--color-takka-gold)] font-medium tracking-wide text-sm">
                  {t("hero.badge")}
                </span>
              </motion.div>
            </Magnetic>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black tracking-tight mb-6 leading-[1.2] text-foreground"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-9 leading-relaxed font-normal max-w-2xl"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Magnetic strength={0.25}>
                <a
                  href={getWhatsAppUrl(t("hero.whatsapp.trialMsg"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppContact("hero_free_trial")}
                  className="w-full sm:w-auto text-lg h-14 sm:h-16 px-8 sm:px-10 bg-[var(--color-takka-gold)] text-[var(--color-takka-navy)] hover:bg-foreground hover:text-background hover:scale-[1.03] transition-all duration-300 rounded-2xl font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center"
                >
                  {t("hero.btn.start")}
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppContact("hero_whatsapp")}
                  className="w-full sm:w-auto text-lg h-14 sm:h-16 px-8 bg-transparent hover:bg-[#25D366]/10 border-2 border-[#25D366] text-foreground hover:text-[#25D366] transition-all duration-300 rounded-2xl flex items-center justify-center gap-3 font-bold"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  {t("hero.btn.whatsapp")}
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Visual Content: 3D Mockup Simulation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative lg:h-[600px] flex items-center justify-center mt-8 lg:mt-0 perspective-[2000px]"
          >
            {/* Main Phone Mockup */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotateY: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-[260px] sm:w-[310px] aspect-[9/19.5] bg-card rounded-[40px] border-[8px] border-[#1e1e1e] shadow-2xl overflow-hidden transform-style-3d ring-[4px] ring-gray-900/50"
            >
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-[#1e1e1e] rounded-b-3xl w-36 mx-auto z-20" />

              {/* Iframe Video */}
              <iframe
                src="https://drive.google.com/file/d/1MbnM5RsxMqoRy3aThny4cBYocPR0fKF4/preview"
                title="Takka App Demo"
                loading="lazy"
                className="w-full h-full object-cover border-0 z-10 relative pt-2"
                allow="autoplay"
                allowFullScreen
              />
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -16, 0], rotateZ: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute lg:-right-6 top-1/4 z-20 bg-card border border-[var(--color-takka-gold)]/30 shadow-[0_10px_30px_rgba(212,175,55,0.2)] rounded-xl py-3 px-5 backdrop-blur-md items-center gap-3 hidden sm:flex"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-500 text-xl">✓</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">{t("hero.mockup.newInvoice")}</p>
                <p className="text-xs text-muted-foreground">{t("hero.mockup.success")}</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 16, 0], rotateZ: [4, -4, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute lg:-left-6 bottom-1/4 z-20 bg-card border border-blue-500/30 shadow-2xl rounded-xl py-3 px-5 backdrop-blur-md items-center gap-3 hidden sm:flex"
            >
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">{t("hero.mockup.maintenance")}</p>
                <p className="text-xs text-blue-400">{t("hero.mockup.s23")}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-500 text-xl">🔧</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
