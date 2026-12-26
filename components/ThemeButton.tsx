"use client";

import { type MouseEvent, useRef } from "react";
import { type Theme, THEME_KEY } from "@/lib/theme";

const icon = {
  width: 19,
  height: 19,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function ThemeButton() {
  const spreading = useRef(false);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    if (spreading.current) return;
    const html = document.documentElement;
    const theme: Theme = html.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      html.dataset.theme = theme;
    };
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage can be blocked; the theme still switches for this visit.
    }

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return apply();

    // Keyboard clicks have no coordinates, so spread from the button itself.
    const box = e.currentTarget.getBoundingClientRect();
    const byKey = !e.clientX && !e.clientY;
    const x = byKey ? box.x + box.width / 2 : e.clientX;
    const y = byKey ? box.y + box.height / 2 : e.clientY;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    html.style.setProperty("--spread-x", `${x}px`);
    html.style.setProperty("--spread-y", `${y}px`);
    html.style.setProperty("--spread-to", `${reach * 1.35}px`);

    // .swap turns colour transitions off, or they fight the spread.
    spreading.current = true;
    html.classList.add("swap");
    const done = () => {
      spreading.current = false;
      html.classList.remove("swap");
    };
    document.startViewTransition(apply).finished.then(done, done);
  }

  return (
    <button type="button" className="b icon-btn" onClick={toggle}>
      <span className="sr to-dark">Switch to dark mode</span>
      <span className="sr to-light">Switch to light mode</span>
      <svg {...icon} className="to-dark">
        <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg {...icon} className="to-light">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
      </svg>
    </button>
  );
}
