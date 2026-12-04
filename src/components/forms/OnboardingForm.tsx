"use client";

import React, { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Globe, Lock, Mail, User, Wallet } from "lucide-react";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { ADMIN_RULES, COUNTRY_CURRENCY, ORG_RULES, PASSWORD_RULES } from "@/lib/validation";
import { Field, inputClass, useFormFields } from "./Field";
import { PhoneField } from "./PhoneField";
import { salesforgeTracking } from "@/lib/salesforge/tracking";

const RULES = { ...ORG_RULES, ...ADMIN_RULES, ...PASSWORD_RULES };
const iconClass = "h-4 w-4 text-[var(--ink-mute)] absolute left-3.5 top-[1.3rem] -translate-y-1/2 pointer-events-none";
const withIcon = `${inputClass} pl-10`;

export function OnboardingForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const form = useFormFields(RULES, {
    orgName: "",
    country: "India",
    currency: COUNTRY_CURRENCY.India,
    adminName: "",
    adminEmail: "",
    phoneCountry: DEFAULT_COUNTRY,
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const { orgName, country, currency, adminName, adminEmail } = form.values;
  const [error, setError] = useState("");
  const [validatedReady, setValidatedReady] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const element = e.currentTarget;
    setError("");
    if (step === 1) {
      if (form.check(Object.keys(ORG_RULES), element)) setStep(2);
      return;
    }
    if (!form.check(Object.keys({ ...ADMIN_RULES, ...PASSWORD_RULES }), element)) return;
    // passwords stay in the browser
    const lead: Record<string, string> = { ...form.values, password: "", confirmPassword: "" };
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, tracking: salesforgeTracking() }),
      });
      const result = await response.json();
      if (result.ok) setValidatedReady(true);
      else {
        form.setServerErrors(result.errors);
        if (Object.keys(result.errors).some((k) => k in ORG_RULES)) setStep(1);
        setError("Please check the highlighted fields.");
      }
    } catch {
      setError("We could not check your details. Please try again.");
    }
  };

  if (validatedReady) {
    return (
      <div className="rounded-3xl border border-[var(--brand)]/30 bg-[var(--surface)] p-8 shadow-[var(--shadow-lg)] space-y-5">
        <div className="ic-tile">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-2xl font-extrabold text-[var(--ink)]">
          Registration Details Validated
        </h3>
        <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
          Your organization profile for <strong>{orgName}</strong> ({country}, {currency}) and
          primary admin <strong>{adminName}</strong> ({adminEmail}) are ready. Live organization
          requests are processed through the Finzola application portal and reviewed by the Super
          Admin before activation.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="https://finzola.com/register"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Complete On Finzola Portal
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setValidatedReady(false);
              setStep(1);
            }}
            className="btn-outline cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] min-w-0 p-5 md:p-8 shadow-[var(--shadow)] space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
        <div>
          <h3 className="text-lg font-extrabold text-[var(--ink)]">
            {step === 1 ? "Organization Details" : "Admin Account Setup"}
          </h3>
          <p className="text-xs text-[var(--ink-mute)]">
            Mirrors the verified Finzola 2-step onboarding workflow
          </p>
        </div>
        <span className="chip-sm">Step {step} Of 2</span>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-700 dark:text-rose-400">
          {error}
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <React.Fragment key="org">
            <Field name="orgName" label="Organization Name" error={form.errorFor("orgName")}>
              <div className="relative">
                <Building2 className={iconClass} />
                <input {...form.bind("orgName")} placeholder="Northline Logistics Pvt Ltd" autoComplete="organization" className={withIcon} />
              </div>
            </Field>

            <Field name="country" label="Country" error={form.errorFor("country")}>
              <div className="relative">
                <Globe className={iconClass} />
                <select
                  {...form.bind("country")}
                  onChange={(e) => {
                    form.set("country", e.target.value);
                    form.set("currency", COUNTRY_CURRENCY[e.target.value]);
                  }}
                  className={withIcon}
                >
                  {Object.keys(COUNTRY_CURRENCY).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </Field>

            <Field name="currency" label="Base Currency" error={form.errorFor("currency")}>
              <div className="relative">
                <Wallet className={iconClass} />
                <select {...form.bind("currency")} className={withIcon}>
                  {Object.values(COUNTRY_CURRENCY).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </Field>

            <button type="submit" className="btn-primary w-full cursor-pointer mt-2">
              Continue To Admin Setup
              <ArrowRight className="h-4 w-4" />
            </button>
          </React.Fragment>
        ) : (
          <React.Fragment key="admin">
            <Field name="adminName" label="Admin Full Name" error={form.errorFor("adminName")}>
              <div className="relative">
                <User className={iconClass} />
                <input {...form.bind("adminName")} placeholder="Full name" autoComplete="name" className={withIcon} />
              </div>
            </Field>

            <Field name="adminEmail" label="Admin Email" error={form.errorFor("adminEmail")}>
              <div className="relative">
                <Mail className={iconClass} />
                <input {...form.bind("adminEmail")} type="email" placeholder="admin@company.com" autoComplete="email" className={withIcon} />
              </div>
            </Field>

            <PhoneField form={form} />

            <div className="grid sm:grid-cols-2 gap-3">
            <Field name="password" label="Password" error={form.errorFor("password")}>
              <div className="relative">
                <Lock className={iconClass} />
                <input {...form.bind("password")} type="password" autoComplete="new-password" className={withIcon} />
              </div>
            </Field>
            <Field name="confirmPassword" label="Confirm Password" error={form.errorFor("confirmPassword")}>
              <div className="relative">
                <Lock className={iconClass} />
                <input {...form.bind("confirmPassword")} type="password" autoComplete="new-password" className={withIcon} />
              </div>
            </Field>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 cursor-pointer">
                Back
              </button>
              <button type="submit" className="btn-primary flex-1 cursor-pointer">
                Validate &amp; Proceed
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </React.Fragment>
        )}
      </form>
    </div>
  );
}
