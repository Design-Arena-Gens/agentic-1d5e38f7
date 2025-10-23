import type { Response } from "express";
import Commission from "../models/Commission.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

export async function listCommissions(req: AuthenticatedRequest, res: Response) {
  const filter = req.user?.role === "affiliate" ? { earner: req.user.id } : {};
  const commissions = await Commission.find(filter)
    .populate("order")
    .populate("earner")
    .sort({ createdAt: -1 });
  res.json(commissions);
}
