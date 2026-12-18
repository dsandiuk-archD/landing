import type { Metadata, Viewport } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { directionOf, LOCALES, OG_LOCALE, type Locale } from "@/i18n/config";
import { heebo, onest, TEXT_FONT } from "@/lib/fonts";
import { languageAlternates, siteUrl } from "@/lib/site";
import { cn } from "@/lib/ui/cn";
import "../globals.css";

// The root of every page: the language comes from the address (/he, /ru), and with it the direction of the text and
// the face. Each language is prerendered.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: siteUrl() ?? undefined,
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    openGraph: { type: "website", locale: OG_LOCALE[locale], title: t("title"), description: t("description"), url: `/${locale}` },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1B1A1A",
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = (await getLocale()) as Locale;
  return (
    <html lang={locale} dir={directionOf(locale)} className={cn(heebo.variable, onest.variable, TEXT_FONT[locale])}>
      <body className="bg-cream text-[1.0625rem] leading-[1.65] text-ink">{children}</body>
    </html>
  );
}
