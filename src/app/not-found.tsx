import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container-x py-24 text-center max-w-2xl mx-auto space-y-6">
      <span className="sec-pill">404 · Page Not Found</span>
      <h1 className="sec-title">We Couldn&apos;t Find That Finzola Page.</h1>
      <p className="sec-lead">
        Explore all Finzola Expense Manager pages in our directory, test our
        calculators, or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link href="/" className="btn-primary">
          Return Home
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/site-map" className="btn-outline">
          <Search className="h-4 w-4" />
          Browse Page Directory
        </Link>
        <Link href="/calculators" className="btn-outline">
          Open Calculators
        </Link>
      </div>
    </main>
  );
}

