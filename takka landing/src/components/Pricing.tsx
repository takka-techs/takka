import { motion } from "motion/react";
import { Check, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getWhatsAppUrl, trackWhatsAppContact } from "../lib/tracking";

export function Pricing() {
  const { t } = useTranslation();

  const plans = [
    {
      id: "shop",
      title: t("pricing.shop.title"),
      monthly: t("pricing.shop.monthly"),
      yearly: t("pricing.shop.yearly"),
      bullets: [t("pricing.shop.limit")],
      whatsappMsg: t("pricing.whatsapp.shop"),
      highlighted: false,
      btnText: t("pricing.shop.btn"),
    },
    {
      id: "branches",
      title: t("pricing.branches.title"),
      badge: t("pricing.branches.badge"),
      monthly: t("pricing.branches.monthly"),
      yearly: t("pricing.branches.yearly"),
      bullets: [
        t("pricing.branches.limit"),
        t("pricing.branches.perBranch"),
        t("pricing.branches.extraBranch"),
      ],
      whatsappMsg: t("pricing.whatsapp.branches"),
      highlighted: true,
      btnText: t("pricing.branches.btn"),
    },
  ];

  return (
    <section className="py-20 sm:py-32 bg-background relative overflow-hidden" id="pricing">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--color-takka-gold)]/15 border border-[var(--color-takka-gold)]/30 text-[var(--color-takka-gold)] font-bold text-sm sm:text-base mb-6">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{t("pricing.trialLine")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-foreground">
            {t("pricing.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto pt-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-7 sm:p-9 rounded-3xl transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-secondary to-background border-2 border-[var(--color-takka-gold)] shadow-[0_0_40px_rgba(212,175,55,0.15)]"
                  : "bg-card border border-border shadow-sm hover:border-[var(--color-takka-gold)]/50"
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-takka-gold)] text-[var(--color-takka-navy)] text-sm font-black px-5 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <h3 className="text-2xl sm:text-3xl font-black text-foreground mb-5">
                {plan.title}
              </h3>

              <div className="mb-6 pb-6 border-b border-border/70">
                <div className="text-2xl sm:text-3xl font-black text-[var(--color-takka-gold)] mb-2">
                  {plan.monthly}
                </div>
                <div className="text-base sm:text-lg font-semibold text-foreground/90">
                  {plan.yearly}
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-green-500/20 text-green-500">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span className="text-base sm:text-lg text-foreground/90 font-medium">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsAppUrl(plan.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppContact(`pricing_${plan.id}`)}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                  plan.highlighted
                    ? "bg-[var(--color-takka-gold)] text-[var(--color-takka-navy)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:bg-foreground hover:text-background"
                    : "bg-secondary text-foreground hover:bg-[var(--color-takka-gold)] hover:text-[var(--color-takka-navy)]"
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                <span>{plan.btnText}</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Common features note below cards */}
        <p className="text-center text-lg sm:text-xl font-bold text-muted-foreground mt-10 max-w-3xl mx-auto">
          {t("pricing.commonNote")}
        </p>

        {/* Guarantee Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[var(--color-takka-gold)]/15 via-card to-emerald-500/10 border-2 border-[var(--color-takka-gold)]/40 shadow-lg flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right rtl:sm:text-right ltr:sm:text-left"
        >
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-takka-gold)]/20 text-[var(--color-takka-gold)] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <p className="text-lg sm:text-xl font-bold text-foreground leading-relaxed">
            {t("pricing.guarantee")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
