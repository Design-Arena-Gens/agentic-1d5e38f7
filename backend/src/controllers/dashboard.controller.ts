import type { Response } from "express";
import Order from "../models/Order.js";
import Commission from "../models/Commission.js";
import User from "../models/User.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

export async function overview(req: AuthenticatedRequest, res: Response) {
  const userId = req.user?.role === "affiliate" ? req.user.id : undefined;

  const [orders, commissions, affiliates] = await Promise.all([
    Order.find(userId ? { affiliate: userId } : {}).sort({ createdAt: -1 }).limit(10).populate("product"),
    Commission.find(userId ? { earner: userId } : {}).sort({ createdAt: -1 }).limit(50),
    User.find(userId ? { sponsor: userId } : {})
  ]);

  const totalEarnings = commissions.reduce((sum, commission) => sum + commission.amount, 0);
  const monthlyVolume = orders.reduce((sum, order) => sum + order.amount, 0);

  res.json({
    metrics: [
      { name: "Total Earnings", value: totalEarnings, delta: 0 },
      { name: "Active Affiliates", value: affiliates.length, delta: 0 },
      { name: "Monthly Volume", value: monthlyVolume, delta: 0 },
      { name: "Pending Payouts", value: 0, delta: 0 }
    ],
    recentOrders: orders.map((order) => ({
      id: order.id,
      product: (order.product as any)?.name ?? "Product",
      customer: order.user.toString(),
      amount: order.amount,
      status: order.status,
      createdAt: order.createdAt
    })),
    downline: affiliates.map((affiliate) => ({
      id: affiliate.affiliateId,
      name: affiliate.name,
      level: 1,
      active: true
    }))
  });
}
