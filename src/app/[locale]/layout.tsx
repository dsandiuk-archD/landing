import type { Metadata, Viewport } from "next";
import type { StaticImageData } from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { directionOf, LOCALES, OG_LOCALE, type Locale } from "@/i18n/config";
import { heebo, onest, TEXT_FONT } from "@/lib/fonts";
import { languageAlternates, SITE_NAME, siteUrl } from "@/lib/site";
import { cn } from "@/lib/ui/cn";
import "../globals.css";
import pictureHe from "../../../assets/og/og-he.png";
import pictureRu from "../../../assets/og/og-ru.png";

// The root of every page: the language comes from the address (/he, /ru), and with it the direction of the text and
// the face. Each language is prerendered.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// What a link to the site shows in WhatsApp, Telegram and the rest: the mark on dark green with one line in lime,
// in the language of the address (assets/og, drawn by `npm run og`). An imported picture gets an address with a hash of
// its contents, so a new picture is a new address and messengers do not show a cached old one.
const PICTURE: Record<Locale, StaticImageData> = { he: pictureHe, ru: pictureRu };

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  const og = await getTranslations("og");
  const picture = PICTURE[locale];
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: siteUrl() ?? undefined,
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    applicationName: SITE_NAME,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      images: [{ url: picture.src, width: picture.width, height: picture.height, alt: og("alt") }],
    },
    twitter: { card: "summary_large_image" },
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
