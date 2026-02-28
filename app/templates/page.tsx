import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function TemplatesPage() {
  const templates = await prisma.template.findMany({ orderBy: { isPremium: "asc" } });

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Templates</h1>
      <p className="mt-2 text-slate-600">Pick a style that fits your business.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div key={t.id} className="rounded-2xl border p-4">
            <div className="aspect-[16/10] rounded-xl bg-slate-100" />
            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-sm text-slate-600">{t.isPremium ? "Premium" : "Free"}</div>
              </div>
              <Link href="/auth/register" className="text-sm underline">Use</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
