import { prisma } from "@/lib/prisma";
import TemplateRenderer from "@/components/templates/TemplateRenderer";

export default async function DomainPage({ params }: { params: { host: string } }) {
  const host = params.host.toLowerCase();

  const business = await prisma.business.findFirst({
    where: { customDomain: host, domainVerified: true },
    include: { template: true }
  });

  if (!business) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-2xl font-semibold">Domain not connected</h1>
        <p className="mt-2 text-slate-600">
          This domain is not linked to a business page yet.
        </p>
      </main>
    );
  }

  return <TemplateRenderer business={business} />;
}
