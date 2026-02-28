import AnalyticsTracker from "@/components/AnalyticsTracker";

export default function MinimalTemplate({ business }: { business: any }) {
  const cfg = (business.customConfig || {}) as any;

  return (
    <main className="min-h-screen bg-white">
      <AnalyticsTracker businessId={business.id} />
      <div className="mx-auto max-w-3xl px-4 py-14">
        <div className="rounded-3xl border p-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-100 overflow-hidden">
              {business.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={business.logoUrl} alt="Logo" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{business.businessName}</h1>
              <div className="text-sm text-slate-600">@{business.username}</div>
            </div>
          </div>

          {cfg.headline ? <p className="mt-5 text-slate-700">{cfg.headline}</p> : null}
          <p className="mt-4 text-slate-600">{business.description || "Add a description from your dashboard."}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {business.whatsapp ? (
              <a
                className="rounded-lg px-4 py-2 text-sm text-white"
                style={{ background: business.primaryColor }}
                href={`https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}`}
                onClick={() => trackClick(business.id, "whatsapp", business.whatsapp)}
              >
                {cfg.ctaText || "Message on WhatsApp"}
              </a>
            ) : null}
            {business.phone ? (
              <a className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50" href={`tel:${business.phone}`} onClick={() => trackClick(business.id, "call", business.phone)}>
                Call
              </a>
            ) : null}
            {business.email ? (
              <a className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50" href={`mailto:${business.email}`} onClick={() => trackClick(business.id, "email", business.email)}>
                Email
              </a>
            ) : null}
          </div>

          <div className="mt-8 grid gap-2 text-sm text-slate-700">
            {cfg.showAddress !== false && business.address ? <div>📍 {business.address}</div> : null}
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">Powered by businesspage.ng</div>
      </div>
    </main>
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
