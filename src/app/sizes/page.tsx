import type { Metadata } from "next";
import Link from "next/link";
import { DOC_LABEL, PRESET_PAGES, specLabel } from "@/data/presets";
import { LANDINGS } from "@/data/landings";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Photo & Signature Size List — Every Exam Specification",
  description:
    "A complete list of photo, signature and thumb impression sizes in pixels and KB for Indian exam and identity application forms, each with a free resizer.",
  alternates: { canonical: `${SITE_URL}/sizes` },
};

export default function SizesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Every photo and signature size</h1>
      <p className="mt-2 max-w-3xl text-neutral-600">
        {PRESET_PAGES.length} specifications collected from official notifications. Click any row to
        open the resizer preloaded with that exact target.
      </p>

      <section className="mt-6">
        <h2 className="text-lg font-semibold text-neutral-900">Most-searched sizes and limits</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {LANDINGS.map((landing) => (
            <Link
              key={landing.slug}
              href={`/${landing.kind === "kb" ? "resize" : "photo"}/${landing.slug}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="font-medium text-neutral-900">{landing.h1}</span>
            </Link>
          ))}
        </div>
      </section>

      <table className="mt-8 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-sm">
        <thead>
          <tr className="bg-neutral-50 text-left text-neutral-600">
            <th className="px-4 py-2.5 font-medium">Exam / document</th>
            <th className="px-4 py-2.5 font-medium">Type</th>
            <th className="px-4 py-2.5 font-medium">Specification</th>
          </tr>
        </thead>
        <tbody>
          {PRESET_PAGES.map((p) => (
            <tr key={p.slug} className="border-t border-neutral-100 hover:bg-blue-50/40">
              <td className="px-4 py-2.5">
                <Link href={`/size/${p.slug}`} className="font-medium text-blue-700 hover:underline">
                  {p.exam.name}
                </Link>
              </td>
              <td className="px-4 py-2.5">{DOC_LABEL[p.docType]}</td>
              <td className="px-4 py-2.5 text-neutral-700">{specLabel(p.spec)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
