import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TemplatePicker from "@/components/TemplatePicker";

export default async function DashboardTemplatesPage() {
  const session = await getServerSession(authOptions);
  const userId = (session as any).uid as string;

  const templates = await prisma.template.findMany({ orderBy: [{ isPremium: "asc" }, { name: "asc" }] });
  const business = await prisma.business.findUnique({ where: { userId } });

  return (
    <div className="rounded-2xl border p-6">
      <h1 className="text-xl font-semibold">Choose a template</h1>
      <p className="mt-2 text-slate-600">Pick a template for your business page.</p>
      <div className="mt-6">
        <TemplatePicker templates={templates} selectedTemplateId={business?.templateId || null} userPlan={(session as any).plan} />
      </div>
    </div>
  );
}
