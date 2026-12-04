"use client";

import { useEffect } from "react";
import { captureSalesforgeUtm } from "@/lib/salesforge/tracking";

// Mounted once in the root layout: stores the first landing page's utm_* values.
export function SalesforgeUtm() {
  useEffect(captureSalesforgeUtm, []);
  return null;
}
