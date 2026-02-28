import { prisma } from "@/lib/prisma";

export default async function AdminBusinessesPage() {
  const rows = await prisma.business.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { email: true } }, template: { select: { name: true } } }
  });

  return (
    <div className="rounded-2xl border p-6">
      <h2 className="font-semibold">Businesses</h2>
      <div className="mt-4 overflow-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-slate-50 text-left">
            <tr>
              <th className="px-3 py-2">Username</th>
              <th className="px-3 py-2">Business</th>
              <th className="px-3 py-2">Owner</th>
              <th className="px-3 py-2">Template</th>
              <th className="px-3 py-2">Domain</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="px-3 py-2">{r.username}</td>
                <td className="px-3 py-2">{r.businessName}</td>
                <td className="px-3 py-2">{r.user.email}</td>
                <td className="px-3 py-2">{r.template?.name || "—"}</td>
                <td className="px-3 py-2">{r.customDomain || "—"}</td>
                <td className="px-3 py-2">{r.domainVerified ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
