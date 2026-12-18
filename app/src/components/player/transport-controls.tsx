"use client";

import { Button } from "@ui-sdk/react/button";
import { NextIcon, PauseIcon, PlayIcon, PreviousIcon } from "./icons";

type TransportControlsProps = {
  playing: boolean;
  onTogglePlaying: () => void;
  onStep: (direction: 1 | -1) => void;
};

const small =
  "grid size-11 place-items-center rounded-full border-3 border-ink bg-paper transition-transform duration-150 active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink md:size-10";

export function TransportControls({ playing, onTogglePlaying, onStep }: TransportControlsProps) {
  return (
    <div className="flex items-center gap-5 md:gap-3">
      <Button aria-label="Previous station" className={small} onClick={() => onStep(-1)}>
        <PreviousIcon className="size-4" />
      </Button>
      <Button
        aria-label={playing ? "Pause" : "Play"}
        className="grid size-16 place-items-center rounded-full bg-ink text-bus-yellow shadow-sticker transition-transform duration-150 active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink md:size-14"
        onClick={onTogglePlaying}
      >
        {playing ? <PauseIcon className="size-6" /> : <PlayIcon className="ml-0.5 size-6" />}
      </Button>
      <Button aria-label="Next station" className={small} onClick={() => onStep(1)}>
        <NextIcon className="size-4" />
      </Button>
    </div>
  );
}
