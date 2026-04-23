import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateAdCreative, AdAngle, CreativeType } from "@/lib/anthropic";
import { z } from "zod";

const schema = z.object({
  productName: z.string().min(1).max(100),
  productDescription: z.string().min(10).max(500),
  targetAudience: z.string().min(5).max(200),
  angle: z.enum(["PAIN", "DESIRE", "OBJECTION", "TRANSFORMATION", "URGENCY", "SOCIAL_PROOF"]),
  type: z.enum(["COPY", "IMAGE_PROMPT", "VIDEO_SCRIPT", "HOOK"]),
  platform: z.enum(["META", "TIKTOK", "YOUTUBE", "GOOGLE"]).default("META"),
});

const creditCost: Record<string, number> = {
  COPY: 1,
  HOOK: 1,
  IMAGE_PROMPT: 1,
  VIDEO_SCRIPT: 3,
};

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { productName, productDescription, targetAudience, angle, type, platform } = parsed.data;
  const cost = creditCost[type] ?? 1;

  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user || user.credits < cost) {
    return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
  }

  try {
    const output = await generateAdCreative({
      productName,
      productDescription,
      targetAudience,
      angle: angle as AdAngle,
      type: type as CreativeType,
      platform,
    });

    const [creative] = await db.$transaction([
      db.creative.create({
        data: {
          userId: session.user.id,
          title: `${productName} — ${angle} ${type}`,
          angle: angle as AdAngle,
          type: type as CreativeType,
          prompt: `${productName}: ${productDescription}`,
          output,
          platform: platform as "META" | "TIKTOK" | "YOUTUBE" | "GOOGLE",
          creditsUsed: cost,
        },
      }),
      db.user.update({
        where: { id: session.user.id },
        data: { credits: { decrement: cost } },
      }),
    ]);

    return NextResponse.json({ creative, creditsRemaining: user.credits - cost });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
