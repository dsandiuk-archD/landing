"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/ui/cn";
import { usePastElement } from "../hooks/usePastElement";

// The bar's place and its coming in: hidden below the screen while the first screen (#hero) is in view, which has its
// own buttons; it slides up from below the edge once the first screen is passed (700 ms, easing out; slow on purpose, decided by Dima on
// 18.12.2026) and slides back
// down on the way up. With reduced motion it fades instead of moving. Out of reach of the
// keyboard and screen readers while hidden.
export function CallBarShell({ children }: { children: ReactNode }) {
  const shown = usePastElement("hero");
  return (
    <div
      inert={!shown}
      aria-hidden={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 grid border-t border-line-dark bg-ink/94 pt-2.5 pr-[max(12px,env(safe-area-inset-right,0px))] pb-[calc(0.6rem+env(safe-area-inset-bottom,0px))] pl-[max(12px,env(safe-area-inset-left,0px))] backdrop-blur-sm min-[701px]:hidden",
        "transition-[translate] duration-700 ease-(--ease-out) motion-reduce:transition-opacity",
        shown ? "translate-y-0 opacity-100" : "translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0",
      )}
    >
      {children}
    </div>
  );
}
