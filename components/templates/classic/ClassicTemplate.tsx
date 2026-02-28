import AnalyticsTracker from "@/components/AnalyticsTracker";
export default function ClassicTemplate({ business }: { business: any }) {
  const cfg = (business.customConfig || {}) as any;

  return (
    <main style={{ background: "#fff" }}>
      <AnalyticsTracker businessId={business.id} />
      <div className="mx-auto max-w-4xl px-4 py-14">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-slate-100 overflow-hidden">
              {business.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={business.logoUrl} alt="Logo" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div>
              <h1 className="text-3xl font-semibold">{business.businessName}</h1>
              {cfg.headline ? <p className="mt-2 text-slate-700">{cfg.headline}</p> : null}
              <p className="mt-1 text-slate-600">@{business.username}</p>
            </div>
          </div>

          <a
            href={business.whatsapp ? `https://wa.me/${String(business.whatsapp).replace(/\D/g, "")}` : "#"}
            className="rounded-lg px-4 py-2 text-white"
            style={{ background: business.primaryColor }}
            onClick={(e) => { trackClick(business.id, "whatsapp", business.whatsapp || undefined); }}
          >
            {cfg.ctaText || "Chat on WhatsApp"}
          </a>
        </div>

        {business.description ? (
          <p className="mt-8 text-lg text-slate-700">{business.description}</p>
        ) : (
          <p className="mt-8 text-lg text-slate-500">Add a business description from your dashboard.</p>
        )}

        <div className="mt-10 grid gap-3 rounded-2xl border p-6 text-sm">
          {business.phone && <div><span className="text-slate-500">Phone:</span> {business.phone}</div>}
          {business.email && <div><span className="text-slate-500">Email:</span> {business.email}</div>}
          {cfg.showAddress !== false && business.address && <div><span className="text-slate-500">Address:</span> {business.address}</div>}
        </div>

        <div className="mt-10 text-xs text-slate-500">
          Powered by businesspage.ng
        </div>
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
