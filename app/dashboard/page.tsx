import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardHome() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const business = await prisma.business.findUnique({ where: { userId }, include: { template: true } });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-6">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-slate-600">
          Manage your business page and publish updates anytime.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Public URL</div>
            <div className="mt-1 font-medium">
              {business?.username ? (
                <Link className="underline" href={`/${business.username}`}>
                  {process.env.APP_URL?.replace("http://", "").replace("https://", "")}/{business.username}
                </Link>
              ) : (
                <span className="text-slate-500">Not set</span>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Template</div>
            <div className="mt-1 font-medium">{business?.template?.name || "Not selected"}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800" href="/dashboard/profile">
            Edit profile
          </Link>
          <Link className="rounded-lg border px-4 py-2 hover:bg-slate-50" href="/dashboard/templates">
            Choose template
          </Link>
          <Link className="rounded-lg border px-4 py-2 hover:bg-slate-50" href="/dashboard/billing">
            Upgrade
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="font-semibold">Next steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>Set your <Link className="underline" href="/dashboard/profile">business profile</Link> (name, logo, contacts).</li>
          <li>Pick a <Link className="underline" href="/dashboard/templates">template</Link>.</li>
          <li>Publish and share your page link.</li>
        </ol>
      </div>
    </div>
  );
}
