import { Schema, model, type Document, type Model, Types } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone?: string;
  affiliateId: string;
  role: "affiliate" | "admin";
  sponsor?: Types.ObjectId;
  earnings: number;
  stripeCustomerId?: string;
  deviceTokens: string[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String },
    affiliateId: { type: String, required: true, unique: true },
    role: { type: String, enum: ["affiliate", "admin"], default: "affiliate" },
    sponsor: { type: Schema.Types.ObjectId, ref: "User" },
    earnings: { type: Number, default: 0 },
    stripeCustomerId: { type: String },
    deviceTokens: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default (model<IUser>("User", userSchema) as Model<IUser>);
