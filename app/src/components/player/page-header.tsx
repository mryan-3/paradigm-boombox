"use client";

import { Starburst } from "./icons";
import { SoundToggle } from "./sound-toggle";

type PageHeaderProps = {
  soundOn: boolean;
  onSoundOnChange: (on: boolean) => void;
};

export function PageHeader({ soundOn, onSoundOnChange }: PageHeaderProps) {
  return (
    <header className="flex w-full flex-col items-center">
      <div className="flex w-full items-center justify-between">
        <p className="font-display text-lg md:text-xl">paradigm boombox</p>
        <SoundToggle soundOn={soundOn} onSoundOnChange={onSoundOnChange} />
      </div>
      <div className="relative">
        <h1 className="beat-pop font-display text-6xl tracking-tight md:text-8xl">turn it up!</h1>
        <Starburst className="absolute -top-6 -right-18 beat-twist hidden size-16 text-bubblegum md:block" />
      </div>
    </header>
  );
}
