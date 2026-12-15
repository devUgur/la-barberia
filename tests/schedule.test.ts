import assert from "node:assert/strict";
import { test } from "node:test";

import { services, week } from "../src/content/shop.ts";
import { addDays, bookableDays, openingStatus, shopTime, timesOn, weekdayIndex } from "../src/lib/schedule.ts";

// 2026-12-15 is a Tuesday (10 to 19), the 17th a Thursday (10 to 20), the 19th a Saturday (10 to 15).
const at = (date: string, hour: number, minute = 0) => ({ date, minutes: hour * 60 + minute });

test("the content is complete: seven days, unique services with a price", () => {
  assert.equal(week.length, 7);
  for (const day of week) assert.equal(day.open === null, day.close === null, day.day);
  assert.equal(new Set(services.map((service) => service.id)).size, services.length);
  for (const service of services) assert.ok(service.price > 0, service.id);
});

test("time is the shop's, in winter and in summer", () => {
  assert.deepEqual(shopTime(new Date("2026-12-15T22:30:00Z")), at("2026-12-15", 23, 30));
  assert.deepEqual(shopTime(new Date("2026-07-15T22:30:00Z")), at("2026-07-16", 0, 30));
});

test("days add up across months and clock changes, and weeks start on Monday", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-10-24", 2), "2026-10-26");
  assert.equal(weekdayIndex("2026-12-14"), 0);
  assert.equal(weekdayIndex("2026-12-20"), 6);
});

test("the status says until when, or when again", () => {
  assert.deepEqual(openingStatus(at("2026-12-15", 9, 59)), { open: false, text: "Öffnet heute um 10 Uhr" });
  assert.deepEqual(openingStatus(at("2026-12-15", 10)), { open: true, text: "Heute bis 19 Uhr geöffnet" });
  assert.deepEqual(openingStatus(at("2026-12-15", 19)), { open: false, text: "Geschlossen, öffnet morgen um 10 Uhr" });
  assert.deepEqual(openingStatus(at("2026-12-19", 15)), { open: false, text: "Geschlossen, öffnet Dienstag um 10 Uhr" });
  assert.deepEqual(openingStatus(at("2026-12-21", 12)), { open: false, text: "Geschlossen, öffnet morgen um 10 Uhr" });
});

test("times follow the opening hours, end an hour before closing and never lie in the past", () => {
  assert.deepEqual(timesOn("2026-12-19", at("2026-12-15", 12)), ["10:00", "11:00", "12:00", "13:00", "14:00"]);
  assert.deepEqual(timesOn("2026-12-15", at("2026-12-15", 16)), ["17:00", "18:00"]);
  assert.deepEqual(timesOn("2026-12-15", at("2026-12-15", 18)), []);
  assert.deepEqual(timesOn("2026-12-21", at("2026-12-15", 12)), []);
  assert.deepEqual(timesOn("2026-12-12", at("2026-12-15", 12)), []);
});

test("only days with a time left are offered", () => {
  assert.deepEqual(bookableDays(at("2026-12-15", 18, 30)), ["2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19", "2026-12-22", "2026-12-23"]);
  assert.equal(bookableDays(at("2026-12-15", 8))[0], "2026-12-15");
});
