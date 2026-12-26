import { cacheLife } from "next/cache";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import snapshot from "@/content/contributions-sample.json";

export interface Day {
  /** YYYY-MM-DD */
  date: string;
  count: number;
  /** GitHub's shade, 0 to 4. */
  level: number;
}

const SOURCE = "https://github.com/users/abhishek-Rj/contributions";
const MINUTE = 60;
const HOUR = 60 * MINUTE;

/**
 * A year of days in order, starting on a Sunday, read from the public page
 * behind GitHub's profile graph and refreshed every 6 hours.
 *
 * If GitHub fails during a build, the saved snapshot is used. If it fails on
 * the live site this throws, and Next.js keeps serving the last good page.
 */
export async function getContributions(): Promise<Day[]> {
  "use cache";
  try {
    const days = await readGitHub().catch(readGitHub); // one retry
    cacheLife({ stale: 5 * MINUTE, revalidate: 6 * HOUR });
    return days;
  } catch (error) {
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.warn("Commit graph: using the saved snapshot.", error);
    // Look for live data soon after the site is up.
    cacheLife({ stale: 5 * MINUTE, revalidate: 15 * MINUTE });
    return snapshot.days;
  }
}

async function readGitHub(): Promise<Day[]> {
  // no-store: only the parsed result is cached, never a raw page that failed.
  const response = await fetch(SOURCE, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return parseContributions(await response.text());
}

const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

/**
 * The page has a <td> per day with its date and shade, and a <tool-tip> per
 * day with the count. It is not an official API, so anything unexpected
 * throws instead of drawing a wrong graph.
 */
function parseContributions(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, tag, text] of html.matchAll(/(<tool-tip\b[^>]*>)([^<]*)/g)) {
    const id = attribute(tag, "for");
    const count = text.trim().match(/^(No|[\d,]+) contributions?\b/)?.[1];
    if (id && count) counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }

  const days: Day[] = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*>/g)) {
    const date = attribute(tag, "data-date");
    if (!date) continue;
    const level = Number(attribute(tag, "data-level"));
    const count = counts.get(attribute(tag, "id") ?? "");
    if (count === undefined || !(level >= 0 && level <= 4)) throw new Error(`Unreadable day: ${date}`);
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const time = (day: Day) => Date.parse(day.date);
  const inOrder = days.every((day, i) => i === 0 || time(day) - time(days[i - 1]) === 24 * HOUR * 1000);
  if (days.length < 364 || !inOrder || new Date(time(days[0])).getUTCDay() !== 0) {
    throw new Error(`Expected a full year of days, got ${days.length}`);
  }
  return days;
}

export function summarise(days: Day[]) {
  let total = 0;
  let busiest = 0;
  let streak = 0;
  let longest = 0;
  for (const { count } of days) {
    total += count;
    busiest = Math.max(busiest, count);
    streak = count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return { total, busiest, longest };
}
