import type { Metadata } from "next";
import Link from "next/link";
import { ResizerTool } from "@/components/ResizerTool";
import { JsonLd } from "@/components/JsonLd";
import { PRESET_PAGES, specLabel } from "@/data/presets";
import { TOOLS } from "@/data/tools";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";

const FAQS = [
  {
    q: "फॉर्म के लिए फोटो 20 KB में कैसे करें?",
    a: "अपनी फोटो चुनें, अपनी परीक्षा चुनें, और टूल फोटो को ज़रूरी पिक्सेल साइज़ में काटकर KB सीमा के अंदर कर देता है। डाउनलोड से पहले ही आपको सही फाइल साइज़ दिख जाता है।",
  },
  {
    q: "क्या सामान्य फोटो से पासपोर्ट साइज़ फोटो बन सकती है?",
    a: "हाँ। पासपोर्ट प्रीसेट चुनें और टूल 35mm x 45mm अनुपात में चेहरे पर केंद्रित क्रॉप सुझाता है। आप ज़ूम और ड्रैग करके इसे ठीक कर सकते हैं।",
  },
  {
    q: "क्या मेरी फोटो सर्वर पर अपलोड होती है?",
    a: "नहीं। पूरा काम आपके ब्राउज़र में ही होता है। आपकी फोटो और हस्ताक्षर आपके फोन या कंप्यूटर से बाहर नहीं जाते।",
  },
  {
    q: "क्या हस्ताक्षर भी रिसाइज़ हो सकते हैं?",
    a: "हाँ। सिग्नेचर मोड कागज़ का बैकग्राउंड साफ़ करता है, हल्की स्याही को गहरा करता है और ज़रूरी पिक्सेल तथा KB में बदल देता है।",
  },
];

export const metadata: Metadata = {
  title: "फोटो और हस्ताक्षर रिसाइज़ करें — सही px और KB में (मुफ़्त)",
  description:
    "SSC, RRB, UPSC, IBPS, NEET, पासपोर्ट और वीज़ा फॉर्म के लिए फोटो व हस्ताक्षर को सही पिक्सेल और KB साइज़ में बदलें। मुफ़्त, बिना वॉटरमार्क, कुछ भी अपलोड नहीं होता।",
  alternates: {
    canonical: `${SITE_URL}/hi`,
    languages: { "en-IN": SITE_URL, "hi-IN": `${SITE_URL}/hi` },
  },
};

export default function HindiHomePage() {
  const popular = PRESET_PAGES.slice(0, 12);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "hi-IN",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            फोटो और हस्ताक्षर को सही px और KB साइज़ में रिसाइज़ करें
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            कोई भी फोटो चुनें, अपनी परीक्षा चुनें और कुछ ही सेकंड में फॉर्म के लिए तैयार इमेज
            डाउनलोड करें। SSC, RRB, UPSC, IBPS, NEET, पासपोर्ट, PAN और वीज़ा आवेदन के लिए — मुफ़्त,
            बिना वॉटरमार्क, और कुछ भी सर्वर पर अपलोड नहीं होता।
          </p>
          <p className="mt-3 text-sm text-neutral-500">
            <Link href="/" className="text-blue-700 underline">
              Read this page in English
            </Link>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <ResizerTool />
        <p className="mt-3 text-sm text-neutral-500">
          टूल के बटन अभी अंग्रेज़ी में हैं: Choose photo = फोटो चुनें, Download = डाउनलोड करें।
        </p>

        <AdSlot slot={AD_SLOTS.inline} format="rectangle" />

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">सबसे ज़्यादा खोजे जाने वाले साइज़</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p) => (
              <Link
                key={p.slug}
                href={`/size/${p.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
              >
                <p className="font-semibold text-neutral-900">
                  {p.exam.shortName} {p.docType === "photo" ? "photo" : p.docType} size
                </p>
                <p className="mt-1 text-sm text-neutral-600">{specLabel(p.spec)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">और मुफ़्त टूल</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
              >
                <p className="font-semibold text-neutral-900">{tool.name}</p>
                <p className="mt-1 text-sm text-neutral-600">{tool.tagline}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-neutral-900">अक्सर पूछे जाने वाले सवाल</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="rounded-xl border border-neutral-200 bg-white p-4 open:shadow-sm"
              >
                <summary className="cursor-pointer font-semibold text-neutral-900">{f.q}</summary>
                <p className="mt-2 text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
