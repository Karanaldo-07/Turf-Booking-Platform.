import { Schema, model, models } from "mongoose";

const BookingSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    turf: { type: Schema.Types.ObjectId, ref: "Turf", required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    duration: { type: Number, default: 1 },
    status: { type: String, enum: ["pending", "confirmed", "cancelled", "rejected"], default: "pending" },
    totalAmount: Number,
    commission: Number,
    ownerAmount: Number,
    paymentStatus: { type: String, enum: ["unpaid", "paid", "refunded"], default: "unpaid" }
  },
  { timestamps: true }
);

export const Booking = models.Booking || model("Booking", BookingSchema);
