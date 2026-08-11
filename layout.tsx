import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Familjen_Grotesk, Inter } from "next/font/google";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const display = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const siteUrl = "https://legginssit.fi";
const title = "Legginssit.fi – Selkeä suomalainen verkkopalvelu";
const description =
  "Legginssit.fi on suomalainen verkkopalvelu. Tutustu sivustoon ja ota yhteyttä.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s – Legginssit.fi",
  },
  description,
  applicationName: "Legginssit.fi",
  keywords: ["Legginssit.fi", "suomalainen verkkopalvelu", "verkkosivusto"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: siteUrl,
    siteName: "Legginssit.fi",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F5F6",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fi"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#sisalto"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-hiili focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-lumi"
        >
          Siirry sisältöön
        </a>
        <Header />
        <main id="sisalto" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
