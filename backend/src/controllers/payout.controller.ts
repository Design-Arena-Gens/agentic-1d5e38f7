import type { Response } from "express";
import Payout from "../models/Payout.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

export async function requestPayout(req: AuthenticatedRequest, res: Response) {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { amount, destination } = req.body as { amount: number; destination: string };
  if (!amount || !destination) {
    return res.status(400).json({ message: "Missing payout details" });
  }

  const payout = await Payout.create({
    user: req.user.id,
    amount,
    destination,
    initiatedBy: "manual",
    status: "pending"
  });

  res.status(201).json(payout);
}

export async function listPayouts(req: AuthenticatedRequest, res: Response) {
  const filter = req.user?.role === "affiliate" ? { user: req.user.id } : {};
  const payouts = await Payout.find(filter).sort({ createdAt: -1 });
  res.json(payouts);
}
