import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  domain: z.string().max(253).optional()
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if ((session as any).plan !== "PREMIUM") {
    return NextResponse.json({ error: "Premium plan required." }, { status: 403 });
  }

  const userId = (session as any).uid as string;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const domain = (parsed.data.domain || "").trim().toLowerCase();

  await prisma.business.upsert({
    where: { userId },
    update: { customDomain: domain || null, domainVerified: false },
    create: {
      userId,
      username: `user-${userId.slice(0, 8)}`,
      businessName: "My Business",
      customDomain: domain || null,
      domainVerified: false
    }
  });

  return NextResponse.json({ ok: true });
}
