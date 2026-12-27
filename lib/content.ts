import iconsJson from "@/content/icons.json";
import projectPagesJson from "@/content/project-pages.json";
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

export type Media =
  | { type: "drawing"; label: string }
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | { type: "video"; src: string; poster: string; width: number; height: number; label: string };

export interface ProjectPage {
  title: string;
  intro: string;
  hero: { media: Media; caption?: string };
  facts: [label: string, text: string][];
  numbers: [value: string, label: string][];
  showcase: { title: string; items: { title: string; text: string; wide: boolean; media: Media }[] };
  notes: { title: string; items: [title: string, text: string][] };
  /** Who painted the background. The last line of text, so it does not read as who made the project. */
  credit: string;
}

/** Keyed by slug. Devmint has no page. */
export const projectPages = new Map(Object.entries(projectPagesJson as unknown as Record<string, ProjectPage>));

export interface IconEntry {
  name: string;
  background: string;
  color: string;
  /** A thin edge, for white tiles that would vanish on the light page. */
  outline?: boolean;
  file?: string;
  text?: string;
}

export const icons: Record<"tools" | "stack" | "social", IconEntry[]> = iconsJson;
