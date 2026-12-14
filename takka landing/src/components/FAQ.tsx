import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export function FAQ() {
  const { t } = useTranslation();

  const faqs = [
    { q: t("faq.1.q"), a: t("faq.1.a") },
    { q: t("faq.2.q"), a: t("faq.2.a") },
    { q: t("faq.3.q"), a: t("faq.3.a") },
    { q: t("faq.4.q"), a: t("faq.4.a") },
    { q: t("faq.5.q"), a: t("faq.5.a") },
    { q: t("faq.6.q"), a: t("faq.6.a") },
    { q: t("faq.7.q"), a: t("faq.7.a") },
    { q: t("faq.8.q"), a: t("faq.8.a") },
  ];

  // Keep all answers visible by default while allowing users to collapse/expand any item
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    faqs.map((_, idx) => idx)
  );

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="py-20 sm:py-32 bg-background relative" id="faq">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {t("faq.title")}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t("faq.subtitle")}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className={`border rounded-2xl overflow-hidden transition-colors ${
                  isOpen
                    ? "border-[var(--color-takka-gold)]/50 bg-secondary/30"
                    : "border-border bg-card"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right rtl:text-right ltr:text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-foreground hover:text-[var(--color-takka-gold)] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 text-[var(--color-takka-gold)]"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-muted-foreground leading-relaxed rtl:text-right ltr:text-left">
                        <div className="pt-2 border-t border-border/50">
                          {faq.a}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
