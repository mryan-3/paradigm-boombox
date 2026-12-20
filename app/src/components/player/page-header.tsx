"use client";

import { StationsDialog } from "@/components/stations/stations-dialog";
import type { DialStation } from "@/lib/radio/dial";
import { Starburst } from "./icons";
import { SoundToggle } from "./sound-toggle";

type PageHeaderProps = {
  soundOn: boolean;
  onSoundOnChange: (on: boolean) => void;
  currentId: string | null;
  onPick: (station: DialStation) => void;
};

export function PageHeader({ soundOn, onSoundOnChange, currentId, onPick }: PageHeaderProps) {
  return (
    <header className="flex w-full flex-col items-center">
      <div className="flex w-full items-center justify-between">
        <p className="font-display text-lg md:text-xl">paradigm boombox</p>
        <div className="flex items-center gap-1">
          <StationsDialog currentId={currentId} onPick={onPick} />
          <SoundToggle soundOn={soundOn} onSoundOnChange={onSoundOnChange} />
        </div>
      </div>
      <div className="relative">
        <h1 className="beat-pop font-display text-5xl tracking-tight md:text-8xl">turn it up!</h1>
        <Starburst className="absolute -top-6 -right-18 beat-twist hidden size-16 text-bubblegum md:block" />
      </div>
    </header>
  );
}
