import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Turf } from "@/models/Turf";

export async function GET(req: Request) {
  await connectDb();
  const url = new URL(req.url);
  const city = url.searchParams.get("city");
  const sport = url.searchParams.get("sport");
  const filters: Record<string, string> = { approved: "true" };
  if (city) filters.city = city;
  if (sport) filters.sport = sport;
  const turfs = await Turf.find(filters).limit(50).sort({ featured: -1, rating: -1 });
  return NextResponse.json(turfs);
}
