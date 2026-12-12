import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DIVINE ARCHETYPE — Discover the Mythological Force That Mirrors Your Nature",
    template: "%s | DIVINE ARCHETYPE",
  },
  description:
    "Discover which figure from Nigerian mythology—Yoruba, Igbo, Hausa, and Edo traditions—or world mythologies mirrors your personality, values, and decision-making style.",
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
    siteName: "DIVINE ARCHETYPE",
    title: "DIVINE ARCHETYPE — Every Personality Has a Mythology",
    description:
      "Take the interactive Nigerian and world mythology personality discovery experience. Uncover your archetype, personality breakdown, and shareable WhatsApp Status card.",
    images: [
      {
        url: "/images/hero/nigerian-pantheon-hero.jpg",
        width: 1408,
        height: 768,
        alt: "Divine Archetype — Nigerian & World Mythology Personality Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DIVINE ARCHETYPE — Discover the Force That Mirrors Your Nature",
    description:
      "Start with Nigerian mythology (Yoruba, Igbo, Hausa & Edo traditions) or explore Greek, Egyptian, Norse, Hindu, Chinese, Korean, and Japanese archetypes.",
    images: ["/images/hero/nigerian-pantheon-hero.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0908" },
    { media: "(prefers-color-scheme: light)", color: "#0A0908" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} dark`}
    >
      <body className="min-h-dvh flex flex-col bg-[#0A0908] text-[#F4EFE6] antialiased selection:bg-[#C69C4E]/30 selection:text-[#F4EFE6]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
