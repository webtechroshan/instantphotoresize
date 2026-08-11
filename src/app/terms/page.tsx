import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, COMPANY, CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms on which you may use the Instant Photo Resize website and Android app: acceptable use, accuracy of exam specifications, intellectual property, liability, advertising and governing law.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro={
        <>
          <p>
            These terms govern your use of the {BRAND} website at {SITE_URL} and the {BRAND} Android
            application (together, the &ldquo;Service&rdquo;), operated by {COMPANY}. By using the
            Service you accept these terms. If you do not accept them, please do not use it.
          </p>
          <p>
            The Service is free, requires no account, and processes your files on your own device.
            Much of what follows exists because we deal with government application deadlines, where
            a misunderstanding is expensive — so we would rather be explicit than reassuring.
          </p>
        </>
      }
      sections={[
        {
          heading: "What the Service does",
          body: (
            <>
              <p>
                {BRAND} provides browser-based and app-based tools that crop, resize, compress,
                convert, combine and otherwise transform images and PDF files that you supply, and
                reference pages listing the photo and signature specifications published for various
                examinations and applications.
              </p>
              <p>
                All processing runs locally on your device. We do not receive, store or inspect your
                files. Consequently we cannot restore a file you have lost, and you should keep your
                original until you have successfully submitted your application.
              </p>
            </>
          ),
        },
        {
          heading: "Eligibility and acceptable use",
          body: (
            <>
              <p>You agree that you will not:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  process an image or document that you do not own or are not authorised to handle;
                </li>
                <li>
                  use the Service to create, alter or falsify any identity document, certificate,
                  marksheet, seal, stamp or signature, or to misrepresent any person;
                </li>
                <li>
                  attempt to remove protection from a file whose password you do not lawfully have;
                </li>
                <li>
                  remove or obscure another party&apos;s watermark or copyright notice;
                </li>
                <li>
                  interfere with the Service, probe it for vulnerabilities other than to report them
                  responsibly, or attempt to overwhelm it;
                </li>
                <li>
                  scrape, mirror or republish the specification data or editorial content as your own
                  product;
                </li>
                <li>
                  use automated means to generate artificial ad impressions or clicks.
                </li>
              </ul>
              <p>
                Editing a photograph to meet a stated size, background or format requirement is
                legitimate. Editing it to conceal or change identity is not, and is your
                responsibility alone.
              </p>
            </>
          ),
        },
        {
          heading: "Accuracy of specifications is not guaranteed",
          body: (
            <>
              <p>
                We collect photo and signature specifications from official notifications and
                upload instructions, and each exam page shows whether that entry has been re-checked
                recently and links to the source where one is available. Boards nonetheless change
                requirements between notifications, publish conflicting instructions, and sometimes
                enforce rules that are not written down.
              </p>
              <p>
                <strong>
                  You must verify every dimension and file-size limit against the notification for
                  your own application before you submit.
                </strong>{" "}
                The Service is a convenience, not an authority, and a page marked as unverified
                should be treated as a starting point only. See the{" "}
                <Link href="/disclaimer">disclaimer</Link> for the full position.
              </p>
            </>
          ),
        },
        {
          heading: "No affiliation with any authority",
          body: (
            <p>
              {BRAND} is an independent utility. It is not affiliated with, endorsed by, or connected
              to the Staff Selection Commission, Union Public Service Commission, Railway Recruitment
              Boards, IBPS, State Bank of India, National Testing Agency, the Passport Seva
              programme, UIDAI, NSDL, any State Public Service Commission, any embassy or consulate,
              or any other government body. Names of examinations and authorities are used only to
              identify their published requirements.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <>
              <p>
                The Service&apos;s software, design, logo, brand name, guide articles and the
                compiled arrangement of specification data belong to {COMPANY} and are protected by
                copyright. You may not copy, republish or resell them without written permission.
              </p>
              <p>
                <strong>You keep every right in your own files.</strong> We acquire no licence and no
                interest in any image, signature or document you process — an inevitable consequence
                of never receiving it.
              </p>
              <p>
                You may link to any page freely. Quoting a short extract with attribution and a link
                is welcome.
              </p>
            </>
          ),
        },
        {
          heading: "Advertising",
          body: (
            <p>
              The Service is funded by advertising, currently through Google AdSense on the web and
              Google AdMob in the app. Ads load only if you accept cookies. We do not control which
              specific ads appear and do not endorse advertised products; if you see an ad that is
              offensive, misleading or malicious, tell us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with a screenshot and we will
              report it. Any transaction with an advertiser is between you and them.
            </p>
          ),
        },
        {
          heading: "Availability and changes",
          body: (
            <p>
              We provide the Service on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
              We may add, change, suspend or withdraw any tool, page or preset at any time, and we do
              not promise uninterrupted availability. Because processing depends on your own browser
              or phone, an outdated browser, restricted memory or a very large file may fail on your
              device even when the Service is working normally.
            </p>
          ),
        },
        {
          heading: "Disclaimer of warranties",
          body: (
            <p>
              To the fullest extent permitted by law, we disclaim all warranties, express or implied,
              including fitness for a particular purpose and non-infringement. We do not warrant that
              an output file will be accepted by any portal, that a specification listed here matches
              your notification, or that processing will be free of error.
            </p>
          ),
        },
        {
          heading: "Limitation of liability",
          body: (
            <>
              <p>
                To the fullest extent permitted by law, neither {COMPANY} nor its personnel will be
                liable for any indirect or consequential loss, or for loss of opportunity, arising
                from your use of the Service. That expressly includes a rejected application, a
                missed deadline, a lost examination attempt, an application fee paid, or a file you
                did not keep a copy of.
              </p>
              <p>
                Where liability cannot lawfully be excluded, it is limited to ₹1,000 — reflecting
                the reality that the Service is provided free of charge.
              </p>
              <p>
                Nothing in these terms excludes liability for fraud or for anything else that cannot
                be excluded under applicable law.
              </p>
            </>
          ),
        },
        {
          heading: "Indemnity",
          body: (
            <p>
              You agree to indemnify {COMPANY} against claims, losses and reasonable costs arising
              from your breach of these terms or from your unlawful use of the Service, including any
              use of it to alter a document fraudulently.
            </p>
          ),
        },
        {
          heading: "Third-party links",
          body: (
            <p>
              We link to official notification PDFs, government portals and reference material for
              your convenience. We do not control those sites, are not responsible for their content
              or availability, and a link is not an endorsement. Always check that you are on the
              genuine official domain before entering personal data or paying a fee.
            </p>
          ),
        },
        {
          heading: "Governing law and jurisdiction",
          body: (
            <p>
              These terms are governed by the laws of India, and the courts at the place of business
              of {COMPANY} have exclusive jurisdiction over any dispute, subject to any
              non-excludable right you have to bring a claim where you live.
            </p>
          ),
        },
        {
          heading: "Changes to these terms",
          body: (
            <p>
              We may update these terms; the &ldquo;last updated&rdquo; date above always reflects
              the current version. Continuing to use the Service after a change means you accept it.
              For material changes we will note them on this page.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              For a copyright or content-removal request, see the{" "}
              <Link href="/takedown">content removal policy</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
