import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SOLEFRESH_CONFIG.brand.siteUrl),
  title: {
    default: "SOLEFRESH — FRESHNESS. REDEFINED. | 120 mL Shoe Deodorizing Spray",
    template: "%s | SOLEFRESH Pakistan",
  },
  description:
    "Meet the next generation of footwear freshness in Pakistan. SOLEFRESH 120 mL Shoe Deodorizing Spray — precision footwear care with Cash on Delivery via WhatsApp.",
  keywords: [
    "SOLEFRESH",
    "Shoe Deodorizing Spray",
    "120 mL",
    "Footwear Care Pakistan",
    "Sneaker Deodorizer Pakistan",
    "SOLE",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SOLEFRESH_CONFIG.brand.siteUrl,
    siteName: "SOLEFRESH",
    title: "SOLEFRESH — FRESHNESS. REDEFINED.",
    description:
      "Meet the next generation of footwear freshness. Experience SOLEFRESH 120 mL Shoe Deodorizing Spray in Pakistan.",
    images: [
      {
        url: "/images/p1.jpeg",
        width: 1000,
        height: 1500,
        alt: "SOLEFRESH 120 mL Shoe Deodorizing Spray",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOLEFRESH — FRESHNESS. REDEFINED.",
    description:
      "Meet the next generation of footwear freshness. Experience SOLEFRESH 120 mL Shoe Deodorizing Spray.",
    images: ["/images/p1.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1622",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col text-white"
      >
        <Providers>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
