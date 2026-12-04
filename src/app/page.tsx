import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Mail,
  Calculator,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  KeyRound,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { HubExplorer } from "@/components/home/HubExplorer";
import { DashboardShowcase } from "@/components/home/DashboardShowcase";
import { Marquee } from "@/components/sections/Marquee";
import { SectionHead } from "@/components/sections/SectionHead";
import { StackedSteps } from "@/components/sections/StackedSteps";
import { IndexList } from "@/components/sections/IndexList";
import { InteractiveShowcase } from "@/components/home/InteractiveShowcase";
import { VisualMockup } from "@/components/pages/VisualMockups";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { CtaPanel } from "@/components/pages/CtaPanel";
import { CalculatorWorkspace } from "@/components/calculators/CalculatorWorkspace";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { TiltStage3D } from "@/components/motion/TiltStage3D";
import { CATEGORIES } from "@/data/categories";

export const metadata: Metadata = {
  title: "Finzola Expense Manager | Every Expense, Accounted For.",
  description:
    "Capture invoices, route approvals, pay vendors and report on spend, across every company you run, from one secure workspace.",
  alternates: { canonical: "https://finzola.com/" },
  openGraph: {
    title: "Finzola Expense Manager | Every Expense, Accounted For.",
    description:
      "Multi-company expense, petty cash, approval, India GST/TDS, UAE VAT/TRN, and payment management platform.",
    url: "https://finzola.com/",
  },
};

const HOME_FAQS = [
  {
    question: "How does Finzola handle organizations running multiple companies?",
    answer:
      "People who work across several companies sign in once. The workspace switcher lists every company and role they hold, switching screens, data, and server permissions instantaneously while keeping database rows isolated per company.",
  },
  {
    question: "How does AI invoice reading work for India and the UAE?",
    answer:
      "Text recognition plus AI extraction read Indian GST invoices and UAE VAT invoices, including scanned and rotated ones, filling vendor, invoice number, date, tax, and line items, and cross-checking the numeric total against the amount written in words.",
  },
  {
    question: "What are Finzola's two fund pools and how are they enforced?",
    answer:
      "Petty cash enforces a monthly limit for everyday spend with Super-Admin-reviewed top-up requests, while Vendor payments enforces a separate company limit. Approvals and payments exceeding available balance are blocked and re-checked by the database at payment time.",
  },
  {
    question: "Can expenses be auto-approved without bypassing controls?",
    answer:
      "Yes. Org Admins configure separate personal spend limits per person for vendor payments and petty cash. Within the spend limit and pool balance, expenses can auto-approve straight to Finance, while self-approval remains blocked on the server.",
  },
  {
    question: "How does Finzola connect with BI tools, accounting systems, or external apps?",
    answer:
      "Finzola offers a scoped Data Platform API (hashed Bearer keys across 7 scopes and selected companies) plus per-company External Expense Webhooks and role-formatted Excel exports.",
  },
];

