"use client";

import { useState } from "react";

export default function BillingClient({ plan }: { plan: "FREE" | "PREMIUM" }) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function start(planType: "monthly" | "yearly") {
    setLoading(true);
    setErr(null);

    const res = await fetch("/api/billing/initialize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planType })
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setErr(data?.error || "Unable to start checkout");
      return;
    }

    window.location.href = data.authorizationUrl;
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-slate-50 p-4 text-sm">
        Current plan: <span className="font-medium">{plan}</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border p-5">
          <div className="font-semibold">Premium Monthly</div>
          <div className="mt-1 text-sm text-slate-600">Custom domain + remove branding</div>
          <button
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
            disabled={loading}
            onClick={() => start("monthly")}
          >
            {loading ? "Loading..." : "Upgrade (Monthly)"}
          </button>
        </div>

        <div className="rounded-2xl border p-5">
          <div className="font-semibold">Premium Yearly</div>
          <div className="mt-1 text-sm text-slate-600">Best value for business owners</div>
          <button
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
            disabled={loading}
            onClick={() => start("yearly")}
          >
            {loading ? "Loading..." : "Upgrade (Yearly)"}
          </button>
        </div>
      </div>

      {err && <div className="text-sm text-red-600">{err}</div>}

      <div className="text-xs text-slate-500">
        Payments are processed via Paystack redirect checkout. Access is activated by webhook.
      </div>
    </div>
  );
}
