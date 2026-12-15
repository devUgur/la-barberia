import { type DayHours, week } from "../content/shop.ts";

/**
 * Opening status and bookable times, all derived from the opening hours. Times are the shop's (Europe/Berlin),
 * whatever the visitor's device is set to. Public holidays are not known here.
 */
export interface ShopTime {
  /** YYYY-MM-DD in Berlin. */
  date: string;
  /** Minutes since midnight in Berlin. */
  minutes: number;
}

const LAST_START_BEFORE_CLOSE = 60;
const STEP = 60;

export function shopTime(now: Date): ShopTime {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? "0";
  return { date: `${part("year")}-${part("month")}-${part("day")}`, minutes: Number(part("hour")) * 60 + Number(part("minute")) };
}

const asUtc = (date: string) => new Date(`${date}T12:00:00Z`);

export function addDays(date: string, days: number): string {
  const day = asUtc(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

/** 0 is Monday, as in `week`. */
export const weekdayIndex = (date: string): number => (asUtc(date).getUTCDay() + 6) % 7;

export function hoursOn(date: string): DayHours {
  const hours = week[weekdayIndex(date)];
  if (!hours) throw new Error(`no hours for ${date}`);
  return hours;
}

/** One sentence: open until when, or opening again when. */
export function openingStatus(now: ShopTime): { open: boolean; text: string } {
  const today = hoursOn(now.date);
  if (today.open !== null && today.close !== null) {
    if (now.minutes < today.open * 60) return { open: false, text: `Öffnet heute um ${today.open} Uhr` };
    if (now.minutes < today.close * 60) return { open: true, text: `Heute bis ${today.close} Uhr geöffnet` };
  }
  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const next = hoursOn(addDays(now.date, ahead));
    if (next.open !== null) return { open: false, text: `Geschlossen, öffnet ${ahead === 1 ? "morgen" : next.day} um ${next.open} Uhr` };
  }
  return { open: false, text: "Geschlossen" };
}

const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** Start times on a day, on the hour; the last one an hour before closing, none in the past. */
export function timesOn(date: string, now: ShopTime): string[] {
  const { open, close } = hoursOn(date);
  if (open === null || close === null || date < now.date) return [];
  const times: string[] = [];
  for (let start = open * 60; start <= close * 60 - LAST_START_BEFORE_CLOSE; start += STEP) {
    if (date > now.date || start > now.minutes) times.push(clock(start));
  }
  return times;
}

/** The next days with at least one time left. */
export function bookableDays(now: ShopTime, count = 6): string[] {
  const days: string[] = [];
  for (let ahead = 0; ahead < 21 && days.length < count; ahead += 1) {
    const date = addDays(now.date, ahead);
    if (timesOn(date, now).length) days.push(date);
  }
  return days;
}

/** "16. Dezember", or short "16. Dez." */
export const dayLabel = (date: string, month: "long" | "short" = "long"): string =>
  new Intl.DateTimeFormat("de-DE", { day: "numeric", month, timeZone: "UTC" }).format(asUtc(date));
