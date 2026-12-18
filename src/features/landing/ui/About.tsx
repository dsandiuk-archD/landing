import { getTranslations } from "next-intl/server";
import { LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/ui/cn";
import { ABOUT_FACTS } from "../lib/sections";
import { BAND, EYEBROW, H2, INNER } from "../lib/styles";

export async function About() {
  const t = await getTranslations("about");
  return (
    <section id="about" aria-labelledby="about-title" className={cn(BAND, "bg-moss text-cream")}>
      <div className={cn(INNER, "grid items-center gap-[clamp(2rem,5vw,4rem)] min-[820px]:grid-cols-[1.2fr_1fr]")}>
        <div>
          <span className={cn(EYEBROW, "text-lime")}>{t("eyebrow")}</span>
          <h2 id="about-title" className={cn(H2, "mt-2.5 mb-5")}>
            {t("title")}
          </h2>
          <div className="grid max-w-[36rem] gap-4 text-cream/85">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
          </div>
          <dl className="mt-8 grid gap-4 border-t border-line-dark pt-6 min-[460px]:grid-cols-3">
            {ABOUT_FACTS.map((key) => (
              <div key={key}>
                <dt className="text-[1.35rem] leading-[1.15] font-extrabold text-lime">{t(`facts.${key}.value`)}</dt>
                <dd className="mt-1 text-[0.9rem] text-cream/72">{t(`facts.${key}.label`)}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* The arch where the specialist's portrait goes; until it arrives, the brand's mark holds the place. */}
        <div className="grid aspect-[4/5] w-full max-w-[300px] place-items-center justify-self-center rounded-t-full rounded-b-[18px] bg-ink/25 min-[820px]:max-w-[420px]">
          <LogoMark className="w-1/2 opacity-40" />
        </div>
      </div>
    </section>
  );
}
