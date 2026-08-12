import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ChatbaseWidget } from "@/components/layout/ChatbaseWidget";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageReveal } from "@/components/layout/PageReveal";

const display = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "PG in Andheri East & Powai | Zero Brokerage | Liveinn",
    template: "%s | Liveinn",
  },
  description: SITE.description,
  keywords: [
    "PG in Andheri East",
    "PG in Powai",
    "paying guest Powai",
    "corporate PG Mumbai",
    "zero brokerage PG",
    "PG near L&T",
    "PG near SEEPZ",
    "boys PG Andheri East",
  ],
  openGraph: {
    title: "PG in Andheri East & Powai | Zero Brokerage | Liveinn",
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Liveinn corporate PG in Powai and Andheri East" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PG in Andheri East & Powai | Zero Brokerage | Liveinn",
    description: SITE.description,
    images: ["/images/og.jpg"],
  },
  alternates: { canonical: SITE.url },
    icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd />
        <PageReveal />
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <ChatbaseWidget />
      </body>
    </html>
  );
}
