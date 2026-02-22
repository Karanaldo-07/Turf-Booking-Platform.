import mongoose from "mongoose";
import { demoTurfs } from "../lib/demo-data";
import { User } from "../models/User";
import { Turf } from "../models/Turf";

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || "", { dbName: "playslot" });
  const owner = await User.findOneAndUpdate(
    { email: "owner@playslot.demo" },
    { name: "Demo Owner", email: "owner@playslot.demo", role: "owner" },
    { upsert: true, new: true }
  );

  for (const turf of demoTurfs) {
    await Turf.findOneAndUpdate({ slug: turf.slug }, { ...turf, owner: owner._id, approved: true }, { upsert: true });
  }

  console.log("Demo data seeded successfully.");
  await mongoose.disconnect();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
