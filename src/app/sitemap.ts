import type { MetadataRoute } from "next";
import { EXAMS, PRESET_PAGES } from "@/data/presets";
import { TOOLS } from "@/data/tools";
import { SITE_URL } from "@/lib/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/hi",
    "/exams",
    "/sizes",
    "/tools",
    "/faq",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/disclaimer",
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
