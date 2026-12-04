"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Reveals main headings as they scroll into view. Headings stay visible without
// JavaScript: the hidden start state only applies once html has .hm-ready.
// Safety nets so a heading can never stay hidden: any heading at or above the bottom
// of the viewport is revealed on scroll/resize, headings rendered later are picked up,
// and a periodic sweep catches anything the observer missed.
const SELECTOR = "main h1, main h2, main .display-1, main .display-2, main .sec-title";

export function HeadingMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("hm-ready");

    const pending = new Set<Element>();
    const reveal = (el: Element) => {
      el.classList.add("hm-in");
      pending.delete(el);
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target)),
      { rootMargin: "0px 0px -5% 0px", threshold: 0 }
    );

    // Reveal anything that is in view or already scrolled past.
    const sweep = () => {
      const limit = window.innerHeight;
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) reveal(el);
      });
    };

    const track = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.classList.contains("hm") || el.parentElement?.closest(".hm")) return;
        el.classList.add("hm");
        pending.add(el);
        io.observe(el);
      });
      requestAnimationFrame(sweep);
    };

    track();
    let scheduled = 0;
    const onScroll = () => {
      if (scheduled) return;
      scheduled = requestAnimationFrame(() => {
        scheduled = 0;
        sweep();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const mo = new MutationObserver(track);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    const failsafe = window.setInterval(sweep, 1500);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearInterval(failsafe);
      cancelAnimationFrame(scheduled);
      pending.forEach((el) => el.classList.add("hm-in"));
    };
  }, [pathname]);

  return null;
}
