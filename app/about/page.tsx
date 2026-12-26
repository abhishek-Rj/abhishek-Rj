import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { GlideList } from "@/components/GlideList";
import { IconTile } from "@/components/Icon";
import { site } from "@/lib/content";
import { RichText } from "@/lib/rich-text";

export const metadata: Metadata = { title: "About" };

const { paragraphs, tools, experience, openSource, achievements, paintings } = site.about;

export default function About() {
  return (
    <main>
      <div className="col split page-head">
        <h1 className="page-title">About</h1>
        <Link className="b label-link" href="/">
          Go home
        </Link>
      </div>
      <section className="col">
        {paragraphs.map((text) => (
          <p key={text} className="para">
            <RichText text={text} render={{ "software engineer": (t) => <strong className="accent">{t}</strong>, ...popUps }} />
          </p>
        ))}
      </section>
      <Tools />
      <Section title="Experience">
        <GlideList className="jobs">
          {experience.map((job) => (
            <Job key={job.company} name={job.company} role={job.role} when={job.dates} href={job.href} text={job.text} logo={<CompanyLogo src={job.logo} />} />
          ))}
        </GlideList>
      </Section>
      <Section title="Open source">
        <GlideList className="jobs">
          {openSource.map((item) => (
            <Job key={item.href} name={item.project} role={item.status} when={item.date} href={item.href} text={item.text} logo={<ClickHouseLogo />} />
          ))}
        </GlideList>
      </Section>
      <Section title="Achievements">
        <GlideList className="wins">
          {achievements.map((win) => (
            <li key={win.text}>
              <span>
                <strong>{win.strong}</strong> · {win.text}
              </span>
              <span className="dots" aria-hidden="true" />
              <span className="year">{win.year}</span>
            </li>
          ))}
        </GlideList>
      </Section>
      <Paintings />
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="col section">
      <h2 className="label">{title}</h2>
      {children}
    </section>
  );
}

/** Small pictures that fan out above a link on hover or focus. */
interface Card {
  src: string;
  width: number;
  height: number;
  className?: string;
  style: CSSProperties & Record<"--x" | "--y" | "--r", string>;
}

const widgets: Card[] = [
  { src: "/images/widgets/clock.webp", width: 336, height: 336, className: "gl", style: { left: 6, top: 8, width: 92, "--x": "70px", "--y": "40px", "--r": "-9deg" } },
  { src: "/images/widgets/photo-booth.webp", width: 336, height: 336, className: "gl", style: { right: 6, top: 2, width: 92, "--x": "-70px", "--y": "40px", "--r": "8deg" } },
  { src: "/images/widgets/contribution-graph.webp", width: 704, height: 336, className: "gl wide", style: { left: 40, bottom: 0, width: 184, "--x": "0px", "--y": "10px", "--r": "-2deg" } },
];

const webWorld: Card[] = [
  { src: "/images/webworld/clinic.webp", width: 340, height: 340, style: { left: 6, top: 8, width: 92, "--x": "70px", "--y": "40px", "--r": "-8deg" } },
  { src: "/images/webworld/park.webp", width: 368, height: 368, style: { right: 6, top: 2, width: 92, "--x": "-70px", "--y": "40px", "--r": "9deg" } },
  { src: "/images/webworld/walk.webp", width: 700, height: 438, style: { left: 46, bottom: 0, width: 172, "--x": "0px", "--y": "10px", "--r": "2deg" } },
];

function PopLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a className="t pop" href={href}>
      {label}
      {children}
    </a>
  );
}

function Fan({ cards, className = "" }: { cards: Card[]; className?: string }) {
  return (
    <span className={`fan ${className}`} aria-hidden="true">
      {cards.map((card) => (
        <Image key={card.src} alt="" {...card} />
      ))}
    </span>
  );
}

const WIDGETS_URL = "https://github.com/abhishek-Rj/gnome-widgets";
const WEB_WORLD_URL = "https://webworld.abhishekraj.xyz";
const RUSSHX_URL = "https://github.com/abhishek-Rj/russhx";

