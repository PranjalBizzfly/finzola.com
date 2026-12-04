import React from "react";

// Brand marks are drawn inline: this lucide version no longer ships brand icons.
// Replace each href with Finzola's own profile once the accounts are confirmed.
const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/", path: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" },
  { name: "Instagram", href: "https://www.instagram.com/", path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z", stroke: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/", path: "M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h4v1.7A4.5 4.5 0 0 1 21 14v7h-4v-6a2 2 0 0 0-4 0v6h-3z" },
  { name: "X", href: "https://x.com/", path: "M4 3h4.5l4 5.6L17.3 3H20l-6.3 7.4L21 21h-4.5l-4.4-6.1L6.7 21H4l6.9-8z" },
  { name: "YouTube", href: "https://www.youtube.com/", path: "M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3z" },
];

export function FollowUs() {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">Follow Us</p>
      <ul className="flex flex-wrap gap-2.5">
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="h-10 w-10 grid place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-200 hover:border-sky-400 hover:text-sky-400 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                {s.stroke ? (
                  <path d={s.path} fill="none" stroke="currentColor" strokeWidth="2" fillRule="evenodd" />
                ) : (
                  <path d={s.path} fill="currentColor" />
                )}
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const card = "h-8 w-12 rounded-md grid place-items-center shrink-0";

export function PaymentCards() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-300">We Accept</span>
      <ul className="flex flex-wrap gap-2" aria-label="Accepted payment cards">
        <li className={`${card} bg-[#1a1f71]`} title="Mastercard">
          <svg viewBox="0 0 40 24" className="h-5" aria-label="Mastercard"><circle cx="15" cy="12" r="8" fill="#eb001b" /><circle cx="25" cy="12" r="8" fill="#f79e1b" fillOpacity=".9" /></svg>
        </li>
        <li className={`${card} bg-[#0e4c96]`} title="Maestro">
          <svg viewBox="0 0 40 24" className="h-5" aria-label="Maestro"><circle cx="15" cy="12" r="8" fill="#0099df" /><circle cx="25" cy="12" r="8" fill="#eb001b" fillOpacity=".85" /></svg>
        </li>
        <li className={`${card} bg-white`} title="Diners Club">
          <svg viewBox="0 0 24 24" className="h-5" aria-label="Diners Club"><circle cx="12" cy="12" r="9" fill="none" stroke="#0079be" strokeWidth="2.2" /><path d="M9.5 7v10M14.5 7v10" stroke="#0079be" strokeWidth="2" /></svg>
        </li>
        <li className={`${card} bg-white text-[11px] font-black italic text-[#003087]`}>
          Pay<span className="text-[#009cde]">Pal</span>
        </li>
        <li className={`${card} bg-[#2e77bc] text-[8px] font-black leading-[1.05] text-white text-center`}>
          AMERICAN<br />EXPRESS
        </li>
        <li className={`${card} bg-white text-sm font-black italic text-[#1a1f71]`}>VISA</li>
      </ul>
    </div>
  );
}

export function MadeWith() {
  return (
    <span className="font-bold text-slate-200">
      Made With{" "}
      <a href="https://mengo.si" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline underline-offset-2 hover:text-sky-300">
        mengo.si
      </a>
    </span>
  );
}
