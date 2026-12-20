export type EventColor = "blue" | "purple" | "green" | "red" | "yellow" | "grey";

export type CalEvent = {
  id: string;
  title: string;
  date: string; // yyyy-mm-dd, local
  start: number; // hours from midnight, e.g. 10.5 = 10:30
  end: number;
  color: EventColor;
};

/** The demo opens on the first full week of January 2026. */
export const DEMO_TODAY = "2026-01-05";

export const seedEvents: CalEvent[] = [
  { id: "e1", title: "Weekly Assessment", date: "2026-01-05", start: 8, end: 10, color: "blue" },
  { id: "e2", title: "The sacred art of negotiation", date: "2026-01-05", start: 10.5, end: 12, color: "purple" },
  { id: "e3", title: "Getting to know the ABC of frontend development", date: "2026-01-05", start: 13, end: 14.5, color: "green" },
  { id: "e4", title: "Work on project work with James + Aisha", date: "2026-01-05", start: 15.5, end: 17, color: "red" },
  { id: "e5", title: "Let's talk communication", date: "2026-01-07", start: 9, end: 10, color: "red" },
  { id: "e6", title: "Work with James + Aisha", date: "2026-01-07", start: 14.5, end: 15.5, color: "yellow" },
  { id: "e7", title: "Design system", date: "2026-01-09", start: 9, end: 11, color: "grey" },
  { id: "e8", title: "Work on project work with James + Aisha", date: "2026-01-09", start: 15, end: 17, color: "purple" },
  { id: "e9", title: "Weekly Assessment", date: "2026-01-12", start: 8, end: 10, color: "blue" },
  { id: "e10", title: "Swift study group", date: "2026-01-14", start: 11, end: 12.5, color: "green" },
];

// ---------- date helpers (local time, no time zone surprises) ----------
export const parseDate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7)); // Monday
export const weekDays = (monday: Date) => Array.from({ length: 7 }, (_, i) => addDays(monday, i));
export const monthLabel = (d: Date) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
export const dayShort = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short" });
export const pad2 = (n: number) => String(n).padStart(2, "0");

export function formatHour(h: number, style: "short" | "long" = "short") {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const suffix = hr >= 12 ? "pm" : "am";
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  if (style === "long") return `${pad2(h12)}${min ? `:${pad2(min)}` : ""} ${suffix}`;
  return `${h12}${min ? `:${pad2(min)}` : ""}${suffix}`;
}

export const formatRange = (e: { start: number; end: number }) => `${formatHour(e.start)} - ${formatHour(e.end)}`;

export function weekOfMonth(d: Date) {
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  return Math.floor((d.getDate() + ((first.getDay() + 6) % 7) - 1) / 7) + 1;
}
