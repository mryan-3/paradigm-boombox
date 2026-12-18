"use client";

import { useEffect, type RefObject } from "react";
import type { Pulse } from "@/lib/radio/beat";

// Writes each kick into --beat on the element, every frame, without re-rendering React.
// The beat-* utilities in globals.css read it.
export function useBeatStyle(ref: RefObject<HTMLElement | null>, pulse: () => Pulse, on: boolean) {
  useEffect(() => {
    const element = ref.current;
    if (!element || !on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = requestAnimationFrame(function tick() {
      element.style.setProperty("--beat", pulse().kick.toFixed(3));
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      element.style.setProperty("--beat", "0");
    };
  }, [ref, pulse, on]);
}
