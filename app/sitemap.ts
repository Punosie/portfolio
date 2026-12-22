import type { MetadataRoute } from "next";
import { featured } from "@/lib/projects";
import { site } from "@/lib/site";

// Update when a page's content changes; search engines ignore dates that always say "today".
const updated = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = featured.map((p) => `${site.url}${p.image}`);
  return [
    { url: site.url, lastModified: updated, images },
    { url: `${site.url}/project`, lastModified: updated, images },
    { url: `${site.url}/about`, lastModified: updated },
    { url: `${site.url}/contact`, lastModified: updated },
  ];
}
