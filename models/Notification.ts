import { Schema, model, models } from "mongoose";

const NotificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    title: String,
    message: String,
    type: { type: String, enum: ["email", "whatsapp", "in-app", "broadcast"], default: "in-app" },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Notification = models.Notification || model("Notification", NotificationSchema);
