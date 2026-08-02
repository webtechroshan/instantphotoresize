import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Which cookies Instant Photo Resize uses for analytics and advertising, and how to control or delete them.",
  alternates: { canonical: `${SITE_URL}/cookies` },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      sections={[
        {
          heading: "What cookies are",
          body: (
            <p>
              Cookies are small files a website stores in your browser. We use very few of them, and
              none of them contain your images.
            </p>
          ),
        },
        {
          heading: "Cookies we use",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Strictly necessary:</strong> none beyond what your browser needs to load the
                page. The resizer itself works without cookies.
              </li>
              <li>
                <strong>Analytics:</strong> Google Analytics 4 and Microsoft Clarity set cookies to
                count visits, measure which presets are used and record anonymised interaction
                heatmaps.
              </li>
              <li>
                <strong>Advertising:</strong> Google AdSense and its partners may set cookies to limit
                how often you see an advert and to measure ad performance. On Android, Google AdMob
                uses your advertising ID instead of cookies.
              </li>
            </ul>
          ),
        },
        {
          heading: "Personalised advertising",
          body: (
            <p>
              Third-party vendors, including Google, use cookies to serve ads based on your prior
              visits to this and other websites. You can opt out of personalised advertising in your{" "}
              <a
                href="https://myadcenter.google.com"
                target="_blank"
                rel="noopener"
                className="text-blue-700 underline"
              >
                Google Ad Settings
              </a>
              , or opt out of third-party vendors at{" "}
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener"
                className="text-blue-700 underline"
              >
                aboutads.info
              </a>
              .
            </p>
          ),
        },
        {
          heading: "Controlling cookies",
          body: (
            <p>
              Every major browser lets you block or delete cookies in its settings. Blocking analytics
              and advertising cookies does not affect the resizer, which runs entirely on your device.
              Questions: {CONTACT_EMAIL}.
            </p>
          ),
        },
      ]}
    />
  );
}
