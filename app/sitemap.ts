import type { MetadataRoute } from "next";
import { SITE_URL, projectPages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/projects", ...[...projectPages.keys()].map((slug) => `/projects/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
