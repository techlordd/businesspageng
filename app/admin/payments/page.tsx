import { prisma } from "@/lib/prisma";

export default async function AdminPaymentsPage() {
  const rows = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { email: true } } }
  });

  return (
    <div className="rounded-2xl border p-6">
      <h2 className="font-semibold">Payments</h2>
      <div className="mt-4 overflow-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-slate-50 text-left">
            <tr>
              <th className="px-3 py-2">Reference</th>
              <th className="px-3 py-2">User</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Amount</th>
              <th className="px-3 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="px-3 py-2 font-mono text-xs">{r.reference}</td>
                <td className="px-3 py-2">{r.user.email}</td>
                <td className="px-3 py-2">{r.status}</td>
                <td className="px-3 py-2">{(r.amount / 100).toFixed(2)} {r.currency}</td>
                <td className="px-3 py-2">{r.createdAt.toISOString().slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
