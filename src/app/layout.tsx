import "../styles/globals.css";
import type { ReactNode } from "react";
import RootLayoutClient from "./RootLayoutClient";
import Script from "next/script";
import { Jost, Inter, Space_Grotesk, Outfit } from "next/font/google";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300"],
  variable: "--font-subtitle",
  display: "swap",
});

export const metadata = {
  title: "Nerdience | Solving tomorrow's challenges, today.",
  description:
    "Nerdience is a future-forward IT solutions company bridging Cloud, AI, and Digital Products to help businesses grow fearlessly.",
  metadataBase: new URL("https://nerdience.com"),
  openGraph: {
    title: "Nerdience | Solving tomorrow's challenges, today.",
    description:
      "Helping businesses grow fearlessly with Cloud, AI, and Digital Products.",
    url: "https://nerdience.com",
    siteName: "Nerdience",
    images: [
      {
        url: "/cover.png",
        width: 1200,
        height: 630,
        alt: "Nerdience Cover",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@nerdience",
    title: "Nerdience | Solving tomorrow's challenges, today.",
    description:
      "Helping businesses grow with Cloud, AI, and Digital Product innovations.",
    images: ["/cover.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jost.variable} ${inter.variable} ${spaceGrotesk.variable} ${outfit.variable}`}>
      <head>
        {/* ✅ JSON-LD Schema for Google */}
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Nerdience",
              url: "https://nerdience.com",
              logo: "https://nerdience.com/logo.png",
              sameAs: [
                "https://www.linkedin.com/company/nerdience",
                "https://twitter.com/nerdience",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-7736774080",
                contactType: "customer service",
                email: "info@nerdience.com",
              },
            }),
          }}
        />
      </head>
      <body className="root-layout">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
