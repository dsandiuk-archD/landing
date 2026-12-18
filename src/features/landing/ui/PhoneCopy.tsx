"use client";

import { useRef } from "react";
import { cn } from "@/lib/ui/cn";
import { useCopyText, type CopyState } from "../hooks/useCopyText";
import { FOCUS, HOVER_FADE } from "../lib/styles";

type Props = { display: string; href: string; labels: Record<CopyState, string> };

// The clinic's number, large, with a button that copies it: on a computer a tel: link often leads nowhere.
export function PhoneCopy({ display, href, labels }: Props) {
  const number = useRef<HTMLAnchorElement>(null);
  const { state, copy } = useCopyText(display, number);
  return (
    <div className="grid justify-items-start gap-2.5">
      <a
        ref={number}
        href={href}
        className={cn("phone-number text-[length:clamp(1.9rem,4.6vw,3rem)] leading-[1.1] font-extrabold tracking-[0.1em] text-lime no-underline", FOCUS)}
      >
        {display}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-live="polite"
        className={cn("cursor-pointer rounded-full border border-line-dark px-3.5 py-1.5 text-[0.85rem] font-medium hover:border-lime hover:text-lime", HOVER_FADE, FOCUS)}
      >
        {labels[state]}
      </button>
    </div>
  );
}
