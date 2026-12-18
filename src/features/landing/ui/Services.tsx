import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { SERVICES } from "../lib/sections";
import { INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

// The kinds of massage; the most asked-for one stands out in moss. The band runs on into the banner below it.
export async function Services() {
  const t = await getTranslations("services");
  return (
    <section id="services" aria-labelledby="services-title" className="gutter bg-sand pt-[clamp(4rem,9vw,6.5rem)] pb-[clamp(2rem,5vw,3rem)]">
      <div className={INNER}>
        <SectionHead id="services-title" eyebrow={t("eyebrow")} title={t("title")} sub={t("sub")} />
        <div className="grid gap-5 min-[760px]:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.key}
              className={cn(
                "grid grid-cols-[1fr_auto] content-start gap-x-6 gap-y-4 rounded-[18px] p-[clamp(1.3rem,3vw,1.8rem)]",
                service.featured ? "bg-moss text-cream" : "bg-cream",
              )}
            >
              <div className="grid min-w-0 gap-2">
                {service.featured && (
                  <span className="justify-self-start rounded-full bg-lime px-3 py-0.5 text-[0.78rem] font-bold text-ink">{t("badge")}</span>
                )}
                <h3 className="text-[1.75rem] leading-[1.15] font-extrabold">{t(`items.${service.key}.title`)}</h3>
                <p className={service.featured ? "text-cream/78" : "text-muted"}>{t(`items.${service.key}.text`)}</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {t.raw(`items.${service.key}.tags`).map((tag: string) => (
                    <li key={tag} className={cn("rounded-full border px-3 py-0.5 text-[0.82rem]", service.featured ? "border-line-dark" : "border-line")}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid content-start gap-0.5 text-center">
                <span className="text-[1.3rem] leading-[1.1] font-extrabold tabular-nums">{service.minutes}</span>
                <span className={cn("text-[0.85rem]", service.featured ? "text-cream/78" : "text-muted")}>{t("minutes")}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
