import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: "affiliate" | "admin";
  };
}

const secret = process.env.JWT_SECRET;

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!secret) {
    return res.status(500).json({ message: "JWT secret missing" });
  }

  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const [, token] = header.split(" ");
  if (!token) {
    return res.status(401).json({ message: "Invalid authorization header" });
  }

  try {
    const decoded = jwt.verify(token, secret) as { userId: string; role: "affiliate" | "admin" };
    req.user = { id: decoded.userId, role: decoded.role };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  next();
}
