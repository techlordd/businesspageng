"use client";

import { useState } from "react";

export default function DomainForm({ initialDomain }: { initialDomain: string }) {
  const [domain, setDomain] = useState(initialDomain);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="grid gap-3 max-w-lg"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg(null);
        setErr(null);

        const res = await fetch("/api/business/domain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domain })
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
          setErr(data?.error || "Failed to save");
          return;
        }
        setMsg("Domain saved. Next: DNS verification.");
      }}
    >
      <div>
        <label className="text-sm font-medium">Custom domain</label>
        <input
          className="mt-1 w-full rounded-lg border px-3 py-2"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g. mybusiness.com"
        />
      </div>

      {err && <div className="text-sm text-red-600">{err}</div>}
      {msg && <div className="text-sm text-emerald-700">{msg}</div>}

      <button
        className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save domain"}
      </button>
    </form>
  );
}
