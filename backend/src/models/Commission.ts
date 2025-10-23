import { Schema, model, type Document } from "mongoose";

export interface ICommission extends Document {
  order: Schema.Types.ObjectId;
  earner: Schema.Types.ObjectId;
  level: number;
  amount: number;
  status: "pending" | "earned" | "paid";
  createdAt: Date;
  updatedAt: Date;
}

const commissionSchema = new Schema<ICommission>(
  {
    order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    earner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    level: { type: Number, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "earned", "paid"], default: "pending" }
  },
  { timestamps: true }
);

export default model<ICommission>("Commission", commissionSchema);
