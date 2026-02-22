import { Schema, model, models } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: String, enum: ["monthly", "yearly"], required: true },
    price: Number,
    startsAt: Date,
    endsAt: Date,
    status: { type: String, enum: ["active", "expired"], default: "active" }
  },
  { timestamps: true }
);

export const Subscription = models.Subscription || model("Subscription", SubscriptionSchema);
