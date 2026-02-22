import Link from "next/link";
import { Navbar } from "@/components/navbar";

const features = ["Real-time slot availability", "Secure Razorpay payments", "Owner + Admin analytics", "Referral and rewards ready"];

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="hero-gradient text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 md:grid-cols-2">
          <div>
            <p className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs">BookMyShow for Sports</p>
            <h1 className="font-display text-4xl font-bold md:text-6xl">Book your next turf slot with PlaySlot.</h1>
            <p className="mt-4 max-w-lg text-white/90">Discover premium turfs, compare prices, reserve instant slots, and pay online in one flow.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/turfs" className="rounded bg-accent px-5 py-3 font-semibold text-dark">Explore Turfs</Link>
              <Link href="/auth/register" className="rounded border border-white px-5 py-3">Join Free</Link>
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur">
            <h2 className="font-display text-2xl font-semibold">How it works</h2>
            <ol className="mt-4 space-y-2 text-sm">
              <li>1. Search by city, sport, date and budget.</li>
              <li>2. Pick available slot from live calendar.</li>
              <li>3. Pay via UPI, card, netbanking and get confirmation.</li>
              <li>4. Receive email/WhatsApp reminders before game time.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="font-display text-3xl font-bold">Popular Features</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {features.map((item) => (
            <div key={item} className="rounded-lg border p-4 shadow-sm">{item}</div>
          ))}
        </div>
      </section>

      <section className="bg-dark px-4 py-16 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="font-display text-3xl font-bold">Trusted by players, owners, and admins.</h2>
          <p className="mt-3 text-white/80">Modular SaaS architecture with commission, subscriptions, coupons, tournaments and future equipment rentals.</p>
        </div>
      </section>
    </main>
  );
}
