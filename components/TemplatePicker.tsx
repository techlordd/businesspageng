"use client";

import { useState } from "react";

export default function TemplatePicker({
  templates,
  selectedTemplateId,
  userPlan
}: {
  templates: any[];
  selectedTemplateId: string | null;
  userPlan: "FREE" | "PREMIUM";
}) {
  const [selected, setSelected] = useState(selectedTemplateId);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => {
          const locked = t.isPremium && userPlan !== "PREMIUM";
          return (
            <button
              key={t.id}
              className={`text-left rounded-2xl border p-4 hover:bg-slate-50 ${selected === t.id ? "ring-2 ring-slate-900" : ""} ${locked ? "opacity-60" : ""}`}
              onClick={() => !locked && setSelected(t.id)}
              type="button"
            >
              <div className="aspect-[16/10] rounded-xl bg-slate-100" />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-slate-600">{t.isPremium ? "Premium" : "Free"}</div>
                </div>
                {locked ? (
                  <span className="text-xs rounded-full bg-amber-100 px-2 py-1">Locked</span>
                ) : (
                  <span className="text-xs text-slate-500">Select</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
          disabled={!selected || loading}
          onClick={async () => {
            setLoading(true);
            setMsg(null);
            setErr(null);

            const res = await fetch("/api/business/template", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ templateId: selected })
            });

            const data = await res.json();
            setLoading(false);

            if (!res.ok) {
              setErr(data?.error || "Failed to save");
              return;
            }
            setMsg("Template saved.");
          }}
          type="button"
        >
          {loading ? "Saving..." : "Save selection"}
        </button>

        {err && <div className="text-sm text-red-600">{err}</div>}
        {msg && <div className="text-sm text-emerald-700">{msg}</div>}
      </div>
    </div>
  );
}
