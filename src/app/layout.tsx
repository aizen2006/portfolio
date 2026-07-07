import type { Metadata } from "next";
import { Newsreader, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis";
import { Cursor } from "@/components/os/Cursor";
import { CommandPalette } from "@/components/os/CommandPalette";
import { KonamiTerminal } from "@/components/os/KonamiTerminal";

// Ember's three voices.
const newsreader = Newsreader({
  variable: "--font-nr",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  variable: "--font-is",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Soubhik Halder — Full Stack AI Engineer",
  description:
    "Full Stack & AI Engineer building scalable backend systems, AI agents, APIs, and modern web applications. Explore the work as a product, not a page.",
  openGraph: {
    title: "Soubhik Halder — Full Stack AI Engineer",
    description:
      "Scalable backend systems, AI agents, APIs and modern web applications — production-ready software with practical user value.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="bg-bg text-ink-700 min-h-full">
        <LenisProvider>
          {children}
          <Cursor />
          <CommandPalette />
          <KonamiTerminal />
        </LenisProvider>
      </body>
    </html>
  );
}
