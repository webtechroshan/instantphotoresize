import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS, TOOL_GROUP_LABEL, type Tool } from "@/data/tools";
import { AD_SLOTS, SITE_URL } from "@/lib/analytics";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Photo, PDF & Document Tools for Exam Forms",
  description:
    "Free browser tools for government form applications: combine photo and signature, change photo background, compress PDF to a KB limit, batch resize, photo sheets and more. Nothing is uploaded.",
  alternates: { canonical: `${SITE_URL}/tools` },
};

const GROUPS: Tool["group"][] = ["photo", "pdf", "document"];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        Free tools for exam and government form uploads
      </h1>
      <p className="mt-2 max-w-3xl text-neutral-600">
        Every tool runs inside your browser — your photos, certificates and PDFs never leave your
        device, and everything is free with no watermark.
      </p>

      {GROUPS.map((group) => (
        <section key={group} className="mt-8">
          <h2 className="text-sm font-semibold tracking-wide text-neutral-500 uppercase">
            {TOOL_GROUP_LABEL[group]}
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((tool) => tool.group === group).map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
              >
                <p className="font-semibold text-neutral-900">{tool.name}</p>
                <p className="mt-1 text-sm text-neutral-600">{tool.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <AdSlot slot={AD_SLOTS.inline} format="rectangle" />
    </div>
  );
}
