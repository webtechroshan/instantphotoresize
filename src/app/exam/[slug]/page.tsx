import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResizerTool } from "@/components/ResizerTool";
import { JsonLd } from "@/components/JsonLd";
import { DOC_LABEL, EXAMS, type DocType, getExam, specLabel } from "@/data/presets";
import { SITE_URL } from "@/lib/analytics";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return EXAMS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExam(slug);
  if (!exam) return {};
  return {
    title: `${exam.shortName} Photo & Signature Size ${new Date().getFullYear()} — Free Resizer`,
    description: `Complete ${exam.name} photo, signature and thumb impression requirements with a free resizer that produces the exact pixel and KB size.`,
    alternates: { canonical: `${SITE_URL}/exam/${slug}` },
  };
}

export default async function ExamPage({ params }: Params) {
  const { slug } = await params;
  const exam = getExam(slug);
  if (!exam) notFound();

  const docTypes = Object.keys(exam.specs) as DocType[];
  const siblings = EXAMS.filter((e) => e.category === exam.category && e.slug !== exam.slug).slice(0, 10);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Exams", item: `${SITE_URL}/exams` },
            { "@type": "ListItem", position: 3, name: exam.shortName, item: `${SITE_URL}/exam/${slug}` },
          ],
        }}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav className="text-sm text-neutral-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/exams" className="hover:text-blue-700">
            Exams
          </Link>{" "}
          / <span className="text-neutral-700">{exam.shortName}</span>
        </nav>

        <h1 className="mt-3 text-2xl font-bold text-neutral-900 sm:text-3xl">
          {exam.name} — photo &amp; signature requirements
        </h1>
        <p className="mt-2 max-w-3xl text-neutral-600">
          Everything you must upload with the {exam.shortName} application form, conducted by{" "}
          {exam.authority}, plus a free tool that produces each file at the exact required size.
        </p>

        <table className="mt-6 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-sm">
          <thead>
            <tr className="bg-neutral-50 text-left text-neutral-600">
              <th className="px-4 py-2.5 font-medium">Document</th>
              <th className="px-4 py-2.5 font-medium">Dimensions</th>
              <th className="px-4 py-2.5 font-medium">File size</th>
              <th className="px-4 py-2.5 font-medium">Resizer</th>
            </tr>
          </thead>
          <tbody>
            {docTypes.map((d) => {
              const spec = exam.specs[d]!;
              return (
                <tr key={d} className="border-t border-neutral-100">
                  <td className="px-4 py-2.5 font-medium text-neutral-900">{DOC_LABEL[d]}</td>
                  <td className="px-4 py-2.5">
                    {spec.widthPx} × {spec.heightPx} px
                  </td>
                  <td className="px-4 py-2.5">
                    {spec.minKb ? `${spec.minKb}–${spec.maxKb} KB` : `up to ${spec.maxKb} KB`}
                  </td>
                  <td className="px-4 py-2.5">
                    <Link href={`/size/${exam.slug}-${d}-size`} className="font-medium text-blue-700 hover:underline">
                      Open →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-8">
          <ResizerTool initialExam={exam.slug} initialDocType={docTypes[0]} />
        </div>

        {exam.sourceUrl && (
          <p className="mt-4 text-sm text-neutral-500">
            Source: official {exam.authority} notification ({exam.sourceUrl}). Last verified{" "}
            {exam.lastVerified}.
          </p>
        )}

        {siblings.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-neutral-900">Similar exams</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {siblings.map((e) => (
                <Link
                  key={e.slug}
                  href={`/exam/${e.slug}`}
                  className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-sm hover:border-blue-400"
                >
                  {e.shortName}
                </Link>
              ))}
            </div>
          </section>
        )}

        <p className="mt-8 text-sm text-neutral-500">
          Popular specifications: {specLabel(exam.specs[docTypes[0]]!)}.
        </p>
      </div>
    </>
  );
}
