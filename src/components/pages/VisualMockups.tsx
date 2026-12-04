import React from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { PageRecord } from "@/types/page";

export function VisualMockup({
  kind = "lifecycle",
}: {
  kind?: PageRecord["visualKind"];
}) {
  switch (kind) {
    case "workspace":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Building2 className="h-4 w-4 text-[var(--brand)]" />
                Workspace Switcher
              </div>
              <span className="chip-sm">1 Login · 2 Companies</span>
            </div>
            <div className="rounded-xl border border-[var(--brand)]/40 bg-[var(--brand-soft)] p-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">Company A (India · INR)</p>
                <p className="text-xs text-[var(--ink-mute)]">Active workspace context</p>
              </div>
              <div className="flex gap-1.5">
                <span className="chip-sm">Org Admin</span>
                <span className="chip-sm">Maker</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line)] p-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">Company B (UAE · AED)</p>
                <p className="text-xs text-[var(--ink-mute)]">Instant role &amp; data switch</p>
              </div>
              <span className="chip-sm">Approver</span>
            </div>
          </div>
        </div>
      );

    case "capture":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <FileText className="h-4 w-4 text-[var(--brand)]" />
                New Expense · AI Invoice Read
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                Invoice Read
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-[var(--line)] p-2.5 col-span-2 bg-[var(--bg-alt)]">
                <span className="text-[var(--ink-mute)] block">Vendor</span>
                <span className="font-bold text-sm">Northline Logistics Pvt Ltd</span>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-2.5">
                <span className="text-[var(--ink-mute)] block">Invoice No.</span>
                <span className="font-mono font-bold">NL/24-25/0418</span>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-2.5">
                <span className="text-[var(--ink-mute)] block">Invoice Date</span>
                <span className="font-bold">12 Nov 2026</span>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-2.5">
                <span className="text-[var(--ink-mute)] block">TDS Section</span>
                <span className="font-bold">194C · 2%</span>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-2.5">
                <span className="text-[var(--ink-mute)] block">Payment Pool</span>
                <span className="font-bold">Vendor payment</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1 text-xs text-[var(--ink-mute)]">
              <span>Duplicate &amp; invoice age checks passed</span>
              <span className="text-[var(--brand)] font-bold">Ready for Review</span>
            </div>
          </div>
        </div>
      );

    case "approval":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <span className="font-bold text-sm">Expense Details</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400">
                Pending Approval
              </span>
            </div>
            <div className="space-y-2 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-[var(--ink-mute)]">Gross amount</span>
                <span className="font-bold">₹ 1,18,000.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-mute)]">TDS · 194C @ 2%</span>
                <span className="font-bold text-rose-700 dark:text-rose-400">− ₹ 2,000.00</span>
              </div>
              <div className="flex justify-between border-t border-[var(--line)] pt-2">
                <span className="font-bold">Net payable</span>
                <span className="font-extrabold text-[var(--brand)]">₹ 1,16,000.00</span>
              </div>
              <div className="flex justify-between text-xs pt-1">
                <span className="text-[var(--ink-mute)]">Attachment</span>
                <span className="font-mono font-semibold text-[var(--brand)]">invoice.pdf</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <span className="rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold py-2 text-center">
                Reject (Reason Required)
              </span>
              <span className="rounded-lg bg-emerald-700 text-white text-xs font-bold py-2 text-center">
                Approve &amp; Assign Finance
              </span>
            </div>
          </div>
        </div>
      );

    case "payment":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Wallet className="h-4 w-4 text-[var(--brand)]" />
                Two Separate Fund Pools
              </div>
              <span className="chip-sm">DB Checked</span>
            </div>
            <div className="rounded-xl border border-[var(--line)] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sm">Petty cash</span>
                <span className="chip-sm">Monthly limit</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                <div className="h-full w-3/5 rounded-full bg-[var(--brand)]" />
              </div>
              <p className="text-xs text-[var(--ink-mute)]">
                Top-up requests submitted with amount &amp; reason to Super Admin.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--line)] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sm">Vendor payments</span>
                <span className="chip-sm">Company limit</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                <div className="h-full w-2/5 rounded-full bg-[var(--accent)]" />
              </div>
              <p className="text-xs text-[var(--ink-mute)]">
                Approvals &amp; payments exceeding balance are blocked with clear remaining figure.
              </p>
            </div>
          </div>
        </div>
      );

    case "tds":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <span className="font-bold text-sm">TDS Payments &amp; Challans</span>
              <span className="chip-sm">15 Sections</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="rounded-lg border border-[var(--line)] p-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold">194C · Contractor</p>
                  <p className="text-[var(--ink-mute)]">NL/24-25/0418 · Challan Pending</p>
                </div>
                <span className="font-bold tabular-nums text-amber-700 dark:text-amber-400">
                  ₹ 2,000.00
                </span>
              </div>
              <div className="rounded-lg border border-[var(--line)] p-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold">194J · Professional Fees</p>
                  <p className="text-[var(--ink-mute)]">Challan Ref #CH-88412 · Deposited</p>
                </div>
                <span className="font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                  ₹ 5,000.00
                </span>
              </div>
            </div>
            <p className="text-xs text-[var(--ink-mute)]">
              Outstanding and deposited TDS stay separated and export cleanly to dedicated Excel sheets.
            </p>
          </div>
        </div>
      );

    case "vendor-in":
    case "vendor-ae":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <span className="font-bold text-sm">
                {kind === "vendor-ae" ? "UAE VAT-Ready Vendor" : "India GST-Ready Vendor"}
              </span>
              <span className="chip-sm">{kind === "vendor-ae" ? "UAE · AED" : "India · INR"}</span>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs">
              <dt className="text-[var(--ink-mute)]">Tax IDs</dt>
              <dd className="font-semibold">
                {kind === "vendor-ae" ? "TRN (Tax Registration Number)" : "GST number (auto-fetch), PAN, TAN"}
              </dd>
              <dt className="text-[var(--ink-mute)]">Banking</dt>
              <dd className="font-semibold">
                {kind === "vendor-ae"
                  ? "IBAN, SWIFT / BIC, Account Holder"
                  : "Account Number, IFSC, Bank & Branch"}
              </dd>
              <dt className="text-[var(--ink-mute)]">Payments</dt>
              <dd className="font-semibold">
                {kind === "vendor-ae" ? "AED & Multi-Currency Transfers" : "Bank Transfer & UPI ID"}
              </dd>
              <dt className="text-[var(--ink-mute)]">Documents</dt>
              <dd className="font-semibold">Signed Vendor Agreement on File</dd>
            </dl>
          </div>
        </div>
      );

    case "calendar":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Calendar className="h-4 w-4 text-[var(--brand)]" />
                Payment Calendar &amp; Exports
              </div>
              <span className="chip-sm">7 Report Schedules</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5">
                <span className="font-semibold">Planned Date Passed</span>
                <span className="font-bold text-rose-700 dark:text-rose-400">Flagged Overdue</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[var(--line)] p-2.5">
                <span className="font-semibold">Approved, No Planned Date</span>
                <span className="font-bold text-amber-700 dark:text-amber-400">Flagged Unplanned</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[var(--line)] p-2.5">
                <span className="font-semibold flex items-center gap-1.5">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[var(--brand)]" />
                  Excel Export + TDS Sheet
                </span>
                <span className="font-bold text-[var(--brand)]">Scheduled</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "digest":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Mail className="h-4 w-4 text-[var(--brand)]" />
                Bundled Email Digest
              </div>
              <span className="chip-sm">Instant or 10-min Batch</span>
            </div>
            <p className="text-xs text-[var(--ink-mute)]">
              Updates combined into one email per person, per company, with an Open link landing in the exact role.
            </p>
            <div className="rounded-lg border border-[var(--line)] p-2.5 text-xs space-y-1.5">
              <div className="flex justify-between font-bold">
                <span>NL/24-25/0418 · Submitted</span>
                <span className="text-[var(--brand)]">Open →</span>
              </div>
              <div className="flex justify-between text-[var(--ink-mute)]">
                <span>Payment confirmation includes invoice &amp; proof</span>
                <span>Vendor-ready</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "api":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <KeyRound className="h-4 w-4 text-[var(--brand)]" />
                Data Platform API
              </div>
              <span className="chip-sm">7 Detailed Scopes</span>
            </div>
            <pre className="rounded-xl bg-[#071324] text-sky-200 p-3 text-[11px] leading-relaxed overflow-x-auto font-mono">
{`GET /functions/v1/api-gateway/expenses
Authorization: Bearer <your-api-key>

[ { "invoice_number": "NL/24-25/0418",
    "status": "approved" } ]`}
            </pre>
            <p className="text-xs text-[var(--ink-mute)]">
              Keys are shown once, stored as a hash, and scoped to selected companies.
            </p>
          </div>
        </div>
      );

    case "security":
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <ShieldCheck className="h-4 w-4 text-[var(--brand)]" />
                Database-Enforced Controls
              </div>
              <span className="chip-sm">Server-Side</span>
            </div>
            <ul className="space-y-2 text-xs">
              {[
                "Company row-level data isolation in database",
                "Self-approval & fund-limit checks on server",
                "Duplicate invoice detection before submission",
                "OTP password resets & accountable audit logs",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-[var(--brand)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    default:
      return (
        <div className="mk-stage">
          <div className="mk-card space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <span className="font-bold text-sm">Expense Lifecycle</span>
              <span className="chip-sm">4 Verified Steps</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { step: "1. Submit", desc: "AI reads GST/VAT invoice" },
                { step: "2. Approve", desc: "Limits & rules checked" },
                { step: "3. Pay", desc: "Proof & fund pool verified" },
                { step: "4. Report", desc: "TDS, calendar & Excel" },
              ].map((s) => (
                <div key={s.step} className="rounded-xl border border-[var(--line)] p-2.5 bg-[var(--bg-alt)]">
                  <p className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--brand)]" />
                    {s.step}
                  </p>
                  <p className="text-[var(--ink-mute)] mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
}

