import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Kush Maurya — Choose Your Reality",
  description: "Fullstack Developer & AI Engineer. Explore my portfolio in Minecraft, PUBG, or Human mode.",
  openGraph: {
    title: "Kush Maurya — Choose Your Reality",
    description: "Three universes. One developer. Pick your experience.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
