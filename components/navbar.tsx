import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link href="/" className="font-display text-2xl font-bold text-primary">PlaySlot</Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/turfs">Turfs</Link>
          <Link href="/auth/login">Login</Link>
          <Link href="/auth/register" className="rounded bg-primary px-4 py-2 text-white">Get Started</Link>
        </nav>
      </div>
    </header>
  );
}
