"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Always land at the top hero section when navigating to a page without a hash anchor.
export function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
