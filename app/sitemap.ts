import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";

/** Date the page copy last changed. Update it when content files change. */
const CONTENT_DATE = "2026-12-29";

// Retired pages redirect (see next.config.ts), so they stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/pricing", "/contact", "/privacy", "/terms"];
  return [
    ...paths.map((path) => ({ url: absolute(path), lastModified: CONTENT_DATE })),
  ];
}
