import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Instant Photo Resize is an independent tool and is not affiliated with SSC, RRB, UPSC, IBPS, NTA or any government body.",
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      sections={[
        {
          heading: "No government affiliation",
          body: (
            <p>
              Instant Photo Resize is an independent, privately operated tool. It is not affiliated
              with, endorsed by, or connected to the Staff Selection Commission, Railway Recruitment
              Boards, UPSC, IBPS, NTA, the Passport Seva programme, UIDAI, any state public service
              commission, or any other government body. All exam, department and organisation names
              are used only to describe the form requirements they publish, and remain the trademarks
              of their respective owners.
            </p>
          ),
        },
        {
          heading: "Specifications may change",
          body: (
            <p>
              Photo and signature requirements are taken from official notifications at the date shown
              on each page. Authorities revise these requirements without notice. Always confirm the
              current specification in the official notification or portal before submitting your
              application.
            </p>
          ),
        },
        {
          heading: "No guarantee of acceptance",
          body: (
            <p>
              We cannot guarantee that a portal will accept a given file. Acceptance also depends on
              factors we cannot control, such as image content rules, background colour judgement, the
              portal&rsquo;s own validation, and your internet connection.
            </p>
          ),
        },
        {
          heading: "Use at your own risk",
          body: (
            <p>
              The tool is provided free of charge and without warranty. We accept no liability for
              rejected applications, missed deadlines, or any loss arising from its use. Keep a copy of
              your original image before resizing.
            </p>
          ),
        },
        {
          heading: "Report an incorrect specification",
          body: (
            <p>
              If you find a size that does not match the current official notification, email{" "}
              {CONTACT_EMAIL} with the exam name and a link to the notification, and we will correct
              it.
            </p>
          ),
        },
      ]}
    />
  );
}
