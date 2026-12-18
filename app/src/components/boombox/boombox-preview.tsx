"use client";

import { useState } from "react";
import type { DialState } from "@/lib/boombox/label-textures";
import BoomboxCanvas from "./boombox-canvas";

// Blues stations on the dial, until real station data arrives in step 3.
const BLUES_DIAL: DialState = { stations: [88.5, 90.7, 90.9, 94.5, 99.1, 101.7, 105.3], needle: 90.7 };
const STATIC_DIAL: DialState = { ...BLUES_DIAL, needle: 92.6 };

/** Step 1 test bench: play colours the boombox in and spins the disc; pause drains it back to pencil. */
export default function BoomboxPreview() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="flex w-full flex-col items-center gap-6">
      <BoomboxCanvas
        className="aspect-video w-full max-w-240"
        colourIn={playing ? 1 : 0}
        playing={playing}
        genre="blues"
        dial={playing ? BLUES_DIAL : STATIC_DIAL}
      />
      <p className="text-sm">drag to spin it</p>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        className="rounded-full bg-ink px-6 py-3 font-display text-lg text-bus-yellow shadow-sticker transition-transform duration-150 ease-out active:scale-97"
      >
        {playing ? "pause" : "play"}
      </button>
    </section>
  );
}
