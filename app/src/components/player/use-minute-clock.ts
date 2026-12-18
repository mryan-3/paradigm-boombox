"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const minuteNow = () => Math.floor(Date.now() / 60_000);

// The server can't know the listener's clock, so it renders nothing and the browser fills it in.
export function useMinuteClock() {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  return minute === null ? null : new Date(minute * 60_000);
}
