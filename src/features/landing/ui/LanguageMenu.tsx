"use client";

import { useCallback, useRef, useState } from "react";
import { LuGlobe } from "react-icons/lu";
import { cn } from "@/lib/ui/cn";
import { useDismiss } from "../hooks/useDismiss";
import type { LanguageOption } from "../lib/languages";
import { FOCUS, HOVER_FADE } from "../lib/styles";

type Props = { label: string; options: LanguageOption[]; className?: string };

// A globe in a rounded square; a press opens a small window with the languages' codes, the current one in lime. A language
// opens as a new page, each being its own address. Closes on a press outside and on Escape.
export function LanguageMenu({ label, options, className }: Props) {
  const [open, setOpen] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(area, open, close);

  return (
    <div ref={area} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "grid size-12 cursor-pointer place-items-center rounded-xl border border-line-dark bg-ink/70 text-cream backdrop-blur-sm hover:border-lime hover:text-lime",
          HOVER_FADE,
          open && "border-lime text-lime",
          FOCUS,
        )}
      >
        <LuGlobe aria-hidden size={25} />
      </button>
      <div
        hidden={!open}
        className="absolute end-0 top-full z-50 mt-2 origin-top rounded-xl border border-lime bg-ink p-1.5 shadow-[0_12px_32px_rgb(0_0_0/0.35)] starting:scale-95 starting:opacity-0 transition-[opacity,scale] duration-150 ease-(--ease-out) motion-reduce:transition-none"
      >
        <ul className="grid gap-0.5">
          {options.map((option) => (
            <li key={option.locale}>
              <a
                href={option.href}
                hrefLang={option.locale}
                lang={option.locale}
                aria-current={option.current ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-1.5 py-2.5 text-center font-ru text-[0.9rem] leading-none font-bold tracking-[0.08em] text-cream no-underline hover:bg-moss",
                  option.current && "text-lime border-lime",
                  HOVER_FADE,
                  FOCUS,
                )}
              >
                {option.code}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
