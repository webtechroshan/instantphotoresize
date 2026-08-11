import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";
import { EXAMS, isSpecAudited } from "@/data/presets";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Instant Photo Resize is an independent utility, not a government service. How our exam specification data is sourced and verified, what we do not guarantee, and what you must check yourself.",
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  const verified = EXAMS.filter(isSpecAudited).length;

  return (
    <LegalPage
      title="Disclaimer"
      intro={
        <p>
          {BRAND} is an independent, privately operated utility. This page states exactly what our
          data is, where it comes from, and where you must not rely on it. We would rather lose a
          visitor than have someone miss an examination because of a number on this site.
        </p>
      }
      sections={[
        {
          heading: "Not a government website",
          body: (
            <p>
              We are not affiliated with, authorised by, or endorsed by any government department,
              examination board, recruitment authority, passport office or embassy. We do not accept
              applications, collect fees, issue admit cards or influence any selection process. Names
              such as SSC, UPSC, RRB, IBPS, NTA, Passport Seva, UIDAI and NSDL appear here only to
              identify the requirements those bodies publish. Apply only on the official portal for
              your examination.
            </p>
          ),
        },
        {
          heading: "How our specifications are sourced",
          body: (
            <>
              <p>
                Each preset comes from an official notification, an upload-instruction page, or a
                published information bulletin. Where a source document exists and is publicly
                reachable, the exam page links to it and shows the date we last checked it.
              </p>
              <p>
                Of {EXAMS.length} presets, {verified} carry a &ldquo;checked against official
                instructions&rdquo; marker. The remainder are marked as not re-checked, which usually
                means one of three things: the specification is only shown inside a live application
                portal, sources conflict, or the board captures the photograph itself by webcam and no
                upload specification exists.
              </p>
            </>
          ),
        },
        {
          heading: "Specifications change, and you must verify yours",
          body: (
            <>
              <p>
                Boards revise photo rules between notifications, and some portals enforce checks that
                are never written down — a minimum face proportion, a rejection of spectacles, or a
                limited number of upload attempts.
              </p>
              <p>
                <strong>
                  Always open your own notification, read the photo and signature section, and match
                  it before you submit.
                </strong>{" "}
                Treat this site as a fast way to reach the right file, not as the authority on what
                the file must be. If you spot a number that disagrees with a current notification,
                please tell us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with a link,
                and we will correct it quickly.
              </p>
            </>
          ),
        },
        {
          heading: "No guarantee that an upload will be accepted",
          body: (
            <p>
              Meeting a published pixel and KB specification does not guarantee acceptance. Portals
              also reject photographs for reasons no tool can detect for you: poor lighting, a
              patterned background, a tilted head, a smile where a neutral expression is required, a
              signature in the wrong script, or a scanned image that is technically valid but
              illegible. Our <Link href="/guides">guides</Link> explain those causes, but the
              judgement remains yours.
            </p>
          ),
        },
        {
          heading: "Editorial content is guidance, not professional advice",
          body: (
            <p>
              Guide articles are written from published sources and practical experience. They are
              general information, not legal, immigration or career advice, and they may go out of
              date. For immigration and visa photographs in particular, the mission or visa centre
              handling your application has the final say.
            </p>
          ),
        },
        {
          heading: "Processing runs on your device, with your device's limits",
          body: (
            <p>
              Because everything happens locally, output quality and success depend on your browser,
              memory and the file you supply. Very large images, unusual colour profiles, damaged
              files, or PDFs that contain only scanned pictures may fail or produce a poor result.
              Keep your original file until your application has been accepted; we hold no copy and
              cannot recover anything for you.
            </p>
          ),
        },
        {
          heading: "Advertising and external links",
          body: (
            <p>
              Ads shown here are selected by Google, not by us, and their appearance is not an
              endorsement. Links to official portals and notification PDFs are provided for
              convenience; we do not control those destinations. Never pay a fee or enter personal
              data on a site you have not confirmed is the genuine official domain.
            </p>
          ),
        },
        {
          heading: "Lawful use only",
          body: (
            <p>
              These tools exist so a genuine photograph, signature or document can be made to fit a
              stated requirement. Using them to falsify a document or misrepresent a person is
              prohibited by our <Link href="/terms">terms of use</Link> and may be a criminal
              offence. Responsibility for what you create rests entirely with you.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Corrections, complaints and questions:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{" "}
              <Link href="/privacy">privacy policy</Link> and{" "}
              <Link href="/takedown">content removal policy</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
