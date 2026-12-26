import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: { absolute: `Page not found | ${site.name}` } };

/** "404" in the squares of the commit graph. */
const DIGITS = {
  4: ["#...#", "#...#", "#...#", "#####", "....#", "....#", "....#"],
  0: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
};
const COLUMNS = 31;
const ROWS = 9;
const START = 6; // first column of the first digit
const STEP = 7; // digit width and gap

function level(column: number, row: number) {
  const x = column - START;
  const digit = [DIGITS[4], DIGITS[0], DIGITS[4]][Math.floor(x / STEP)];
  const mix = (column * 7 + row * 11) % 13; // fixed variation, so it looks like real days
  if (digit?.[row - 1]?.[x % STEP] === "#") return mix % 4 === 0 ? 3 : 4;
  return mix === 0 ? 1 : 0;
}

export default function NotFound() {
  return (
    <main>
      <div className="col split page-head">
        <h1 className="page-title">Page not found</h1>
        <Link className="b label-link" href="/">
          Go home
        </Link>
      </div>
      <section className="col">
        <p className="para lost-text">
          There&apos;s nothing at this address. You could look at <Link className="t" href="/projects">my projects</Link> or read <Link className="t" href="/about">about me</Link> instead.
        </p>
        <div className="graph lost" role="img" aria-label="404, drawn in the squares of a commit graph">
          <div className="cells">
            {Array.from({ length: COLUMNS * ROWS }, (_, i) => (
              <div key={i} className="cell" style={{ background: `var(--g${level(Math.floor(i / ROWS), i % ROWS)})` }} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
