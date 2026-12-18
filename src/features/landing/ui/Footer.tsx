import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/ui/cn";
import { INNER } from "../lib/styles";
import { Brand } from "./Brand";

export async function Footer() {
  const t = await getTranslations("footer");
  return (
    <footer className="gutter bg-ink pt-9 pb-[calc(2.25rem+env(safe-area-inset-bottom,0px))] text-[0.9rem] text-cream/70 max-[700px]:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]">
      <div className={cn(INNER, "flex flex-wrap items-center justify-between gap-4")}>
        <Brand />
        <span>{t("note")}</span>
      </div>
    </footer>
  );
}
