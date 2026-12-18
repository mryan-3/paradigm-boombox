import type { DialStation } from "@/lib/radio/dial";
import { StickerCard } from "./sticker-card";

type NowPlayingCardProps = {
  station: DialStation | null;
  className?: string;
};

export function NowPlayingCard({ station, className }: NowPlayingCardProps) {
  return (
    <StickerCard tilt="left" label="Now playing" className={className}>
      {station ? (
        <>
          <p className="font-display text-xl leading-tight text-balance md:text-3xl">{station.name}</p>
          <p className="text-sm md:text-base">on {station.mhz.toFixed(1)}</p>
        </>
      ) : (
        <>
          <p className="font-display text-xl leading-tight md:text-3xl">kssshhhh…</p>
          <p className="text-sm md:text-base">just static</p>
          <p className="text-sm md:text-base">keep turning</p>
        </>
      )}
    </StickerCard>
  );
}
