import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import { absoluteUrl } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { priceId, credits, amount } = await req.json();

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: { subscription: true },
  });

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  let stripeCustomerId = user.subscription?.stripeCustomerId;

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      name: user.name ?? undefined,
      metadata: { userId: user.id },
    });
    stripeCustomerId = customer.id;

    await db.subscription.upsert({
      where: { userId: user.id },
      create: { userId: user.id, stripeCustomerId: customer.id },
      update: { stripeCustomerId: customer.id },
    });
  }

  const billingUrl = absoluteUrl("/billing");

  // Credit pack (one-time payment)
  if (credits && amount) {
    const checkoutSession = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount * 100,
            product_data: {
              name: `${credits} Ad Credits`,
              description: `One-time credit pack for InstantAdGenerator`,
            },
          },
          quantity: 1,
        },
      ],
      metadata: { userId: user.id, credits: String(credits), type: "credit_pack" },
      success_url: `${billingUrl}?success=1`,
      cancel_url: `${billingUrl}?canceled=1`,
    });

    return NextResponse.json({ url: checkoutSession.url });
  }

  // Subscription
  const checkoutSession = await stripe.checkout.sessions.create({
    customer: stripeCustomerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { userId: user.id, type: "subscription" },
    success_url: `${billingUrl}?success=1`,
    cancel_url: `${billingUrl}?canceled=1`,
  });

  return NextResponse.json({ url: checkoutSession.url });
}
