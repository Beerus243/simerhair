import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";

import { AppShell } from "@/components/AppShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const interDisplay = Inter({
  variable: "--font-inter-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SimHair - Gestion Salon",
  description: "Application de gestion de salon de coiffure mobile-first",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light">
      <body
        className={`${inter.variable} ${poppins.variable} ${interDisplay.variable} min-h-screen w-screen overflow-x-hidden antialiased`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
