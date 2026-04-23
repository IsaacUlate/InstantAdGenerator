export const GUMROAD_PRODUCTS = {
  MONTHLY: {
    name: "Pro Monthly",
    permalink: process.env.NEXT_PUBLIC_GUMROAD_MONTHLY_PERMALINK ?? "iad-pro-monthly",
    credits: 100,
    plan: "MONTHLY" as const,
    price: 57,
  },
  ANNUAL: {
    name: "Pro Annual",
    permalink: process.env.NEXT_PUBLIC_GUMROAD_ANNUAL_PERMALINK ?? "iad-pro-annual",
    credits: 100,
    plan: "ANNUAL" as const,
    price: 497,
  },
} as const;

export const CREDIT_PACKS = [
  {
    label: "Starter Pack",
    credits: 50,
    price: 29,
    permalink: process.env.NEXT_PUBLIC_GUMROAD_PACK_50_PERMALINK ?? "iad-credits-50",
  },
  {
    label: "Growth Pack",
    credits: 150,
    price: 69,
    permalink: process.env.NEXT_PUBLIC_GUMROAD_PACK_150_PERMALINK ?? "iad-credits-150",
  },
  {
    label: "Scale Pack",
    credits: 500,
    price: 179,
    permalink: process.env.NEXT_PUBLIC_GUMROAD_PACK_500_PERMALINK ?? "iad-credits-500",
  },
];

export function getPlanFromPermalink(permalink: string, variant: string, priceCents: number) {
  const p = permalink.toLowerCase();
  const v = variant.toLowerCase();

  if (p.includes("annual") || v.includes("annual")) return { plan: "ANNUAL" as const, credits: 100 };
  if (p.includes("monthly") || v.includes("monthly")) return { plan: "MONTHLY" as const, credits: 100 };
  if (p.includes("500") || v.includes("500")) return { plan: "FREE" as const, credits: 500 };
  if (p.includes("150") || v.includes("150")) return { plan: "FREE" as const, credits: 150 };
  if (p.includes("50") || v.includes("50")) return { plan: "FREE" as const, credits: 50 };

  // Fallback by price
  if (priceCents >= 49700) return { plan: "ANNUAL" as const, credits: 100 };
  if (priceCents >= 5700) return { plan: "MONTHLY" as const, credits: 100 };
  if (priceCents >= 17900) return { plan: "FREE" as const, credits: 500 };
  if (priceCents >= 6900) return { plan: "FREE" as const, credits: 150 };

  return { plan: "FREE" as const, credits: 50 };
}

export function isSubscription(permalink: string, variant: string) {
  const p = (permalink + variant).toLowerCase();
  return p.includes("monthly") || p.includes("annual");
}

export function gumroadUrl(permalink: string) {
  return `https://instantadgenerator.gumroad.com/l/${permalink}`;
}
