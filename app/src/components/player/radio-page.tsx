"use client";

import { useRef, useState } from "react";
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
  const [heartPresses, setHeartPresses] = useState(0);
  useBeatStyle(pageRef, radio.pulse, tuner.playing);
  const song = useNowPlaying(station?.id ?? null, tuner.playing && radio.status === "playing");

  return (
    <main ref={pageRef} className="mx-auto flex h-dvh min-h-140 w-full max-w-360 flex-col items-center gap-3 px-4 py-3 md:h-auto md:min-h-0 md:flex-1 md:gap-5 md:px-10 md:py-6">
      <PageHeader soundOn={tuner.soundOn} onSoundOnChange={tuner.setSoundOn} currentId={station?.id ?? null} onPick={tuner.pick} />

      <div className="grid min-h-0 w-full flex-1 grid-cols-2 grid-rows-[minmax(0,1fr)_auto] items-center gap-3 md:flex-none md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,17rem)] md:grid-rows-1 md:gap-x-4">
        <div className="col-span-2 flex min-h-0 flex-col items-center gap-2 self-stretch md:col-span-1 md:col-start-2 md:row-start-1 md:gap-3 md:self-auto">
          <div className="relative -mx-4 min-h-0 flex-1 self-stretch md:mx-0 md:flex-none">
            <BoomboxCanvas
              className="h-full w-full md:aspect-16/9 md:h-auto"
              colourIn={signal.strength}
              playing={tuner.playing}
              pulse={radio.pulse}
              heartPresses={heartPresses}
              dial={tuner.dialState}
            />
            <p className="pointer-events-none absolute right-0 -bottom-2 hidden items-center gap-2 text-sm md:flex">
              <CurlArrow back className="h-6 w-12" />
              drag to spin it
            </p>
          </div>
          <div className="flex w-full max-w-140 flex-col items-center gap-1 md:gap-2">
            <TuningDial dial={dial} needle={needle} tuned={station !== null} onTune={tuner.tune} onSettle={tuner.settle} />
            <p className="text-xs md:text-sm">slide along the dial to tune</p>
          </div>
        </div>
        <NowPlayingCard station={station} song={song} status={radio.status} onSave={() => setHeartPresses((n) => n + 1)} className="md:col-start-1 md:row-start-1" />
        <WhereCard station={station} dial={dial} needle={needle} className="md:col-start-3 md:row-start-1" />
      </div>

      <TransportControls playing={tuner.playing} onTogglePlaying={tuner.togglePlaying} onStep={tuner.step} />
      <GenreStickers genre={tuner.genre} onGenreChange={tuner.setGenre} />
    </main>
  );
}
