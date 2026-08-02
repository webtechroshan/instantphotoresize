import type { Metadata } from "next";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "About Instant Photo Resize",
  description:
    "Instant Photo Resize is a free, privacy-first photo and signature resizer built for Indian government exam and identity application forms.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">About Instant Photo Resize</h1>
      <div className="mt-4 space-y-4 text-neutral-700">
        <p>
          Every government application form in India demands a photo and signature at an exact pixel
          size and within a narrow file-size window. Applicants lose hours to rejected uploads, or pay
          a cyber café to do a job that takes ten seconds.
        </p>
        <p>
          Instant Photo Resize collects those specifications in one place and pairs each of them with a resizer
          that guarantees the output matches. Cropping, compression and signature clean-up all run
          inside your browser, so your identity documents never leave your device.
        </p>
        <p>
          The tool is free to use with no watermark. If a specification on this site looks wrong for
          your notification, it probably changed in a newer notice — tell us and we will update it.
        </p>
      </div>
    </div>
  );
}
