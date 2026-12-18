"use client";

import { neighbours, type DialStation } from "@/lib/radio/dial";
import { localMoment } from "@/lib/radio/local-time";
import { SKY_SURFACE, SkyScene } from "./sky-scene";
import { StickerCard } from "./sticker-card";
import { useMinuteClock } from "./use-minute-clock";

type WhereCardProps = {
  station: DialStation | null;
  dial: DialStation[];
  needle: number;
  className?: string;
};

function between(dial: DialStation[], needle: number) {
  const { below, above } = neighbours(dial, needle);
  const cities = [below?.city, above?.city].filter(Boolean);
  if (cities.length === 2 && cities[0] !== cities[1]) return `between ${cities[0]} and ${cities[1]}`;
  return cities[0] ? `just off ${cities[0]}` : "out past the end of the dial";
}

export function WhereCard({ station, dial, needle, className = "" }: WhereCardProps) {
  const now = useMinuteClock();
  const moment = station && now ? localMoment(station.timeZone, now) : null;
  const surface = moment ? `${SKY_SURFACE[moment.part]} transition-colors duration-700` : "bg-paper";

  return (
    <StickerCard tilt="right" label="Where it's playing from" surface={surface} className={`overflow-hidden ${className}`}>
      {moment && <SkyScene part={moment.part} />}
      <div className="relative">
        {station ? (
          <>
            <p className="font-display text-lg leading-tight text-balance md:text-3xl">{station.city}</p>
            <p className="min-h-4 text-xs font-medium md:min-h-6 md:text-base">{moment?.text}</p>
          </>
        ) : (
          <>
            <p className="font-display text-lg leading-tight md:text-3xl">somewhere</p>
            <p className="text-xs text-balance md:text-base">{between(dial, needle)}</p>
          </>
        )}
      </div>
    </StickerCard>
  );
}
