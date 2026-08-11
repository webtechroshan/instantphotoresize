import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";
import { ConsentReset } from "@/components/ConsentBanner";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Every cookie and local-storage item Instant Photo Resize uses, what it does, how long it lasts, and how to accept, refuse or change your choice at any time.",
  alternates: { canonical: `${SITE_URL}/cookies` },
};

const ROWS: { name: string; provider: string; purpose: string; life: string; type: string }[] = [
  {
    name: "ipr-consent",
    provider: BRAND + " (local storage)",
    purpose: "Remembers whether you accepted or refused non-essential cookies.",
    life: "Until you clear browser storage",
    type: "Strictly necessary",
  },
  {
    name: "ipr-last-preset",
    provider: BRAND + " (local storage)",
    purpose: "Reopens the exam and document type you used last, so you do not re-select them.",
    life: "Until you clear browser storage",
    type: "Functional",
  },
  {
    name: "_ga, _ga_*",
    provider: "Google Analytics 4",
    purpose: "Distinguishes visitors and sessions to count page views and tool usage.",
    life: "Up to 24 months",
    type: "Analytics (consent)",
  },
  {
    name: "_clck, _clsk",
    provider: "Microsoft Clarity",
    purpose: "Aggregates interaction and scroll behaviour into heatmaps.",
    life: "1 day to 12 months",
    type: "Analytics (consent)",
  },
  {
    name: "__gads, __gpi, IDE, test_cookie",
    provider: "Google AdSense / DoubleClick",
    purpose: "Serves ads, caps how often the same ad repeats, and measures ad performance.",
    life: "Session to 13 months",
    type: "Advertising (consent)",
  },
  {
    name: "Advertising ID",
    provider: "Google AdMob (Android app only)",
    purpose: "Device identifier used to serve and measure ads inside the app.",
    life: "Until you reset it in Android settings",
    type: "Advertising (consent)",
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      intro={
        <>
          <p>
            A cookie is a small file a site stores in your browser; local storage is a similar
            mechanism that keeps a value on your device without sending it anywhere. This page lists
            everything {BRAND} uses, in full.
          </p>
          <p>
            <strong>
              No analytics or advertising cookie is set until you press &ldquo;Accept&rdquo; in the
              banner.
            </strong>{" "}
            If you refuse, every tool on the site still works identically — nothing is gated behind
            consent, because the tools run on your device and do not need us at all.
          </p>
        </>
      }
      sections={[
        {
          heading: "Your current choice",
          body: (
            <>
              <p>
                You can change your mind at any time. Refusing after having accepted stops new
                analytics and ad scripts from loading; existing third-party cookies can be cleared
                from your browser settings.
              </p>
              <ConsentReset />
            </>
          ),
        },
        {
          heading: "Every cookie and stored value we use",
          body: (
            <div className="overflow-x-auto">
              <table className="mt-2 w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-neutral-50 text-left">
                    {["Name", "Set by", "Purpose", "Lifetime", "Category"].map((head) => (
                      <th
                        key={head}
                        className="border border-neutral-200 px-3 py-2 font-semibold text-neutral-900"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className="border border-neutral-200 px-3 py-2 font-mono text-xs">
                        {row.name}
                      </td>
                      <td className="border border-neutral-200 px-3 py-2">{row.provider}</td>
                      <td className="border border-neutral-200 px-3 py-2">{row.purpose}</td>
                      <td className="border border-neutral-200 px-3 py-2">{row.life}</td>
                      <td className="border border-neutral-200 px-3 py-2">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          heading: "What the categories mean",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Strictly necessary</strong> — without it the site cannot honour your own
                choice. Only the consent record itself falls here, and it never leaves your device.
              </li>
              <li>
                <strong>Functional</strong> — remembers a preference for your convenience. Stored
                locally, never transmitted.
              </li>
              <li>
                <strong>Analytics</strong> — tells us which tools and pages are actually used, so we
                build the right things. Set only with your consent.
              </li>
              <li>
                <strong>Advertising</strong> — funds a free service. Set only with your consent.
              </li>
            </ul>
          ),
        },
        {
          heading: "What is never stored",
          body: (
            <p>
              No cookie or stored value contains your photograph, signature, PDF, file name, or any
              password you type into a tool. Those exist only in your device&apos;s memory while the
              page is open. See the <Link href="/privacy">privacy policy</Link> for the mechanics.
            </p>
          ),
        },
        {
          heading: "Controlling cookies in your browser",
          body: (
            <>
              <p>
                Every browser can block or delete cookies, usually under Settings → Privacy. Useful
                pages:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <a
                    href="https://support.google.com/chrome/answer/95647"
                    target="_blank"
                    rel="noopener"
                  >
                    Chrome
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.mozilla.org/kb/enhanced-tracking-protection-firefox-desktop"
                    target="_blank"
                    rel="noopener"
                  >
                    Firefox
                  </a>
                </li>
                <li>
                  <a href="https://support.apple.com/en-in/105082" target="_blank" rel="noopener">
                    Safari
                  </a>
                </li>
                <li>
                  Android app: Settings → Privacy → Ads, to reset or delete your advertising ID.
                </li>
              </ul>
              <p>
                You can also control ad personalisation directly at{" "}
                <a href="https://myadcenter.google.com" target="_blank" rel="noopener">
                  Google My Ad Center
                </a>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Questions",
          body: (
            <p>
              Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if anything here is
              unclear or if you believe a cookie is being set that is not listed — we would want to
              know.
            </p>
          ),
        },
      ]}
    />
  );
}
