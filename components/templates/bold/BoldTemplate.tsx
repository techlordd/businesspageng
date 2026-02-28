import AnalyticsTracker from "@/components/AnalyticsTracker";

export default function BoldTemplate({ business }: { business: any }) {
  const cfg = (business.customConfig || {}) as any;

  return (
    <main className="min-h-screen text-slate-900" style={{ background: "#f1f5f9" }}>
      <AnalyticsTracker businessId={business.id} />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-3xl border bg-white p-10 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ background: business.primaryColor }}>
                  {String(business.businessName || "B").slice(0, 1).toUpperCase()}
                </span>
                <span className="text-sm text-slate-600">@{business.username}</span>
              </div>
              <h1 className="mt-4 text-5xl font-semibold leading-tight">{business.businessName}</h1>
              {cfg.headline ? <p className="mt-3 text-lg text-slate-700">{cfg.headline}</p> : null}
              {cfg.subheadline ? <p className="mt-2 text-slate-600">{cfg.subheadline}</p> : null}
            </div>

            <div className="flex flex-wrap gap-2">
              {business.whatsapp ? (
                <a
                  className="rounded-xl px-5 py-3 text-sm font-medium text-white"
                  style={{ background: business.primaryColor }}
                  href={`https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}`}
                  onClick={() => trackClick(business.id, "whatsapp", business.whatsapp)}
                >
                  {cfg.ctaText || "Start a chat"}
                </a>
              ) : null}
              {business.phone ? (
                <a className="rounded-xl border px-5 py-3 text-sm hover:bg-slate-50" href={`tel:${business.phone}`} onClick={() => trackClick(business.id, "call", business.phone)}>
                  Call us
                </a>
              ) : null}
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card label="Phone" value={business.phone} />
            <Card label="Email" value={business.email} />
            <Card label="Address" value={cfg.showAddress !== false ? business.address : undefined} />
          </div>

          <p className="mt-10 text-slate-600">{business.description || "Add a description from your dashboard."}</p>
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">Powered by businesspage.ng</div>
      </div>
    </main>
  );
}

function Card({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-2xl border bg-slate-50 p-5">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-2 font-medium">{value || "—"}</div>
    </div>
  );
}

function trackClick(businessId: string, type: string, target?: string) {
  try {
    fetch("/api/analytics/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        businessId,
        type,
        target,
        path: typeof window !== "undefined" ? window.location.pathname : "",
        referrer: typeof document !== "undefined" ? document.referrer : ""
      })
    });
  } catch {}
}
