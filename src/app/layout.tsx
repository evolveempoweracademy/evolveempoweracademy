import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Hanken_Grotesk,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site-data";
import { HOME_SEO, organizationSchema, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SiteShell } from "@/components/SiteShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...pageMetadata(HOME_SEO),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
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
      className={`${cormorant.variable} ${plusJakarta.variable} ${hankenGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory-100 text-ink-primary antialiased">
        <StructuredData data={organizationSchema} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
