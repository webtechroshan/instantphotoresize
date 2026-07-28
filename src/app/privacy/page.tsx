import type { Metadata } from "next";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FormFit handles your data: images are processed entirely on your device and are never uploaded or stored.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Privacy policy</h1>
      <div className="mt-4 space-y-4 text-neutral-700">
        <section>
          <h2 className="font-semibold text-neutral-900">Your images</h2>
          <p className="mt-1">
            Photos and signatures you open in FormFit are read directly by your browser and processed
            on your own device. They are never uploaded to our servers, never stored, and are
            discarded when you close the tab.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-neutral-900">Usage analytics</h2>
          <p className="mt-1">
            We use Google Analytics and Microsoft Clarity to understand which pages and presets are
            used, so we can improve the tool. These collect anonymous usage events, approximate
            location, device type and referral source. They never receive your images.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-neutral-900">Advertising</h2>
          <p className="mt-1">
            Pages may display ads served by Google AdSense, which may use cookies to show relevant
            advertising. You can manage ad personalisation in your Google account settings.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-neutral-900">Your rights</h2>
          <p className="mt-1">
            Because we do not hold your images or require an account, there is no personal data for
            us to export or delete. For questions about this policy, contact us through the site.
          </p>
        </section>
      </div>
    </div>
  );
}