export default function HomePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Finzola Expense Manager",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, PWA",
      url: "https://finzola.com",
      description:
        "Capture invoices, route approvals, pay vendors and report on spend across every company you run from one secure workspace.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Finzola",
      url: "https://finzola.com",
    },
  ];

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* 1. Hero */}
      <HomeHero />
      <Marquee
        items={[
          "India GST & TDS",
          "UAE VAT & TRN",
          "Petty Cash Limits",
          "Vendor Payment Pools",
          "AI Invoice Reading",
          "Duplicate Invoice Guard",
          "Payment Calendar",
          "Scoped API Keys",
          "Excel Exports",
          "One Login, Many Companies",
        ]}
      />

      {/* 2. Big numbers */}
      <section className="container-x pt-14 md:pt-20">
        <div className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 md:p-10 lg:divide-x divide-[var(--line)]">
          {[
            { num: "5", label: "Roles, each enforced on the server" },
            { num: "2", label: "Tax regions built in: India and the UAE" },
            { num: "1", label: "Login for every company you run" },
            { num: "15", label: "TDS sections tracked to challan" },
          ].map((s) => (
            <div key={s.label} className="lg:px-8 first:lg:pl-0">
              <p className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold tracking-tight leading-none tabular-nums text-[var(--ink)]">
                {s.num}
              </p>
              <p className="mt-3 max-w-[16rem] text-[var(--ink-mute)]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard showcase */}
      <section className="container-x sec space-y-12">
        <SectionHead
          label="Dashboard"
          title="See Every Company's Spend At A Glance."
          lead="Spend against budget, where the money goes, and the tax on every bill, in one view."
        />
        <DashboardShowcase />
      </section>

      {/* 3. Interactive Tabbed Capability Showcase */}
      <section className="container-x sec space-y-10">
        <RevealOnScroll className="space-y-10">
          <SectionHead
            index="01"
            label="Inside Finzola"
            title="One Workspace For Every Team"
            lead="Real invoices, separate fund pools and local tax rules. No spreadsheets to stitch together."
          />

          <InteractiveShowcase />
        </RevealOnScroll>
      </section>

      {/* 4. Asymmetric Bento Feature Grid */}
      <section className="container-x sec space-y-10">
        <RevealOnScroll className="space-y-10">
          <SectionHead index="02" label="Features" title="Everything You Need To Control Spend" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/capture" className="bento feature-split lg:col-span-2">
            <div className="p-8 flex flex-col gap-4">
              <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                Upload The Invoice. Finzola Does The Typing.
              </h3>
              <p className="text-[15px] text-[var(--ink-mute)] leading-relaxed">
                Reads India GST and UAE VAT invoices, even scanned or rotated ones. Checks the total
                against the amount in words and stops duplicates before approval.
              </p>
              <span className="mt-auto text-sm font-semibold text-[var(--ink)]">Invoice Capture →</span>
            </div>
            <div className="hidden md:flex items-center justify-center bg-[var(--bg-alt)] border-l border-[var(--line)] p-8" aria-hidden="true">
              <div className="w-full max-w-[15rem] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-lg)] space-y-2.5 text-xs">
                <p className="font-bold">Tax Invoice · NL/0418</p>
                {[["Vendor", "Northline Logistics"], ["GSTIN", "27AAB…1Z5"], ["Taxable", "₹ 1,00,000"], ["GST 18%", "₹ 18,000"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-dashed border-[var(--line)] pb-1.5">
                    <span className="text-[var(--ink-mute)]">{k}</span>
                    <span className="font-semibold tabular-nums">{v}</span>
                  </div>
                ))}
                <p className="flex items-center gap-1.5 font-semibold text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" /> Total matches words</p>
              </div>
            </div>
          </Link>

          <Link href="/payments" className="bento gap-3">
            <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
              Two Separate Fund Pools
            </h3>
            <p className="text-sm text-[var(--ink-mute)] leading-relaxed">
              Petty cash and vendor payments each have their own limit. The balance is checked
              again at the moment of payment.
            </p>
            <div className="my-4 space-y-4 rounded-xl border border-[var(--line)] bg-[var(--bg-alt)] p-4" aria-hidden="true">
              {[
                ["Petty Cash", "₹ 31,000 of ₹ 50,000", "62%", "bg-[var(--brand)]"],
                ["Vendor Payments", "₹ 8.4L of ₹ 12L", "70%", "bg-emerald-500"],
              ].map(([name, used, w, c]) => (
                <div key={name} className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="font-semibold text-[var(--ink)]">{name}</span><span className="tabular-nums text-[var(--ink-mute)]">{used}</span></div>
                  <div className="h-1.5 rounded-full bg-[var(--line)] overflow-hidden"><div className={`h-full rounded-full ${c}`} style={{ width: w }} /></div>
                </div>
              ))}
            </div>
            <span className="mt-auto pt-2 text-sm font-semibold text-[var(--ink)]">
              Payments →
            </span>
          </Link>

          <Link href="/notifications" className="bento gap-3">
            <span className="feat-icon"><Mail className="h-5 w-5" /></span>
            <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
              One Email, Not Twenty
            </h3>
            <p className="text-sm text-[var(--ink-mute)] leading-relaxed">
              Updates are bundled into one email per person, per company, sent at once or every 10
              minutes. Each link opens in the right company and role.
            </p>
            <div className="feat-vis" aria-hidden="true">
              <p className="text-[11px] font-semibold">Finzola India · 3 updates</p>
              {[["Approved", "Northline Logistics"], ["Paid", "Metro Office Rent"], ["Rejected", "Advisory Studio"]].map(([s, v]) => (
                <div key={v} className="flex justify-between gap-2 border-t border-[var(--line)] pt-1.5 text-[11px]"><span className="text-[var(--ink-mute)]">{v}</span><span className="font-semibold">{s}</span></div>
              ))}
            </div>
            <span className="mt-auto pt-2 text-sm font-semibold text-[var(--ink)]">
              Notifications →
            </span>
          </Link>

          <Link href="/platform/super-admin-console" className="bento gap-3">
            <span className="feat-icon"><Building2 className="h-5 w-5" /></span>
            <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
              Super Admin Console
            </h3>
            <p className="text-sm text-[var(--ink-mute)] leading-relaxed">
              Approve new companies, review top-ups across companies, set defaults, edit email
              templates and set up email and storage.
            </p>
            <div className="feat-vis flex items-end justify-between gap-3" aria-hidden="true">
              {[["Companies", "6"], ["Pending", "2"], ["Top-Ups", "1"]].map(([k, v]) => (
                <div key={k}><p className="text-xl font-bold tabular-nums">{v}</p><p className="text-[11px] text-[var(--ink-mute)]">{k}</p></div>
              ))}
            </div>
            <span className="mt-auto pt-2 text-sm font-semibold text-[var(--ink)]">
              Super Admin Console →
            </span>
          </Link>

          <Link href="/integrations" className="bento gap-3">
            <span className="feat-icon"><KeyRound className="h-5 w-5" /></span>
            <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
              Data API And Webhooks
            </h3>
            <p className="text-sm text-[var(--ink-mute)] leading-relaxed">
              API keys are hashed and limited to chosen data types and companies. Webhooks bring
              bills in from other systems.
            </p>
            <pre className="feat-vis !bg-[var(--night)] !text-slate-200 font-mono text-[11px] leading-relaxed overflow-hidden" aria-hidden="true">{`GET /api/v1/expenses
Authorization: Bearer fz_live_••••
→ 200  { "count": 128 }`}</pre>
            <span className="mt-auto pt-2 text-sm font-semibold text-[var(--ink)]">
              Integrations →
            </span>
          </Link>
        </div>
        </RevealOnScroll>
      </section>

      {/* 5. Four-Step Workflow Band */}
      <section className="sec-band">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHead
              index="03"
              label="How An Expense Moves"
              title="From Invoice To Payment In Four Steps"
              lead="Each step has one owner, and the database checks every hand-off."
            />
          </div>
          <StackedSteps
            steps={[
              {
                num: "01",
                title: "Submit",
                desc: "Maker uploads invoice, verifies AI-extracted details & TDS, selects Petty Cash or Vendor pool, and picks the approver.",
                href: "/capture",
              },
              {
                num: "02",
                title: "Approve",
                desc: "Approver inspects everything on one screen, approves with Finance assignment or rejects with a reason. Eligible bills auto-approve.",
                href: "/approvals",
              },
              {
                num: "03",
                title: "Pay",
                desc: "Finance settles net payable against the right fund pool, records transaction ref & proof receipt, and tracks TDS challans.",
                href: "/payments",
              },
              {
                num: "04",
                title: "Report",
                desc: "Everyone involved is notified, while live dashboards, Payment Calendar, Excel exports, and scheduled emails stay current.",
                href: "/insights",
              },
            ].map((s) => ({ title: s.title, detail: s.desc, href: s.href }))}
          />
        </div>
      </section>

      {/* 6. Workspace Isolation Split */}
      <section className="container-x sec">
        <RevealOnScroll className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <div className="space-y-5">
          <SectionHead
            index="04"
            label="Workspaces"
            title="One Login. Every Company Kept Apart."
            lead="Be an Org Admin in one company and an Approver in another. Switching changes the screens, currency, vendors and permissions at once."
          />
          <ul className="space-y-2.5 text-sm text-[var(--ink-soft)]">
            {[
              "Workspace switcher lists every entity and assigned role.",
              "Email Open buttons land directly inside the right company and role.",
              "Every database row stays strictly isolated per company.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--brand)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link href="/roles" className="btn-outline text-sm">
            Explore Roles &amp; Workspaces →
          </Link>
        </div>

        <TiltStage3D maxTilt={5}>
          <VisualMockup kind="workspace" />
        </TiltStage3D>
        </RevealOnScroll>
      </section>

      {/* Solutions + common use cases */}
      <section className="container-x sec space-y-12">
        <SectionHead
          index="05"
          label="Solutions"
          title="Built For The Way Your Group Runs"
          action={
            <Link href="/use-cases" className="btn-outline text-sm">
              All Use Cases →
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {[
            ["/use-cases/multi-company-holding-groups", "Multi-Company Holding Groups", "One login and one set of rules across every company."],
            ["/use-cases/india-uae-operations", "India And UAE Operations", "GST, TDS, VAT and TRN handled per company."],
            ["/use-cases/retail-and-multi-branch-petty-cash", "Multi-Branch Petty Cash", "Monthly limits per branch with reviewed top-ups."],
            ["/use-cases/professional-services-and-agencies-194j", "Agencies And Services", "194J deductions worked out before payment."],
            ["/use-cases/family-offices-and-multi-entity-groups", "Family Offices", "Separate entities, one clear view of spend."],
          ].map(([href, title, text]) => (
            <Link key={href} href={href} className="bento group flex flex-col gap-3">
              <h3 className="text-lg font-extrabold text-[var(--ink)]">{title}</h3>
              <p className="text-sm text-[var(--ink-mute)] leading-relaxed">{text}</p>
              <span className="mt-auto text-xs font-bold text-[var(--brand)]">Learn More →</span>
            </Link>
          ))}
        </div>
        <div className="space-y-4">
          <p className="kicker">Common Use Cases</p>
          <IndexList
            items={[
              { href: "/use-cases/construction-and-contracting-194c-194i", title: "Construction And Contracting", note: "194C and 194I deductions on every contractor and rent bill." },
              { href: "/use-cases/e-commerce-and-logistics-operations", title: "E-Commerce And Logistics", note: "High volumes of vendor bills, paid from the right pool." },
              { href: "/use-cases/manufacturing-and-goods-procurement-194q", title: "Manufacturing And Procurement", note: "194Q tracked on goods purchases above the limit." },
              { href: "/use-cases/distributed-finance-and-remote-approver-teams", title: "Remote Approver Teams", note: "Approve from email, landing in the right company and role." },
            ]}
          />
        </div>
      </section>

      {/* 7. Five-Role Permission Matrix Table */}
      <section className="bg-[var(--night)] text-white py-20 md:py-28">
        <div className="container-x space-y-12">
          <SectionHead
            invert
            index="06"
            label="Access Matrix"
            title="The Right View For Every Person"
            lead="Five roles. Each one sees and does only what its job needs."
          />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-5">
              {[
                [
                  "Super Admin",
                  "All Companies",
                  "Onboards companies, sets fund limits & global defaults, manages users, email templates, integrations, and API access.",
                ],
                [
                  "Org Admin",
                  "One Company",
                  "Manages users, roles & spend limits, sees every expense, approves/pays, and controls notification & approval settings.",
                ],
                [
                  "Maker",
                  "Own Submissions",
                  "Submits expenses with invoices, chooses approver, tracks status, and receives approval, rejection, and payment alerts.",
                ],
                [
                  "Approver",
                  "Assigned Queue",
                  "Reviews assigned expenses on one screen, approves or rejects with reason, and selects which Finance user pays.",
                ],
                [
                  "Finance",
                  "Payment Queue",
                  "Pays expenses with transaction ref & proof, rejects invalid items, records TDS challan deposits, and requests top-ups.",
                ],
              ].map(([role, scope, desc], i) => (
                <div key={role} className="group bg-[var(--night)] p-7 transition-colors hover:bg-[#0b1f3d] flex flex-col gap-6 min-h-[17rem]">
                  <span className="font-mono text-sm text-sky-400">{String(i + 1).padStart(2, "0")}</span>
                  <div className="space-y-2 mt-auto">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight">{role}</h3>
                    <p className="text-xs font-bold text-sky-300">{scope}</p>
                    <p className="text-sm leading-relaxed text-slate-400">{desc}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 8. Insights, Payment Calendar & Scheduled Exports Band */}
      <section className="band sec-band">
        <RevealOnScroll className="container-x grid gap-10 lg:grid-cols-2 items-center">
          <TiltStage3D maxTilt={5}>
            <VisualMockup kind="calendar" />
          </TiltStage3D>
          <div className="space-y-5">
            <SectionHead
              index="07"
              label="Insights And Reporting"
              title="Know Where The Money Goes, And What Is Due Next."
              lead="Dashboards shaped to each role, vendor totals, pending queues and a Payment Calendar that flags anything overdue."
            />
            <dl className="grid grid-cols-2 border-t border-[var(--line)]">
              {[
                { icon: Calendar, title: "Payment Calendar", desc: "Approved, unpaid bills by planned date" },
                { icon: FileSpreadsheet, title: "Excel Exports", desc: "Date range on every sheet, plus a TDS sheet" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className={`pt-5 pr-5 ${i ? "pl-5 border-l border-[var(--line)]" : ""}`}>
                    <dt className="flex items-center gap-2 font-semibold text-[var(--ink)]"><Icon className="h-4 w-4 text-[var(--ink-mute)]" />{item.title}</dt>
                    <dd className="mt-1 text-sm text-[var(--ink-mute)]">{item.desc}</dd>
                  </div>
                );
              })}
            </dl>
            <Link href="/insights" className="btn-primary text-sm">
              Explore Insights &amp; Exports
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>

      {/* 9. Database-Enforced Trust & Security */}
      <section className="container-x sec">
        <RevealOnScroll className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-5">
            <SectionHead
              index="08"
              label="Security"
              title="The Rules Live In The Database."
              lead="Even requests sent from outside the app meet the same company separation, self-approval block, duplicate check and balance check."
            />
            <ul className="grid sm:grid-cols-2 border-t border-[var(--line)]">
              {[
                { icon: Lock, label: "Each company's data kept apart" },
                { icon: ShieldCheck, label: "Business rules checked on the server" },
                { icon: FileText, label: "Duplicate invoices stopped" },
                { icon: KeyRound, label: "API keys hashed and scoped" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-3 border-b border-[var(--line)] py-4 pr-4 text-[15px] font-medium text-[var(--ink)]">
                    <Icon className="h-4 w-4 text-[var(--ink-mute)] shrink-0" />
                    {item.label}
                  </li>
                );
              })}
            </ul>
            <Link href="/trust-and-security" className="btn-outline text-sm">
              Read Trust &amp; Security →
            </Link>
          </div>

          <TiltStage3D maxTilt={5}>
            <VisualMockup kind="security" />
          </TiltStage3D>
        </RevealOnScroll>
      </section>

      {/* Benefits */}
      <section className="container-x sec space-y-12">
        <SectionHead index="09" label="Benefits" title="Why Teams Choose Finzola" />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/capture", "No More Typing Invoices", "AI reads the invoice and fills the form for you."],
            ["/approvals", "Approvals Never Stall", "Each expense goes to one named approver, with reminders."],
            ["/payments", "Spend Stays In Limits", "Pool balances are checked again at the moment of payment."],
            ["/insights", "Reports Without Effort", "Role-based dashboards and Excel exports, always current."],
            ["/trust-and-security", "Rules You Cannot Skip", "Controls live in the database, not just the screen."],
            ["/roles", "Access That Fits", "Each person sees only their own companies and role."],
          ].map(([href, title, text]) => (
            <Link key={href} href={href} className="group bg-[var(--surface)] p-7 flex flex-col gap-2 transition-colors hover:bg-[var(--brand-soft)]">
              <h3 className="text-lg font-extrabold text-[var(--ink)]">{title}</h3>
              <p className="text-sm text-[var(--ink-mute)] leading-relaxed">{text}</p>
              <span className="mt-3 text-xs font-bold text-[var(--brand)]">How →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Live Interactive Calculator Preview */}
      <section className="container-x sec space-y-8">
        <RevealOnScroll className="space-y-8">
          <SectionHead
            index="10"
            label="Calculators"
            title="Try The TDS Calculator Right Here."
            lead="The same rules Finzola uses on every bill. Change the amount and section to see the net payable."
            action={
              <Link href="/calculators" className="btn-outline text-sm">
                <Calculator className="h-4 w-4" />
                All 15 Calculators
              </Link>
            }
          />

          <CalculatorWorkspace calculatorId="tds-net-payable" />
        </RevealOnScroll>
      </section>

      {/* 11. Complete 17-Category Architecture Grid */}
      <section className="container-x sec space-y-8">
        <RevealOnScroll className="space-y-8">
          <SectionHead
            index="11"
            label="Site Architecture"
            title="Every Finzola Topic, In 17 Hubs"
            action={
              <Link href="/site-map" className="btn-outline text-sm">
                Browse All Pages →
              </Link>
            }
          />
          <HubExplorer
            hubs={CATEGORIES.map((c) => ({ id: c.id, name: c.name, description: c.description, hubSlug: c.hubSlug, group: c.group }))}
          />
        </RevealOnScroll>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section className="container-x sec">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHead index="12" label="Questions" title="Asked Before Signing Up" />
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaPanel />
    </main>
  );
}

