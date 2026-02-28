import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  businessName: z.string().min(2).max(80),
  description: z.string().max(500).optional(),
  logoUrl: z.string().url().optional().or(z.literal("")),
  phone: z.string().max(30).optional(),
  email: z.string().email().optional().or(z.literal("")),
  whatsapp: z.string().max(30).optional(),
  address: z.string().max(120).optional(),
  primaryColor: z.string().min(4).max(20).optional()
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).uid as string;

  const body = await req.json();
  const parsed = schema.safeParse({
    ...body,
    username: String(body.username || "").toLowerCase().trim()
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input. Username must be lowercase and URL-safe." }, { status: 400 });
  }

  // Ensure username uniqueness (across other users)
  const existing = await prisma.business.findUnique({ where: { username: parsed.data.username } });
  if (existing && existing.userId !== userId) {
    return NextResponse.json({ error: "Username already taken." }, { status: 409 });
  }

  const data = parsed.data;

  await prisma.business.upsert({
    where: { userId },
    update: {
      username: data.username,
      businessName: data.businessName,
      description: data.description || null,
      logoUrl: data.logoUrl || null,
      phone: data.phone || null,
      email: data.email || null,
      whatsapp: data.whatsapp || null,
      address: data.address || null,
      primaryColor: data.primaryColor || "#111827"
    },
    create: {
      userId,
      username: data.username,
      businessName: data.businessName,
      description: data.description || null,
      logoUrl: data.logoUrl || null,
      phone: data.phone || null,
      email: data.email || null,
      whatsapp: data.whatsapp || null,
      address: data.address || null,
      primaryColor: data.primaryColor || "#111827"
    }
  });

  return NextResponse.json({ ok: true });
}
