import type { Metadata } from "next";
import { site } from "./content";

interface PageInfo {
  path: string;
  /** Left out on the home page, which is titled with the name and role. */
  title?: string;
  description: string;
}

export function pageMetadata({ path, title, description }: PageInfo): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  // Made from design/share-image/share.html.
  const images = [{ url: "/images/share.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.role.toLowerCase()}. ${site.description}` }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, url: path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
