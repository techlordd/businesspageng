import AnalyticsTracker from "@/components/AnalyticsTracker";
export default function PremiumProTemplate({ business }: { business: any }) {
  const cfg = (business.customConfig || {}) as any;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AnalyticsTracker businessId={business.id} />
      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white/10 overflow-hidden">
                {business.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={business.logoUrl} alt="Logo" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div>
                <div className="text-sm text-white/70">@{business.username}</div>
                <h1 className="text-3xl font-semibold">{business.businessName}</h1>
              {cfg.headline ? <p className="mt-2 text-slate-700">{cfg.headline}</p> : null}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {business.whatsapp && (
                <a
                  className="rounded-xl px-4 py-2 text-sm font-medium text-white"
                  style={{ background: business.primaryColor }}
                  href={`https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}`}
                  onClick={() => trackClick(business.id, "whatsapp", business.whatsapp)}
                >
                  {cfg.ctaText || "Chat now"}
                </a>
              )}
              {business.phone && (
                <a className="rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10" href={`tel:${business.phone}`}
                  onClick={() => trackClick(business.id, "call", business.phone)}
                  onClick={() => trackClick(business.id, "call", business.phone)}>
                  Call
                </a>
              )}
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-white/80">
            {business.description || "Add a business description from your dashboard."}
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Tile label="Phone" value={business.phone} />
            <Tile label="Email" value={business.email} />
            <Tile label="Address" value={business.address} />
          </div>
        </div>
      </div>
    </main>
  );
}

function Tile({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-xs text-white/60">{label}</div>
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
