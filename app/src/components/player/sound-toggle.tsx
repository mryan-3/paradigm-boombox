"use client";

import { Toggle } from "@ui-sdk/react/toggle";
import { SoundIcon } from "./icons";

type SoundToggleProps = {
  soundOn: boolean;
  onSoundOnChange: (on: boolean) => void;
};

export function SoundToggle({ soundOn, onSoundOnChange }: SoundToggleProps) {
  return (
    <Toggle
      aria-label="Sound"
      pressed={soundOn}
      onPressedChange={onSoundOnChange}
      className="flex min-h-11 items-center gap-2 rounded-full px-2 text-sm focus-visible:outline-3 focus-visible:outline-ink"
    >
      <SoundIcon on={soundOn} className="size-5" />
      <span aria-hidden className="hidden md:inline">
        {soundOn ? "sound on" : "sound off"}
      </span>
    </Toggle>
  );
}
