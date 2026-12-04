"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Reveals main headings as they scroll into view. Headings stay visible without
// JavaScript: the hidden start state only applies once html has .hm-ready.
const SELECTOR = "main h1, main h2, main .display-1, main .display-2, main .sec-title";

export function HeadingMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("hm-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("hm-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 }
    );

    const seen = new Set<Element>();
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add("hm");
      // already on screen at load: reveal right away
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) requestAnimationFrame(() => el.classList.add("hm-in"));
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
