import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-12-18.acacia" as any,
  typescript: true,
});

export const PLANS = {
  FREE: "free",
  BASIC: "basic",
  PREMIUM: "premium",
};

export const PRICING_MAP = {
  [PLANS.BASIC]: {
    price_id: "price_mock_basic_123", // Remplacer par l'ID réel de votre dashboard Stripe
    amount: 999, 
  },
  [PLANS.PREMIUM]: {
    price_id: "price_mock_premium_456", // Remplacer par l'ID réel de votre dashboard Stripe
    amount: 1999,
  },
};

export function getPlanFromPriceId(priceId: string) {
    if (priceId === PRICING_MAP[PLANS.BASIC].price_id) return PLANS.BASIC;
    if (priceId === PRICING_MAP[PLANS.PREMIUM].price_id) return PLANS.PREMIUM;
    return PLANS.FREE;
}
