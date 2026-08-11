import Link from "next/link";
import type { ReactNode } from "react";

export const LEGAL_UPDATED = "28 July 2026";
export const CONTACT_EMAIL = "support@instantphotoresize.com";
export const GRIEVANCE_EMAIL = "grievance@instantphotoresize.com";
export const COMPANY = "iTree Network Solutions";
export const COMPANY_URL = "https://itreenet.com";
export const BRAND = "Instant Photo Resize";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

function slugify(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LegalPage({
  title,
  intro,
  sections,
  related = true,
}: {
  title: string;
  intro?: ReactNode;
  sections: LegalSection[];
  related?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Last updated: {LEGAL_UPDATED} · Operated by{" "}
        <a href={COMPANY_URL} target="_blank" rel="noopener" className="underline">
          {COMPANY}
        </a>
      </p>

      {intro && <div className="prose-page mt-5">{intro}</div>}

      <nav
        aria-label="On this page"
        className="mt-7 rounded-2xl border border-neutral-200 bg-white p-5 no-print"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          On this page
        </p>
        <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
          {sections.map((section, index) => (
            <li key={section.heading}>
              <a href={`#${slugify(section.heading)}`} className="text-blue-700 hover:underline">
                {index + 1}. {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 space-y-8">
        {sections.map((section, index) => (
          <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-20">
            <h2 className="text-lg font-bold tracking-tight text-neutral-900">
              {index + 1}. {section.heading}
            </h2>
            <div className="prose-page mt-2">{section.body}</div>
          </section>
        ))}
      </div>

      {related && (
        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-5 text-sm no-print">
          <p className="font-semibold text-neutral-900">Other policies</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-blue-700">
            {[
              ["/privacy", "Privacy policy"],
              ["/terms", "Terms of use"],
              ["/cookies", "Cookie policy"],
              ["/disclaimer", "Disclaimer"],
              ["/accessibility", "Accessibility"],
              ["/takedown", "Content removal"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
