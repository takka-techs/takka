import { useTranslation } from "react-i18next";

export function TrustMarquee() {
  const { t, i18n } = useTranslation();
  const sentences = [t("marquee.1"), t("marquee.2"), t("marquee.3")];
  const repeated = [...sentences, ...sentences, ...sentences];

  return (
    <div className="py-10 sm:py-12 border-y border-border bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 mb-6 sm:mb-8 text-center text-muted-foreground font-medium text-sm sm:text-base">
        {t("marquee.title")}{" "}
        <span className="text-[var(--color-takka-gold)] font-bold">
          {t("marquee.highlight")}
        </span>
      </div>

      {/* Gradients to hide hard edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div dir="ltr" className="w-full overflow-hidden">
        <div className="flex w-max animate-takka-marquee">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex shrink-0 items-center gap-12 sm:gap-20 px-6 sm:px-10"
            >
              {repeated.map((sentence, i) => (
                <div
                  key={`${half}-${i}`}
                  dir={i18n.language === "ar" ? "rtl" : "ltr"}
                  className="text-xl sm:text-2xl md:text-3xl font-black text-foreground/75 hover:text-[var(--color-takka-gold)] transition-colors duration-300 whitespace-nowrap flex items-center gap-4"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--color-takka-gold)] shrink-0" />
                  <span>{sentence}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
