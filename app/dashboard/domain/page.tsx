import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DomainForm from "@/components/DomainForm";

export default async function DomainPage() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const business = await prisma.business.findUnique({ where: { userId } });

  return (
    <div className="rounded-2xl border p-6">
      <h1 className="text-xl font-semibold">Custom Domain</h1>
      {(session as any).plan !== "PREMIUM" ? (
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          Custom domains are available on the Premium plan. Upgrade from Billing.
        </div>
      ) : (
        <div className="mt-6">
          <DomainForm initialDomain={business?.customDomain || ""} />
          <div className="mt-4 text-sm text-slate-600">
            After saving, you’ll point your domain DNS to this app. Domain verification can be done by admin for now (domainVerified flag). Next upgrade: automatic DNS verification.
          </div>
        </div>
      )}
    </div>
  );
}
