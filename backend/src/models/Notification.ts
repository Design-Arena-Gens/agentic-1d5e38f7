import { Schema, model, type Document } from "mongoose";

export interface INotification extends Document {
  user: Schema.Types.ObjectId;
  title: string;
  body: string;
  type: string;
  metadata?: Record<string, unknown>;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    type: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed },
    readAt: { type: Date }
  },
  { timestamps: true }
);

export default model<INotification>("Notification", notificationSchema);
