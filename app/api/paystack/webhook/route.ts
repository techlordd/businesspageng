import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}

export async function POST(req: Request) {
  const signature = req.headers.get("x-paystack-signature") || "";
  const rawBody = await req.text();

  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY || "")
    .update(rawBody)
    .digest("hex");

  if (hash !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody);

  // Most important: charge.success (initial payment + renewals)
  if (event.event === "charge.success") {
    const p = event.data;
    const reference: string = p.reference;
    const userId: string | undefined = p.metadata?.userId;
    const billingPlan: "monthly" | "yearly" | undefined = p.metadata?.billingPlan;

    if (!userId) {
      // If missing metadata, you can match by customer/email (advanced).
      return NextResponse.json({ received: true });
    }

    // Update payment row (idempotent-ish)
    await prisma.payment.updateMany({
      where: { reference },
      data: {
        status: "paid",
        amount: p.amount || 0,
        currency: p.currency || "NGN",
        paidAt: p.paid_at ? new Date(p.paid_at) : new Date()
      }
    });

    // Upgrade user to premium
    await prisma.user.update({
      where: { id: userId },
      data: { plan: "PREMIUM" }
    });

    const periodEnd =
      billingPlan === "yearly" ? addDays(new Date(), 365) : addDays(new Date(), 30);

    await prisma.subscription.upsert({
      where: { userId },
      update: {
        status: "active",
        customerCode: p.customer?.customer_code || null,
        currentPeriodEnd: periodEnd
      },
      create: {
        userId,
        status: "active",
        customerCode: p.customer?.customer_code || null,
        currentPeriodEnd: periodEnd
      }
    });

    return NextResponse.json({ received: true });
  }

  // Optional: store subscription details (payload may vary)
  if (event.event === "subscription.create") {
    const s = event.data;
    const customerCode = s.customer?.customer_code || null;
    const subscriptionCode = s.subscription_code || null;
    const emailToken = s.email_token || null;

    // If you can map this to a user, update Subscription record.
    // You can also capture it during charge.success via verify call if needed.
    return NextResponse.json({ received: true });
  }

  return NextResponse.json({ received: true });
}
