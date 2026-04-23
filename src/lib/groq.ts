import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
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
  PAIN: "Focus on the customer's pain point and frustration. Make them feel deeply understood.",
  DESIRE: "Focus on what the customer wants and dreams about. Paint the ideal outcome vividly.",
  OBJECTION: "Address the main objections and skepticism head-on. Overcome resistance.",
  TRANSFORMATION: "Show the before/after journey. Highlight the life-changing transformation.",
  URGENCY: "Create FOMO and urgency. Limited time, limited spots, act now or lose out.",
  SOCIAL_PROOF: "Use testimonials, results, and social validation to build instant trust.",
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
    COPY: `Write a high-converting ad copy for ${platform}. Include a punchy headline, persuasive body text, and a strong CTA. Max 300 words.`,
    IMAGE_PROMPT: `Write a detailed image generation prompt for an ad visual. Be specific about style, colors, composition, mood, and subject. Format it ready to paste into Midjourney or DALL-E.`,
    VIDEO_SCRIPT: `Write a 30-60 second video ad script with a strong hook (first 3 seconds), body, and CTA. Include visual direction notes in [brackets].`,
    HOOK: `Write 5 scroll-stopping ad hooks/headlines. Each must be under 15 words, highly compelling, and use the angle below.`,
  };

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "You are an expert direct-response copywriter specializing in high-converting digital ads. Write only the ad creative — no explanations, no meta-commentary, no introductions.",
      },
      {
        role: "user",
        content: `Product: ${productName}
Description: ${productDescription}
Target Audience: ${targetAudience}
Ad Angle: ${angle} — ${angleDescriptions[angle]}
Platform: ${platform}

Task: ${typePrompts[type]}`,
      },
    ],
    temperature: 0.8,
    max_tokens: 1024,
  });

  const text = completion.choices[0]?.message?.content;
  if (!text) throw new Error("Empty response from Groq");
  return text;
}
