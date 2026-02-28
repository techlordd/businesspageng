import Link from "next/link";

export default function BillingCallbackPage({ searchParams }: { searchParams: { reference?: string } }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-semibold">Payment received</h1>
      <p className="mt-2 text-slate-600">
        If your payment was successful, your Premium access will be activated shortly.
        Reference: <span className="font-mono">{searchParams.reference || "—"}</span>
      </p>
      <div className="mt-6 flex gap-3">
        <Link className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800" href="/dashboard">
          Go to dashboard
        </Link>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Note: Access is activated via Paystack webhook for security.
      </p>
    </main>
  );
}
