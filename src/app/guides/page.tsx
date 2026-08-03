import type { Metadata } from "next";
import Link from "next/link";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";

const TITLE = "Guides — Exam Photo, Signature and Document Uploads";
const DESCRIPTION =
  "Practical guides on photo and signature specifications for government exam forms: why uploads are rejected, passport photo dimensions, KB limits, DPI and document preparation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { title: TITLE, description: DESCRIPTION },
};

export default function GuidesPage() {
  const guides = [...GUIDES].sort((a, b) => b.published.localeCompare(a.published));

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{" "}
        › <span className="text-neutral-700">Guides</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        Guides to exam photo, signature and document uploads
      </h1>
      <p className="mt-2 max-w-3xl text-neutral-600">
        Everything we have learned from the specifications of dozens of Indian exam portals —
        written so you can fix a rejected upload in a few minutes and prepare the rest of your
        application properly.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-xl border border-neutral-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50"
          >
            <h2 className="font-semibold text-neutral-900">{guide.h1}</h2>
            <p className="mt-1 text-sm text-neutral-600">{guide.excerpt}</p>
            <p className="mt-2 text-xs text-neutral-500">{guide.readingMinutes} min read</p>
          </Link>
        ))}
      </div>

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

      <section className="mt-8 rounded-xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700">
        <h2 className="font-semibold text-neutral-900">Skip the reading</h2>
        <p className="mt-1">
          If you already know the size you need, go straight to the{" "}
          <Link href="/" className="text-blue-700 underline">
            photo and signature resizer
          </Link>{" "}
          or pick from{" "}
          <Link href="/exams" className="text-blue-700 underline">
            46 exam presets
          </Link>{" "}
          and{" "}
          <Link href="/tools" className="text-blue-700 underline">
            nine free tools
          </Link>
          . Everything runs in your browser.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/guides`,
          hasPart: guides.map((guide) => ({
            "@type": "Article",
            headline: guide.h1,
            url: `${SITE_URL}/guides/${guide.slug}`,
            datePublished: guide.published,
            dateModified: guide.updated,
          })),
        }}
      />
    </div>
  );
}
