import { LOCALES, type Locale } from "@/i18n/config";

// The site's name as link previews show it above the title (Telegram puts it where it would show the domain). The same
// in every language, as the domain reads: sandiuktherapy.co.il. Decided by Dima on 18.12.2026.
export const SITE_NAME = "Sandiuk Therapy";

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
