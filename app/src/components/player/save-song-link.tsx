import type { Song } from "@/lib/radio/song-title";
import { youtubeMusicSearch } from "@/lib/radio/youtube-music";
import { HeartIcon } from "./icons";

type SaveSongLinkProps = {
  song: Song;
  onSave: () => void;
};

// Opens the song in YouTube Music, where it can be liked or added to a playlist.
export function SaveSongLink({ song, onSave }: SaveSongLinkProps) {
  return (
    <a
      href={youtubeMusicSearch(song)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onSave}
      aria-label={`Find ${song.title} on YouTube Music`}
      className="absolute -top-3 -right-3 grid size-11 place-items-center rounded-full border-3 border-ink bg-bus-yellow shadow-card transition-transform duration-150 ease-out hover:-rotate-12 active:scale-90 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink md:size-12"
    >
      <HeartIcon className="size-5 md:size-6" />
    </a>
  );
}
