"use client";

import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/radio/api-url";
import type { Song } from "@/lib/radio/song-title";

const EVERY_MS = 20_000;

// Asks the server what the station is playing, every 20 seconds while it's on.
export function useNowPlaying(stationId: string | null, on: boolean) {
  const [result, setResult] = useState<{ stationId: string; song: Song | null } | null>(null);

  useEffect(() => {
    if (!stationId || !on) return;
    const controller = new AbortController();
    const check = () =>
      fetch(apiUrl(`/api/now-playing?id=${encodeURIComponent(stationId)}`), { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : { song: null }))
        .then((body: { song: Song | null }) => setResult({ stationId, song: body.song }))
        .catch(() => undefined);
    check();
    const timer = setInterval(check, EVERY_MS);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [stationId, on]);

  return result && result.stationId === stationId ? result.song : null;
}
