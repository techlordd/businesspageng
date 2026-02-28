import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SignOutButton from "@/components/SignOutButton";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <aside className="w-full md:w-64">
          <div className="rounded-2xl border p-4">
            <div className="text-sm text-slate-600">Signed in as</div>
            <div className="font-medium">{session?.user?.email}</div>
            <div className="mt-2 inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs">
              {(session as any)?.plan || "FREE"} plan
            </div>

            <nav className="mt-4 grid gap-2 text-sm">
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard">Overview</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/profile">Business Profile</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/templates">Templates</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/builder">Template Builder</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/billing">Billing</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/analytics">Analytics</Link>
              <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/dashboard/domain">Custom Domain</Link>
              {(session as any)?.role === "ADMIN" && (
                <Link className="rounded-lg px-2 py-1.5 hover:bg-slate-50" href="/admin">Admin</Link>
              )}
            </nav>

            <div className="mt-4">
              <SignOutButton />
            </div>
          </div>
        </aside>

        <section className="w-full flex-1">{children}</section>
      </div>
    </div>
  );
}
