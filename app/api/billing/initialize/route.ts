import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  plan: z.enum(["monthly", "yearly"])
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).uid as string;
  const email = session.user?.email || "";

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid plan" }, { status: 400 });

  const planCode =
    parsed.data.plan === "yearly"
      ? process.env.PAYSTACK_PLAN_YEARLY
      : process.env.PAYSTACK_PLAN_MONTHLY;

  if (!planCode) return NextResponse.json({ error: "Paystack plan code not set" }, { status: 500 });

  const reference = `bp_${userId}_${Date.now()}`;

  await prisma.payment.create({
    data: {
      userId,
      reference,
      status: "pending",
      plan: "PREMIUM"
    }
  });

  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      reference,
      plan: planCode,
      callback_url: `${process.env.APP_URL}/billing/callback`,
      metadata: { userId, billingPlan: parsed.data.plan }
    })
  });

  const data = await res.json();

  if (!data.status) {
    return NextResponse.json({ error: data.message || "Paystack init failed" }, { status: 400 });
  }

  return NextResponse.json({ authorizationUrl: data.data.authorization_url });
}
