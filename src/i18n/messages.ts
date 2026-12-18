import type { Locale } from "./config";
import type he from "../../messages/he.json";

// The texts of each language, loaded only when that language is asked for. he.json is the reference: every other
// file has exactly its keys (src/i18n/__tests__/messages.test.ts).
export type Messages = typeof he;

const CATALOGUES: Record<Locale, () => Promise<Messages>> = {
  he: () => import("../../messages/he.json").then((module) => module.default),
  ru: () => import("../../messages/ru.json").then((module) => module.default),
};

export function loadMessages(locale: Locale): Promise<Messages> {
  return CATALOGUES[locale]();
}
