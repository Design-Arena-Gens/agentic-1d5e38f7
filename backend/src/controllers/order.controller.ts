import type { Response } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";
import { createCheckoutSession } from "../services/stripe.service.js";
import { allocateCommissions } from "../services/commission.service.js";

export async function listOrders(req: AuthenticatedRequest, res: Response) {
  const filter = req.user?.role === "affiliate" ? { affiliate: req.user.id } : {};
  const orders = await Order.find(filter).populate("product").populate("affiliate");
  res.json(orders);
}

export async function createOrder(req: AuthenticatedRequest, res: Response) {
  const { productId, customerEmail, affiliateId, successUrl, cancelUrl } = req.body;
  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const affiliate = await User.findOne({ affiliateId });
  if (!affiliate) {
    return res.status(404).json({ message: "Affiliate not found" });
  }

  const order = await Order.create({
    user: affiliate._id,
    affiliate: affiliate._id,
    product: product._id,
    amount: product.price,
    status: "pending"
  });

  const session = await createCheckoutSession({
    amount: product.price,
    productName: product.name,
    successUrl,
    cancelUrl,
    metadata: {
      orderId: order.id,
      affiliateId: affiliate.affiliateId
    }
  });

  order.stripeSessionId = session.id;
  await order.save();

  await allocateCommissions(order, affiliate);

  res.status(201).json({ orderId: order.id, checkoutUrl: session.url, sessionId: session.id });
}
