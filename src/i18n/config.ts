// The languages of the site. Every page lives under its language in the address — /he, /ru — so that an ad, a search
// result or a link brings a person straight to their language. Hebrew comes first: the clinic and the brand are Israeli.
export const LOCALES = ["he", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "he";

// Each language by its own name, as a person looks for it in a list: never translated.
export const LOCALE_NAMES: Record<Locale, string> = { he: "עברית", ru: "Русский" };

// How a link preview names the language of the page (Open Graph wants language_TERRITORY).
export const OG_LOCALE: Record<Locale, string> = { he: "he_IL", ru: "ru_RU" };

// A language of the site from any value — an address segment, a parameter — or null.
export function asLocale(value: unknown): Locale | null {
  return LOCALES.find((locale) => locale === value) ?? null;
}

const RTL = new Set(["he", "ar"]);

export function directionOf(locale: string): "ltr" | "rtl" {
  return RTL.has(locale) ? "rtl" : "ltr";
}

// The language the switch in the header leads to.
export function otherLocale(locale: Locale): Locale {
  return locale === "he" ? "ru" : "he";
}
