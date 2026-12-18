import { getTranslations } from "next-intl/server";
import { whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { NAV } from "../lib/sections";
import { FOCUS, HOVER_FADE, INNER } from "../lib/styles";
import { Brand } from "./Brand";
import { LanguageSwitch } from "./LanguageSwitch";
import { WhatsAppButton } from "./WhatsAppButton";

// On a phone there is no header: the first screen takes the whole screen, and the booking button waits in the bar at
// the bottom (CallBar) until the first screen is passed. Decided by Dima on 18.12.2026.
export async function Header() {
  const t = await getTranslations();
  return (
    <header className="gutter sticky top-[env(safe-area-inset-top,0px)] z-20 hidden border-b border-line-dark bg-ink/92 text-cream backdrop-blur-md min-[701px]:block">
      <div className={cn(INNER, "flex items-center justify-between gap-4 py-3")}>
        <Brand />
        <nav aria-label={t("nav.label")} className="hidden gap-6 text-[0.95rem] min-[920px]:flex">
          {NAV.map((item) => (
            <a key={item.key} href={item.href} className={cn("opacity-80 no-underline hover:text-lime hover:opacity-100", HOVER_FADE, FOCUS)}>
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LanguageSwitch />
          <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} className="px-[1.1rem] py-2.5 text-[0.92rem]">
            {t("header.cta")}
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
