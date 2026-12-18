import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SEO_CONFIG } from "@/config/seo";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: SEO_CONFIG.defaultTitle,
  description: SEO_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    url: "/",
    siteName: SEO_CONFIG.brandName,
    locale: SEO_CONFIG.locale,
    type: "website",
    images: [
      {
        url: SEO_CONFIG.ogImagePath,
        width: 1200,
        height: 630,
        alt: `${SEO_CONFIG.brandName} — 100% Authentic Vapes & 30-Min Delivery`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    images: [SEO_CONFIG.ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: SEO_CONFIG.googleSiteVerification
    ? { google: SEO_CONFIG.googleSiteVerification }
    : undefined,
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Chennai, Tamil Nadu",
    "geo.position": "13.0827;80.2707",
    ICBM: "13.0827, 80.2707",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SEO_CONFIG.language} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-50 font-sans">
        {children}
        <Script
          src="https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js"
          data-site="vape-shop-chennai-najir"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
