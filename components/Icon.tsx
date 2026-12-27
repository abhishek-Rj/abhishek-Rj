import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { type IconEntry, icons } from "@/lib/content";

/** A logo on its coloured tile, from content/icons.json. Server only. */
export function IconTile({ set, name }: { set: keyof typeof icons; name: string }) {
  const entry = icons[set].find((i) => i.name === name);
  if (!entry) throw new Error(`No ${set} icon for ${name}`);
  const style = { background: entry.background, color: entry.color, boxShadow: entry.outline ? "inset 0 0 0 1px rgba(0,0,0,.13)" : undefined };
  if (entry.file?.startsWith("public/")) {
    return (
      <b aria-hidden="true" style={style}>
        <Image src={entry.file.slice("public".length)} alt="" width={28} height={28} />
      </b>
    );
  }
  return <b aria-hidden="true" style={style} dangerouslySetInnerHTML={{ __html: markup(entry) }} />;
}

function markup(entry: IconEntry) {
  if (!entry.file) return entry.text ?? "";
  return readFileSync(join(process.cwd(), "icons", entry.file.replace(/^icons\//, "")), "utf8");
}
