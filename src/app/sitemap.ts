import type { MetadataRoute } from "next";
import { EXAMS, PRESET_PAGES } from "@/data/presets";
import { TOOLS } from "@/data/tools";
import { GUIDES } from "@/data/guides";
import { LANDINGS } from "@/data/landings";
import { SITE_URL } from "@/lib/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/hi",
    "/exams",
    "/sizes",
    "/tools",
    "/guides",
    "/faq",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/disclaimer",
    "/accessibility",
    "/takedown",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...TOOLS.map((t) => ({
      url: `${SITE_URL}/tools/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...LANDINGS.map((l) => ({
      url: `${SITE_URL}/${l.kind === "kb" ? "resize" : "photo"}/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...PRESET_PAGES.map((p) => ({
      url: `${SITE_URL}/size/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...EXAMS.map((e) => ({
      url: `${SITE_URL}/exam/${e.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
