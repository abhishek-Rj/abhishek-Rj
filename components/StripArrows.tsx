"use client";

import type { MouseEvent } from "react";

const STEP = 304; // one card and its gap

/** Scrolls the .strip inside the same section. */
export function StripArrows() {
  const slide = (direction: 1 | -1) => (e: MouseEvent<HTMLButtonElement>) => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e.currentTarget
      .closest("section")
      ?.querySelector(".strip")
      ?.scrollBy({ left: direction * STEP, behavior: calm ? "auto" : "smooth" });
  };
  return (
    <>
      <button type="button" className="b icon-btn" aria-label="Previous projects" onClick={slide(-1)}>
        <Chevron d="m15 18-6-6 6-6" />
      </button>
      <button type="button" className="b icon-btn" aria-label="Next projects" onClick={slide(1)}>
        <Chevron d="m9 18 6-6-6-6" />
      </button>
    </>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
