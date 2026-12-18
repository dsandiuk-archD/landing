import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// An address without a language (the bare domain, /services) is sent on to one with it: the language the browser
// asks for, Hebrew when the site does not have it (src/i18n/routing.ts). Next's own files, the pictures and the
// files with a dot (robots.txt, icon.svg) are left alone.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
