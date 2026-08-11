import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, COMPANY, CONTACT_EMAIL, GRIEVANCE_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Content Removal & Copyright Policy",
  description:
    "How to ask Instant Photo Resize to correct or remove content: copyright complaints, incorrect exam specifications, trademark concerns and counter-notices.",
  alternates: { canonical: `${SITE_URL}/takedown` },
};

export default function TakedownPage() {
  return (
    <LegalPage
      title="Content removal and copyright policy"
      intro={
        <>
          <p>
            {BRAND} publishes its own writing, its own diagrams, and a compilation of publicly
            published examination specifications. We respect other people&apos;s rights and we correct
            our own mistakes. This page tells you how to ask.
          </p>
          <p>
            One point first, because it is the most common misunderstanding:{" "}
            <strong>we do not host any user image or document.</strong> Files are processed inside
            your browser and never reach a server of ours, so there is nothing for us to delete and no
            gallery of user photographs to search. A request to remove a photograph should go to
            whichever site is actually hosting it.
          </p>
        </>
      }
      sections={[
        {
          heading: "Copyright complaints",
          body: (
            <>
              <p>
                If you own copyright in material you believe we have published without permission,
                email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the subject
                &ldquo;Copyright complaint&rdquo; and include:
              </p>
              <ol className="list-decimal space-y-1.5 pl-5">
                <li>your name, postal address, telephone number and email;</li>
                <li>the exact URL on this site where the material appears;</li>
                <li>
                  identification of the work, with a link to the original or a copy of the
                  registration if you have one;
                </li>
                <li>
                  a statement that you have a good-faith belief the use is not authorised by you, your
                  agent or the law;
                </li>
                <li>
                  a statement that the information in your notice is accurate and that you are the
                  rights holder or authorised to act for them;
                </li>
                <li>your physical or electronic signature.</li>
              </ol>
              <p>
                We aim to acknowledge within 3 working days and to remove or replace validly
                identified material within 10 working days, usually faster. Incomplete notices are
                delayed only because we have to come back to you for the missing part.
              </p>
            </>
          ),
        },
        {
          heading: "Counter-notice",
          body: (
            <p>
              If your material was removed and you believe that was a mistake or a misidentification,
              send a counter-notice to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with
              your contact details, the material and its former location, a statement under penalty of
              perjury that you believe the removal was in error, and your consent to jurisdiction. We
              will pass it to the original complainant and may restore the material.
            </p>
          ),
        },
        {
          heading: "Incorrect exam specifications",
          body: (
            <p>
              This is the correction we most want to receive. If a pixel dimension, KB range, format
              or note on any exam or size page disagrees with the current official notification, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the page address and a link
              to the notification, and we will verify and correct it — usually within a day or two,
              because a wrong number here can cost somebody an application. Representatives of an
              examination body may also ask us to remove their specification page entirely, and we
              will comply.
            </p>
          ),
        },
        {
          heading: "Trademark and brand concerns",
          body: (
            <p>
              We use examination and authority names descriptively, to identify whose published
              requirements a page describes, and every page states that we are not affiliated with any
              government body. If you represent a rights holder and believe our use goes beyond fair
              descriptive use, write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will discuss wording or
              remove the reference.
            </p>
          ),
        },
        {
          heading: "Personal data and privacy requests",
          body: (
            <p>
              To exercise a data-protection right, or to raise a formal grievance, write to{" "}
              <a href={`mailto:${GRIEVANCE_EMAIL}`}>{GRIEVANCE_EMAIL}</a>. What we hold and what we
              can act on is set out in the <Link href="/privacy">privacy policy</Link>; in short, we
              hold no account and no file, so most requests are answered by explaining that there is
              nothing to disclose or erase.
            </p>
          ),
        },
        {
          heading: "Abuse of this process",
          body: (
            <p>
              Knowingly false complaints waste time that would otherwise go into fixing real errors,
              and may carry legal consequences for the sender. We keep a record of notices received
              and actions taken. {COMPANY} reserves the right to decline a request that is not made in
              good faith or that does not identify the material properly.
            </p>
          ),
        },
      ]}
    />
  );
}
