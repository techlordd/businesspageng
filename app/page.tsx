import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-4xl font-semibold leading-tight">
            Create a professional one-page business website in minutes.
          </h1>
          <p className="mt-4 text-slate-600">
            Choose a template, add your logo and business details, and publish instantly at
            <span className="font-medium"> businesspage.ng/yourname</span>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/auth/register" className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">
              Get started (Free)
            </Link>
            <Link href="/templates" className="rounded-lg border px-4 py-2 hover:bg-slate-50">
              View templates
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 text-sm text-slate-700">
            <li>✅ Free plan: businesspage.ng/username</li>
            <li>✅ Premium: custom domain + remove branding</li>
            <li>✅ Built-in upgrade via Paystack</li>
          </ul>
        </div>

        <div className="rounded-2xl border bg-slate-50 p-6 shadow-sm">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-slate-200" />
              <div>
                <div className="h-4 w-40 rounded bg-slate-200" />
                <div className="mt-2 h-3 w-56 rounded bg-slate-100" />
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-3 w-5/6 rounded bg-slate-100" />
              <div className="h-3 w-4/6 rounded bg-slate-100" />
            </div>
            <div className="mt-6 flex gap-2">
              <div className="h-9 w-28 rounded bg-slate-900" />
              <div className="h-9 w-24 rounded border bg-white" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
