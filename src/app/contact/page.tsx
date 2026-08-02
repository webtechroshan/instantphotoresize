import type { Metadata } from "next";
import { COMPANY, COMPANY_URL, CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Instant Photo Resize to report an incorrect exam specification, request a new preset, or ask about advertising.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact us"
      sections={[
        {
          heading: "Email",
          body: (
            <p>
              Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
                {CONTACT_EMAIL}
              </a>
              . We usually reply within two working days.
            </p>
          ),
        },
        {
          heading: "What to include",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Wrong specification:</strong> the exam name and a link to the official
                notification showing the correct size.
              </li>
              <li>
                <strong>New exam request:</strong> the exam name, conducting authority, and the photo
                and signature requirements.
              </li>
              <li>
                <strong>Bug report:</strong> your device, browser or app version, and what happened.
                Please do not attach identity documents.
              </li>
              <li>
                <strong>Advertising and partnerships:</strong> your company and what you have in mind.
              </li>
            </ul>
          ),
        },
        {
          heading: "Who we are",
          body: (
            <p>
              Instant Photo Resize is designed and developed by{" "}
              <a href={COMPANY_URL} target="_blank" rel="noopener" className="text-blue-700 underline">
                {COMPANY}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
