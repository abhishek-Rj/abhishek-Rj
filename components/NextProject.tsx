"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Arrow } from "./Arrow";

const SHOW_AFTER = 200;

function subscribe(update: () => void) {
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  return () => {
    removeEventListener("scroll", update);
    removeEventListener("resize", update);
  };
}

/** The end counts too, for screens so tall that the page barely scrolls. */
function hasScrolled() {
  return scrollY > SHOW_AFTER || scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
}

/** Floating link to the next project, shown once the visitor has scrolled a bit. */
export function NextProject({ href, title }: { href: string; title: string }) {
  const shown = useSyncExternalStore(subscribe, hasScrolled, () => false);
  return (
    <Link className={`next${shown ? " on" : ""}`} href={href}>
      <span>
        View next project
        <strong>{title}</strong>
      </span>
      <Arrow size={16} width={2} />
    </Link>
  );
}
