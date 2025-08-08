import "./globals.css";
import { Heebo, Questrial } from "next/font/google";
import type { Metadata, Viewport } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const headingFont = Heebo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-heading",
});

const bodyFont = Questrial({
  subsets: ["latin"],
  weight: ["400"], 
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Saotech Construction Ltd",
    template: "%s | Saotech Construction",
  },
  description:
    "Saotech Construction Ltd delivers modern, durable commercial and residential buildings in Nigeria. We also supply quality concrete blocks and building materials.",
  keywords: [
    "Saotech",
    "Construction",
    "Building Materials",
    "Nigeria",
    "Residential Construction",
    "Commercial Projects",
    "Concrete Blocks",
  ],
  metadataBase: new URL("https://saotech.com.ng"),
  openGraph: {
    title: "Saotech Construction Ltd",
    description:
      "Reliable construction for homes, offices, and commercial projects. We also sell top-grade concrete blocks and building supplies.",
    url: "https://saotech.com.ng",
    siteName: "Saotech Construction",
    type: "website",
    images: [
      {
        url: "https://saotech.com.ng/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Saotech Construction Project Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saotech Construction Ltd",
    description:
      "Explore premium construction services and quality building products by Saotech Nigeria.",
    images: ["https://saotech.com.ng/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  category: "construction",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const themeColor = "#1e293b";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} font-arial`}>
      <head>
        {/* Fallbacks for social and bots */}
        <meta
          property="og:image"
          content="https://saotech.com.ng/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="theme-color" content="#1e293b" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-white text-neutral-900 font-body dark:bg-neutral-950 dark:text-white">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
