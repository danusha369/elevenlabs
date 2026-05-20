import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Building Pipeline for ElevenLabs in ANZ",
  description:
    "An AI-native SDR portfolio project by Danusha Seneviratne mapping enterprise voice AI opportunities across ANZ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
