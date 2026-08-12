import type { Metadata } from "next";
import Link from "next/link";
import { ResizerTool } from "@/components/ResizerTool";
import { CATEGORY_LABEL, EXAMS, PRESET_PAGES, specLabel } from "@/data/presets";
import { JsonLd } from "@/components/JsonLd";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { GUIDES } from "@/data/guides";
import { LANDINGS } from "@/data/landings";
import { TOOLS } from "@/data/tools";
import { SiteSearch } from "@/components/SiteSearch";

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

      <section className="hero-grid border-b border-neutral-200 bg-gradient-to-b from-blue-50/70 to-white">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            {TOOLS.length} free tools · nothing is uploaded
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold tracking-tight text-neutral-900 sm:text-[2.6rem] sm:leading-tight">
            Resize a photo, signature or PDF to the{" "}
            <span className="text-blue-600">exact px and KB</span> your form demands
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] text-neutral-600 sm:text-base">
            Pick your exam and download a form-ready file in seconds — SSC, RRB, UPSC, IBPS, NEET,
            passport, PAN and visa applications. Free, no watermark, and every file is processed on
            your own device.
          </p>
          <div className="mt-7">
            <SiteSearch />
          </div>
          <dl className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-4">
            {[
              [`${EXAMS.length}`, "exam presets"],
              [`${TOOLS.length}`, "free tools"],
              ["0", "files uploaded"],
              ["₹0", "cost, no sign-up"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
                <dt className="text-xl font-bold text-neutral-900">{value}</dt>
                <dd className="text-xs text-neutral-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <ResizerTool />

        <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-bold text-neutral-900">Every tool, in one place</h2>
            <Link href="/tools" className="text-sm font-medium text-blue-700 hover:underline">
              All {TOOLS.length} tools →
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.slice(0, 12).map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-md"
              >
                <p className="font-semibold text-neutral-900 group-hover:text-blue-700">
                  {tool.name}
                </p>
                <p className="mt-1 text-sm text-neutral-600">{tool.tagline}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">How it works</h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              ["Pick your exam or size", "Every preset carries the pixel dimensions, KB range and format from the official notification."],
              ["Crop with the face guide", "The crop box starts centred on the face at the ratio the rules demand; drag and zoom to fine-tune."],
              ["Download and upload", "The file lands inside the KB window on the first try, correctly named and ready for the portal."],
            ].map(([title, body], index) => (
              <li key={title} className="rounded-xl border border-neutral-200 bg-white p-5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-neutral-900">{title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{body}</p>
              </li>
            ))}
          </ol>
        </section>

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
          <h2 className="text-xl font-bold text-neutral-900">Straight to the size you searched for</h2>
          <p className="mt-2 text-sm text-neutral-600">
            The exact limits people ask for most, each with the numbers and the tool on one page.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LANDINGS.map((landing) => (
              <Link
                key={landing.slug}
                href={`/${landing.kind === "kb" ? "resize" : "photo"}/${landing.slug}`}
                className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
              >
                {landing.h1}
              </Link>
            ))}
          </div>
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
