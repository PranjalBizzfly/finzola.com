"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Moon, Search, Sun, X, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { MEGA_MENUS, MegaMenuGroup, activeMenuFor, pageName } from "@/data/nav";
import { MobileMenu } from "./MobileMenu";
import { FinzolaLogo } from "./FinzolaLogo";
import { useTheme } from "./ThemeProvider";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const current = activeMenuFor(pathname);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent("finzola:open-search"));
  };

  const activeGroup: MegaMenuGroup | undefined = MEGA_MENUS.find(
    (g) => g.id === activeMenu
  );

  const activeNavClass =
    "relative text-[var(--brand)] bg-[var(--brand-soft)] font-bold after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-5 after:rounded-full after:bg-[var(--brand)]";
  const idleNavClass =
    "text-[var(--ink-soft)] hover:text-[var(--brand)] hover:bg-[var(--brand-soft)]/50";

  return (
    <>
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="container-x nav-inner flex items-center justify-between gap-2 xl:gap-3">
        <Link
          href="/"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-lg"
          aria-label="Finzola Home"
        >
          <FinzolaLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1" aria-label="Main navigation">
          <Link
            href="/"
            data-current={current === "home" || undefined}
            aria-current={current === "home" ? "page" : undefined}
            className={`px-2 2xl:px-3 py-1.5 rounded-xl text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              current === "home" ? activeNavClass : idleNavClass
            }`}
          >
            Home
          </Link>
          {MEGA_MENUS.map((group) => {
            const isOpen = activeMenu === group.id;
            const isCurrent = current === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => setActiveMenu(group.id)}
                onFocus={() => setActiveMenu(group.id)}
                onClick={() => setActiveMenu(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                data-current={isCurrent || undefined}
                className={`px-1.5 2xl:px-2.5 py-1.5 rounded-xl text-[13px] 2xl:text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  isOpen || isCurrent ? activeNavClass : idleNavClass
                }`}
              >
                {group.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-75 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}
          <Link
            href="/pricing"
            data-current={current === "pricing" || undefined}
            aria-current={current === "pricing" ? "page" : undefined}
            className={`px-2 2xl:px-3 py-1.5 rounded-xl text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              current === "pricing" ? activeNavClass : idleNavClass
            }`}
          >
            {pageName("/pricing")}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 2xl:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-9 w-9 xl:h-auto xl:w-auto items-center justify-center gap-1.5 xl:px-3 xl:py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink-soft)] hover:border-[var(--brand)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            aria-label="Search pages"
            title="Search pages (/)"
          >
            <Search className="h-3.5 w-3.5 text-[var(--ink-mute)]" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden xl:inline-grid place-items-center h-5 min-w-5 px-1 text-[10px] font-bold rounded-md bg-[var(--bg-alt)] border border-[var(--line)] text-[var(--ink-mute)]">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] grid place-items-center text-[var(--ink-soft)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors cursor-pointer"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/contact"
            data-current={current === "contact" || undefined}
            aria-current={current === "contact" ? "page" : undefined}
            className={`hidden xl:inline-flex items-center px-2 py-1.5 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-colors ${
              current === "contact" ? activeNavClass : idleNavClass
            }`}
          >
            {pageName("/contact")}
          </Link>

          <a
            href="https://finzola.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center whitespace-nowrap shrink-0 px-3 2xl:px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[13px] font-bold text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
          >
            Sign In
          </a>

          <Link
            href="/register-organization"
            className="hidden md:inline-flex items-center gap-1.5 2xl:gap-2 whitespace-nowrap shrink-0 rounded-full pl-3 2xl:pl-4 pr-1.5 py-1.5 text-[13px] font-bold text-[var(--on-brand)] bg-gradient-to-r from-[var(--brand)] to-[var(--brand-strong)] shadow-[0_8px_20px_-6px_color-mix(in_srgb,var(--brand)_65%,transparent)] hover:brightness-110 transition-all"
          >
            <span>Register Organization</span>
            <span className="h-6 w-6 rounded-full bg-white/20 grid place-items-center shrink-0">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] grid place-items-center text-[var(--ink)] cursor-pointer shrink-0"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {activeGroup && (
        <div className="hidden xl:block absolute left-0 right-0 top-full pt-2 px-4 z-50">
          <div className="mx-auto max-w-[1240px] rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lg)] p-6">
            <div
              className={`grid gap-6 ${
                ["grid-cols-1", "grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4"][activeGroup.columns.length] ?? "grid-cols-4"
              }`}
            >
              {activeGroup.columns.map((col) => (
                <div key={col.heading} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-mute)]">
                      {col.heading}
                    </span>
                    <Link
                      href={col.hubHref}
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-bold text-[var(--brand)] hover:underline"
                    >
                      {col.hubLabel} →
                    </Link>
                  </div>
                  <ul className="space-y-1">
                    {col.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="block px-2.5 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-soft)] hover:text-[var(--brand)] hover:bg-[var(--brand-soft)] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </header>
    <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

