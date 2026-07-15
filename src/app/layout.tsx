import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { CommandPalette } from "@/components/os/CommandPalette";
import { KonamiTerminal } from "@/components/os/KonamiTerminal";
import { PixelFollower } from "@/components/os/PixelFollower/PixelFollower";
import { SITE_URL } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The pixel voice — used only for the logo mark and page titles.
const ps2p = Press_Start_2P({
  variable: "--font-ps2p",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Soubhik Halder — Full Stack AI Engineer",
    template: "%s — Soubhik Halder",
  },
  description:
    "Full Stack & AI Engineer building scalable backend systems, AI agents, APIs, and modern web applications.",
  openGraph: {
    title: "Soubhik Halder — Full Stack AI Engineer",
    description:
      "Scalable backend systems, AI agents, APIs and modern web applications — production-ready software with practical user value.",
    type: "website",
    url: "/",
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
      className={`${geist.variable} ${geistMono.variable} ${ps2p.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-bg text-fg2 min-h-full">
        <LenisProvider>
          <Nav />
          <main className="mx-auto w-full max-w-[640px] px-5 pt-28 pb-20">
            {children}
          </main>
          <Footer />
          <PixelFollower />
          <CommandPalette />
          <KonamiTerminal />
        </LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
