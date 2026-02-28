import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TemplateBuilderForm from "@/components/TemplateBuilderForm";

export default async function BuilderPage() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const business = await prisma.business.findUnique({ where: { userId } });

  return (
    <div className="rounded-2xl border p-6">
      <h1 className="text-xl font-semibold">Template Builder</h1>
      <p className="mt-2 text-slate-600">Customize headline and CTA text without coding.</p>
      <div className="mt-6">
        <TemplateBuilderForm initial={(business?.customConfig as any) || {}} />
      </div>
    </div>
  );
}
