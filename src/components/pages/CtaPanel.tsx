import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toTitleCase } from "@/lib/text";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function CtaPanel({
  title = "Every expense, accounted for across every company you run.",
  subtitle = "Start with organization registration for Super Admin review, or explore interactive Finzola tax and fund-pool calculators.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container-x pb-16 pt-4">
      <RevealOnScroll>
        <div className="cta-panel text-center">
          <div className="max-w-2xl mx-auto space-y-5 relative z-10">
            <span className="sec-pill">Finzola Expense Manager</span>
            <h2 className="sec-title">{toTitleCase(title)}</h2>
            <p className="sec-lead">{subtitle}</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/register-organization" className="btn-primary group">
                Register Organization
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href="https://finzola.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Sign In To Workspace
              </a>
              <Link href="/calculators" className="btn-outline">
                Explore Calculators
              </Link>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

