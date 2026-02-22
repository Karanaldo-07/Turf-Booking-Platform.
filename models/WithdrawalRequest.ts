import { Schema, model, models } from "mongoose";

const WithdrawalRequestSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: Number,
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    remarks: String
  },
  { timestamps: true }
);

export const WithdrawalRequest = models.WithdrawalRequest || model("WithdrawalRequest", WithdrawalRequestSchema);
