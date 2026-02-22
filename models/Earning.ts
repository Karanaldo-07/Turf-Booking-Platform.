import { Schema, model, models } from "mongoose";

const EarningSchema = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    platformCommission: Number,
    ownerNet: Number,
    settled: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Earning = models.Earning || model("Earning", EarningSchema);
