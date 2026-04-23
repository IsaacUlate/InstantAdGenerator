import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(100),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input." }, { status: 400 });
    }

    const { name, email, password } = parsed.data;
    const normalizedEmail = email.toLowerCase().trim();

    const existing = await db.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered." }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);

    // Check for a pending Gumroad purchase made before registration
    const pending = await db.pendingPurchase.findUnique({ where: { email: normalizedEmail } });

    await db.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email: normalizedEmail,
          password: hashed,
          credits: pending ? pending.credits : 5,
          plan: pending ? pending.plan : "FREE",
          planStatus: pending ? "active" : "free",
          ...(pending?.productPermalink ? { gumroadProductPermalink: pending.productPermalink } : {}),
          ...(pending?.subscriptionId ? { gumroadSubscriptionId: pending.subscriptionId } : {}),
        },
      });

      if (pending) {
        await tx.creditPurchase.create({
          data: {
            userId: user.id,
            credits: pending.credits,
            amountCents: 0,
            gumroadSaleId: pending.saleId,
          },
        });
        await tx.pendingPurchase.delete({ where: { email: normalizedEmail } });
      }
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
