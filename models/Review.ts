import { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    turf: { type: Schema.Types.ObjectId, ref: "Turf", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String
  },
  { timestamps: true }
);

export const Review = models.Review || model("Review", ReviewSchema);
