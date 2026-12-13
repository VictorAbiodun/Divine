import type { Metadata, Viewport } from "next";
import { Newsreader, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Divine Archetype — Nigerian mythology personality test",
    template: "%s | Divine Archetype",
  },
  description:
    "Sixteen quick everyday scenarios across Yoruba, Igbo, Hausa and Edo traditions — plus seven world mythologies. Get a detailed breakdown and a 9:16 WhatsApp Status print card.",
  keywords: [
    "Nigerian mythology personality test",
    "Yoruba Orisha archetype",
    "Igbo mythology Ikenga Amadioha Ala",
    "Hausa folklore Bayajidda Queen Daurama Gizo",
    "mythology personality quiz",
    "Divine Archetype",
  ],
  openGraph: {
    type: "website",
    siteName: "Divine Archetype",
    title: "Divine Archetype — Nigerian mythology personality test",
    description:
      "Sixteen quick scenarios across Yoruba, Igbo, Hausa and Edo traditions — plus seven world mythologies and a shareable WhatsApp Status print card.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divine Archetype — Nigerian mythology personality test",
    description:
      "Match your personality with Yoruba, Igbo, Hausa, Edo and seven world mythological traditions.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F3EFE8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hankenGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-[#F3EFE8] text-[#1D1B18] antialiased selection:bg-[#9E3B24]/15 selection:text-[#1D1B18]">
        <Navbar />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
