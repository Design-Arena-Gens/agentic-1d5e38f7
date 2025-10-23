import Stripe from "stripe";

const stripeSecret = process.env.STRIPE_SECRET_KEY;

if (!stripeSecret) {
  throw new Error("STRIPE_SECRET_KEY is missing");
}

export const stripe = new Stripe(stripeSecret, { apiVersion: "2024-04-10" });

export async function createCheckoutSession(params: {
  amount: number;
  productName: string;
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: params.productName },
          unit_amount: Math.round(params.amount * 100)
        },
        quantity: 1
      }
    ],
    mode: "payment",
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: params.metadata
  });

  return session;
}
