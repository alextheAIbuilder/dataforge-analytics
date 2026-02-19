import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataForge Analytics | Turn Raw Data Into Revenue",
  description:
    "DataForge Analytics — The B2B data analytics platform that transforms your raw data into actionable revenue. AI-powered insights, real-time dashboards, and custom reports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950">{children}</body>
    </html>
  );
}
