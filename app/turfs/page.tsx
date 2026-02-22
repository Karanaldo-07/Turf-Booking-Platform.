import Link from "next/link";
import { demoTurfs } from "@/lib/demo-data";

export default function TurfsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">Browse Turfs</h1>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {demoTurfs.map((turf) => (
          <article key={turf.name} className="rounded-xl border p-4 shadow-sm">
            <p className="text-xs text-primary">{turf.city} • {turf.sport}</p>
            <h2 className="font-display text-xl font-semibold">{turf.name}</h2>
            <p className="text-sm text-gray-600">₹{turf.pricing.day}/hr day · ₹{turf.pricing.night}/hr night</p>
            <Link href={`/turfs/${turf.slug}`} className="mt-3 inline-block rounded bg-dark px-3 py-2 text-sm text-white">View Details</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
