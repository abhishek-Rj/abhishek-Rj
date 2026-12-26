"use client";

import { type FocusEvent, type PointerEvent, type ReactNode, useRef } from "react";

/** A list with one soft highlight that glides to the hovered or focused row. */
export function GlideList({ className, children }: { className: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLSpanElement>(null);
  const at = useRef<HTMLLIElement | null>(null);

  function glide(target: EventTarget) {
    const row = (target as Element).closest("li");
    if (!row || !glow.current || row === at.current) return;
    // Coming from outside, appear in place instead of gliding in.
    glow.current.classList.toggle("jump", !at.current);
    at.current = row;
    glow.current.style.height = `${row.offsetHeight}px`;
    glow.current.style.transform = `translateY(${row.offsetTop}px)`;
    box.current?.classList.add("on");
  }

  function leave() {
    at.current = null;
    box.current?.classList.remove("on");
  }

  return (
    <div
      ref={box}
      className={`glide ${className}`}
      onPointerOver={(e: PointerEvent) => e.pointerType !== "touch" && glide(e.target)}
      onPointerLeave={leave}
      onFocus={(e: FocusEvent) => glide(e.target)}
      onBlur={leave}
    >
      <span ref={glow} className="glow" aria-hidden="true" />
      <ul>{children}</ul>
    </div>
  );
}
