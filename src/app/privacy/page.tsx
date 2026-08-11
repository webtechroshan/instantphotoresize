import type { Metadata } from "next";
import Link from "next/link";
import {
  BRAND,
  COMPANY,
  CONTACT_EMAIL,
  GRIEVANCE_EMAIL,
  LegalPage,
} from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Instant Photo Resize handles data: photos, signatures and PDFs are processed entirely on your device and are never uploaded. Full detail on cookies, analytics, advertising, your rights and how to contact us.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={
        <>
          <p>
            This policy explains what {BRAND} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) does and does not
            do with information when you use the website at {SITE_URL} or the {BRAND} Android
            application. {BRAND} is operated by {COMPANY}.
          </p>
          <p>
            The single most important point comes first, because it is unusual and it is the reason
            this service exists: <strong>your images and documents are never uploaded.</strong> Every
            crop, resize, compression, background change and PDF operation runs inside your own
            browser or on your own phone. There is no server that receives your photo, so there is no
            server that can leak it, sell it or be compelled to hand it over.
          </p>
        </>
      }
      sections={[
        {
          heading: "Who is responsible for your data",
          body: (
            <>
              <p>
                {COMPANY} operates {BRAND} and is the data controller for the limited information
                described in this policy. You can reach us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> for any privacy question,
                and at <a href={`mailto:${GRIEVANCE_EMAIL}`}>{GRIEVANCE_EMAIL}</a> for a formal
                grievance under India&apos;s Digital Personal Data Protection Act, 2023 and the
                Information Technology (Intermediary Guidelines) Rules.
              </p>
              <p>
                We reply to privacy and grievance email within 15 days, and to formal grievances
                within the statutory period.
              </p>
            </>
          ),
        },
        {
          heading: "Your photos, signatures and documents never leave your device",
          body: (
            <>
              <p>
                On the website, a file you select is read by your browser using the standard File and
                Canvas interfaces. All processing happens in your device&apos;s memory. The result is
                written to a temporary object URL that only your browser can read, and it is released
                when you close or reload the page. Nothing is transmitted to us at any point, and you
                can verify that yourself: open your browser&apos;s network inspector and watch — no
                request carries the image.
              </p>
              <p>
                In the Android app, images are read through the system photo picker (which does not
                require broad storage permission), processed on the phone, and written only where you
                ask — the gallery, or a share target you choose.
              </p>
              <p>
                Consequences worth stating plainly: we cannot recover a file for you, we cannot see
                what you processed, and we hold no copy of any identity document. If a tool needs a
                password — for example to remove protection from a PDF you own — that password is
                used in memory and never stored or transmitted.
              </p>
            </>
          ),
        },
        {
          heading: "What we actually collect",
          body: (
            <>
              <p>We collect a small amount of non-content information:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Usage analytics.</strong> If you accept cookies, Google Analytics 4 and
                  Microsoft Clarity record page views, which tool or preset was used, whether a
                  download completed, referring site, device and browser type, and approximate
                  location derived from your IP address at city level. Event data records{" "}
                  <em>metadata</em> such as &ldquo;tool: resize-image-kb, target: 50&rdquo; — never
                  the file, its name or its contents.
                </li>
                <li>
                  <strong>Advertising data.</strong> If you accept cookies, Google AdSense on the web
                  and Google AdMob in the app may set identifiers to limit repetition and measure
                  ads, as described in section 5.
                </li>
                <li>
                  <strong>Server logs.</strong> Our hosting provider records standard request logs
                  (IP address, timestamp, path, user agent) for security and abuse prevention. These
                  are retained for a short period by the provider and are not used to profile you.
                </li>
                <li>
                  <strong>Messages you send us.</strong> If you email us, we hold that email and any
                  detail you choose to include until the matter is resolved. Please do not attach
                  identity documents to a support email — we do not need them.
                </li>
                <li>
                  <strong>Local preferences.</strong> Your last-used exam, document type and cookie
                  choice are stored in your browser&apos;s local storage or the app&apos;s own
                  settings. They stay on your device and are never sent to us.
                </li>
              </ul>
              <p>
                We do not ask for or hold your name, date of birth, address, telephone number,
                Aadhaar or PAN number, or any account credentials. There is no sign-up, so there is
                no account database.
              </p>
            </>
          ),
        },
        {
          heading: "Why we process this data and on what basis",
          body: (
            <>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>To keep the service working and safe</strong> — server logs and error
                  diagnostics. Basis: our legitimate interest in operating a secure service, and the
                  necessity of processing to provide a service you asked for.
                </li>
                <li>
                  <strong>To understand which tools people need</strong> — analytics. Basis: your
                  consent, which you give or refuse in the cookie banner and can change at any time.
                </li>
                <li>
                  <strong>To fund a free service</strong> — advertising. Basis: your consent.
                </li>
                <li>
                  <strong>To answer you</strong> — support email. Basis: performance of the
                  interaction you initiated.
                </li>
              </ul>
              <p>
                If you refuse non-essential cookies, every tool still works exactly as it does with
                them accepted. Nothing is withheld.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies, analytics and advertising vendors",
          body: (
            <>
              <p>
                No analytics or advertising script loads until you make a choice in the consent
                banner. The{" "}
                <Link href="/cookies">cookie policy</Link> lists every cookie, its purpose and its
                lifetime, and lets you change your choice.
              </p>
              <p>The third parties that may receive data, and their own policies, are:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Google Analytics 4</strong> (Google LLC / Google Ireland Ltd) — usage
                  measurement, with IP anonymisation enabled.{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
                    Google privacy policy
                  </a>
                </li>
                <li>
                  <strong>Google AdSense</strong> — web advertising. Google and its ad partners may
                  use cookies or device identifiers to serve and measure ads. You can review and
                  change your ad settings at{" "}
                  <a href="https://myadcenter.google.com" target="_blank" rel="noopener">
                    My Ad Center
                  </a>
                  .
                </li>
                <li>
                  <strong>Google AdMob</strong> — advertising in the Android app, which may use your
                  device&apos;s advertising identifier. You can reset or delete that identifier in
                  Android settings under Privacy → Ads.
                </li>
                <li>
                  <strong>Microsoft Clarity</strong> (Microsoft Corporation) — aggregated
                  interaction statistics and heatmaps.{" "}
                  <a
                    href="https://privacy.microsoft.com/privacystatement"
                    target="_blank"
                    rel="noopener"
                  >
                    Microsoft privacy statement
                  </a>
                </li>
                <li>
                  <strong>Hosting and delivery</strong> — our hosting provider serves the site and
                  keeps short-lived request logs.
                </li>
              </ul>
              <p>
                These vendors operate globally, so accepting cookies may involve transfer of the
                limited data above outside India or the EEA under the vendors&apos; own safeguards,
                such as the EU standard contractual clauses. Your files are never part of any such
                transfer, because they are never sent anywhere.
              </p>
            </>
          ),
        },
        {
          heading: "How long anything is kept",
          body: (
            <>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Your images and PDFs:</strong> held in your device&apos;s memory only, and
                  discarded when you close or reload the page. Retention by us: none.
                </li>
                <li>
                  <strong>Analytics events:</strong> retained by Google Analytics for up to 14
                  months, then deleted automatically.
                </li>
                <li>
                  <strong>Server logs:</strong> a short rolling window held by the hosting provider,
                  typically under 30 days.
                </li>
                <li>
                  <strong>Support email:</strong> kept until the matter is closed and then for a
                  reasonable period for reference, generally no more than 24 months.
                </li>
                <li>
                  <strong>Local preferences on your device:</strong> until you clear your browser
                  storage or uninstall the app.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "Your rights, and how to use them",
          body: (
            <>
              <p>
                Depending on where you live, you may have rights under the Digital Personal Data
                Protection Act, 2023 (India), the UK and EU GDPR, or comparable law. In practice
                these are:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Access</strong> — ask what we hold about you.
                </li>
                <li>
                  <strong>Correction and erasure</strong> — ask us to fix or delete it.
                </li>
                <li>
                  <strong>Withdraw consent</strong> — refuse or revoke analytics and advertising
                  cookies at any time from the <Link href="/cookies">cookie policy</Link>. Nothing
                  stops working.
                </li>
                <li>
                  <strong>Object and restrict</strong> — object to processing based on legitimate
                  interest.
                </li>
                <li>
                  <strong>Portability</strong> — receive a copy in a usable format.
                </li>
                <li>
                  <strong>Complain</strong> — to us first at{" "}
                  <a href={`mailto:${GRIEVANCE_EMAIL}`}>{GRIEVANCE_EMAIL}</a>, and then to the Data
                  Protection Board of India or your local supervisory authority.
                </li>
              </ul>
              <p>
                Be aware of a real limitation: because we hold no account and no file, we usually
                have nothing personal to give you or delete. For analytics, use the browser you
                originally visited with, since that is the only link between the data and you.
              </p>
            </>
          ),
        },
        {
          heading: "Children",
          body: (
            <p>
              {BRAND} is a document utility intended for people applying for examinations, jobs,
              passports and visas, and it is not directed at children under 13. We do not knowingly
              collect data from children, and we do not build profiles of any user. Because photos
              are processed locally, a photograph of a child prepared for a school or passport form
              is never transmitted to us. A parent or guardian who believes a child has sent us
              personal data by email can write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will delete it.
            </p>
          ),
        },
        {
          heading: "Android app permissions",
          body: (
            <>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Photos and media (via the system picker):</strong> to read the single image
                  you choose. The app does not browse your gallery.
                </li>
                <li>
                  <strong>Camera (optional):</strong> only if you take a photo inside the app. Denying
                  it leaves every other feature working.
                </li>
                <li>
                  <strong>Internet:</strong> to load ads and, if you accept, anonymous analytics.
                  Image processing itself works offline.
                </li>
              </ul>
              <p>
                Uninstalling the app removes its local settings and cache. Our Play Store Data Safety
                declaration matches this policy.
              </p>
            </>
          ),
        },
        {
          heading: "Security",
          body: (
            <p>
              The site is served over HTTPS. Local-only processing removes the largest risk
              altogether: there is no image database to breach. We still keep dependencies patched
              and limit third-party scripts to the vendors named above. No system is perfectly
              secure, and we will not pretend otherwise — but the data we could lose is limited to
              aggregate analytics, not your documents. If you believe you have found a vulnerability,
              please report it to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> before
              disclosing it publicly.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <p>
              If we add a feature that changes how data is handled, we will update this page and its
              &ldquo;last updated&rdquo; date, and for a material change we will re-request cookie
              consent. We recommend re-reading it if you return after a long gap.
            </p>
          ),
        },
        {
          heading: "Contact and grievance officer",
          body: (
            <>
              <p>
                Privacy questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <br />
                Grievance officer (India, DPDP Act 2023 and IT Rules):{" "}
                <a href={`mailto:${GRIEVANCE_EMAIL}`}>{GRIEVANCE_EMAIL}</a>
                <br />
                Operator: {COMPANY}
              </p>
              <p>
                The registered postal address of the grievance officer is available on request by
                email, and will be published here on this page. See also our{" "}
                <Link href="/contact">contact page</Link>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
