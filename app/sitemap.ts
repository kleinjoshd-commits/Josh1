import { MetadataRoute } from "next";
import { CANONICAL_ORIGIN, SITEMAP_LASTMOD, SITEMAP_PATHS, type SeoPath } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: path === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${path}`,
    lastModified: SITEMAP_LASTMOD[path as SeoPath | "/llms.txt"] ?? new Date(),
  }));
}
