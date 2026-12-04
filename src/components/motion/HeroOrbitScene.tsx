import React from "react";

export function HeroOrbitScene({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Concentric Rotating Orbital Telemetry Rings */}
      <div
        className={`absolute ${
          compact ? "-right-16 -top-16 w-[280px] h-[280px]" : "right-[6%] -top-24 w-[520px] h-[520px]"
        } opacity-45`}
      >
        <svg viewBox="0 0 400 400" className="w-full h-full animate-orbit-slow">
          <defs>
            <linearGradient id="finzola-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="url(#finzola-ring)"
            strokeWidth="1.2"
            strokeDasharray="8 10"
          />
          <circle cx="200" cy="25" r="4" fill="var(--brand)" />
          <circle cx="375" cy="200" r="3" fill="var(--accent)" />
        </svg>
      </div>

      <div
        className={`absolute ${
          compact ? "-left-12 -bottom-12 w-[220px] h-[220px]" : "right-[11%] top-6 w-[360px] h-[360px]"
        } opacity-35`}
      >
        <svg viewBox="0 0 300 300" className="w-full h-full animate-orbit-reverse">
          <circle
            cx="150"
            cy="150"
            r="128"
            fill="none"
            stroke="var(--brand)"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle cx="150" cy="22" r="3.5" fill="var(--accent)" />
        </svg>
      </div>

      {/* Soft Floating Gradient Orbs */}
      <div
        className="absolute -right-12 top-12 w-56 h-56 rounded-full blur-3xl animate-float-gentle"
        style={{ background: "color-mix(in srgb, var(--brand) 16%, transparent)" }}
      />
      <div
        className="absolute left-[10%] -bottom-12 w-48 h-48 rounded-full blur-3xl animate-float-slow"
        style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}
      />
    </div>
  );
}
