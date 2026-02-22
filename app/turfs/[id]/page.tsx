import { notFound } from "next/navigation";
import { demoTurfs } from "@/lib/demo-data";

export default function TurfDetails({ params }: { params: { id: string } }) {
  const turf = demoTurfs.find((item) => item.slug === params.id);
  if (!turf) return notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">{turf.name}</h1>
      <p className="text-sm text-gray-600">{turf.address} • Rating {turf.rating}/5</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">Amenities</h2>
          <ul className="mt-2 list-inside list-disc text-sm">
            {turf.amenities.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">Dynamic Pricing</h2>
          <p className="mt-2 text-sm">Day: ₹{turf.pricing.day}</p>
          <p className="text-sm">Night: ₹{turf.pricing.night}</p>
          <p className="text-sm">Weekend Multiplier: {turf.pricing.weekendMultiplier}x</p>
        </div>
      </div>
    </div>
  );
}
