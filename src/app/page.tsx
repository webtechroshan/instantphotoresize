import type { Metadata } from "next";
import Link from "next/link";
import { ResizerTool } from "@/components/ResizerTool";
import { CATEGORY_LABEL, EXAMS, PRESET_PAGES, specLabel } from "@/data/presets";
import { JsonLd } from "@/components/JsonLd";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { GUIDES } from "@/data/guides";

const FAQS = [
  {
    q: "How do I resize a photo to 20 KB for an exam form?",
    a: "Upload your photo, pick your exam from the list, and Instant Photo Resize automatically crops it to the required pixel size and compresses it until it fits inside the KB range. The live preview shows the exact file size before you download.",
  },
  {
    q: "Can I make a passport size photo from a normal photo?",
    a: "Yes. Choose the passport or exam preset, and the tool suggests a crop centred on your face at the correct 35mm x 45mm ratio. You can drag and zoom to adjust, and the preview updates instantly.",
  },
  {
    q: "Is my photo uploaded to a server?",
    a: "No. All cropping and compression happens inside your browser using your device's processor. Your photo and signature never leave your phone or computer.",
  },
  {
    q: "Can I resize my signature too?",
    a: "Yes. Signature mode cleans the paper background, darkens faint ink, and resizes to the required pixels and KB. You can also draw your signature directly with a finger or mouse.",
  },
];

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
    languages: { "en-IN": SITE_URL, "hi-IN": `${SITE_URL}/hi` },
  },
};

export default function HomePage() {
  const popular = PRESET_PAGES.slice(0, 12);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Instant Photo Resize Exam Photo & Signature Resizer",
          url: SITE_URL,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web, Android",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Resize exam photo &amp; signature to the exact px and KB size
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            Upload any photo, pick your exam, and download a form-ready image in seconds. Works for
            SSC, RRB, UPSC, IBPS, NEET, passport, PAN and visa applications — free, with no watermark
            and nothing uploaded to a server.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <ResizerTool />

        <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">Most searched sizes</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p) => (
              <Link
                key={p.slug}
                href={`/size/${p.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
              >
                <p className="font-semibold text-neutral-900">
                  {p.exam.shortName} {p.docType === "photo" ? "photo" : p.docType} size
                </p>
                <p className="mt-1 text-sm text-neutral-500">{specLabel(p.spec)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">Browse by category</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(CATEGORY_LABEL) as (keyof typeof CATEGORY_LABEL)[]).map((cat) => (
              <div key={cat} className="rounded-xl border border-neutral-200 bg-white p-4">
                <p className="font-semibold text-neutral-900">{CATEGORY_LABEL[cat]}</p>
                <ul className="mt-2 space-y-1 text-sm text-neutral-600">
                  {EXAMS.filter((e) => e.category === cat)
                    .slice(0, 5)
                    .map((e) => (
                      <li key={e.slug}>
                        <Link href={`/exam/${e.slug}`} className="hover:text-blue-700">
                          {e.shortName}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Exact KB targeting",
              body: "Forms reject images that are even 1 KB too large — or too small. Instant Photo Resize tunes JPEG quality automatically until the file lands inside the required range.",
            },
            {
              title: "Face-aware cropping",
              body: "The crop box is placed so your head fills the proportion that passport and exam rules demand, then you fine-tune with drag and zoom.",
            },
            {
              title: "Fully private",
              body: "Everything runs in your browser. No upload, no storage, no account needed — so your identity documents stay with you.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="font-semibold text-neutral-900">{c.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{c.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">Guides for your application</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {GUIDES.slice(0, 4).map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
              >
                <p className="font-semibold text-neutral-900">{g.h1}</p>
                <p className="mt-1 text-sm text-neutral-600">{g.excerpt}</p>
              </Link>
            ))}
          </div>
          <Link href="/guides" className="mt-3 inline-block text-sm font-medium text-blue-700">
            All guides →
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-neutral-200 bg-white p-4">
                <summary className="cursor-pointer font-medium text-neutral-900">{f.q}</summary>
                <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
