import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: String,
    role: { type: String, enum: ["user", "owner", "admin"], default: "user" },
    city: String,
    phone: String,
    favorites: [{ type: Schema.Types.ObjectId, ref: "Turf" }],
    walletBalance: { type: Number, default: 0 },
    referralCode: String
  },
  { timestamps: true }
);

export const User = models.User || model("User", UserSchema);
