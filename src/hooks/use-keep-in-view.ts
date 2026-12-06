"use client";

import { useEffect, type RefObject } from "react";

/** Scrolls the page just enough so a freshly opened dropdown isn't cut off below the fold. */
export function useKeepInView(ref: RefObject<HTMLElement | null>, trigger: unknown) {
  useEffect(() => {
    const id = window.setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const overflow = el.getBoundingClientRect().bottom + 24 - window.innerHeight;
      if (overflow > 0) window.scrollBy({ top: overflow, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 60);
    return () => window.clearTimeout(id);
  }, [ref, trigger]);
}
