import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { CommitGraph } from "@/components/CommitGraph";
import { IconTile } from "@/components/Icon";
import { MessageDialog } from "@/components/MessageDialog";
import { StripArrows } from "@/components/StripArrows";
import { Thumbnail } from "@/components/Thumbnail";
import { featuredProjects, site } from "@/lib/content";
import { getContributions, summarise } from "@/lib/contributions";
import { longDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { RichText, TextLink } from "@/lib/rich-text";

export const metadata: Metadata = pageMetadata({ path: "/", description: site.description });

const profiles = ["GitHub", "LinkedIn", "X", "LeetCode", "Resume"] as const;

export default function Home() {
  return (
    <>
      <div className="sky" aria-hidden="true">
        <Image src="/images/aurora-church-1865.webp" alt="" width={1280} height={865} loading="eager" />
      </div>
      <Header />
      <main>
        <Summary />
        <FeaturedProjects />
        <Writing />
        <Commits />
      </main>
    </>
  );
}

function Header() {
  return (
    <header className="top">
      <div className="col split" style={{ gap: 16 }}>
        <div className="who">
          <Image src="/images/profile.jpg" alt="" width={44} height={44} loading="eager" />
          <div>
            <h1>{site.name}</h1>
            <div>{site.role}</div>
          </div>
        </div>
        <nav aria-label="Profiles" className="social">
          {profiles.map((name) => (
            <a key={name} className="s" href={site.links[name]} aria-label={name === "Resume" ? "Resume CV" : name}>
              <span aria-hidden="true">{name}</span>
              <IconTile set="social" name={name} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Summary() {
  const { paragraphs } = site.home;
  return (
    <section className="col summary">
      {paragraphs.map((text) => {
        // The paragraph holding the [label](#dialog) link opens the dialog.
        const dialog = text.match(/^(.*)\[(.+)\]\(#dialog\)(.*)$/);
        if (dialog) {
          const [, before, label, after] = dialog;
          return <MessageDialog key={text} label={label} before={<RichText text={before} />} after={after} />;
        }
        return (
          <p key={text} className="para">
            <RichText text={text} render={{
                "northern lights": (t) => <strong className="aur">{t}</strong>,
                "/about": (t) => (
                  <TextLink className="t accent" href="/about">
                    {t}
                  </TextLink>
                ),
              }} />
          </p>
        );
      })}
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="section">
      <div className="col split">
        <h2 className="label">Featured projects</h2>
        <div className="arrows">
          <StripArrows />
          <Link className="b all-link" href="/projects">
            All projects
          </Link>
        </div>
      </div>
      <div className="strip">
        {featuredProjects.map((project) => (
          <Link key={project.slug} className="lift" href={project.href ?? "/projects"}>
            <Thumbnail project={project} duo />
            <h3 className="item-title">{project.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="col section">
      <div className="split">
        <h2 className="label">Writing</h2>
        <a className="b label-link" href={site.links.Medium}>
          Medium
        </a>
      </div>
      {site.home.writing.map((post) => (
        <a key={post.href} className="go post" href={post.href}>
          <svg aria-hidden="true" width="56" height="40" viewBox="0 0 56 40">
            <g fill="none" stroke="#ffffff" strokeWidth="1.5">
              <rect x="12" y="7" width="14" height="10" rx="2" />
              <rect x="30" y="7" width="14" height="10" rx="2" />
            </g>
            <rect x="12" y="21" width="32" height="5" rx="1.5" fill="#4fc98c" />
            <rect x="12" y="29" width="32" height="5" rx="1.5" fill="#8e8e94" />
          </svg>
          <div>
            <h3>
              {post.title}
              <Arrow className="ar" size={14} width={2.25} />
            </h3>
            <span className="dots" aria-hidden="true" />
            <time dateTime={post.date}>{longDate(post.date)}</time>
          </div>
        </a>
      ))}
    </section>
  );
}

async function Commits() {
  const days = await getContributions();
  return <CommitGraph days={days} summary={summarise(days)} />;
}
