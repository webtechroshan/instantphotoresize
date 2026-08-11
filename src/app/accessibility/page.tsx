import type { Metadata } from "next";
import { BRAND, CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "How Instant Photo Resize approaches accessibility: keyboard operation, contrast, screen-reader labelling, known limitations of the cropping tools, and how to report a barrier.",
  alternates: { canonical: `${SITE_URL}/accessibility` },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility statement"
      intro={
        <p>
          {BRAND} is used under deadline pressure, often on a small phone and sometimes by people
          helping someone else complete a form. We aim for the Web Content Accessibility Guidelines
          (WCAG) 2.1 Level AA as our target, and this page records honestly where we meet it and
          where we do not yet.
        </p>
      }
      sections={[
        {
          heading: "What we have done",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Every page is built from semantic HTML with one <code>h1</code> and a logical heading
                order, so screen-reader and reader-mode navigation works.
              </li>
              <li>
                All interactive controls are reachable with the keyboard and show a visible focus
                outline; the mobile menu exposes its state with <code>aria-expanded</code>.
              </li>
              <li>
                Form fields, sliders, file inputs and search boxes have real labels or accessible
                names rather than placeholder-only hints.
              </li>
              <li>
                Body text is set at a comfortable size with a contrast ratio above 4.5:1 against its
                background, and layouts reflow to a single column without horizontal scrolling at 320
                px width and at 200% zoom.
              </li>
              <li>
                Advertising slots reserve their exact height, so content does not jump under your
                cursor or reading position.
              </li>
              <li>
                Results are announced as text — dimensions, file size and format — not only as a
                visual badge, and colour is never the only way a status is conveyed.
              </li>
              <li>
                Guide illustrations carry descriptive alternative text and a visible caption that
                repeats the point being made.
              </li>
            </ul>
          ),
        },
        {
          heading: "Known limitations",
          body: (
            <>
              <p>
                We would rather list these than claim full conformance:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Crop boxes are drag-based.</strong> The cropping and signature-placement
                  tools rely on pointer dragging and are not yet fully operable by keyboard. Where a
                  tool can produce a correct result without cropping — the KB resizer, the compressor,
                  the pixel resizer, the converter and the PDF tools — no dragging is required.
                </li>
                <li>
                  <strong>Drawing a signature</strong> inherently needs a pointer or touch surface.
                  Use the signature cleaner with a photographed signature instead.
                </li>
                <li>
                  <strong>Judging a photograph visually</strong> — background, head position,
                  lighting — is difficult without sight. The size checker reports the measurable
                  facts as text, but a sighted second opinion is still worth having before you
                  submit.
                </li>
                <li>
                  <strong>Third-party advertisements</strong> are rendered by Google and we cannot
                  control their internal accessibility.
                </li>
              </ul>
              <p>
                Keyboard-operable crop handles are on our list, and reports from real users decide
                what we fix first.
              </p>
            </>
          ),
        },
        {
          heading: "Assistive technology and browsers",
          body: (
            <p>
              The site is tested with recent versions of Chrome, Firefox and Safari on desktop and
              Android, with keyboard-only navigation and with browser zoom to 200%. It should work
              with common screen readers, and it functions with JavaScript-heavy features disabled
              only in part — the tools themselves need JavaScript, because that is what does the
              image processing on your device.
            </p>
          ),
        },
        {
          heading: "Report a barrier, and what happens next",
          body: (
            <p>
              If something here blocks you, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the page address, what you
              were trying to do, and the device, browser and assistive technology you were using. We
              aim to acknowledge within 5 working days and to tell you either when it will be fixed
              or how to achieve the same result another way. If you need a photo or signature prepared
              to a specification and cannot operate the tool, describe the requirement in your email
              and we will help directly.
            </p>
          ),
        },
      ]}
    />
  );
}