const popUps = {
  [WIDGETS_URL]: (label: string) => (
    <PopLink href={WIDGETS_URL} label={label}>
      <Fan cards={widgets} />
    </PopLink>
  ),
  [WEB_WORLD_URL]: (label: string) => (
    <PopLink href={WEB_WORLD_URL} label={label}>
      <Fan cards={webWorld} className="shots" />
    </PopLink>
  ),
  [RUSSHX_URL]: (label: string) => (
    <PopLink href={RUSSHX_URL} label={label}>
      <span aria-hidden="true">
        <Image className="one" src="/images/projects/russhx.webp" alt="" width={1280} height={800} />
      </span>
    </PopLink>
  ),
};

function Tools() {
  return (
    <Section title="Tools">
      <div className="tray-frame">
        <ul className="tray">
          {tools.map((group, i) => (
            <Fragment key={group[0]}>
              {i > 0 && <li className="bar" aria-hidden="true" />}
              {group.map((name) => (
                <li key={name} className="s k">
                  <i>{name}</i>
                  <IconTile set="tools" name={name} />
                </li>
              ))}
            </Fragment>
          ))}
        </ul>
      </div>
    </Section>
  );
}

interface JobProps {
  name: string;
  role: string;
  when: string;
  href: string;
  text: string;
  logo: ReactNode;
}

function Job({ name, role, when, href, text, logo }: JobProps) {
  return (
    <li>
      {logo}
      <div className="job">
        <div>
          <h3 className="item-title">
            <a className="row" href={href}>
              {name}
            </a>
          </h3>
          <span>{role}</span>
          <span className="dots" aria-hidden="true" />
          <span className="when">
            {when}
            <span className="go2" aria-hidden="true">
              <Arrow size={13} width={2.25} />
            </span>
          </span>
        </div>
        <p>{text}</p>
      </div>
    </li>
  );
}

/** The files have different margins, so some are enlarged to fill the tile. */
const logoScale: Record<string, number> = {
  "/images/logos/afterquery.png": 1.1,
  "/images/logos/wiranium.png": 1.6,
};

function CompanyLogo({ src }: { src: string }) {
  return (
    <div className="logo" aria-hidden="true">
      <Image src={src} alt="" width={24} height={24} style={{ transform: `scale(${logoScale[src] ?? 1})` }} />
    </div>
  );
}

function ClickHouseLogo() {
  return (
    <div className="logo" aria-hidden="true" style={{ background: "#faff69", boxShadow: "none" }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="#161616">
        <path d="M1 1h1.6v12H1zM4 1h1.6v12H4zM7 1h1.6v12H7zM10 1h1.6v12H10zM12.4 5.7H14v2.6h-1.6z" />
      </svg>
    </div>
  );
}

/** Where each print lies in the pile, in the order of content/site.json. */
const pile = [
  { width: 600, height: 812, style: { left: "3%", top: "5%", width: "33%", "--r": "-6deg", zIndex: 1 } },
  { width: 900, height: 643, style: { left: "27%", top: "1%", width: "47%", "--r": "2.5deg", zIndex: 2 } },
  { width: 640, height: 640, style: { left: "64%", top: "14%", width: "33%", "--r": "6deg", zIndex: 3 } },
  { width: 900, height: 620, style: { left: "25%", top: "47%", width: "48%", "--r": "-3deg", zIndex: 4 } },
] as const;

function Paintings() {
  return (
    <section className="col" style={{ marginTop: 56 }}>
      <ul className="pile" aria-label={`Paintings by ${paintings.credit}`}>
        {paintings.images.map(({ src, alt }, i) => (
          <li key={src} tabIndex={0} style={pile[i].style as CSSProperties}>
            <Image src={src} alt={alt} width={pile[i].width} height={pile[i].height} />
          </li>
        ))}
      </ul>
      <p className="credit">
        Paintings by{" "}
        <a className="t" href={paintings.href}>
          {paintings.credit}
        </a>
      </p>
    </section>
  );
}
