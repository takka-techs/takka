import { motion } from "motion/react";
import { CalendarCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Stats() {
  const { t } = useTranslation();

  const highlights = [
    {
      text: t("stats.1.text"),
      icon: <CalendarCheck className="w-7 h-7" />,
    },
    {
      text: t("stats.2.text"),
      icon: <MessageCircle className="w-7 h-7" />,
    },
    {
      text: t("stats.3.text"),
      icon: <ShieldCheck className="w-7 h-7" />,
    },
  ];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background border-y border-[var(--color-takka-gold)]/20">
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/50 via-[var(--color-takka-gold)]/10 to-secondary/50 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center max-w-6xl mx-auto">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-3xl bg-card/80 backdrop-blur-md border border-border hover:border-[var(--color-takka-gold)]/60 transition-all duration-300 shadow-sm flex flex-col items-center justify-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-takka-gold)]/15 text-[var(--color-takka-gold)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <p className="text-xl sm:text-2xl font-black text-foreground group-hover:text-[var(--color-takka-gold)] transition-colors">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
