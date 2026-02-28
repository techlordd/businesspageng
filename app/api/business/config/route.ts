import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  headline: z.string().max(120).optional(),
  subheadline: z.string().max(160).optional(),
  ctaText: z.string().max(40).optional(),
  showAddress: z.boolean().optional()
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).uid as string;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  // Ensure business exists
  await prisma.business.upsert({
    where: { userId },
    update: { customConfig: parsed.data as any },
    create: {
      userId,
      username: `user-${userId.slice(0, 8)}`,
      businessName: "My Business",
      customConfig: parsed.data as any
    }
  });

  return NextResponse.json({ ok: true });
}
