import type { Song } from "./song-title";

export function youtubeMusicSearch(song: Song) {
  const query = [song.artist, song.title].filter(Boolean).join(" ");
  return `https://music.youtube.com/search?q=${encodeURIComponent(query)}`;
}
