import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

function ipHash(ip: string) {
  return crypto.createHash("sha256").update(ip).digest("hex");
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const businessId = String(body.businessId || "");
  const type = String(body.type || "");
  if (!businessId || !type) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const ua = req.headers.get("user-agent") || "";

  await prisma.clickEvent.create({
    data: {
      businessId,
      type,
      target: body.target || null,
      path: body.path || null,
      referrer: body.referrer || null,
      userAgent: ua || null,
      ipHash: ip ? ipHash(ip) : null
    }
  });

  return NextResponse.json({ ok: true });
}
