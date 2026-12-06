// Showing times (04-standards/02-time.md): stored and sent in UTC, ⛔ shown Jalali in Tehran
// time, only here. Built on the browser's own calendar (Intl), no library on the display path.

const TEHRAN = "Asia/Tehran";

function parse(value: string | Date): Date | null {
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** «2026-03-21T08:30:00+00:00» → «۱ فروردین ۱۴۰۵». ⛔ An unknown date is «—», never 1970. */
export function formatDate(value: string | Date | null | undefined): string {
  const d = value ? parse(value) : null;
  if (!d) return "—";
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: TEHRAN,
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

/** With the time: «۱ فروردین ۱۴۰۵، ۱۲:۰۰». */
export function formatDateTime(value: string | Date | null | undefined): string {
  const d = value ? parse(value) : null;
  if (!d) return "—";
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: TEHRAN,
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}

/** Only the time of day, Tehran: «۰۹:۰۵» — for lists of today (the dashboard, RERP-3.14). */
export function formatTime(value: string | Date | null | undefined): string {
  const d = value ? parse(value) : null;
  if (!d) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: TEHRAN,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}
