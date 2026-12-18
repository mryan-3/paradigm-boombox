"use client";

import { Radio, RadioGroup } from "@ui-sdk/react/radio";
import { GENRES, type Genre } from "@/lib/radio/stations";

const DISC: Record<Genre, string> = {
  country: "bg-tangerine",
  gospel: "bg-paper",
  blues: "bg-ink",
  fusion: "bg-mint",
  afrobeats: "bg-cobalt",
};

type GenreStickersProps = {
  genre: Genre;
  onGenreChange: (genre: Genre) => void;
};

export function GenreStickers({ genre, onGenreChange }: GenreStickersProps) {
  return (
    <RadioGroup
      aria-label="Genre"
      value={genre}
      onValueChange={(value) => value && onGenreChange(value as Genre)}
      className="flex w-full max-w-130 justify-between gap-2"
    >
      {GENRES.map((g) => (
        <label key={g} className="group flex cursor-pointer flex-col items-center gap-1 text-xs md:gap-1.5 md:text-sm">
          <Radio
            value={g}
            className={`grid size-11 place-items-center rounded-full border-3 border-ink shadow-card transition-transform duration-200 ease-out group-hover:-rotate-12 group-active:scale-95 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink data-checked:border-dashed data-checked:bg-transparent data-checked:shadow-none md:size-16 ${DISC[g]}`}
          >
            <span className="size-3.5 rounded-full border-3 border-ink bg-paper in-data-checked:hidden md:size-4" />
          </Radio>
          <span className="group-has-data-checked:font-bold group-has-data-checked:underline group-has-data-checked:underline-offset-4">
            {g}
          </span>
        </label>
      ))}
    </RadioGroup>
  );
}
