"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Pulse } from "@/lib/radio/beat";
import { createReceiver, type Receiver, type ReceiverStatus } from "@/lib/radio/receiver";

type Signal = { stationId: string | null; strength: number };

// Holds the receiver. It's made on the first press of play, because browsers only allow sound after a tap.
export function useReceiver(signal: Signal, playing: boolean, soundOn: boolean) {
  const receiver = useRef<Receiver | null>(null);
  const latest = useRef({ signal, soundOn });
  const [status, setStatus] = useState<ReceiverStatus>("idle");

  useEffect(() => {
    latest.current = { signal, soundOn };
  });

  useEffect(() => {
    if (!playing) return receiver.current?.pause();
    receiver.current ??= createReceiver(setStatus);
    const { signal: now, soundOn: on } = latest.current;
    receiver.current.setMuted(!on);
    receiver.current.tune(now.stationId, now.strength);
    receiver.current.play();
  }, [playing]);

  useEffect(() => receiver.current?.tune(signal.stationId, signal.strength), [signal.stationId, signal.strength]);
  useEffect(() => receiver.current?.setMuted(!soundOn), [soundOn]);
  useEffect(() => () => receiver.current?.dispose(), []);

  const pulse = useCallback((): Pulse => receiver.current?.pulse() ?? { level: 0, kick: 0 }, []);
  return { status: playing ? status : "idle", pulse };
}
