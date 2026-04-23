import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil",
  typescript: true,
});

export const PLANS = {
  FREE: {
    name: "Free",
    credits: 5,
    priceMonthly: 0,
    priceId: null,
  },
  MONTHLY: {
    name: "Pro Monthly",
    credits: 100,
    priceMonthly: 57,
    priceId: process.env.STRIPE_MONTHLY_PRICE_ID!,
  },
  ANNUAL: {
    name: "Pro Annual",
    credits: 100,
    priceYearly: 497,
    priceId: process.env.STRIPE_ANNUAL_PRICE_ID!,
  },
} as const;

export const CREDIT_PACKS = [
  { credits: 50, price: 29, label: "Starter Pack" },
  { credits: 150, price: 69, label: "Growth Pack" },
  { credits: 500, price: 179, label: "Scale Pack" },
];
