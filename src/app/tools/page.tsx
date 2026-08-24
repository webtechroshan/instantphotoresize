import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS } from "@/data/tools";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { ToolDirectory } from "@/components/ToolDirectory";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: `All ${TOOLS.length} Free Photo, Signature & PDF Tools for Form Uploads`,
  description:
    "Passport photo maker, resize to an exact KB, compress, crop, signature cleaner, PDF to JPG, sign a PDF and more. Every tool runs in your browser — nothing is uploaded.",
  alternates: { canonical: `${SITE_URL}/tools` },
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free photo, signature and PDF tools",
          url: `${SITE_URL}/tools`,
          hasPart: TOOLS.map((tool) => ({
            "@type": "SoftwareApplication",
            name: tool.name,
            url: `${SITE_URL}/tools/${tool.slug}`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web browser",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
          ],
        }}
      />

      <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {TOOLS.length} free tools for exam forms and government uploads
      </h1>
      <p className="mt-3 max-w-3xl text-[15px] text-neutral-600">
        Everything here runs inside your browser using your own device&apos;s processor. Your photos,
        certificates, bank statements and identity documents are never uploaded, never stored and
        never seen by us — which is the only sane way to handle these files. No sign-up, no
        watermark, no daily limit.
      </p>

      <ToolDirectory />

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

      <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-6">
        <h2 className="text-lg font-bold text-neutral-900">Which tool do I need?</h2>
        <dl className="mt-4 grid gap-5 sm:grid-cols-2">
          {[
            {
              q: "The form says 20–50 KB",
              a: "Use the KB resizer. It searches for the highest quality that still fits, and pads the file if it lands under the minimum.",
              href: "/tools/resize-image-kb",
              cta: "Resize to an exact KB",
            },
            {
              q: "I need printed passport photos",
              a: "Use the passport photo maker: pick the country size, crop with the head-height guide, then print a 4×6 sheet — six 35 × 45 mm copies fit on one print, or thirty-six on A4.",
              href: "/tools/passport-photo-maker",
              cta: "Make a passport photo",
            },
            {
              q: "The form wants 3.5 × 4.5 cm",
              a: "Use the pixel and centimetre resizer, which converts physical size to pixels at 200, 300 or 600 DPI.",
              href: "/tools/resize-image-pixel",
              cta: "Resize by cm or inch",
            },
            {
              q: "My signature photo shows the paper",
              a: "Use the signature cleaner to drop the background, darken the ink and trim the border.",
              href: "/tools/signature-transparent",
              cta: "Clean a signature",
            },
            {
              q: "The PDF is over the upload limit",
              a: "Use the PDF compressor to reach a KB target, or convert pages to JPG if the portal will not take a PDF at all.",
              href: "/tools/pdf-compress",
              cta: "Compress a PDF",
            },
            {
              q: "I was rejected and do not know why",
              a: "Run the file through the size checker: it reads the real pixels, KB and DPI and compares them with the published rules.",
              href: "/tools/photo-size-checker",
              cta: "Check a photo",
            },
          ].map((item) => (
            <div key={item.q}>
              <dt className="font-semibold text-neutral-900">{item.q}</dt>
              <dd className="mt-1 text-sm text-neutral-600">
                {item.a}{" "}
                <Link href={item.href} className="font-medium text-blue-700 hover:underline">
                  {item.cta} →
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-bold text-neutral-900">Read before you upload</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.slice(0, 6).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400"
            >
              <p className="font-medium text-neutral-900">{guide.h1}</p>
              <p className="mt-1 text-sm text-neutral-600">{guide.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
