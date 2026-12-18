import { LOCALES, type Locale } from "@/i18n/config";

// The public address of the site (SITE_URL, without a trailing slash) or null where it is not set.
export function siteUrl(): URL | null {
  try {
    return new URL(process.env.SITE_URL ?? "");
  } catch {
    return null;
  }
}

// The page in each language, for search engines: /he and /ru are one page in two languages.
export function languageAlternates(): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((locale) => [locale, `/${locale}`])) as Record<Locale, string>;
}
