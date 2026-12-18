import type { DialStation } from "@/lib/radio/dial";
import type { ReceiverStatus } from "@/lib/radio/receiver";
import type { Song } from "@/lib/radio/song-title";
import { SaveSongLink } from "./save-song-link";
import { StickerCard } from "./sticker-card";

type NowPlayingCardProps = {
  station: DialStation | null;
  song: Song | null;
  status: ReceiverStatus;
  onSave: () => void;
  className?: string;
};

const big = "font-display text-lg leading-tight text-balance md:text-3xl";
const small = "text-xs md:text-base";

function aside(status: ReceiverStatus) {
  if (status === "tuning") return "tuning in…";
  if (status === "off-air") return "can't pick this one up right now";
  return null;
}

export function NowPlayingCard({ station, song, status, onSave, className }: NowPlayingCardProps) {
  if (!station) {
    return (
      <StickerCard tilt="left" label="Now playing" className={className}>
        <p className={big}>kssshhhh…</p>
        <p className={small}>just static</p>
        <p className={small}>keep turning</p>
      </StickerCard>
    );
  }
  const on = `on ${station.name} ${station.mhz.toFixed(1)}`;
  return (
    <StickerCard tilt="left" label="Now playing" className={className}>
      {song && <SaveSongLink song={song} onSave={onSave} />}
      <p className={`${big} line-clamp-2 md:line-clamp-3 ${song ? "pr-6" : ""}`}>{song?.title ?? station.name}</p>
      {song?.artist && <p className={`${small} line-clamp-1 font-semibold md:line-clamp-2`}>{song.artist}</p>}
      <p className={small}>{aside(status) ?? (song ? on : `on ${station.mhz.toFixed(1)}`)}</p>
    </StickerCard>
  );
}
