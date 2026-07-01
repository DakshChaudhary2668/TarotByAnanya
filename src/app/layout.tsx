import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Tarot.Ananya | Online Tarot Reading, Birth Chart Analysis & Reiki Healing",
  description:
    "Book a personalized online tarot reading, birth chart (kundli) analysis or reiki healing session with Ananya. Get clarity on love, career, finances and spiritual growth. Trusted by 2,000+ clients across 30+ countries. Book via WhatsApp.",
  keywords: [
    "online tarot reading",
    "tarot reader India",
    "love tarot reading",
    "career tarot reading",
    "career guidance",
    "birth chart analysis",
    "kundli analysis",
    "marriage compatibility",
    "reiki healing",
    "distance reiki healing",
    "spiritual guidance",
    "online consultation",
    "tarot reading online consultation",
    "online tarot consultation",
    "tarot card reading online",
    "best tarot reader",
    "reiki healer India",
    "energy healing",
    "tarot reading WhatsApp",
    "relationship tarot",
    "financial tarot reading",
    "chakra cleansing",
    "love binding",
    "spiritual services",
    "Tarot Ananya",
  ],
  authors: [{ name: "Ananya" }],
  creator: "Tarot.Ananya",
  publisher: "Tarot.Ananya",
  openGraph: {
    title:
      "Tarot.Ananya | Online Tarot Reading, Birth Chart & Spiritual Guidance",
    description:
      "Find clarity, healing and direction with personalized tarot readings, birth chart analysis and reiki healing by Ananya. Trusted by 2,000+ clients worldwide. Book via WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: "Tarot.Ananya",
    url: "https://ananya-tarot.com",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tarot.Ananya | Online Tarot Reading & Reiki Healing",
    description:
      "Personalized tarot readings, birth chart analysis and reiki healing sessions. Find clarity on love, career and life. Book via WhatsApp.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ananya-tarot.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#FAF7F2" />
      </head>
      <body className="min-h-screen bg-ivory antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
