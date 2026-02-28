import { prisma } from "@/lib/prisma";
import TemplateRenderer from "@/components/templates/TemplateRenderer";

export default async function BusinessPage({ params }: { params: { username: string } }) {
  const business = await prisma.business.findUnique({
    where: { username: params.username },
    include: { template: true }
  });

  if (!business) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-2xl font-semibold">Business page not found</h1>
        <p className="mt-2 text-slate-600">Check the link and try again.</p>
      </main>
    );
  }

  return <TemplateRenderer business={business} />;
}
