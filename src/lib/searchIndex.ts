import { EXAMS, PRESET_PAGES, specLabel } from "@/data/presets";
import { GUIDES } from "@/data/guides";
import { LANDINGS } from "@/data/landings";
import { TOOLS } from "@/data/tools";

export interface SearchEntry {
  href: string;
  title: string;
  subtitle: string;
  kind: "Tool" | "Size" | "Exam" | "Guide";
  haystack: string;
}

/** Everything the site search can find, built once from the static data. */
export const SEARCH_ENTRIES: SearchEntry[] = [
  ...TOOLS.map((tool) => ({
    href: `/tools/${tool.slug}`,
    title: tool.name,
    subtitle: tool.tagline,
    kind: "Tool" as const,
    haystack: `${tool.name} ${tool.tagline} ${tool.slug} ${tool.title}`.toLowerCase(),
  })),
  ...LANDINGS.map((landing) => ({
    href: `/${landing.kind === "kb" ? "resize" : "photo"}/${landing.slug}`,
    title: landing.h1,
    subtitle: landing.description,
    kind: "Size" as const,
    haystack: `${landing.h1} ${landing.title} ${landing.slug}`.toLowerCase(),
  })),
  ...PRESET_PAGES.map((page) => ({
    href: `/size/${page.slug}`,
    title: `${page.exam.shortName} ${page.docType} size`,
    subtitle: specLabel(page.spec),
    kind: "Size" as const,
    haystack:
      `${page.exam.name} ${page.exam.shortName} ${page.exam.aliases.join(" ")} ${page.docType} ${specLabel(page.spec)}`.toLowerCase(),
  })),
  ...EXAMS.map((exam) => ({
    href: `/exam/${exam.slug}`,
    title: exam.shortName,
    subtitle: exam.name,
    kind: "Exam" as const,
    haystack: `${exam.name} ${exam.shortName} ${exam.authority} ${exam.aliases.join(" ")}`.toLowerCase(),
  })),
  ...GUIDES.map((guide) => ({
    href: `/guides/${guide.slug}`,
    title: guide.h1,
    subtitle: guide.excerpt,
    kind: "Guide" as const,
    haystack: `${guide.h1} ${guide.title} ${guide.excerpt} ${guide.slug}`.toLowerCase(),
  })),
];

export function searchSite(query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const words = q.split(/\s+/);
  return SEARCH_ENTRIES.filter((entry) => words.every((word) => entry.haystack.includes(word))).slice(
    0,
    limit,
  );
}
