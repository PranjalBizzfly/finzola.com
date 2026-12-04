"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Site-wide 3D: every card tilts toward the mouse, and every section and footer
// column turns up into place as it scrolls into view. One listener covers all pages.
const TILT =
  ".bento, .step-card, .stat-cell, .tbl-card, .cta-panel, .mk-card, .ic-tile, main a.rounded-2xl, main div.rounded-2xl, main form.rounded-3xl, main div.rounded-3xl, footer .rounded-xl";
const RISE = "main > section, main > div, footer .break-inside-avoid, footer .space-y-3, footer .space-y-6 > *";
const MAX = 7;

export function Depth3D() {
  const pathname = usePathname();

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;
    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
      el.classList.remove("is-tilting");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(TILT) ?? null;
      if (current && current !== el) reset(current);
      current = el;
      if (!el || el.closest(".stage-3d")) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        // big blocks move less so text stays easy to read
        const scale = Math.min(1, 420 / Math.max(r.width, r.height));
        el.style.setProperty("--ry", `${((px - 0.5) * MAX * 2 * scale).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - py) * MAX * 2 * scale).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${Math.round(px * 100)}%`);
        el.style.setProperty("--gy", `${Math.round(py * 100)}%`);
        el.classList.add("is-tilting");
      });
    };
    const onLeave = () => current && reset(current);
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-risen");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll<HTMLElement>(RISE).forEach((el, i) => {
      if (el.classList.contains("rise-3d")) return;
      // anything already on screen stays put; only what is below rises in
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add("rise-3d");
      el.style.setProperty("--rise-delay", `${(i % 4) * 70}ms`);
      observer.observe(el);
    });

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (current) reset(current);
      document.querySelectorAll(".rise-3d:not(.is-risen)").forEach((el) => el.classList.add("is-risen"));
    };
  }, [pathname]);

  return null;
}
