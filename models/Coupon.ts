import { Schema, model, models } from "mongoose";

const CouponSchema = new Schema(
  {
    code: { type: String, unique: true },
    discountType: { type: String, enum: ["flat", "percent"], default: "percent" },
    discountValue: Number,
    maxDiscount: Number,
    minAmount: Number,
    validTill: Date,
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Coupon = models.Coupon || model("Coupon", CouponSchema);
