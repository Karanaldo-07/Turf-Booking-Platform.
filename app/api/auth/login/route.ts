import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { User } from "@/models/User";
import { signToken } from "@/lib/auth";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export async function POST(req: Request) {
  await connectDb();
  const body = schema.parse(await req.json());
  const user = await User.findOne({ email: body.email });
  if (!user || !user.passwordHash) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  const valid = await bcrypt.compare(body.password, user.passwordHash);
  if (!valid) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });

  const token = signToken({ userId: user._id.toString(), role: user.role, email: user.email });
  return NextResponse.json({ token, role: user.role, name: user.name });
}
