"use client";

import { type ReactNode, useState } from "react";

interface Option {
  value: string;
  label: string;
  count: number;
}

/** The filter buttons and the grid. Cards are hidden and resized by CSS. */
export function ProjectFilter({ options, children }: { options: Option[]; children: ReactNode }) {
  const [filter, setFilter] = useState(options[0].value);
  return (
    <>
      <div className="seg" role="group" aria-label="Filter projects">
        {options.map(({ value, label, count }) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
            <span>{count}</span>
          </button>
        ))}
      </div>
      <ul className="bento" data-f={filter}>
        {children}
      </ul>
    </>
  );
}
