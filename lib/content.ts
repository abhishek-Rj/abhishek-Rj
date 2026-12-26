import iconsJson from "@/content/icons.json";
import projectsJson from "@/content/projects.json";
import siteJson from "@/content/site.json";

export const SITE_URL = "https://www.abhishekraj.xyz";

export const site = siteJson;

export type Category = "web" | "linux" | "games";

export type Thumbnail =
  | { type: "widgets"; srcs: string[] }
  | { type: "image"; src: string; alt: string }
  | { type: "terminal" | "drawing"; note: string };

export interface Project {
  slug: string;
  title: string;
  description: string;
  href: string | null;
  hoverLabel: string | null;
  categories: Category[];
  size: "full" | "full-side" | "half" | "third";
  thumbnail: Thumbnail;
  background: { dark: string; light: string };
  stack: string[];
}

export const projects = projectsJson as Project[];

export const featuredProjects = site.home.featuredProjects.map((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown featured project: ${slug}`);
  return project;
});

export interface IconEntry {
  name: string;
  background: string;
  color: string;
  file?: string;
  text?: string;
}

export const icons: Record<"tools" | "stack" | "social", IconEntry[]> = iconsJson;
