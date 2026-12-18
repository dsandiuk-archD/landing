import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { FAQ } from "../lib/sections";
import { BAND, FOCUS, INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

export async function Faq() {
  const t = await getTranslations("faq");
  return (
    <section id="faq" aria-labelledby="faq-title" className={BAND}>
      <div className={cn(INNER, "grid gap-[clamp(2rem,5vw,4rem)] min-[820px]:grid-cols-[1fr_1.6fr]")}>
        <SectionHead id="faq-title" eyebrow={t("eyebrow")} title={t("title")} sub={t("sub")} />
        <div className="border-t border-line">
          {FAQ.map((key) => (
            <details key={key} className="group border-b border-line">
              <summary
                className={cn(
                  "flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[1.3rem] font-bold [&::-webkit-details-marker]:hidden",
                  "after:grid after:size-8 after:shrink-0 after:place-items-center after:rounded-full after:bg-sand after:text-[1.3rem] after:font-normal after:content-['+']",
                  "after:transition-transform after:duration-200 group-open:after:rotate-45 group-open:after:bg-lime motion-reduce:after:transition-none",
                  FOCUS,
                )}
              >
                {t(`items.${key}.q`)}
              </summary>
              <p className="max-w-[40rem] pb-6 text-muted">{t(`items.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
