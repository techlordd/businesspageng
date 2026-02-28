"use client";

import { useState } from "react";

type Config = {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  showAddress?: boolean;
};

export default function TemplateBuilderForm({ initial }: { initial: Config }) {
  const [headline, setHeadline] = useState(initial.headline || "");
  const [subheadline, setSubheadline] = useState(initial.subheadline || "");
  const [ctaText, setCtaText] = useState(initial.ctaText || "Chat on WhatsApp");
  const [showAddress, setShowAddress] = useState(initial.showAddress ?? true);

  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="grid gap-4 max-w-2xl"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg(null);
        setErr(null);

        const res = await fetch("/api/business/config", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ headline, subheadline, ctaText, showAddress })
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
          setErr(data?.error || "Failed to save");
          return;
        }
        setMsg("Saved successfully.");
      }}
    >
      <div>
        <label className="text-sm font-medium">Headline (optional)</label>
        <input className="mt-1 w-full rounded-lg border px-3 py-2" value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="e.g. We help you grow your business" />
      </div>

      <div>
        <label className="text-sm font-medium">Subheadline (optional)</label>
        <input className="mt-1 w-full rounded-lg border px-3 py-2" value={subheadline} onChange={(e) => setSubheadline(e.target.value)} placeholder="Short supporting line" />
      </div>

      <div>
        <label className="text-sm font-medium">Primary CTA button text</label>
        <input className="mt-1 w-full rounded-lg border px-3 py-2" value={ctaText} onChange={(e) => setCtaText(e.target.value)} />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showAddress} onChange={(e) => setShowAddress(e.target.checked)} />
        Show address block
      </label>

      {err && <div className="text-sm text-red-600">{err}</div>}
      {msg && <div className="text-sm text-emerald-700">{msg}</div>}

      <button className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50" disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </button>

      <p className="text-xs text-slate-500">
        These settings are stored as JSON per business. Next upgrade: section re-ordering and richer blocks.
      </p>
    </form>
  );
}
