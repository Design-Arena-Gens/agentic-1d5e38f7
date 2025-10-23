import type { Response } from "express";
import Product from "../models/Product.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

export async function listProducts(_req: AuthenticatedRequest, res: Response) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
}

export async function createProduct(req: AuthenticatedRequest, res: Response) {
  const { name, description, price, type, commissionRate, inventory, mediaUrl } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const product = await Product.create({
    name,
    description,
    price,
    type,
    commissionRate,
    inventory,
    mediaUrl,
    createdBy: req.user.id
  });

  res.status(201).json(product);
}

export async function updateProduct(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const update = await Product.findByIdAndUpdate(id, req.body, { new: true });
  res.json(update);
}

export async function deleteProduct(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.status(204).send();
}
