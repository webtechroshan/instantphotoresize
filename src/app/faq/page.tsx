import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "FAQ — Exam Photo & Signature Resizing",
  description:
    "Answers about resizing photos and signatures to exact pixel and KB requirements for exam application forms.",
  alternates: { canonical: `${SITE_URL}/faq` },
};

const FAQS = [
  {
    q: "Why does my exam form keep rejecting my photo?",
    a: "Most portals check three things: pixel dimensions, file size in KB, and format. A photo from a modern phone is several megabytes and the wrong shape, so it fails instantly. This tool fixes all three at once.",
  },
  {
    q: "How do I convert a photo to 20 KB without losing quality?",
    a: "The tool first resizes to the exact pixel dimensions the form needs — which removes most of the data — and only then compresses. Because the output is small on screen, the quality loss is invisible.",
  },
  {
    q: "My file is too small and the form says it must be at least 10 KB. What do I do?",
    a: "Instant Photo Resize handles minimum sizes too. When a compressed file falls below the minimum, harmless padding is added inside the JPEG so the file meets the lower bound while looking identical.",
  },
  {
    q: "Can I use a selfie for a passport size photo?",
    a: "Technically yes, but most authorities require a front-facing photo with a plain background, neutral expression, no cap and no sunglasses. Use good daylight, stand against a white wall, and let someone else take the photo.",
  },
  {
    q: "How do I get a clean signature image?",
    a: "Sign with a black or blue pen on plain white paper, photograph it in bright light from directly above, then enable the clean background option. You can also draw the signature directly in the tool.",
  },
  {
    q: "Does Instant Photo Resize store my photo?",
    a: "No. All processing runs in your browser using JavaScript and Canvas. Nothing is transmitted to any server, and closing the tab removes everything.",
  },
  {
    q: "Is there an Android app?",
    a: "An Android app with camera capture, share-sheet support and offline use is in development. The web tool already works fully on mobile browsers.",
  },
  {
    q: "Are the sizes on this site official?",
    a: "They are collected from official notifications and each page shows when it was last verified. Specifications occasionally change between notifications, so always confirm against the notice for your own exam cycle.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">Frequently asked questions</h1>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-neutral-200 bg-white p-4">
              <summary className="cursor-pointer font-medium text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
