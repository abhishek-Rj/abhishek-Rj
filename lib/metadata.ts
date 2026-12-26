import type { Metadata } from "next";
import { site } from "./content";

interface PageInfo {
  path: string;
  description: string;
}

export function pageMetadata({ path, description }: PageInfo): Metadata {
  // Made from docs/design/share-image/share.html.
  const images = [{ url: "/images/share.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.role.toLowerCase()}. ${site.description}` }];
  return {
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, url: path, title: site.name, description, images },
    twitter: { card: "summary_large_image", title: site.name, description, images },
  };
}
