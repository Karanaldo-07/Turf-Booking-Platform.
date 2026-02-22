import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const bodyText = await req.text();
  const signature = req.headers.get("x-razorpay-signature") || "";
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "")
    .update(bodyText)
    .digest("hex");

  if (signature !== expected) {
    return NextResponse.json({ message: "Invalid webhook signature" }, { status: 400 });
  }

  return NextResponse.json({ message: "Webhook verified" });
}
