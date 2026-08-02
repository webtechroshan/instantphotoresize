import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Instant Photo Resize — exam photo & signature resizer",
    short_name: "Photo Resize",
    description:
      "Resize photo and signature to the exact pixel and KB size required by exam and visa forms. Works offline, nothing is uploaded.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    categories: ["utilities", "photo", "productivity"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
