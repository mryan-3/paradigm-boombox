"use client";

import { DialogClose } from "@ui-sdk/react/dialog";
import { GENRE_DISC } from "@/components/player/genre-colours";
import { dialFor, type DialStation } from "@/lib/radio/dial";
import { GENRES } from "@/lib/radio/stations";

type StationListProps = {
  currentId: string | null;
  onPick: (station: DialStation) => void;
};

export function StationList({ currentId, onPick }: StationListProps) {
  return (
    <div className="flex flex-col gap-5">
      {GENRES.map((genre) => (
        <section key={genre} aria-labelledby={`genre-${genre}`} className="flex flex-col gap-1">
          <h3 id={`genre-${genre}`} className="flex items-center gap-2 px-2 font-display text-xl">
            <span className={`size-4 rounded-full border-2 border-ink ${GENRE_DISC[genre]}`} />
            {genre}
          </h3>
          <ul className="flex flex-col">
            {[...dialFor(genre)]
              .sort((a, b) => a.mhz - b.mhz)
              .map((station) => (
                <li key={station.id}>
                  <DialogClose
                    aria-current={station.id === currentId ? "true" : undefined}
                    onClick={() => onPick(station)}
                    className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-ink ${station.id === currentId ? "bg-bus-yellow" : "hover:bg-butter"}`}
                  >
                    <span className="w-12 shrink-0 text-right font-display text-sm tabular-nums">
                      {station.mhz.toFixed(1)}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-bold">{station.name}</span>
                      <span className="truncate text-xs">
                        {station.city}
                        {station.frequency ? "" : ", online"}
                      </span>
                    </span>
                    {station.id === currentId && <span className="ml-auto shrink-0 text-xs font-bold">on now</span>}
                  </DialogClose>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
