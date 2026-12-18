import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { getPathname } from "@/i18n/navigation";
import { languageOptions } from "../lib/languages";
import { LanguageMenu } from "./LanguageMenu";

// The language menu with its choices for this page: in the header on a desktop, in the top corner of the screen on a
// phone.
export async function LanguageSwitch({ className }: { className?: string }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("header");
  return <LanguageMenu label={t("switchLabel")} options={languageOptions(locale, (to) => getPathname({ href: "/", locale: to }))} className={className} />;
}
