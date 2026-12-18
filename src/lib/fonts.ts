import { Heebo, Onest } from "next/font/google";
import type { Locale } from "@/i18n/config";

// Heebo for Hebrew (it has no Cyrillic), Onest for Russian. Both are served from the site itself by next/font.
// The brand face, Birzia, replaces Heebo once its files are licensed (next/font/local).
export const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["200", "300", "400", "500", "700", "800"],
});

export const onest = Onest({
  variable: "--font-onest",
  subsets: ["cyrillic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800"],
});

// The text face of each language: Tailwind's font-he and font-ru (src/app/globals.css).
export const TEXT_FONT: Record<Locale, string> = { he: "font-he", ru: "font-ru" };
