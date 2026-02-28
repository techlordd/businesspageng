"use client";

import { useEffect } from "react";

export default function AnalyticsTracker({ businessId }: { businessId: string }) {
  useEffect(() => {
    // Page view
    fetch("/api/analytics/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessId, path: window.location.pathname, referrer: document.referrer })
    }).catch(() => {});
  }, [businessId]);

  return null;
}
