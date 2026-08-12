import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { GuideBody, headingId } from "@/components/GuideBody";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES, getGuide } from "@/data/guides";
import { TOOLS } from "@/data/tools";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `${SITE_URL}/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);
  const tools = TOOLS.slice(0, 4);
  const headings = guide.blocks.flatMap((block) =>
    block.type === "h2" ? [{ text: block.text, id: headingId(block.text) }] : [],
  );
  const images = guide.blocks.flatMap((block) =>
    block.type === "image" ? [`${SITE_URL}${block.src}`] : [],
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{" "}
        ›{" "}
        <Link href="/guides" className="hover:text-blue-700">
          Guides
        </Link>{" "}
        › <span className="text-neutral-700">{guide.h1}</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {guide.h1}
      </h1>
      <p className="mt-2 text-xs text-neutral-500">
        Updated{" "}
        {new Date(guide.updated).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}{" "}
        · {guide.readingMinutes} min read
      </p>

      <p className="mt-4 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[15px] text-neutral-700">
        {guide.excerpt}
      </p>

      {headings.length > 2 && (
        <nav
          aria-label="Contents"
          className="mt-5 rounded-xl border border-neutral-200 bg-white px-5 py-4 no-print"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            What this guide covers
          </p>
          <ol className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="text-blue-700 hover:underline">
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <GuideBody blocks={guide.blocks} />

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

      {guide.faqs && guide.faqs.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Frequently asked questions</h2>
          <div className="mt-3 space-y-2">
            {guide.faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm"
              >
                <summary className="cursor-pointer font-medium text-neutral-900">{faq.q}</summary>
                <p className="mt-2 text-neutral-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <h2 className="font-semibold">Fix your file now</h2>
        <p className="mt-1">
          Resize a photo or signature to an exact pixel and KB requirement with the{" "}
          <Link href="/" className="underline">
            free resizer
          </Link>
          , or choose your exam from{" "}
          <Link href="/exams" className="underline">
            the preset list
          </Link>
          . Nothing is uploaded — the work happens in your browser.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-neutral-900">Related tools</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{tool.name}</span>
              <span className="mt-0.5 block text-xs text-neutral-500">{tool.tagline}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-neutral-900">Keep reading</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {related.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{g.h1}</span>
            </Link>
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
            { "@type": "ListItem", position: 3, name: guide.h1, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.h1,
          description: guide.description,
          url,
          datePublished: guide.published,
          dateModified: guide.updated,
          inLanguage: "en-IN",
          ...(images.length > 0 ? { image: images } : {}),
          wordCount: guide.blocks.reduce(
            (total, block) =>
              total +
              (block.type === "p" || block.type === "note"
                ? block.text.split(/\s+/).length
                : block.type === "ul" || block.type === "ol"
                  ? block.items.join(" ").split(/\s+/).length
                  : 0),
            0,
          ),
          author: { "@type": "Organization", name: "Instant Photo Resize" },
          publisher: {
            "@type": "Organization",
            name: "Instant Photo Resize",
            url: SITE_URL,
          },
        }}
      />
      {guide.faqs && guide.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: guide.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }}
        />
      )}
    </article>
  );
}
