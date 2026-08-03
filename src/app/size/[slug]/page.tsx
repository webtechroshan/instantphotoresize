import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResizerTool } from "@/components/ResizerTool";
import { JsonLd } from "@/components/JsonLd";
import { SpecStatus } from "@/components/SpecStatus";
import { DOC_LABEL, PRESET_PAGES, getPresetPage, specLabel } from "@/data/presets";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRESET_PAGES.map((p) => ({ slug: p.slug }));
}

const YEAR = new Date().getFullYear();

function title(slug: string) {
  const page = getPresetPage(slug);
  if (!page) return null;
  const doc = DOC_LABEL[page.docType];
  return `${page.exam.shortName} ${doc} Size ${YEAR}: ${specLabel(page.spec)}`;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getPresetPage(slug);
  if (!page) return {};
  const doc = DOC_LABEL[page.docType].toLowerCase();
  return {
    title: title(slug)!,
    description: `Free ${page.exam.shortName} ${doc} resizer. Convert any image to ${specLabel(page.spec)} as required by ${page.exam.authority}, with live preview and instant download.`,
    alternates: { canonical: `${SITE_URL}/size/${slug}` },
    openGraph: {
      title: title(slug)!,
      description: `Resize your ${doc} to ${specLabel(page.spec)} for the ${page.exam.name} application form.`,
      url: `${SITE_URL}/size/${slug}`,
    },
  };
}

export default async function SizePage({ params }: Params) {
  const { slug } = await params;
  const page = getPresetPage(slug);
  if (!page) notFound();

  const { exam, docType, spec } = page;
  const doc = DOC_LABEL[docType];
  const docLower = doc.toLowerCase();
  const related = PRESET_PAGES.filter(
    (p) => p.slug !== slug && (p.exam.category === exam.category || p.exam.slug === exam.slug),
  ).slice(0, 8);

  const steps = [
    `Open the ${exam.shortName} ${docLower} resizer above and upload your image.`,
    `Drag and zoom so your ${docType === "photo" ? "face fills the guide oval" : "signature fills the box"}.`,
    `Check the live preview — it shows the exact ${spec.widthPx}×${spec.heightPx} px output and the file size in KB.`,
    `Click download. The file is already inside the ${spec.minKb ? `${spec.minKb}–${spec.maxKb}` : `${spec.maxKb}`} KB limit, ready to upload to the ${exam.authority} portal.`,
  ];

  const faqs = [
    {
      q: `What is the ${exam.shortName} ${docLower} size?`,
      a: `The ${exam.name} application form requires a ${docLower} of ${specLabel(spec)}${spec.bgColor === "#ffffff" ? " on a plain white background" : ""}.`,
    },
    {
      q: `How do I reduce my ${docLower} to ${spec.maxKb} KB?`,
      a: `Upload it to the resizer on this page. It compresses the image automatically until it is under ${spec.maxKb} KB${spec.minKb ? ` while staying above the ${spec.minKb} KB minimum` : ""}, without you needing any software.`,
    },
    {
      q: "Is this free and safe?",
      a: "Yes. The tool is free, has no watermark, and processes the image entirely inside your browser, so your document is never uploaded.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to resize a ${docLower} for ${exam.name}`,
          description: `Resize a ${docLower} to ${specLabel(spec)} for the ${exam.name} form.`,
          step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Sizes", item: `${SITE_URL}/sizes` },
            { "@type": "ListItem", position: 3, name: `${exam.shortName} ${doc}`, item: `${SITE_URL}/size/${slug}` },
          ],
        }}
      />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav className="text-sm text-neutral-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/sizes" className="hover:text-blue-700">
            Sizes
          </Link>{" "}
          / <span className="text-neutral-700">{exam.shortName} {doc}</span>
        </nav>

        <h1 className="mt-3 text-2xl font-bold text-neutral-900 sm:text-3xl">
          {exam.shortName} {doc} Size {YEAR} — {specLabel(spec)}
        </h1>
        <p className="mt-2 max-w-3xl text-neutral-600">
          Use the free resizer below to convert any image into the exact {docLower} format that the{" "}
          {exam.name} online application accepts. The preview shows the live file size so your upload
          is never rejected.
        </p>

        <div className="mt-6">
          <ResizerTool initialExam={exam.slug} initialDocType={docType} />
        </div>

        <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">
              {exam.shortName} {doc} specification
            </h2>
            <table className="mt-3 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-sm">
              <tbody>
                {[
                  ["Dimensions", `${spec.widthPx} × ${spec.heightPx} pixels`],
                  ["File size", spec.minKb ? `${spec.minKb} KB to ${spec.maxKb} KB` : `Up to ${spec.maxKb} KB`],
                  ["Format", spec.format.toUpperCase()],
                  ["Background", spec.bgColor === "#ffffff" ? "Plain white" : "Plain light colour"],
                  ["Conducting body", exam.authority],
                  ["Last verified", exam.lastVerified],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-neutral-100 last:border-0">
                    <th className="w-44 bg-neutral-50 px-4 py-2.5 text-left font-medium text-neutral-600">{k}</th>
                    <td className="px-4 py-2.5 text-neutral-900">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {spec.notes && <p className="mt-3 text-sm text-neutral-600">{spec.notes}</p>}
            <SpecStatus exam={exam} />

            <h2 className="mt-8 text-xl font-bold text-neutral-900">
              How to resize your {docLower} for {exam.shortName}
            </h2>
            <ol className="mt-3 space-y-2 text-neutral-700">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-8 text-xl font-bold text-neutral-900">FAQs</h2>
            <div className="mt-3 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-xl border border-neutral-200 bg-white p-4">
                  <summary className="cursor-pointer font-medium text-neutral-900">{f.q}</summary>
                  <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside>
            <AdSlot slot={AD_SLOTS.sidebar} format="square" className="mt-0 mb-6" />
            <h2 className="text-sm font-semibold tracking-wide text-neutral-500 uppercase">Related sizes</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/size/${p.slug}`}
                    className="block rounded-lg border border-neutral-200 bg-white px-4 py-2.5 hover:border-blue-400"
                  >
                    <span className="font-medium text-neutral-900">
                      {p.exam.shortName} {DOC_LABEL[p.docType].toLowerCase()}
                    </span>
                    <span className="block text-xs text-neutral-500">{specLabel(p.spec)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/exam/${exam.slug}`}
              className="mt-4 block rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800 hover:bg-blue-100"
            >
              See all {exam.shortName} requirements →
            </Link>
          </aside>
        </section>
      </div>
    </>
  );
}
