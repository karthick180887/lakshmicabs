import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getLocalBusinessSchema } from "@/lib/schema";
import { generateSEO } from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = generateSEO({});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${plusJakarta.variable}`}>
      <head>
        <SEOJsonLd data={getLocalBusinessSchema()} />
      </head>
      <body className="font-sans text-navy antialiased">
        <Header />
        <main className="min-h-screen pb-20 md:pb-0">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
