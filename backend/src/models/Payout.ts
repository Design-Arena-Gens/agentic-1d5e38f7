import { Schema, model, type Document } from "mongoose";

export interface IPayout extends Document {
  user: Schema.Types.ObjectId;
  amount: number;
  status: "pending" | "processing" | "paid" | "failed";
  destination: string;
  initiatedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const payoutSchema = new Schema<IPayout>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "paid", "failed"],
      default: "pending"
    },
    destination: { type: String, required: true },
    initiatedBy: { type: String, required: true }
  },
  { timestamps: true }
);

export default model<IPayout>("Payout", payoutSchema);
