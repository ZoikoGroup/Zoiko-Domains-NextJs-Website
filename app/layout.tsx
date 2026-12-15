import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/footer/Footer";
import LayoutChrome from "@/components/layout/LayoutChrome";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://zoikodomains.com"),
  verification: {
    google: "NDOR33f0DtwQWlE_OjvvQ_6bWsNW33Ba6J2nKXcnX88",
  },
  title: {
    default: "Zoiko Domains — Your place in the digital world",
    template: "%s | Zoiko Domains",
  },
  description:
    "Discover, register, transfer and protect domain names with Zoiko Domains — a Zoiko Tech Inc. brand. Transparent pricing, free privacy and fast DNS.",
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#071a26",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${inter.variable} ${manrope.variable} ${mono.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand-400 focus:px-4 focus:py-2 focus:text-ink-900">
          Skip to content
        </a>
        <LayoutChrome header={<Header />} footer={<Footer />}>
          {children}
        </LayoutChrome>
      </body>
    </html>
  );
}
