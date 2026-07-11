import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chikkamagaluru Trip — 3 Day Western Ghats Itinerary",
  description:
    "A beautiful, interactive 3-day/2-night road trip itinerary from Bangalore to Chikkamagaluru. Explore Kemmanagundi, Mullayanagiri, coffee estates, waterfalls, and Hoysala heritage — all on a budget.",
  keywords: [
    "Chikkamagaluru",
    "trip itinerary",
    "Western Ghats",
    "Kemmanagundi",
    "Mullayanagiri",
    "coffee estate",
    "Bangalore road trip",
  ],
  openGraph: {
    title: "Chikkamagaluru Trip — 3 Day Western Ghats Itinerary",
    description:
      "An interactive day-by-day guide for a 3-day Chikkamagaluru adventure. Waterfalls, peaks, coffee & heritage.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
