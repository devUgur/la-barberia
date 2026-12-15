"use client";

import { week } from "@/src/content/shop";
import { weekdayIndex } from "@/src/lib/schedule";
import { useShopTime } from "@/src/lib/useShopTime";

const FIRST = 10;
const LAST = 20;
const share = (hours: number) => `${(hours / (LAST - FIRST)) * 100}%`;

/** The week on one scale from 10 to 20 o'clock, so the long evenings and the short Saturday show at a glance. */
export function OpeningHours() {
  const now = useShopTime();
  const today = now ? weekdayIndex(now.date) : -1;
  return (
    <ul className="mt-8">
      {week.map((entry, index) => (
        <li key={entry.day} aria-current={index === today ? "date" : undefined} className="hours-row">
          <span>{entry.day}</span>
          <span className="tabular-nums">{entry.open === null ? "geschlossen" : `${entry.open} bis ${entry.close} Uhr`}</span>
          <span aria-hidden="true" className="col-span-2 h-4 bg-white sm:col-span-1 sm:h-7">
            {entry.open !== null && entry.close !== null ? (
              // The bar is the data: its offset and length are the opening hours.
              <span className="hours-bar" style={{ marginLeft: share(entry.open - FIRST), width: share(entry.close - entry.open) }} />
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
