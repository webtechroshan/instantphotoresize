import Link from "next/link";
import type { ReactNode } from "react";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { TOOLS, type Tool } from "@/data/tools";
import { GUIDES } from "@/data/guides";
import type { ToolSection } from "@/app/tools/[slug]/sections";

/** Shared shell for every tool page: heading, breadcrumbs, ads, SEO copy and JSON-LD. */
export function ToolLayout({
  tool,
  children,
  faqs = [],
  steps = [],
  sections = [],
}: {
  tool: Tool;
  children: ReactNode;
  faqs?: { q: string; a: string }[];
  steps?: string[];
  sections?: ToolSection[];
}) {
  const url = `${SITE_URL}/tools/${tool.slug}`;
  const sameGroup = TOOLS.filter((t) => t.slug !== tool.slug && t.group === tool.group);
  const otherGroup = TOOLS.filter((t) => t.slug !== tool.slug && t.group !== tool.group);
  const related = [...sameGroup, ...otherGroup].slice(0, 6);
  const guides = GUIDES.slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-neutral-500">
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{" "}
        ›{" "}
        <Link href="/tools" className="hover:text-blue-700">
          Tools
        </Link>{" "}
        › <span className="text-neutral-700">{tool.name}</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {tool.h1}
      </h1>
      <p className="mt-2 max-w-3xl text-neutral-600">{tool.intro}</p>

      <div className="mt-6">{children}</div>

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

      {steps.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-900">How to use this tool</h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-neutral-700">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {sections.length > 0 && (
        <div className="prose-page mt-10 max-w-3xl">
          {sections.map((section) => (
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
            </section>
          ))}
        </div>
      )}

      {faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-900">Frequently asked questions</h2>
          <div className="mt-3 space-y-2">
            {faqs.map((faq) => (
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

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-neutral-900">More free tools</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{t.name}</span>
              <span className="mt-0.5 block text-xs text-neutral-500">{t.tagline}</span>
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
              <span className="mt-0.5 block text-xs text-neutral-500">{guide.excerpt}</span>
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
            { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
            { "@type": "ListItem", position: 3, name: tool.name, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: `${tool.name} — Instant Photo Resize`,
          url,
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }}
      />
      {steps.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: tool.h1,
            step: steps.map((step, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              text: step,
            })),
          }}
        />
      )}
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }}
        />
      )}
    </div>
  );
}
