import { Schema, model, type Document } from "mongoose";

export interface IOrder extends Document {
  user: Schema.Types.ObjectId;
  affiliate: Schema.Types.ObjectId;
  product: Schema.Types.ObjectId;
  amount: number;
  status: "pending" | "paid" | "refunded";
  stripeSessionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    affiliate: { type: Schema.Types.ObjectId, ref: "User", required: true },
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "paid", "refunded"], default: "pending" },
    stripeSessionId: { type: String }
  },
  { timestamps: true }
);

export default model<IOrder>("Order", orderSchema);
