import React from "react";

interface FinzolaLogoProps {
  variant?: "auto" | "dark-bg";
  size?: "sm" | "md" | "lg";
}

export function FinzolaLogo({ variant = "auto", size = "md" }: FinzolaLogoProps) {
  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Official Finzola Emblem */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Finzola%20Favicon.png"
        alt="Finzola emblem"
        className={`${iconSizes[size]} object-contain shrink-0`}
      />
      <span
        className={`${textSizes[size]} font-extrabold tracking-tight font-[family-name:var(--font-display)] ${
          variant === "dark-bg" ? "text-white" : "text-[var(--ink)]"
        }`}
      >
        F
        <span className="relative inline-block">
          <span aria-hidden="true">ı</span>
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-[0.06em] h-[0.22em] w-[0.22em] rounded-full bg-[#0A82FA]"
          />
          <span className="sr-only">i</span>
        </span>
        nzola
      </span>
    </span>
  );
}

