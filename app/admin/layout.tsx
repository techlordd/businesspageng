import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Admin</h1>
        <Link className="text-sm underline" href="/dashboard">Back to dashboard</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <aside className="rounded-2xl border p-4 text-sm">
          <nav className="grid gap-2">
            <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin">Overview</Link>
            <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin/users">Users</Link>
            <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin/businesses">Businesses</Link>
            <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin/templates">Templates</Link>
            <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin/payments">Payments</Link>
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}
