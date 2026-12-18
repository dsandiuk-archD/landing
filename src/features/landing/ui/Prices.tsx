import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { durationLabel, priceLabel } from "../lib/prices";
import { PRICE_ROWS } from "../lib/sections";
import { BAND, INNER } from "../lib/styles";
import { SectionHead } from "./SectionHead";

export async function Prices() {
  const t = await getTranslations("prices");
  return (
    <section id="prices" aria-labelledby="prices-title" className={cn(BAND, "border-t border-line-dark bg-ink text-cream")}>
      <div className={INNER}>
        <SectionHead id="prices-title" eyebrow={t("eyebrow")} title={t("title")} sub={t("sub")} tone="dark" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-line-dark text-[0.85rem] tracking-[0.15em] text-sage">
                <th scope="col" className="pb-3 text-start font-normal">{t("columns.service")}</th>
                <th scope="col" className="pb-3 text-start font-normal">{t("columns.duration")}</th>
                <th scope="col" className="pb-3 text-end font-normal">{t("columns.price")}</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((row) => (
                <tr key={row.key} className="border-b border-line-dark align-baseline">
                  <td className="py-5 pe-4 text-[1.3rem] font-bold">
                    {t(`rows.${row.key}.name`)}
                    {row.note && <small className="mt-0.5 block text-[0.92rem] font-light text-cream/65">{t(`rows.${row.key}.note`)}</small>}
                  </td>
                  <td className="py-5 pe-4 whitespace-nowrap text-cream/75">{durationLabel(row.duration, t("minutes"))}</td>
                  <td className="py-5 text-end text-[1.75rem] font-extrabold whitespace-nowrap text-lime">{priceLabel(row.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[0.92rem] text-cream/65">{t("foot")}</p>
      </div>
    </section>
  );
}
