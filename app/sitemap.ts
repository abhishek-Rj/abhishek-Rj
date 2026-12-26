import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/projects"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
