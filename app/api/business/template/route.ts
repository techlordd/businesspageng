import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  templateId: z.string().min(1)
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).uid as string;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const template = await prisma.template.findUnique({ where: { id: parsed.data.templateId } });
  if (!template) return NextResponse.json({ error: "Template not found" }, { status: 404 });

  if (template.isPremium && (session as any).plan !== "PREMIUM") {
    return NextResponse.json({ error: "Upgrade to Premium to use this template." }, { status: 403 });
  }

  // Ensure business exists, else create minimal one (requires profile later)
  await prisma.business.upsert({
    where: { userId },
    update: { templateId: template.id },
    create: {
      userId,
      username: `user-${userId.slice(0, 8)}`,
      businessName: "My Business",
      templateId: template.id
    }
  });

  return NextResponse.json({ ok: true });
}
