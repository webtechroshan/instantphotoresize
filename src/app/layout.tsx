import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Analytics } from "@/components/Analytics";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { StickyAd } from "@/components/AdSlot";
import { ConsentBanner } from "@/components/ConsentBanner";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Instant Photo Resize — Free Exam Photo & Signature Resizer (Exact px + KB)",
    template: "%s | Instant Photo Resize",
  },
  description:
    "Resize your photo and signature to the exact pixel and KB size required by SSC, RRB, UPSC, IBPS, NEET, passport and visa forms. Free, instant, and processed on your own device.",
  keywords: [
    "photo resizer",
    "signature resizer",
    "passport size photo",
    "20 kb photo resize",
    "exam photo size",
    "signature size in kb",
  ],
  openGraph: {
    type: "website",
    siteName: "Instant Photo Resize",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  applicationName: "Instant Photo Resize",
  authors: [{ name: "iTree Network Solutions", url: "https://itreenet.com" }],
  creator: "iTree Network Solutions",
  publisher: "iTree Network Solutions",
  appleWebApp: { capable: true, title: "Photo Resize", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-neutral-50 text-neutral-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <StickyAd slot={AD_SLOTS.sticky} />
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
