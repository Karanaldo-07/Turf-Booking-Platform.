import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PlaySlot | Turf Booking Platform",
  description: "Discover, book and pay for sports turf slots in seconds."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
