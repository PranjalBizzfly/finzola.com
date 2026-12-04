"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

// Floating up and down buttons for long pages.
export function ScrollToggle() {
  const [edge, setEdge] = useState({ top: true, bottom: false });

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setEdge({ top: window.scrollY < 40, bottom: window.scrollY > max - 40 });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  const button =
    "h-10 w-10 grid place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--brand)] shadow-[var(--shadow-lg)] hover:border-[var(--brand)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer disabled:opacity-35 disabled:cursor-default disabled:hover:translate-y-0";

  return (
    <div className="fixed bottom-4 right-3 z-[70] flex flex-col gap-2">
      <button
        type="button"
        className={button}
        disabled={edge.top}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={button}
        disabled={edge.bottom}
        aria-label="Scroll to bottom"
        onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })}
      >
        <ArrowDown className="h-4 w-4" />
      </button>
    </div>
  );
}
