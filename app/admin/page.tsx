import { prisma } from "@/lib/prisma";

export default async function AdminHome() {
  const [users, businesses, payments] = await Promise.all([
    prisma.user.count(),
    prisma.business.count(),
    prisma.payment.count()
  ]);

  return (
    <div className="rounded-2xl border p-6">
      <h2 className="font-semibold">Overview</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <div className="text-sm text-slate-600">Users</div>
          <div className="mt-1 text-2xl font-semibold">{users}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <div className="text-sm text-slate-600">Businesses</div>
          <div className="mt-1 text-2xl font-semibold">{businesses}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <div className="text-sm text-slate-600">Payments</div>
          <div className="mt-1 text-2xl font-semibold">{payments}</div>
        </div>
      </div>
    </div>
  );
}
