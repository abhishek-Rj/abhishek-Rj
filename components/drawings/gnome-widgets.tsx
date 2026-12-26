import { Barlow_Condensed, Inter } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";

// The extension's own fonts. Not preloaded, so only this project's page fetches them.
const inter = Inter({ subsets: ["latin"], variable: "--font-widget", preload: false });
const barlow = Barlow_Condensed({ subsets: ["latin"], weight: "700", variable: "--font-clock", preload: false });

function Widget({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`w ${className} ${inter.variable} ${barlow.variable}`}>{children}</div>;
}

export function WidgetSet() {
  return (
    <>
      <Clock />
      <Calendar />
      <ContributionGraph />
      <GifPlayer />
      <PhotoBooth />
      <ScreenTime />
    </>
  );
}

const TICKS = 60;
const TICKS_ON = 41;

/** Start and end of a tick on a 152px square with 14px corners, clockwise from the top centre. */
function tick(index: number) {
  const radius = 14;
  const half = 76 - radius; // from the centre to where a corner starts
  const corner = (Math.PI / 2) * radius;
  const side = 2 * half + corner; // one straight edge and one corner
  const fromCorner = (index / TICKS) * 4 * side + half; // measured from the start of the top edge
  const turn = Math.floor(fromCorner / side);
  const along = fromCorner - turn * side;
  const angle = Math.max(0, along - 2 * half) / radius;
  const x = Math.min(along, 2 * half) - half;
  const point = (r: number) => {
    let [px, py] = [x + r * Math.sin(angle), -half - r * Math.cos(angle)];
    for (let i = 0; i < turn % 4; i++) [px, py] = [-py, px];
    return [(84 + px).toFixed(2), (84 + py).toFixed(2)];
  };
  const [x1, y1] = point(radius);
  const [x2, y2] = point(radius - 5);
  return { x1, y1, x2, y2 };
}

export function Clock() {
  return (
    <Widget className="clock">
      <svg width="168" height="168" viewBox="0 0 168 168">
        {Array.from({ length: TICKS }, (_, i) => (
          <line key={i} {...tick(i)} className={i < TICKS_ON ? undefined : "off"} />
        ))}
      </svg>
      <div className="time">9:41</div>
    </Widget>
  );
}

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const isWeekend = (column: number) => column % 7 === 0 || column % 7 === 6;

export function Calendar() {
  const offset = 2; // the 1st is a Tuesday
  return (
    <Widget className="calendar">
      <div className="month">DECEMBER</div>
      <div className="week">
        {DAYS.map((day, i) => (
          <div key={i} className={isWeekend(i) ? "dim" : undefined}>
            {day}
          </div>
        ))}
      </div>
      <div className="dates">
        {Array.from({ length: 31 }, (_, i) => (
          <div key={i} className={isWeekend(i + offset) ? "dim" : undefined} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}>
            {i + 1 === 20 ? <span className="today">20</span> : i + 1}
          </div>
        ))}
      </div>
    </Widget>
  );
}

/** One digit a day, top to bottom and then left to right. */
const LEVELS = "1222212043341100300131133330121034001234313114020112124222321221011133344104001413431044341024441014434410";

export function ContributionGraph() {
  return (
    <Widget className="contributions">
      <div>
        {[...LEVELS].map((level, i) => (
          <i key={i} style={{ background: `var(--w-g${level})` }} />
        ))}
      </div>
    </Widget>
  );
}

export function GifPlayer() {
  return (
    <Widget className="gif">
      <div>
        <div className="orbit">
          <i style={{ width: 31.2, height: 31.2, margin: -15.6, background: "#ffd166", transform: "translateY(-40.56px)" }} />
          <i style={{ width: 23.4, height: 23.4, margin: -11.7, background: "#06d6a0", transform: "rotate(120deg) translateY(-40.56px)" }} />
          <i style={{ width: 15.6, height: 15.6, margin: -7.8, background: "#ff6b9d", transform: "rotate(240deg) translateY(-40.56px)" }} />
        </div>
        <div className="ring" />
      </div>
    </Widget>
  );
}

export function PhotoBooth() {
  return (
    <Widget className="photo">
      <Image src="/images/paintings/chick.webp" alt="" width={156} height={156} />
    </Widget>
  );
}

const BARS = [35, 50, 45, 38, 0, 0, 0];
const TODAY = 3;

export function ScreenTime() {
  return (
    <Widget className="screen-time">
      <div className="head">DAILY AVERAGE</div>
      <div className="total">
        <b>4</b>
        <span>h</span>
        <b>12</b>
        <span>m</span>
      </div>
      <div className="bars">
        {BARS.map((height, i) => (
          <i key={i} className={i === TODAY ? "now" : height ? undefined : "empty"} style={{ height: height || 4 }} />
        ))}
      </div>
      <div className="days">
        {DAYS.map((day, i) => (
          <div key={i} className={i === TODAY ? "now" : isWeekend(i) ? "dim" : undefined}>
            {day}
          </div>
        ))}
      </div>
    </Widget>
  );
}
