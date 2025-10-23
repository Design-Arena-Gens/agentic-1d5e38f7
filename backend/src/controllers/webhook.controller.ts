import type { Request, Response } from "express";
import { stripe } from "../services/stripe.service.js";
import Order from "../models/Order.js";

export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers["stripe-signature"];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secret || !signature) {
    return res.status(400).json({ message: "Missing Stripe webhook signature" });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, signature, secret);
  } catch (error) {
    console.error("Webhook signature verification failed", error);
    return res.status(400).json({ message: "Invalid signature" });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as { metadata?: Record<string, string>; id: string };
    if (session.metadata?.orderId) {
      await Order.findByIdAndUpdate(session.metadata.orderId, { status: "paid" });
    }
  }

  res.json({ received: true });
}
