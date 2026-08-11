"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EXAMS, PRESET_PAGES, specLabel } from "@/data/presets";
import { TOOLS } from "@/data/tools";

interface Entry {
  href: string;
  title: string;
  subtitle: string;
  kind: "Tool" | "Size" | "Exam";
  haystack: string;
}

const ENTRIES: Entry[] = [
  ...TOOLS.map((tool) => ({
    href: `/tools/${tool.slug}`,
    title: tool.name,
    subtitle: tool.tagline,
    kind: "Tool" as const,
    haystack: `${tool.name} ${tool.tagline} ${tool.slug} ${tool.title}`.toLowerCase(),
  })),
  ...PRESET_PAGES.map((page) => ({
    href: `/size/${page.slug}`,
    title: `${page.exam.shortName} ${page.docType} size`,
    subtitle: specLabel(page.spec),
    kind: "Size" as const,
    haystack: `${page.exam.name} ${page.exam.shortName} ${page.exam.aliases.join(" ")} ${page.docType} ${specLabel(page.spec)}`.toLowerCase(),
  })),
  ...EXAMS.map((exam) => ({
    href: `/exam/${exam.slug}`,
    title: exam.shortName,
    subtitle: exam.name,
    kind: "Exam" as const,
    haystack: `${exam.name} ${exam.shortName} ${exam.authority} ${exam.aliases.join(" ")}`.toLowerCase(),
  })),
];

const SUGGESTIONS = [
  { href: "/tools/resize-image-kb", label: "20 KB photo" },
  { href: "/tools/passport-photo-maker", label: "Passport photo" },
  { href: "/size/ssc-cgl-photo-size", label: "SSC CGL" },
  { href: "/tools/compress-image", label: "Compress image" },
  { href: "/tools/pdf-compress", label: "PDF to 200 KB" },
  { href: "/tools/signature-transparent", label: "Signature PNG" },
];

export function SiteSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const words = q.split(/\s+/);
    return ENTRIES.filter((entry) => words.every((word) => entry.haystack.includes(word))).slice(0, 8);
  }, [query]);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a tool, exam or size — e.g. 50 KB, SSC, passport, PDF"
          aria-label="Search tools, exams and photo sizes"
          className="w-full rounded-2xl border border-neutral-300 bg-white py-3.5 pl-12 pr-4 text-[15px] shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>

      {results.length > 0 && (
        <ul className="mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-lg">
          {results.map((entry) => (
            <li key={entry.href} className="border-b border-neutral-100 last:border-0">
              <Link href={entry.href} className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50">
                <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                  {entry.kind}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-neutral-900">
                    {entry.title}
                  </span>
                  <span className="block truncate text-xs text-neutral-500">{entry.subtitle}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {query.trim().length >= 2 && results.length === 0 && (
        <p className="mt-3 text-sm text-neutral-500">
          Nothing matched. Try the exam name, a KB number, or browse{" "}
          <Link href="/tools" className="font-medium text-blue-700 underline">
            all tools
          </Link>
          .
        </p>
      )}

      {!query && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {SUGGESTIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-blue-400 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
