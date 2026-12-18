import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Links that keep the language of the address: `href="/"` goes to /he or /ru. Pages use these, never next/link.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
