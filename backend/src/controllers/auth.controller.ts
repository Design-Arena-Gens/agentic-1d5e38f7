import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generateAffiliateId } from "../utils/generateAffiliateId.js";
import { signToken } from "../utils/token.js";

export async function register(req: Request, res: Response) {
  const { name, email, password, phone, referralId } = req.body as {
    name: string;
    email: string;
    password: string;
    phone?: string;
    referralId?: string;
  };

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const affiliateId = generateAffiliateId();

  let sponsorId;
  if (referralId) {
    const sponsor = await User.findOne({ affiliateId: referralId });
    sponsorId = sponsor?._id;
  }

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    affiliateId,
    sponsor: sponsorId
  });

  const token = signToken({ userId: user.id, role: user.role });

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      affiliateId: user.affiliateId,
      role: user.role
    }
  });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  if (!email || !password) {
    return res.status(400).json({ message: "Missing credentials" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken({ userId: user.id, role: user.role });

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      affiliateId: user.affiliateId,
      role: user.role
    }
  });
}

export async function socialLogin(req: Request, res: Response) {
  const { provider } = req.params;
  const { token } = req.body as { token: string };

  if (!token) {
    return res.status(400).json({ message: "Missing provider token" });
  }

  // In a production integration, validate token via provider SDK.
  const email = `${token}@${provider}.example.com`;
  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name: provider === "google" ? "Google User" : "Facebook User",
      email,
      password: await bcrypt.hash(token, 10),
      affiliateId: generateAffiliateId(),
      role: "affiliate"
    });
  }

  const jwtToken = signToken({ userId: user.id, role: user.role });
  return res.json({
    token: jwtToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      affiliateId: user.affiliateId,
      role: user.role
    }
  });
}
