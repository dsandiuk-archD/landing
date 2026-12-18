import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/config";
import { languageAlternates, siteUrl } from "@/lib/site";

// One page in two languages; each address names the other as its alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  const site = siteUrl();
  if (!site) return [];
  const absolute = (path: string) => new URL(path, site).toString();
  const languages = Object.fromEntries(Object.entries(languageAlternates()).map(([locale, path]) => [locale, absolute(path)]));
  return LOCALES.map((locale) => ({ url: absolute(`/${locale}`), alternates: { languages } }));
}
