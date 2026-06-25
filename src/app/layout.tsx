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
    "Ananya Tarot & Reiki | Online Tarot Reading & Reiki Healing in India",
  description:
    "Book a personalized online tarot reading or reiki healing session with Ananya — a certified tarot reader and reiki practitioner. Get clarity on love, career, finances and spiritual growth. Trusted by 2,000+ clients across 30+ countries. Book via WhatsApp.",
  keywords: [
    "online tarot reading",
    "tarot reader India",
    "love tarot reading",
    "career tarot reading",
    "reiki healing",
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
    "career guidance tarot",
    "financial tarot reading",
    "distance reiki healing",
    "chakra cleansing",
    "Ananya tarot",
  ],
  authors: [{ name: "Ananya" }],
  creator: "Ananya Tarot & Reiki",
  publisher: "Ananya Tarot & Reiki",
  openGraph: {
    title:
      "Ananya Tarot & Reiki | Online Tarot Reading & Spiritual Guidance",
    description:
      "Find clarity, healing and direction with personalized tarot readings and reiki healing by Ananya. Certified practitioner trusted by 2,000+ clients worldwide. Book your session via WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: "Ananya Tarot & Reiki",
    url: "https://ananya-tarot.com",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ananya Tarot & Reiki | Online Tarot Reading & Reiki Healing",
    description:
      "Personalized tarot readings and reiki healing sessions. Find clarity on love, career and life. Book via WhatsApp — trusted by 2,000+ clients across 30+ countries.",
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
