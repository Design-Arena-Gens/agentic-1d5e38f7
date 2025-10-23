import type { Document } from "mongoose";
import Commission from "../models/Commission.js";
import type { IOrder } from "../models/Order.js";
import type { IUser } from "../models/User.js";
import User from "../models/User.js";
import { sendNotification } from "./firebase.service.js";

const LEVEL_PERCENTAGES = [0.3, 0.1, 0.05];

export async function allocateCommissions(order: IOrder & Document, affiliate: IUser & Document) {
  const chain = await buildUplineChain(affiliate, LEVEL_PERCENTAGES.length);

  for (let level = 0; level < chain.length; level += 1) {
    const earner = chain[level];
    const percentage = LEVEL_PERCENTAGES[level];
    const amount = order.amount * percentage;

    await Commission.create({
      order: order._id,
      earner: earner._id,
      level: level + 1,
      amount,
      status: "pending"
    });

    earner.earnings += amount;
    await earner.save();

    if (Array.isArray(earner.deviceTokens) && earner.deviceTokens.length) {
      for (const token of earner.deviceTokens) {
        try {
          await sendNotification(
            token,
            "Commission earned",
            `You just earned $${amount.toFixed(2)} on order ${order.id}`
          );
        } catch (error) {
          console.error("Failed to send notification", error);
        }
      }
    }
  }
}

async function buildUplineChain(affiliate: IUser & Document, depth: number) {
  const chain: Array<IUser & Document> = [];
  let current: (IUser & Document) | null = affiliate;

  while (current && chain.length < depth) {
    chain.push(current);
    if (!current.sponsor) break;
    current = (await User.findById(current.sponsor)) as (IUser & Document) | null;
  }

  return chain;
}
