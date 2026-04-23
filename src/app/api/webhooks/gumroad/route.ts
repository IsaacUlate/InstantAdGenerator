import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getPlanFromPermalink, isSubscription } from "@/lib/gumroad";
import { Plan } from "@prisma/client";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const data = Object.fromEntries(formData.entries()) as Record<string, string>;

  const event = data.alert_name ?? "sale";
  const email = (data.email ?? "").toLowerCase().trim();
  const permalink = data.product_permalink ?? "";
  const productName = data.product_name ?? "";
  const saleId = data.sale_id ?? "";
  const subscriptionId = data.subscription_id ?? "";
  const variant = data.variants ?? data.variant ?? "";
  const priceCents = parseInt(data.price ?? "0") || 0;

  if (!email) {
    return NextResponse.json({ status: "error", detail: "no email" }, { status: 400 });
  }

  const { plan, credits } = getPlanFromPermalink(permalink, variant, priceCents);
  const isRecurring = isSubscription(permalink, variant);

  if (["sale", "subscription_restarted", "subscription_updated"].includes(event)) {
    const user = await db.user.findUnique({ where: { email } });

    if (user) {
      await db.user.update({
        where: { email },
        data: {
          credits: { increment: credits },
          plan: plan as Plan,
          planStatus: "active",
          gumroadProductPermalink: permalink,
          ...(subscriptionId ? { gumroadSubscriptionId: subscriptionId } : {}),
        },
      });

      if (!isRecurring) {
        await db.creditPurchase.create({
          data: { userId: user.id, credits, amountCents: priceCents, gumroadSaleId: saleId },
        });
      }

      await db.pendingPurchase.deleteMany({ where: { email } });
      return NextResponse.json({ status: "ok", email, credits, plan });
    }

    // User hasn't registered yet — save for when they do
    await db.pendingPurchase.upsert({
      where: { email },
      create: {
        email,
        productPermalink: permalink,
        productName,
        saleId,
        subscriptionId,
        credits,
        plan: plan as Plan,
      },
      update: {
        productPermalink: permalink,
        credits,
        plan: plan as Plan,
        subscriptionId,
      },
    });

    return NextResponse.json({ status: "pending", email });
  }

  if (["subscription_ended", "subscription_cancelled", "refunded", "disputed"].includes(event)) {
    const user = await db.user.findUnique({ where: { email } });
    if (user) {
      await db.user.update({
        where: { email },
        data: {
          plan: "FREE",
          planStatus: "cancelled",
          gumroadSubscriptionId: null,
          gumroadProductPermalink: null,
        },
      });
    }
    return NextResponse.json({ status: "cancelled", email });
  }

  return NextResponse.json({ status: "ignored", event });
}
