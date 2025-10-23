import { Schema, model, type Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description?: string;
  price: number;
  type: "digital" | "physical" | "subscription";
  commissionRate: number;
  inventory?: number;
  mediaUrl?: string;
  createdBy: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    type: { type: String, enum: ["digital", "physical", "subscription"], default: "digital" },
    commissionRate: { type: Number, required: true },
    inventory: { type: Number },
    mediaUrl: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default model<IProduct>("Product", productSchema);
