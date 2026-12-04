"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Country, findCountry, searchCountries } from "@/lib/countries";
import { Field, inputClass, useFormFields } from "./Field";

export function PhoneField({ form }: { form: ReturnType<typeof useFormFields> }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const selected = findCountry(form.values.phoneCountry)!;
  const matches = searchCountries(query);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const choose = (country: Country) => {
    form.set("phoneCountry", country.iso);
    close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => Math.min(matches.length - 1, Math.max(0, i + step)));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (matches[active]) choose(matches[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <Field name="phone" label="Phone Number" error={form.errorFor("phone")}>
      <div ref={root} className="relative flex gap-2">
        <button
          ref={toggle}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${selected.name} +${selected.dial}`}
          onClick={() => {
            setQuery("");
            setActive(0);
            setOpen(!open);
          }}
          className="shrink-0 max-w-[10.5rem] sm:max-w-[13rem] inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2.5 sm:px-3 text-sm font-semibold cursor-pointer"
        >
          <span aria-hidden="true">{selected.flag}</span>
          <span className="truncate">{selected.name}</span>
          <span className="shrink-0">+{selected.dial}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
        </button>
        <input
          {...form.bind("phone")}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Digits only"
          onChange={(e) => form.set("phone", e.target.value.replace(/\D/g, "").slice(0, 15))}
          className={inputClass}
        />

        {open && (
          <div className="absolute left-0 top-full z-30 mt-1 w-full max-w-sm rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lg)] p-2">
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="country-list"
              aria-activedescendant={matches[active] ? `country-${matches[active].iso}` : undefined}
              aria-label="Search country or code"
              placeholder="Search country or code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              className={inputClass}
            />
            <ul ref={list} id="country-list" role="listbox" className="mt-1 max-h-56 overflow-y-auto">
              {matches.map((c, i) => (
                <li
                  key={c.iso}
                  id={`country-${c.iso}`}
                  role="option"
                  aria-selected={c.iso === selected.iso}
                  onClick={() => choose(c)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm cursor-pointer ${i === active ? "bg-[var(--brand-soft)]" : ""}`}
                >
                  <span aria-hidden="true">{c.flag}</span>
                  <span className="min-w-0 flex-1">{c.name}</span>
                  <span className="text-[var(--ink-mute)]">+{c.dial}</span>
                </li>
              ))}
            </ul>
            {matches.length === 0 && <p className="px-2.5 py-2 text-sm text-[var(--ink-mute)]">No country found.</p>}
          </div>
        )}
      </div>
    </Field>
  );
}
