import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "014 — Pragadeesh | Full Stack Developer & AI/ML Enthusiast",
  description:
    "The cinematic portfolio dossier of Pragadeesh — full stack developer and AI/ML enthusiast. Explore selected missions, technical capabilities, and operation history.",
  applicationName: "Agent 014 Portfolio",
  openGraph: {
    title: "014 — Pragadeesh",
    description: "UNMATCHABLE AURA — Full Stack Developer | AI/ML Enthusiast",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
