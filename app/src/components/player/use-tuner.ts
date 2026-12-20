"use client";

import { useMemo, useState } from "react";
import { dialFor, signalAt, snapNeedle, stationAt, stepStation, type DialStation } from "@/lib/radio/dial";
import type { Genre } from "@/lib/radio/stations";

function homeStation(dial: DialStation[]) {
  return dial.find((s) => s.home) ?? dial.find((s) => s.frequency) ?? dial[0];
}

export function useTuner(startGenre: Genre = "smooth") {
  const [genre, setGenreState] = useState<Genre>(startGenre);
  const [needle, setNeedle] = useState(() => homeStation(dialFor(startGenre)).mhz);
  const [playing, setPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const dial = dialFor(genre);
  const station = stationAt(dial, needle);
  const signal = signalAt(dial, needle);

  const dialState = useMemo(() => ({ stations: dial.map((s) => s.mhz), needle }), [dial, needle]);

  return {
    genre,
    needle,
    dial,
    dialState,
    station,
    signal,
    playing,
    soundOn,
    setSoundOn,
    togglePlaying: () => setPlaying((p) => !p),
    setGenre(next: Genre) {
      setGenreState(next);
      setNeedle(homeStation(dialFor(next)).mhz);
    },
    pick(station: DialStation) {
      setGenreState(station.genre);
      setNeedle(station.mhz);
      setPlaying(true);
    },
    tune: setNeedle,
    settle: (mhz: number) => setNeedle(snapNeedle(dial, mhz)),
    step: (direction: 1 | -1) => setNeedle(stepStation(dial, needle, direction).mhz),
  };
}

export type Tuner = ReturnType<typeof useTuner>;
