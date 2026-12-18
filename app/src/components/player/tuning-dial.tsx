"use client";

import { Slider, SliderControl, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { DIAL_HIGH, DIAL_LOW, type DialStation } from "@/lib/radio/dial";

type TuningDialProps = {
  dial: DialStation[];
  needle: number;
  tuned: boolean;
  onTune: (mhz: number) => void;
  onSettle: (mhz: number) => void;
};

const percent = (mhz: number) => `${((mhz - DIAL_LOW) / (DIAL_HIGH - DIAL_LOW)) * 100}%`;
const MARKS = Array.from({ length: DIAL_HIGH - DIAL_LOW + 1 }, (_, i) => DIAL_LOW + i);

export function TuningDial({ dial, needle, tuned, onTune, onSettle }: TuningDialProps) {
  return (
    <Slider<number>
      value={needle}
      min={DIAL_LOW}
      max={DIAL_HIGH}
      step={0.1}
      largeStep={1}
      format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
      onValueChange={(value) => onTune(value)}
      onValueCommit={(value) => onSettle(value)}
      className="w-full"
    >
      <SliderControl
        className={`relative h-18 cursor-grab touch-none rounded-card border-3 border-ink px-5 shadow-card transition-colors duration-300 in-data-dragging:cursor-grabbing md:h-18 ${tuned ? "bg-mint" : "bg-paper"}`}
      >
        <SliderTrack className="relative h-full">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {MARKS.map((mhz) => (
              <span key={mhz} className="absolute bottom-2 -translate-x-1/2" style={{ left: percent(mhz) }}>
                {mhz % 4 === 0 && <span className="absolute bottom-7 left-1/2 -translate-x-1/2 text-xs font-bold">{mhz}</span>}
                <span className={`block w-0.5 bg-ink ${mhz % 4 === 0 ? "h-5" : "h-3"}`} />
              </span>
            ))}
            {dial.map((s) => (
              <span
                key={s.id}
                className="absolute bottom-4 size-3 -translate-x-1/2 rounded-full border-2 border-ink bg-bubblegum"
                style={{ left: percent(s.mhz) }}
              />
            ))}
          </div>
          <SliderThumb
            aria-label="Tuning dial, in megahertz"
            className="top-0 h-full w-1.5 rounded-full bg-tangerine outline-offset-4 outline-ink has-focus-visible:outline-3"
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
