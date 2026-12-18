import { LOCALES, type Locale } from "@/i18n/config";

export type LanguageOption = { locale: Locale; href: string; code: string; current: boolean };

// The choices of the language menu: every language of the site and its short code (HE, RU), the current one marked.
// `pathOf` gives the address of the page in a language (getPathname of src/i18n/navigation on the site).
export function languageOptions(current: Locale, pathOf: (locale: Locale) => string): LanguageOption[] {
  return LOCALES.map((locale) => ({
    locale,
    href: pathOf(locale),
    code: locale.toUpperCase(),
    current: locale === current,
  }));
}
