import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Webhook signature failed" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      if (!userId) break;

      if (session.metadata?.type === "credit_pack") {
        const credits = parseInt(session.metadata.credits ?? "0");
        await db.$transaction([
          db.user.update({ where: { id: userId }, data: { credits: { increment: credits } } }),
          db.creditPurchase.create({
            data: {
              userId,
              credits,
              amountCents: session.amount_total ?? 0,
              stripePaymentId: session.payment_intent as string,
            },
          }),
        ]);
      }
      break;
    }

    case "invoice.payment_succeeded": {
      const invoice = event.data.object as Stripe.Invoice;
      const subId = (invoice as { subscription?: string }).subscription;
      if (!subId) break;

      const sub = await stripe.subscriptions.retrieve(subId);
      const userId = sub.metadata?.userId;
      if (!userId) break;

      const priceId = sub.items.data[0]?.price.id;
      const isAnnual = priceId === process.env.STRIPE_ANNUAL_PRICE_ID;

      await db.$transaction([
        db.subscription.update({
          where: { userId },
          data: {
            stripeSubscriptionId: sub.id,
            stripePriceId: priceId,
            stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
            status: "ACTIVE",
            plan: isAnnual ? "ANNUAL" : "MONTHLY",
          },
        }),
        db.user.update({
          where: { id: userId },
          data: {
            plan: isAnnual ? "ANNUAL" : "MONTHLY",
            credits: { increment: 100 },
          },
        }),
      ]);
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const userId = sub.metadata?.userId;
      if (!userId) break;

      await db.$transaction([
        db.subscription.update({ where: { userId }, data: { status: "CANCELED", plan: "FREE" } }),
        db.user.update({ where: { id: userId }, data: { plan: "FREE" } }),
      ]);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
