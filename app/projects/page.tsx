import type { Metadata } from "next";
import Link from "next/link";
import { IconTile } from "@/components/Icon";
import { ProjectFilter } from "@/components/ProjectFilter";
import { Thumbnail } from "@/components/Thumbnail";
import { type Category, type Project, projects, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { RichText } from "@/lib/rich-text";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: "All projects",
  description: `${projects.map((p) => p.title).join(", ")}.`,
});

const categories: { value: Category; label: string }[] = [
  { value: "web", label: "Web" },
  { value: "linux", label: "Linux" },
  { value: "games", label: "Games" },
];

const options = [
  { value: "all", label: "All", count: projects.length },
  ...categories.map((c) => ({ ...c, count: projects.filter((p) => p.categories.includes(c.value)).length })),
];

const sizes: Record<Project["size"], string> = {
  full: "full",
  "full-side": "full side",
  half: "",
  third: "third",
};

export default function Projects() {
  return (
    <main>
      <div className="col split page-head">
        <h1 className="page-title">All projects</h1>
        <Link className="b label-link" href="/">
          Go home
        </Link>
      </div>
      <section className="col projects">
        <ProjectFilter options={options}>
          {projects.map((project) => (
            <li key={project.slug} className={`card ${sizes[project.size]} ${project.categories.join(" ")}`}>
              <Card project={project} />
            </li>
          ))}
        </ProjectFilter>
        <p className="credit">
          <RichText text={site.projects.credit} />
        </p>
      </section>
    </main>
  );
}

function Card({ project }: { project: Project }) {
  const content = (
    <>
      <Thumbnail project={project} />
      <div className="txt">
        <h2 className="item-title">{project.title}</h2>
        <p>{project.description}</p>
        <ul className="stk" aria-label="Built with">
          {project.stack.map((name) => (
            <li key={name} className="s">
              <i>{name}</i>
              <IconTile set="stack" name={name} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
  return project.href ? (
    <a className="in lift" href={project.href}>
      {content}
    </a>
  ) : (
    <div className="in">{content}</div>
  );
}
