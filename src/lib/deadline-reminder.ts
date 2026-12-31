// Government Deadline Reminder — pure logic, no browser APIs.
// Reminders live only in the visitor's localStorage (see the route component);
// nothing here talks to a server.

export interface DeadlineReminder {
  id: string;
  /** Form / scheme name, e.g. "PM Kisan form" */
  name: string;
  /** Last date as YYYY-MM-DD */
  date: string;
  note: string;
  documents: string[];
  done: boolean;
  createdAt: number;
}

export type DeadlineStatus = "overdue" | "today" | "soon" | "upcoming" | "done";

export const DEADLINE_STORAGE_KEY = "bharat-ai-sathi:deadline-reminders:v1";
export const DEADLINE_PAGE_URL = "https://www.bharataisathi.com/deadline-reminder";

/** Days within which a deadline counts as "soon". */
export const SOON_DAYS = 7;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDateString(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const parsed = parseDateOnly(value);
  return parsed !== null && toDateString(parsed) === value;
}

/** Parse YYYY-MM-DD as a UTC date-only value; null when invalid. */
export function parseDateOnly(value: string): Date | null {
  if (!DATE_RE.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toDateString(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Today's date in the visitor's local timezone, as YYYY-MM-DD. */
export function todayString(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Whole days from `today` until `date` (negative when the date has passed). */
export function daysLeft(date: string, today: string): number {
  const target = parseDateOnly(date);
  const start = parseDateOnly(today);
  if (!target || !start) return 0;
  return Math.round((target.getTime() - start.getTime()) / 86_400_000);
}

export function deadlineStatus(reminder: Pick<DeadlineReminder, "date" | "done">, today: string): DeadlineStatus {
  if (reminder.done) return "done";
  const left = daysLeft(reminder.date, today);
  if (left < 0) return "overdue";
  if (left === 0) return "today";
  if (left <= SOON_DAYS) return "soon";
  return "upcoming";
}

/** Plain-English label for how much time is left. */
export function daysLeftLabel(reminder: Pick<DeadlineReminder, "date" | "done">, today: string): string {
  if (reminder.done) return "Done ✓";
  const left = daysLeft(reminder.date, today);
  if (left < -1) return `Last date passed ${-left} days ago`;
  if (left === -1) return "Last date passed yesterday";
  if (left === 0) return "Today is the last date!";
  if (left === 1) return "Tomorrow is the last date";
  return `${left} days left`;
}

/** Pending reminders first (nearest date first), done ones last. */
export function sortReminders(reminders: DeadlineReminder[]): DeadlineReminder[] {
  return [...reminders].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.createdAt - b.createdAt;
  });
}

/** Documents textarea: one per line (commas also accepted), trimmed, de-duplicated. */
export function parseDocuments(text: string): string[] {
  const seen = new Set<string>();
  const docs: string[] = [];
  for (const part of text.split(/[\n,]+/)) {
    const doc = part.trim();
    if (doc && !seen.has(doc.toLowerCase())) {
      seen.add(doc.toLowerCase());
      docs.push(doc);
    }
  }
  return docs.slice(0, 20);
}

/** "12 Jan 2027" style label; falls back to the raw string. */
export function formatDateLabel(date: string): string {
  const parsed = parseDateOnly(date);
  if (!parsed) return date;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function reminderShareText(reminder: DeadlineReminder, today: string): string {
  const lines = [
    `⏰ Government form reminder: ${reminder.name}`,
    `Last date: ${formatDateLabel(reminder.date)} (${daysLeftLabel(reminder, today)})`,
  ];
  if (reminder.documents.length > 0) {
    lines.push(`Documents: ${reminder.documents.join(", ")}`);
  }
  if (reminder.note.trim()) lines.push(`Note: ${reminder.note.trim()}`);
  lines.push(`Create your own reminder for free: ${DEADLINE_PAGE_URL}`);
  return lines.join("\n");
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * One all-day calendar event (.ics) for the last date, with a reminder
 * one day before. Pure string building so it can be unit-tested.
 */
export function buildIcs(reminder: DeadlineReminder, now: Date = new Date()): string {
  const start = parseDateOnly(reminder.date);
  if (!start) throw new Error(`Invalid reminder date: ${reminder.date}`);
  const end = new Date(start.getTime() + 86_400_000);
  const compact = (d: Date) => toDateString(d).replace(/-/g, "");
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const description = [
    reminder.note.trim(),
    reminder.documents.length > 0 ? `Documents: ${reminder.documents.join(", ")}` : "",
    `Bharat AI Sathi Deadline Reminder: ${DEADLINE_PAGE_URL}`,
    "Please note: always confirm the last date on the official website.",
  ]
    .filter(Boolean)
    .join("\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Bharat AI Sathi//Deadline Reminder//EN",
    "BEGIN:VEVENT",
    `UID:${reminder.id}@bharataisathi.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(start)}`,
    `DTEND;VALUE=DATE:${compact(end)}`,
    `SUMMARY:${escapeIcsText(`Last date: ${reminder.name}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(`Tomorrow is the last date: ${reminder.name}`)}`,
    "TRIGGER:-P1D",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Validate untrusted localStorage JSON into reminders; drops anything malformed. */
export function parseStoredReminders(raw: string | null): DeadlineReminder[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const reminders: DeadlineReminder[] = [];
    for (const item of data) {
      if (!item || typeof item !== "object") continue;
      const r = item as Record<string, unknown>;
      if (typeof r.id !== "string" || typeof r.name !== "string" || !r.name.trim()) continue;
      if (typeof r.date !== "string" || !isValidDateString(r.date)) continue;
      reminders.push({
        id: r.id,
        name: r.name,
        date: r.date,
        note: typeof r.note === "string" ? r.note : "",
        documents: Array.isArray(r.documents)
          ? r.documents.filter((d): d is string => typeof d === "string")
          : [],
        done: r.done === true,
        createdAt: typeof r.createdAt === "number" ? r.createdAt : 0,
      });
    }
    return reminders;
  } catch {
    return [];
  }
}
