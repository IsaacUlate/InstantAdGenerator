import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export type AdAngle =
  | "PAIN"
  | "DESIRE"
  | "OBJECTION"
  | "TRANSFORMATION"
  | "URGENCY"
  | "SOCIAL_PROOF";

export type CreativeType = "COPY" | "IMAGE_PROMPT" | "VIDEO_SCRIPT" | "HOOK";

const angleDescriptions: Record<AdAngle, string> = {
  PAIN: "Focus on the customer's pain point and frustration. Make them feel understood.",
  DESIRE: "Focus on what the customer wants and dreams about. Paint the ideal outcome.",
  OBJECTION: "Address the main objections and skepticism. Overcome resistance.",
  TRANSFORMATION: "Show the before/after journey. Highlight the transformation.",
  URGENCY: "Create FOMO and urgency. Limited time, limited spots, act now.",
  SOCIAL_PROOF: "Use testimonials, results, and social validation to build trust.",
};

export async function generateAdCreative({
  productName,
  productDescription,
  targetAudience,
  angle,
  type,
  platform,
}: {
  productName: string;
  productDescription: string;
  targetAudience: string;
  angle: AdAngle;
  type: CreativeType;
  platform: string;
}) {
  const typePrompts: Record<CreativeType, string> = {
    COPY: `Write a high-converting ad copy for ${platform}. Include headline, body text, and CTA. Max 300 words.`,
    IMAGE_PROMPT: `Write a detailed image generation prompt for an ad visual. Be specific about style, colors, composition, and mood.`,
    VIDEO_SCRIPT: `Write a 30-60 second video ad script with hook, body, and CTA. Include visual direction notes.`,
    HOOK: `Write 5 scroll-stopping ad hooks/headlines. Each should be under 15 words and highly compelling.`,
  };

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are an expert direct-response copywriter specializing in high-converting digital ads.

Product: ${productName}
Description: ${productDescription}
Target Audience: ${targetAudience}
Ad Angle: ${angle} - ${angleDescriptions[angle]}
Platform: ${platform}

Task: ${typePrompts[type]}

Write only the ad creative. No explanations, no commentary.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type");
  return content.text;
}
