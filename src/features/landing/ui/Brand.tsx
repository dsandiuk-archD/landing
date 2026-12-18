import { getTranslations } from "next-intl/server";
import { LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/ui/cn";
import { FOCUS } from "../lib/styles";

// The small lockup of the header and the footer: the mark, the service and the city. The specialist's name is kept
// for the «Specialist» section and the footer note (decided by Dima on 18.12.2026).
export async function Brand() {
  const t = await getTranslations("brand");
  return (
    <a href="#top" className={cn("flex min-w-0 items-center gap-2.5 text-cream no-underline", FOCUS)}>
      <LogoMark className="size-10 shrink-0" />
      <span className="grid leading-none">
        <b className="text-[1.05rem] font-extrabold">{t("title")}</b>
        <span className="mt-1 text-[0.78rem] font-light tracking-[0.2em] text-lime ru:tracking-[0.06em]">{t("place")}</span>
      </span>
    </a>
  );
}
