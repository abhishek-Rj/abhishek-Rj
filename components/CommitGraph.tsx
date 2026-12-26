"use client";

import { type PointerEvent, useRef, useState } from "react";
import type { Day } from "@/lib/contributions";
import { shortDate, shortMonth } from "@/lib/dates";

const PHONE_WEEKS = 26;
const FILLED = 4;

interface CommitGraphProps {
  days: Day[];
  summary: { total: number; busiest: number; longest: number };
}

export function CommitGraph({ days, summary }: CommitGraphProps) {
  const [drawing, setDrawing] = useState(false);
  const [ink, setInk] = useState<Record<number, number>>({});
  const [hovered, setHovered] = useState<number | null>(null);
  const stroke = useRef<{ on: boolean; level: number }>({ on: false, level: FILLED });

  const weeks = Math.ceil(days.length / 7);
  // Phones only have room for the latest weeks; .old hides the rest there.
  const age = (week: number) => (week < weeks - PHONE_WEEKS ? "old" : "new");

  // Ask what is under the pointer: a dragging finger keeps its first target.
  const cellAt = (e: PointerEvent) => {
    const index = document.elementFromPoint(e.clientX, e.clientY)?.getAttribute("data-i");
    return index == null ? null : Number(index);
  };
  const paint = (i: number | null) => {
    if (i !== null) setInk((current) => ({ ...current, [i]: stroke.current.level }));
  };

  function down(e: PointerEvent) {
    const i = cellAt(e);
    if (!drawing) return setHovered(i);
    stroke.current = { on: true, level: i !== null && ink[i] ? 0 : FILLED };
    paint(i);
  }
  function move(e: PointerEvent) {
    const i = cellAt(e);
    if (!drawing) {
      if (i !== null && i !== hovered) setHovered(i);
    } else if (stroke.current.on) paint(i);
  }
  function lift() {
    stroke.current.on = false;
  }

  let status = `${summary.total} contributions in the last year. Longest streak: ${summary.longest} days. Busiest day: ${summary.busiest}.`;
  if (drawing) {
    status = Object.keys(ink).length ? "Nice. Drag over a filled square to erase it." : `Same ${days.length} squares, your turn. Drag to draw.`;
  } else if (hovered !== null) {
    const { count, date } = days[hovered];
    status = `${count || "No"} ${count === 1 ? "contribution" : "contributions"} on ${shortDate(date)}`;
  }

  return (
    <section className="col section">
      <div className="split">
        <h2 className="label">{drawing ? "Draw something" : "Commit history"}</h2>
        <button
          type="button"
          className="b label-link"
          onClick={() => {
            setDrawing(!drawing);
            setInk({});
            setHovered(null);
          }}
        >
          {drawing ? "Back to commits" : "Draw on it"}
        </button>
      </div>
      <div className="graph" data-draw={drawing ? "yes" : "no"}>
        <div aria-hidden="true" className="months">
          {Array.from({ length: weeks }, (_, week) => {
            const month = shortMonth(days[week * 7].date);
            const previous = shortMonth(days[Math.max(0, week - 1) * 7].date);
            return (
              <span key={week} className={age(week)}>
                {month === previous ? "" : month}
              </span>
            );
          })}
        </div>
        <div
          className="cells"
          role="img"
          aria-label={`GitHub contribution graph: ${summary.total} contributions in the last year`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={lift}
          onPointerLeave={() => {
            lift();
            setHovered(null);
          }}
        >
          {days.map((day, i) => (
            <div key={day.date} data-i={i} className={`cell ${age(Math.floor(i / 7))}`} style={{ background: `var(--g${drawing ? (ink[i] ?? 0) : day.level})` }} />
          ))}
        </div>
        <p aria-live="polite">{status}</p>
      </div>
    </section>
  );
}
