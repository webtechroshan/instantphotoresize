import Link from "next/link";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import { LANDINGS, type Landing } from "@/data/landings";
import { TOOLS, getTool } from "@/data/tools";

/** Shared rendering for the query-specific landing pages under /resize and /photo. */
export function LandingPage({ landing }: { landing: Landing }) {
  const base = landing.kind === "kb" ? "resize" : "photo";
  const url = `${SITE_URL}/${base}/${landing.slug}`;
  const tool = getTool(landing.toolSlug);
  const siblings = LANDINGS.filter((item) => item.slug !== landing.slug);
  const guides = GUIDES.slice(0, 4);
  const otherTools = TOOLS.filter((item) => item.slug !== landing.toolSlug).slice(0, 6);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{" "}
        ›{" "}
        <Link href="/sizes" className="hover:text-blue-700">
          Photo sizes
        </Link>{" "}
        › <span className="text-neutral-700">{landing.h1}</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {landing.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-neutral-700">{landing.intro}</p>

      {tool && (
        <Link
          href={`/tools/${tool.slug}`}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {landing.toolLabel}
          <span aria-hidden>→</span>
        </Link>
      )}

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

      <div className="prose-page mt-8 max-w-3xl">
        {landing.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && (
              <ul className="list-disc space-y-1 pl-5">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr>
                      {section.table.head.map((cell) => (
                        <th
                          key={cell}
                          className="border border-neutral-200 bg-neutral-50 px-3 py-2 text-left font-semibold text-neutral-800"
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell) => (
                          <td key={cell} className="border border-neutral-200 px-3 py-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-neutral-900">Frequently asked questions</h2>
        <div className="mt-3 space-y-2">
          {landing.faqs.map((faq) => (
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

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-neutral-900">Other exact sizes</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {siblings.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.kind === "kb" ? "resize" : "photo"}/${item.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{item.h1}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-neutral-900">Tools you may need next</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {otherTools.map((item) => (
            <Link
              key={item.slug}
              href={`/tools/${item.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{item.name}</span>
              <span className="mt-0.5 block text-xs text-neutral-500">{item.tagline}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-neutral-900">Guides that explain the rules</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{guide.h1}</span>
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
            { "@type": "ListItem", position: 2, name: "Photo sizes", item: `${SITE_URL}/sizes` },
            { "@type": "ListItem", position: 3, name: landing.h1, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: landing.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      {tool && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: `${tool.name} — Instant Photo Resize`,
            url: `${SITE_URL}/tools/${tool.slug}`,
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          }}
        />
      )}
    </div>
  );
}
