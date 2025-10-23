import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";

interface TokenPayload {
  userId: string;
  role: "affiliate" | "admin";
}

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }
  return secret;
}

export function signToken(payload: TokenPayload, expiresIn: SignOptions["expiresIn"] = "7d") {
  return jwt.sign(payload, getSecret(), { expiresIn });
}

export function verifyToken(token: string) {
  const decoded = jwt.verify(token, getSecret());
  const payload = typeof decoded === "string" ? (JSON.parse(decoded) as JwtPayload) : decoded;

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid token payload");
  }

  const typed = payload as JwtPayload & TokenPayload;
  if (!typed.userId || !typed.role) {
    throw new Error("Token payload missing claims");
  }

  return { userId: typed.userId, role: typed.role };
}
