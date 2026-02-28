import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import BillingClient from "@/components/BillingClient";

export default async function BillingPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="rounded-2xl border p-6">
      <h1 className="text-xl font-semibold">Billing</h1>
      <p className="mt-2 text-slate-600">Upgrade to Premium to connect a custom domain and remove branding.</p>
      <div className="mt-6">
        <BillingClient plan={(session as any).plan} />
      </div>
    </div>
  );
}
