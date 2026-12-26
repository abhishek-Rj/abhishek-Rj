import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Drawing } from "@/components/drawings";
import { type Media, projectPages, projects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { RichText, plainText } from "@/lib/rich-text";

interface Props {
  params: Promise<{ slug: string }>;
}

// Waits for the page before answering, so an unknown slug is a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return [...projectPages.keys()].map((slug) => ({ slug }));
}

async function getPage({ params }: Props) {
  const { slug } = await params;
  const page = projectPages.get(slug);
  const project = projects.find((p) => p.slug === slug);
  if (!page || !project) notFound();
  const withPage = projects.filter((p) => projectPages.has(p.slug));
  const next = withPage[(withPage.indexOf(project) + 1) % withPage.length]; // the last leads back to the first
  return { slug, page, background: project.background, next };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, page } = await getPage(props);
  return pageMetadata({ path: `/projects/${slug}`, description: plainText(page.intro) });
}

export default async function ProjectPage(props: Props) {
  const { slug, page, background, next } = await getPage(props);
  const { title, intro, hero, facts, numbers, showcase, notes, credit } = page;
  return (
    <main className={`proj ${slug}`}>
      <div className="col split page-head">
        <h1 className="page-title">{title}</h1>
        <Link className="b label-link" href="/projects">
          Go back
        </Link>
      </div>
      <section className="col">
        <p className="intro">
          <RichText text={intro} />
        </p>
        <div className="hero">
          <div className="desk">
            <Image className="bd bn" src={background.dark} alt="" width={640} height={400} />
            <Image className="bd cl" src={background.light} alt="" width={640} height={400} />
            <div className={`raw ${slug === "gnome-widgets" ? "set" : "shot"}`}>
              <MediaView slug={slug} name="hero" media={hero.media} eager />
            </div>
          </div>
        </div>
        {hero.caption && <p className="by">{hero.caption}</p>}
        <dl className="facts">
          {facts.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <RichText text={text} />
              </dd>
            </div>
          ))}
        </dl>
        {numbers.length > 0 && (
          <ul className="nums">
            {numbers.map(([value, label]) => (
              <li key={label}>
                <b>{value}</b>
                {label}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="col section">
        <h2 className="label">{showcase.title}</h2>
        <ul className="ws">
          {showcase.items.map((item) => (
            <li key={item.title} className={item.wide ? "wide" : undefined}>
              <div className="tile raw">
                <MediaView slug={slug} name={item.title} media={item.media} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="col section">
        <h2 className="label">{notes.title}</h2>
        <ol className="steps">
          {notes.items.map(([name, text], i) => (
            <li key={name}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong>{name}</strong>
                {text}
              </div>
            </li>
          ))}
        </ol>
        <p className="credit">
          <RichText text={credit} />
        </p>
      </section>
      <Link className="next" href={`/projects/${next.slug}`}>
        <span>
          View next project
          <strong>{next.title}</strong>
        </span>
        <Arrow size={16} width={2} />
      </Link>
    </main>
  );
}

function MediaView({ slug, name, media, eager }: { slug: string; name: string; media: Media; eager?: boolean }) {
  if (media.type === "drawing") return <Drawing slug={slug} name={name} label={media.label} />;
  if (media.type === "image") return <Image src={media.src} alt={media.alt} width={media.width} height={media.height} loading={eager ? "eager" : "lazy"} />;
  return <video controls muted playsInline preload="none" poster={media.poster} src={media.src} width={media.width} height={media.height} aria-label={media.label} />;
}
