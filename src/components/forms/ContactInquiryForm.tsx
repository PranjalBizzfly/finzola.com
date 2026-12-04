"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DEFAULT_COUNTRY, findCountry } from "@/lib/countries";
import { COMPANY_COUNTS, CONTACT_RULES, TOPICS } from "@/lib/validation";
import { Field, inputClass, useFormFields } from "./Field";
import { PhoneField } from "./PhoneField";
import { salesforgeTracking } from "@/lib/salesforge/tracking";

export function ContactInquiryForm({ defaultTopic = TOPICS[0] }: { defaultTopic?: string }) {
  const form = useFormFields(CONTACT_RULES, {
    name: "",
    email: "",
    phoneCountry: DEFAULT_COUNTRY,
    phone: "",
    topic: defaultTopic,
    companies: COMPANY_COUNTS[1],
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.check(Object.keys(CONTACT_RULES), e.currentTarget)) return;
    setSending(true);
    setFailed("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form.values, tracking: salesforgeTracking() }),
      });
      const result = await response.json();
      if (result.ok) setPrepared(true);
      else {
        form.setServerErrors(result.errors);
        setFailed("Please check the highlighted fields.");
      }
    } catch {
      setFailed("We could not check your details. Please try again.");
    }
    setSending(false);
  };

  if (prepared) {
    const { name, email, phone, phoneCountry, topic, companies, message } = form.values;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: +${findCountry(phoneCountry)!.dial} ${phone}\nEntities: ${companies}\n\n${message.trim()}`;
    return (
      <div role="status" className="rounded-3xl border border-[var(--brand)]/30 bg-[var(--surface)] p-7 space-y-4 shadow-[var(--shadow)]">
        <div className="ic-tile">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-extrabold text-[var(--ink)]">Inquiry Prepared</h3>
        <p className="text-sm text-[var(--ink-mute)] leading-relaxed">
          Thank you, <strong>{name.trim()}</strong>. Your details have been checked but not sent yet.
          Send them with your email app, or register on the Finzola portal.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:noreply@finzola.com?subject=${encodeURIComponent(`[Finzola Inquiry] ${topic} | ${companies}`)}&body=${encodeURIComponent(body)}`}
            className="btn-primary text-sm"
          >
            Open In Email App
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="https://finzola.com/register" target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
            Register On The Portal
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="min-w-0 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 md:p-8 shadow-[var(--shadow)] space-y-4"
    >
      <h2 className="text-lg font-extrabold text-[var(--ink)]">Send An Inquiry</h2>
      {failed && (
        <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-400">
          {failed}
        </p>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="name" label="Your Name" error={form.errorFor("name")}>
          <input {...form.bind("name")} autoComplete="name" placeholder="Full name" className={inputClass} />
        </Field>
        <Field name="email" label="Work Email" error={form.errorFor("email")}>
          <input {...form.bind("email")} type="email" autoComplete="email" placeholder="name@company.com" className={inputClass} />
        </Field>
      </div>
      <PhoneField form={form} />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="topic" label="Topic" error={form.errorFor("topic")}>
          <select {...form.bind("topic")} className={inputClass}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field name="companies" label="Companies Operated" error={form.errorFor("companies")}>
          <select {...form.bind("companies")} className={inputClass}>
            {COMPANY_COUNTS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field name="message" label="Workflow Requirements" error={form.errorFor("message")}>
        <textarea
          {...form.bind("message")}
          rows={4}
          placeholder="Tell us about your companies, regions or API documentation needs."
          className={inputClass}
        />
      </Field>
      <button type="submit" disabled={sending} className="btn-primary cursor-pointer disabled:opacity-60">
        Prepare Inquiry
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
