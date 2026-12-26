import type { ReactNode } from "react";
import { Autosave, Permissions, SharedDocument } from "./collabnote";
import { Calendar, Clock, ContributionGraph, GifPlayer, PhotoBooth, ScreenTime, WidgetSet } from "./gnome-widgets";
import { CustomLimits, JsonOutput, MemoryWarning, ProcessEnded } from "./procwatch";
import { Search, Upload, Vector } from "./vawd-image";

/** By project, then by showcase title ("hero" for the big picture). */
const drawings: Record<string, Record<string, ReactNode>> = {
  "gnome-widgets": {
    hero: <WidgetSet />,
    Clock: <Clock />,
    Calendar: <Calendar />,
    "Contribution graph": <ContributionGraph />,
    "GIF player": <GifPlayer />,
    "Photo booth": <PhotoBooth />,
    "Screen time": <ScreenTime />,
  },
  "vawd-image": { Upload: <Upload />, Index: <Vector />, Search: <Search /> },
  collabnote: { "One page, many cursors": <SharedDocument />, Permissions: <Permissions />, Autosave: <Autosave /> },
  procwatch: {
    hero: <MemoryWarning />,
    "JSON for scripts": <JsonOutput />,
    "When it dies": <ProcessEnded />,
    "Your own limits": <CustomLimits />,
  },
};

export function Drawing({ slug, name, label }: { slug: string; name: string; label: string }) {
  const drawing = drawings[slug]?.[name];
  if (!drawing) throw new Error(`No drawing for ${slug}: ${name}`);
  return (
    <div className="drawing" role="img" aria-label={label}>
      {drawing}
    </div>
  );
}
