import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_LABEL, EXAMS } from "@/data/presets";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "All Exams — Photo & Signature Size Requirements",
  description:
    "Photo, signature and thumb impression size requirements for every major Indian government exam, entrance test, identity document and visa application.",
  alternates: { canonical: `${SITE_URL}/exams` },
};

export default function ExamsPage() {
  const categories = Object.keys(CATEGORY_LABEL) as (keyof typeof CATEGORY_LABEL)[];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">All exams and documents</h1>
      <p className="mt-2 max-w-3xl text-neutral-600">
        Pick your exam to see its exact photo and signature requirements, and resize your files for
        free.
      </p>

      {categories.map((cat) => {
        const exams = EXAMS.filter((e) => e.category === cat);
        if (!exams.length) return null;
        return (
          <section key={cat} className="mt-8">
            <h2 className="text-lg font-bold text-neutral-900">{CATEGORY_LABEL[cat]}</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {exams.map((e) => (
                <Link
                  key={e.slug}
                  href={`/exam/${e.slug}`}
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 hover:border-blue-400"
                >
                  <span className="block font-medium text-neutral-900">{e.name}</span>
                  <span className="block text-sm text-neutral-500">{e.authority}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
