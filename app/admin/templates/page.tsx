import { prisma } from "@/lib/prisma";

export default async function AdminTemplatesPage() {
  const rows = await prisma.template.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="rounded-2xl border p-6">
      <h2 className="font-semibold">Templates</h2>
      <div className="mt-4 overflow-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-slate-50 text-left">
            <tr>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Slug</th>
              <th className="px-3 py-2">Premium</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{r.slug}</td>
                <td className="px-3 py-2">{r.isPremium ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
