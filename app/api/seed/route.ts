import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Turf } from "@/models/Turf";
import { User } from "@/models/User";
import { demoTurfs } from "@/lib/demo-data";

export async function POST() {
  await connectDb();
  const owner = await User.findOneAndUpdate(
    { email: "owner@playslot.demo" },
    { name: "Demo Owner", email: "owner@playslot.demo", role: "owner" },
    { upsert: true, new: true }
  );

  for (const turf of demoTurfs) {
    await Turf.findOneAndUpdate({ slug: turf.slug }, { ...turf, owner: owner._id, approved: true }, { upsert: true });
  }

  return NextResponse.json({ message: "Seeded demo data" });
}
