import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { asLocale, DEFAULT_LOCALE } from "./config";
import { loadMessages } from "./messages";

// The language of a request on the server: the one a caller names, or else the [locale] of the address. Code
// outside [locale] has none and gets the default; an unknown one is not a page at all.
export default getRequestConfig(async ({ locale }) => {
  const known = asLocale(locale ?? (await rootParams.locale()) ?? DEFAULT_LOCALE);
  if (!known) notFound();
  return { locale: known, messages: await loadMessages(known), timeZone: "Asia/Jerusalem" };
});
