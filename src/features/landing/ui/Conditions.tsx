import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { CONDITIONS } from "../lib/sections";
import { BAND, H3, INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

export async function Conditions() {
  const t = await getTranslations("conditions");
  return (
    <section id="conditions" aria-labelledby="conditions-title" className={BAND}>
      <div className={INNER}>
        <SectionHead id="conditions-title" eyebrow={t("eyebrow")} title={t("title")} sub={t("sub")} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-8 border-t border-line">
          {CONDITIONS.map((key) => (
            <div key={key} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-line px-1 py-5">
              <i className="size-3 self-center rounded-full bg-moss" />
              <h3 className={H3}>{t(`items.${key}.title`)}</h3>
              <p className="col-start-2 text-[0.98rem] text-muted">{t(`items.${key}.text`)}</p>
            </div>
          ))}
        </div>
        <p className={cn("mt-7 text-[0.98rem] text-muted")}>{t("note")}</p>
      </div>
    </section>
  );
}
