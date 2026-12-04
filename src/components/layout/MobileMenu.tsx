"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { MEGA_MENUS, activeMenuFor, pageName } from "@/data/nav";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [group, setGroup] = useState<string | null>("platform");
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeHandler = useRef(onClose);

  useEffect(() => {
    closeHandler.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeHandler.current();
    // the drawer is hidden on wide screens, so close it rather than leave scroll locked
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && closeHandler.current();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    closeRef.current?.focus();
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  if (!open) return null;

  const current = activeMenuFor(pathname);
  const link = (href: string) => (
    <Link
      key={href}
      href={href}
      onClick={onClose}
      aria-current={pathname === href ? "page" : undefined}
      className="block px-2 py-1.5 rounded-md text-sm text-[var(--ink-soft)] hover:bg-[var(--brand-soft)] aria-[current=page]:text-[var(--brand)] aria-[current=page]:font-bold"
    >
      {pageName(href)}
    </Link>
  );

  return (
    <div className="xl:hidden fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-[#071324]/60" onClick={onClose} aria-hidden="true" />
      <div className="absolute top-0 right-0 max-h-full rounded-bl-2xl w-[84%] max-w-[360px] overflow-y-auto overscroll-contain bg-[var(--surface)] border-l border-[var(--line)] shadow-[var(--shadow-lg)] border-b p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-extrabold text-[var(--ink)]">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="h-9 w-9 rounded-full border border-[var(--line)] grid place-items-center cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Link
          href="/"
          onClick={onClose}
          className={`block border border-[var(--line)] rounded-xl px-4 py-2.5 text-sm font-bold bg-[var(--bg-alt)] ${
            current === "home" ? "text-[var(--brand)]" : "text-[var(--ink)]"
          }`}
        >
          Home
        </Link>

        {MEGA_MENUS.map((menu) => {
          const expanded = group === menu.id;
          return (
            <div key={menu.id} className="border border-[var(--line)] rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setGroup(expanded ? null : menu.id)}
                aria-expanded={expanded}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm font-bold bg-[var(--bg-alt)] cursor-pointer ${
                  current === menu.id ? "text-[var(--brand)]" : "text-[var(--ink)]"
                }`}
              >
                {menu.label}
                <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && (
                <div className="p-3 space-y-4">
                  {menu.columns.map((col) => {
                    const hrefs = col.items.map((i) => i.href);
                    return (
                      <div key={col.heading} className="space-y-1">
                        <span className="block px-2 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                          {col.heading}
                        </span>
                        {(hrefs.includes(col.hubHref) ? hrefs : [col.hubHref, ...hrefs]).map(link)}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <Link
          href="/pricing"
          onClick={onClose}
          className={`block border border-[var(--line)] rounded-xl px-4 py-2.5 text-sm font-bold bg-[var(--bg-alt)] ${
            current === "pricing" ? "text-[var(--brand)]" : "text-[var(--ink)]"
          }`}
        >
          {pageName("/pricing")}
        </Link>

        <div className="pt-1 grid gap-2">
          <Link href="/register-organization" onClick={onClose} className="btn-primary text-sm !py-2">
            Register Organization
          </Link>
          <a href="https://finzola.com/login" target="_blank" rel="noopener noreferrer" className="btn-outline text-sm !py-2">
            Sign In
          </a>
        </div>
      </div>
    </div>
  );
}
