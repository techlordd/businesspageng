import AnalyticsTracker from "@/components/AnalyticsTracker";
export default function ModernTemplate({ business }: { business: any }) {
  const cfg = (business.customConfig || {}) as any;

  return (
    <main className="min-h-screen" style={{ background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)" }}>
      <AnalyticsTracker businessId={business.id} />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-3xl border bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 overflow-hidden">
                  {business.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={business.logoUrl} alt="Logo" className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <div className="text-sm text-slate-600">@{business.username}</div>
              </div>
              <h1 className="mt-3 text-4xl font-semibold">{business.businessName}</h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                {business.description || "Add a business description from your dashboard."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {business.phone && (
                <a className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50" href={`tel:${business.phone}`}
                  onClick={() => trackClick(business.id, "call", business.phone)}
                  onClick={() => trackClick(business.id, "call", business.phone)}>
                  Call
                </a>
              )}
              {business.email && (
                <a className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50" href={`mailto:${business.email}`}
                  onClick={() => trackClick(business.id, "email", business.email)}>
                  Email
                </a>
              )}
              {business.whatsapp && (
                <a
                  className="rounded-lg px-4 py-2 text-sm text-white"
                  style={{ background: business.primaryColor }}
                  href={`https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}`}
                  onClick={() => trackClick(business.id, "whatsapp", business.whatsapp)}
                >
                  {cfg.ctaText || "WhatsApp"}
                </a>
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <InfoCard label="Phone" value={business.phone} />
            <InfoCard label="Email" value={business.email} />
            <InfoCard label="Address" value={business.address} />
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">Powered by businesspage.ng</div>
      </div>
    </main>
  );
}

function InfoCard({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5">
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
