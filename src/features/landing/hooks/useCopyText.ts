"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type CopyState = "idle" | "copied" | "failed";

// Copies a text to the clipboard. Where the browser refuses, the text in `target` is selected instead, so the person
// can copy it by hand. The state returns to idle after a moment.
export function useCopyText(text: string, target: RefObject<HTMLElement | null>, resetMs = 2000) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function settle(next: CopyState) {
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), resetMs);
  }

  function selectTarget() {
    const node = target.current;
    const selection = window.getSelection();
    if (!node || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function copy() {
    const fail = () => {
      selectTarget();
      settle("failed");
    };
    try {
      navigator.clipboard.writeText(text).then(() => settle("copied"), fail);
    } catch {
      fail();
    }
  }

  return { state, copy };
}
