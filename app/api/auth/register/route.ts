import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { User } from "@/models/User";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["user", "owner"]).default("user")
});

export async function POST(req: Request) {
  await connectDb();
  const body = schema.parse(await req.json());
  const exists = await User.findOne({ email: body.email });
  if (exists) return NextResponse.json({ message: "Email already exists" }, { status: 409 });

  const passwordHash = await bcrypt.hash(body.password, 10);
  const user = await User.create({ ...body, passwordHash });
  return NextResponse.json({ id: user._id, email: user.email, role: user.role });
}
