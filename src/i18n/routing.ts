import { defineRouting } from "next-intl/routing";
import { DEFAULT_LOCALE, LOCALES } from "./config";

// The language is always in the address: /he and /ru. An address without one (the bare domain, an old link) is sent
// on by src/proxy.ts to the language the browser asks for, Hebrew when the site does not have it.
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
});
