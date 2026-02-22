import { Schema, model, models } from "mongoose";

const PaymentSchema = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    amount: Number,
    status: { type: String, enum: ["created", "captured", "failed", "refunded"], default: "created" },
    method: String
  },
  { timestamps: true }
);

export const Payment = models.Payment || model("Payment", PaymentSchema);
