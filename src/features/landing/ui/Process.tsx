import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { PICTURES } from "../lib/pictures";
import { STEPS } from "../lib/sections";
import { BAND, H3, INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

// How a session goes: a real sequence, so the steps are numbered.
export async function Process() {
  const t = await getTranslations();
  return (
    <section id="process" aria-labelledby="process-title" className={BAND}>
      <div className={cn(INNER, "grid items-start gap-[clamp(2rem,5vw,4rem)] min-[820px]:grid-cols-[1fr_1.25fr]")}>
        <div className="overflow-hidden rounded-[18px] min-[820px]:sticky min-[820px]:top-24">
          <Image
            src={PICTURES.spine}
            alt={t("alt.spine")}
            sizes="(min-width: 820px) 45vw, 100vw"
            className="aspect-[16/10] w-full object-cover min-[820px]:aspect-[4/5]"
          />
        </div>
        <div>
          <SectionHead id="process-title" eyebrow={t("process.eyebrow")} title={t("process.title")} />
          <ol className="grid border-t border-line">
            {STEPS.map((key, index) => (
              <li key={key} className="grid grid-cols-[3.2rem_1fr] gap-4 border-b border-line py-6">
                <span className="grid size-[2.6rem] place-items-center rounded-full bg-moss font-bold text-lime" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className={cn(H3, "mb-1")}>{t(`process.steps.${key}.title`)}</h3>
                  <p className="text-muted">{t(`process.steps.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-2 rounded-[18px] bg-sand px-6 py-5">
            <h3 className="text-[1.05rem] font-bold">{t("process.bringTitle")}</h3>
            <ul className="list-disc ps-5 text-muted">
              {t.raw("process.bring").map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
