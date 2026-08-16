import { TOOLS, type Tool } from "@/data/tools";

/** Shared header/menu links, kept out of the components so the nav modules do not import each other. */
export const NAV_LINKS = [
  { href: "/tools", label: "All tools" },
  { href: "/exams", label: "Exams" },
  { href: "/sizes", label: "Photo sizes" },
  { href: "/guides", label: "Guides" },
];

export const TOOL_GROUP_LABEL: Record<Tool["group"], string> = {
  photo: "Photo & image",
  document: "Signature & document",
  pdf: "PDF",
};

/** Tools grouped for the header menu, in the order the columns are shown. */
export const TOOL_MENU: { group: Tool["group"]; label: string; tools: Tool[] }[] = (
  ["photo", "document", "pdf"] as const
).map((group) => ({
  group,
  label: TOOL_GROUP_LABEL[group],
  tools: TOOLS.filter((tool) => tool.group === group),
}));

/** Highest-intent destinations, shown as shortcuts under the menu and in the mobile drawer. */
export const QUICK_LINKS = [
  { href: "/resize/20kb", label: "Resize to 20 KB" },
  { href: "/resize/50kb", label: "Resize to 50 KB" },
  { href: "/photo/3.5x4.5-cm", label: "3.5 × 4.5 cm photo" },
  { href: "/photo/4x6-photo-sheet", label: "4 × 6 photo sheet" },
  { href: "/size/ssc-cgl-photo-size", label: "SSC CGL photo size" },
  { href: "/size/indian-passport-photo-size", label: "Passport photo size" },
];
