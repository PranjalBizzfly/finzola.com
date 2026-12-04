"use client";

import React, { useState } from "react";
import { Errors, Values, validate } from "@/lib/validation";

export const inputClass =
  "w-full min-w-0 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-[var(--brand)] aria-[invalid=true]:border-rose-500";

// Errors show once a field holds something wrong, is left empty, or the form is submitted.
export function useFormFields(rules: Parameters<typeof validate>[0], initial: Values) {
  const [values, setValues] = useState<Values>(initial);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [serverErrors, setServerErrors] = useState<Errors>({});
  const errors = validate(rules, values);

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setServerErrors({});
  };
  const errorFor = (name: string) =>
    serverErrors[name] || (touched[name] || values[name] ? errors[name] : undefined);
  const blur = (name: string) => setTouched((t) => ({ ...t, [name]: true }));

  // Shows every error and focuses the first bad field. Returns true when all is well.
  const check = (names: string[], form: HTMLFormElement) => {
    setTouched((t) => ({ ...t, ...Object.fromEntries(names.map((n) => [n, true])) }));
    const first = names.find((n) => errors[n]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const bind = (name: string) => ({
    name,
    id: name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      set(name, e.target.value),
    onBlur: () => blur(name),
    "aria-invalid": Boolean(errorFor(name)),
    "aria-describedby": errorFor(name) ? `${name}-error` : undefined,
  });

  return { values, set, blur, bind, errorFor, check, setServerErrors };
}

export function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5 min-w-0">
      <label htmlFor={name} className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs font-semibold text-rose-700 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}
