import Image from "next/image";
import type { Project } from "@/lib/content";
import { Arrow } from "./Arrow";

/** The contribution graph widget is wider than the others. */
const isWide = (src: string) => src.includes("contribution-graph");

/**
 * A painting crop with the project's screen in front. `duo` shows only the
 * first two widgets, for the narrow cards on the home page.
 */
export function Thumbnail({ project, duo = false }: { project: Project; duo?: boolean }) {
  const { thumbnail, background, hoverLabel } = project;
  const widgets = thumbnail.type === "widgets";
  return (
    <div className={`th${widgets ? (duo ? " duo" : " quad") : ""}`}>
      <Image className="bd bn" src={background.dark} alt="" width={640} height={400} />
      <Image className="bd cl" src={background.light} alt="" width={640} height={400} />
      {widgets ? (
        <div className="wd" role="img" aria-label={duo ? "Calendar and clock widgets" : "Calendar, clock, contribution graph and photo booth widgets"}>
          {thumbnail.srcs.slice(0, duo ? 2 : undefined).map((src) => (
            <Image key={src} className={`gl${isWide(src) ? " wide" : ""}`} src={src} alt="" width={isWide(src) ? 704 : 336} height={336} />
          ))}
        </div>
      ) : (
        <div className="sh">
          <Screen project={project} />
        </div>
      )}
      {hoverLabel && (
        <span className="pill" aria-hidden="true">
          {hoverLabel}
          <Arrow size={11} width={2.5} />
        </span>
      )}
    </div>
  );
}

function Screen({ project: { slug, thumbnail } }: { project: Project }) {
  if (thumbnail.type === "image") return <Image src={thumbnail.src} alt={thumbnail.alt} width={1280} height={800} />;
  if (slug === "procwatch") return <ProcWatchScreen />;
  if (slug === "devmint") return <DevmintScreen />;
  if (slug === "retro-arcade") return <ArcadeScreen />;
  throw new Error(`No thumbnail drawing for ${slug}`);
}

function ProcWatchScreen() {
  return (
    <div className="raw term" role="img" aria-label="ProcWatch in a terminal, warning that memory rose by 40.7%">
      <span className="cmd">$ ./procwatch --pid 1234</span>
      {`
Time       RSS (MB)  Threads
22:10:01       48.2       12
22:10:03       51.4       13
22:10:04       67.8       18
`}
      <span className="warn">{"WARNING: Memory usage\nincreased by 40.7%"}</span>
    </div>
  );
}

function DevmintScreen() {
  const line = { fill: "var(--line)" };
  const ink = { fill: "var(--ink)" };
  return (
    <svg aria-hidden="true" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" style={{ background: "var(--bg)" }}>
      <rect x="40" y="30" width="240" height="190" rx="12" style={{ fill: "var(--soft)", stroke: "var(--line)" }} />
      <rect x="56" y="46" width="14" height="14" rx="4" fill="#3eb489" />
      <rect x="206" y="50" width="24" height="6" rx="3.5" style={line} />
      <rect x="238" y="50" width="26" height="6" rx="3.5" style={line} />
      <rect x="56" y="86" width="140" height="13" rx="4" style={ink} />
      <rect x="56" y="107" width="96" height="13" rx="4" style={ink} />
      <rect x="56" y="134" width="116" height="6" rx="3.5" style={line} />
      <rect x="56" y="152" width="62" height="20" rx="7" fill="#3eb489" />
      <circle cx="234" cy="128" r="32" fill="#3eb489" opacity=".28" />
      <circle cx="234" cy="128" r="17" fill="#3eb489" />
    </svg>
  );
}

function ArcadeScreen() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" style={{ background: "#101112" }}>
      <path d="M160 16v168" stroke="#ffffff" strokeOpacity=".35" strokeWidth="4" strokeDasharray="10 10" />
      <g fill="#f2f2f3">
        <rect x="34" y="62" width="9" height="46" />
        <rect x="277" y="98" width="9" height="46" />
        <rect x="206" y="84" width="10" height="10" />
      </g>
    </svg>
  );
}
