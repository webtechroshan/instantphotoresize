import type { ReactNode } from "react";

export const LEGAL_UPDATED = "28 July 2026";
export const CONTACT_EMAIL = "support@instantphotoresize.com";
export const COMPANY = "iTree Network Solutions";
export const COMPANY_URL = "https://itreenet.com";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: {LEGAL_UPDATED}</p>
      <div className="mt-6 space-y-6 text-neutral-700">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-semibold text-neutral-900">{section.heading}</h2>
            <div className="mt-1 space-y-2">{section.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
