import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileEnquiryBar from "@/components/MobileEnquiryBar";
import { withBase } from "@/lib/catalog";
import JsonLd from "@/components/JsonLd";
import { SITE, organization, website } from "@/lib/seo";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "./fonts/jost-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/jost-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-jost",
  display: "swap",
});

const staging = process.env.NEXT_PUBLIC_STAGING === "1";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "BTH Global | Apparel, Fabric & Leather Goods Manufacturer", template: "%s | BTH Global" },
  description:
    "BTH Global manufactures and exports apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints.",
  applicationName: "BTH Global",
  authors: [{ name: "seven72", url: "https://seven72.com?ref=bthglobal" }],
  creator: "seven72",
  publisher: "BTH Global",
  formatDetection: { telephone: false, email: false, address: false },
  icons: { icon: withBase("/brand/favicon-32.png"), apple: withBase("/brand/apple-touch-icon.png") },
  manifest: withBase("/manifest.webmanifest"),
  openGraph: { type: "website", siteName: "BTH Global", locale: "en", images: [`${SITE}/brand/og.png`] },
  twitter: { card: "summary_large_image", images: [`${SITE}/brand/og.png`] },
  // The staging copy must never be indexed, or it would compete with the live site.
  robots: staging ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = { themeColor: "#f7f4ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-staging={staging ? "1" : undefined}>
      <body className="min-h-screen antialiased">
        <JsonLd data={[organization, website]} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileEnquiryBar />
      </body>
    </html>
  );
}
