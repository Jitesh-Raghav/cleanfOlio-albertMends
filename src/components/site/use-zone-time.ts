"use client";

import { useEffect, useState } from "react";

/**
 * Wall-clock time in a fixed zone. Resolves after mount so server and client
 * markup agree; returns null until then.
 */
export function useZoneTime(timeZone = "Asia/Kolkata", intervalMs = 15_000) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(formatter.format(new Date()));

    tick();
    const interval = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(interval);
  }, [timeZone, intervalMs]);

  return time;
}
