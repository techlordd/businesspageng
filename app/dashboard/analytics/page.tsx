import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function daysAgo(n: number) {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000);
}

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const business = await prisma.business.findUnique({ where: { userId } });
  if (!business) {
    return (
      <div className="rounded-2xl border p-6">
        <h1 className="text-xl font-semibold">Analytics</h1>
        <p className="mt-2 text-slate-600">Create your business profile first.</p>
      </div>
    );
  }

  const [views7, views30, clicks30] = await Promise.all([
    prisma.pageView.count({ where: { businessId: business.id, createdAt: { gte: daysAgo(7) } } }),
    prisma.pageView.count({ where: { businessId: business.id, createdAt: { gte: daysAgo(30) } } }),
    prisma.clickEvent.findMany({
      where: { businessId: business.id, createdAt: { gte: daysAgo(30) } },
      select: { type: true }
    })
  ]);

  const clickTotals = clicks30.reduce((acc: Record<string, number>, c) => {
    acc[c.type] = (acc[c.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-6">
        <h1 className="text-xl font-semibold">Analytics</h1>
        <p className="mt-2 text-slate-600">Basic view and click tracking (last 30 days).</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Page views (7 days)</div>
            <div className="mt-1 text-3xl font-semibold">{views7}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Page views (30 days)</div>
            <div className="mt-1 text-3xl font-semibold">{views30}</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="font-semibold">Clicks (30 days)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {["whatsapp", "call", "email"].map((t) => (
            <div key={t} className="rounded-xl bg-slate-50 p-4">
              <div className="text-sm text-slate-600">{t}</div>
              <div className="mt-1 text-2xl font-semibold">{clickTotals[t] || 0}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Next upgrade: charts + unique visitors + conversion tracking.
        </p>
      </div>
    </div>
  );
}
