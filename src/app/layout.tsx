import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Hanken_Grotesk,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site-data";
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
  title: {
    default: `${SITE.name} | Personality Development, Cabin Crew & Holistic Training in Pune`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Build confidence, career readiness, and emotional resilience with Dr. Nabanita Dey and Mousumi Deb at Evolve & Empower Academy, Pune. Programmes in Aviation, Hospitality, Corporate Excellence, PRP, Personality Mastery, and Teen Wellbeing.",
  keywords: [
    "Evolve and Empower Academy",
    "Personality Development Pune",
    "Cabin Crew Training Pune",
    "Spoken English Viman Nagar Pune",
    "Interview Preparation Pune",
    "Grooming Classes Pune",
    "Garbh Sanskar Yoga Pune",
    "Dr. Nabanita Dey",
    "Phoenix Fountainhead Viman Nagar academy",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Practical personality development, aviation cabin crew readiness, spoken English, interview coaching, and Garbh Sanskar wellness in Pune.",
    images: [{ url: "/images/orbit-aviation.jpg", width: 1200, height: 675, alt: SITE.name }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  email: SITE.email,
  telephone: SITE.phoneRaw,
  founder: {
    "@type": "Person",
    name: "Dr. Nabanita Dey",
    jobTitle: "Founder & Lead Aviation Trainer",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "11th Floor, Tower 2, Phoenix Fountainhead, Plot No. 207, Nagar Road, Viman Nagar",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411014",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
