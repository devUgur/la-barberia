"use client";

import { useEffect, useState } from "react";

import { type ShopTime, shopTime } from "@/src/lib/schedule";

/** The shop's time, refreshed every minute. Null in the static HTML, which cannot know when it is read. */
export function useShopTime(): ShopTime | null {
  const [now, setNow] = useState<ShopTime | null>(null);
  useEffect(() => {
    const read = () => setNow(shopTime(new Date()));
    read();
    const timer = setInterval(read, 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
