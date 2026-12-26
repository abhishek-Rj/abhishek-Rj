import snapshot from "@/content/contributions-sample.json";

export interface Day {
  /** YYYY-MM-DD */
  date: string;
  count: number;
  /** GitHub's shade, 0 to 4. */
  level: number;
}

/** A year of days in order, starting on a Sunday. */
export async function getContributions(): Promise<Day[]> {
  return snapshot.days;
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
