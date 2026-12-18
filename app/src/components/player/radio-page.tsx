"use client";

import { useRef } from "react";
import BoomboxCanvas from "@/components/boombox/boombox-canvas";
import { GenreStickers } from "./genre-stickers";
import { CurlArrow } from "./icons";
import { NowPlayingCard } from "./now-playing-card";
import { PageHeader } from "./page-header";
import { TransportControls } from "./transport-controls";
import { TuningDial } from "./tuning-dial";
import { useBeatStyle } from "./use-beat-style";
import { useNowPlaying } from "./use-now-playing";
import { useReceiver } from "./use-receiver";
import { useTuner } from "./use-tuner";
import { WhereCard } from "./where-card";

export function RadioPage() {
  const tuner = useTuner();
  const { station, dial, needle, signal } = tuner;
  const radio = useReceiver({ stationId: signal.station?.id ?? null, strength: signal.strength }, tuner.playing, tuner.soundOn);
  const pageRef = useRef<HTMLElement>(null);
  useBeatStyle(pageRef, radio.pulse, tuner.playing);
  const song = useNowPlaying(station?.id ?? null, tuner.playing && radio.status === "playing");

  return (
    <main ref={pageRef} className="mx-auto flex w-full max-w-360 flex-1 flex-col items-center gap-6 px-4 py-5 md:gap-5 md:px-10 md:py-6">
      <PageHeader soundOn={tuner.soundOn} onSoundOnChange={tuner.setSoundOn} />

      <div className="grid w-full grid-cols-2 items-center gap-x-3 gap-y-6 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,17rem)] md:gap-x-4">
        <div className="col-span-2 flex flex-col items-center gap-3 md:col-span-1 md:col-start-2 md:row-start-1">
          <div className="relative -mx-4 self-stretch md:mx-0">
            <BoomboxCanvas
              className="aspect-16/10 w-full md:aspect-16/9"
              colourIn={signal.strength}
              playing={tuner.playing}
              pulse={radio.pulse}
              dial={tuner.dialState}
            />
            <p className="pointer-events-none absolute right-0 -bottom-2 hidden items-center gap-2 text-sm md:flex">
              <CurlArrow back className="h-6 w-12" />
              drag to spin it
            </p>
          </div>
          <div className="flex w-full max-w-140 flex-col items-center gap-2">
            <TuningDial dial={dial} needle={needle} tuned={station !== null} onTune={tuner.tune} onSettle={tuner.settle} />
            <p className="text-sm">slide along the dial to tune</p>
          </div>
        </div>
        <NowPlayingCard station={station} song={song} status={radio.status} className="md:col-start-1 md:row-start-1" />
        <WhereCard station={station} dial={dial} needle={needle} className="md:col-start-3 md:row-start-1" />
      </div>

      <TransportControls playing={tuner.playing} onTogglePlaying={tuner.togglePlaying} onStep={tuner.step} />
      <GenreStickers genre={tuner.genre} onGenreChange={tuner.setGenre} />
    </main>
  );
}
