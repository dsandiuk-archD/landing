"use client";

import { useEffect, useState } from "react";

// Whether the page has been scrolled past the element with this id: it is out of view, above the top of the screen.
// False until then, and false where the element is missing.
export function usePastElement(id: string): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [id]);

  return past;
}
