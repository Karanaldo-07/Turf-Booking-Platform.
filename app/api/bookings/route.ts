import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { Turf } from "@/models/Turf";
import { calculateCommission } from "@/lib/commission";

const schema = z.object({
  userId: z.string(),
  turfId: z.string(),
  ownerId: z.string(),
  date: z.string(),
  time: z.string(),
  duration: z.number().min(1).default(1),
  totalAmount: z.number().min(1)
});

export async function POST(req: Request) {
  await connectDb();
  const body = schema.parse(await req.json());
  const turf = await Turf.findById(body.turfId);
  if (!turf) return NextResponse.json({ message: "Turf not found" }, { status: 404 });
  const { commission, ownerAmount } = calculateCommission(body.totalAmount);
  const booking = await Booking.create({ ...body, commission, ownerAmount });
  return NextResponse.json(booking, { status: 201 });
}
