import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Analytics } from "@/components/Analytics";
import { SITE_URL } from "@/lib/analytics";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FormFit — Free Exam Photo & Signature Resizer (Exact px + KB)",
    template: "%s | FormFit",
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
    siteName: "FormFit",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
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
        <Analytics />
      </body>
    </html>
  );
}
