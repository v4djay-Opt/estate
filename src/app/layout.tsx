import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm_sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});



export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "EstateForge | Premium Real Estate Tech Solutions",
    template: "%s | EstateForge",
  },
  icons: {
    icon: "/favicon.png",
  },
  description: "Accelerate your real estate agency with high-performance digital infrastructure, CRM automation, and AI-driven growth strategies in Gurugram & Delhi NCR.",
  keywords: ["Real Estate Tech", "Gurugram Agencies", "Delhi NCR Real Estate", "Digital Infrastructure", "Property Portals", "Real Estate CRM", "Agency Growth"],
  authors: [{ name: "EstateForge Team" }],
  creator: "EstateForge",
  publisher: "EstateForge",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://estateforge.com",
    siteName: "EstateForge",
    title: "EstateForge | Elevating Real Estate with Digital Precision",
    description: "Positioning NCR's elite agencies as market leaders through technical excellence and data-driven marketing.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EstateForge Digital Precision",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EstateForge | Real Estate Tech Engine",
    description: "Technical infrastructure for the next generation of real estate agencies.",
    images: ["/og-image.png"],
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
      className={`${dmSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans" suppressHydrationWarning>
        <SmoothScroll>
          <Header />
          <main className="flex-grow pt-28">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

