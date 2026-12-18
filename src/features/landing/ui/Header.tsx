import { getLocale, getTranslations } from "next-intl/server";
import { otherLocale, type Locale } from "@/i18n/config";
import { getPathname } from "@/i18n/navigation";
import { whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/ui/cn";
import { NAV } from "../lib/sections";
import { FOCUS, INNER } from "../lib/styles";
import { Brand } from "./Brand";
import { WhatsAppButton } from "./WhatsAppButton";

export async function Header() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const other = otherLocale(locale);
  return (
    <header className="gutter sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line-dark bg-ink/92 text-cream backdrop-blur-md">
      <div className={cn(INNER, "flex items-center justify-between gap-4 py-3")}>
        <Brand />
        <nav aria-label={t("nav.label")} className="hidden gap-6 text-[0.95rem] min-[920px]:flex">
          {NAV.map((item) => (
            <a key={item.key} href={item.href} className={cn("opacity-80 no-underline hover:text-lime hover:opacity-100", FOCUS)}>
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          {/* The other language opens as a new page: each language is its own address. */}
          <a
            href={getPathname({ href: "/", locale: other })}
            hrefLang={other}
            lang={other}
            aria-label={t("header.switchLabel")}
            className={cn(
              "min-w-11 rounded-full border border-line-dark px-3 py-2 text-center font-ru text-[0.85rem] leading-none font-bold tracking-[0.06em] no-underline hover:border-lime hover:text-lime",
              FOCUS,
            )}
          >
            {t("header.switchShort")}
          </a>
          <WhatsAppButton href={whatsappLink(t("whatsapp.book"))} className="px-[1.1rem] py-2.5 text-[0.92rem] max-[700px]:hidden">
            {t("header.cta")}
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
