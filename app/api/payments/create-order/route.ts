import { NextResponse } from "next/server";
import { razorpay } from "@/lib/razorpay";

export async function POST(req: Request) {
  const { amount, bookingId } = await req.json();
  const order = await razorpay.orders.create({ amount: amount * 100, currency: "INR", receipt: bookingId });
  return NextResponse.json(order);
}
