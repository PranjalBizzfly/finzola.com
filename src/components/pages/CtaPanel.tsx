import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toTitleCase } from "@/lib/text";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function CtaPanel({
  title = "Bring clarity and control to every business expense.",
  subtitle = "Manage expenses, automate finance workflows and simplify business spending with Finzola.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container-x pb-20 pt-6">
      <RevealOnScroll>
        <div className="cta-final">
          <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_auto] lg:items-end">
            <div className="space-y-5 max-w-2xl">
              <p className="kicker !text-slate-400">
                <span className="kicker-index">Finzola</span>
                Expense Management
              </p>
              <h2 className="display-2 !text-white">{toTitleCase(title)}</h2>
              <p className="text-lg leading-relaxed text-slate-300">{subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register-organization" className="cta-final-primary group">
                Get Started With Finzola
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/platform" className="cta-final-ghost">
                Explore Platform
              </Link>
              <a href="https://finzola.com/login" target="_blank" rel="noopener noreferrer" className="cta-final-ghost">
                Sign In
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
