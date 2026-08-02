import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Instant Photo Resize handles your data: images are processed entirely on your device and are never uploaded or stored.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      sections={[
        {
          heading: "Your images never leave your device",
          body: (
            <p>
              Photos and signatures you open on the website are read directly by your browser and
              processed by your own device. In the Android app they are processed on the phone. They
              are never uploaded to our servers, never stored by us, and are discarded as soon as you
              close the page or app.
            </p>
          ),
        },
        {
          heading: "What we do collect",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Usage analytics:</strong> Google Analytics 4 and Microsoft Clarity record
                anonymised events such as which preset was chosen, whether a download succeeded, page
                views, approximate location (city level), device type and referrer.
              </li>
              <li>
                <strong>App diagnostics:</strong> the Android app may report anonymous crash and
                performance data so we can fix faults.
              </li>
              <li>
                <strong>Advertising identifiers:</strong> ad networks receive the identifiers described
                below in order to serve and measure adverts.
              </li>
            </ul>
          ),
        },
        {
          heading: "Advertising",
          body: (
            <p>
              The site and app are free and funded by advertising from Google AdSense and Google
              AdMob. These services may use cookies or your device advertising ID to show relevant
              adverts and cap how often you see them. They never receive your images. See our{" "}
              <Link href="/cookies" className="text-blue-700 underline">
                cookie policy
              </Link>{" "}
              for how to opt out of personalised advertising.
            </p>
          ),
        },
        {
          heading: "Permissions the app uses",
          body: (
            <p>
              The Android app asks for access to the photo you pick (through the system photo picker)
              and permission to save the finished file to your gallery. It does not read your gallery
              in the background and does not require an account.
            </p>
          ),
        },
        {
          heading: "Children",
          body: (
            <p>
              The Service is intended for people applying to examinations and identity documents and is
              not directed at children under 13. We do not knowingly collect data from them.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              Because we do not hold your images and there are no accounts, there is normally no
              personal data for us to export or delete. To ask about analytics data associated with
              your device, email {CONTACT_EMAIL}.
            </p>
          ),
        },
      ]}
    />
  );
}
