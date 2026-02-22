import { Schema, model, models } from "mongoose";

const TurfSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    city: { type: String, required: true },
    sport: { type: String, enum: ["cricket", "football"], required: true },
    address: String,
    location: { lat: Number, lng: Number },
    images: [String],
    amenities: [String],
    pricing: {
      day: Number,
      night: Number,
      weekendMultiplier: { type: Number, default: 1.2 }
    },
    availableSlots: [String],
    blockedDates: [String],
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    approved: { type: Boolean, default: false },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Turf = models.Turf || model("Turf", TurfSchema);
