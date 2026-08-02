import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Instant Photo Resize website and Android app, including acceptable use, warranties and liability.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      sections={[
        {
          heading: "1. Acceptance",
          body: (
            <p>
              By using the Instant Photo Resize website or Android app (the &ldquo;Service&rdquo;) you
              agree to these terms. If you do not agree, please do not use the Service.
            </p>
          ),
        },
        {
          heading: "2. What the Service does",
          body: (
            <p>
              The Service crops, resizes and compresses images you choose so they match the pixel and
              file-size requirements published for examination and identity application forms. All
              processing happens on your own device; we do not receive or store your images.
            </p>
          ),
        },
        {
          heading: "3. Accuracy of specifications",
          body: (
            <p>
              Size presets are collected from official notifications and are provided for convenience
              only. Requirements change without notice, and you remain responsible for verifying the
              current specification in the official notification before you submit an application. See
              our <Link href="/disclaimer" className="text-blue-700 underline">disclaimer</Link>.
            </p>
          ),
        },
        {
          heading: "4. Acceptable use",
          body: (
            <>
              <p>You agree not to:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>use the Service to alter documents in order to deceive or commit fraud;</li>
                <li>upload content you do not have the right to use;</li>
                <li>attempt to disrupt, overload, scrape or reverse engineer the Service;</li>
                <li>resell or rebrand the Service without written permission.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "5. Intellectual property",
          body: (
            <p>
              You keep all rights in the images you process. The Service&rsquo;s name, design, content
              and code remain the property of their owner and may not be copied without permission.
            </p>
          ),
        },
        {
          heading: "6. Advertising",
          body: (
            <p>
              The Service is free and funded by advertising served by third parties such as Google
              AdSense and Google AdMob. We are not responsible for the content of those adverts or the
              sites they link to.
            </p>
          ),
        },
        {
          heading: "7. No warranty",
          body: (
            <p>
              The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
              warranties of any kind. We do not guarantee that an output file will be accepted by any
              particular authority or portal.
            </p>
          ),
        },
        {
          heading: "8. Limitation of liability",
          body: (
            <p>
              To the maximum extent permitted by law, we are not liable for any indirect or
              consequential loss, including rejected applications, missed deadlines, lost fees or lost
              data, arising from your use of the Service.
            </p>
          ),
        },
        {
          heading: "9. Changes and governing law",
          body: (
            <p>
              We may update these terms; continued use after an update means you accept the revised
              terms. These terms are governed by the laws of India, with exclusive jurisdiction in the
              courts of India. Questions: {CONTACT_EMAIL}.
            </p>
          ),
        },
      ]}
    />
  );
}
