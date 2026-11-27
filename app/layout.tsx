import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileEnquiryBar from "@/components/MobileEnquiryBar";
import { withBase } from "@/lib/catalog";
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
const siteUrl = staging ? "https://faddzi.github.io/bth-global" : "https://bthglobalindia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "BTH Global | Manufacturers & Exporters", template: "%s | BTH Global" },
  description:
    "BTH Global manufactures and exports apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints.",
  icons: { icon: withBase("/brand/favicon-32.png"), apple: withBase("/brand/apple-touch-icon.png") },
  openGraph: { type: "website", siteName: "BTH Global", images: [`${siteUrl}/brand/og.png`] },
  robots: staging ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#f7f4ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-staging={staging ? "1" : undefined}>
      <body className="min-h-screen antialiased">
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
