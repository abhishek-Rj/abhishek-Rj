const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-03-10" to its parts, without time zones getting involved. */
function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: MONTHS[month - 1], day };
}

export function longDate(iso: string) {
  const { year, month, day } = parts(iso);
  return `${day} ${month} ${year}`;
}

export function shortDate(iso: string) {
  const { year, month, day } = parts(iso);
  return `${day} ${month.slice(0, 3)} ${year}`;
}

export function shortMonth(iso: string) {
  return parts(iso).month.slice(0, 3);
}
