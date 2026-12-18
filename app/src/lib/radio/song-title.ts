export type Song = { artist: string | null; title: string };

const JUNK = /^(ad|advert|commercial|sponsor|station id|jingle|promo|stream offline)/i;
const EMPTY = /^(unknown|unknown - unknown|various artists|live stream|unnamed)$/i;

function unescape(text: string) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

// iHeart and WideOrbit streams send `Artist - text="Song" song_spot=...` instead of a plain title.
function fromAttributes(text: string) {
  if (!text.includes('text="') && !text.includes("song_spot=")) return null;
  const artist = (text.includes('text="') ? text.split(/-\s*text="/i)[0] : text.split(" - ")[0]).replace(/^[:\-\s]+/, "").trim();
  const quoted = text.match(/text="([^"]+)"/i)?.[1];
  const open = text.match(/text="([^;,\n]+)/i)?.[1]?.replace(/\s+[a-zA-Z_]+=.*/, "").replace(/["']+$/, "");
  const title = (quoted ?? open ?? "").trim();
  if (!title) return null;
  return artist ? `${artist} - ${title}` : title;
}

// Cleans the StreamTitle a station sends. Ported from paradigm-radio's sanitizeStreamTitle.
export function cleanStreamTitle(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let text = unescape(raw.replace(/[\u0000-\u001f]/g, "").replace(/`/g, "'").trim());
  if (!text || JUNK.test(text)) return null;
  const attributed = fromAttributes(text);
  if (attributed) return attributed;
  text = text
    .replace(/<[^>]*>/g, " ")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/;.*$/, "")
    .replace(/\s*\((official|clip officiel|official video|official audio|lyrics?)[^)]*\)/gi, "")
    .replace(/^[:\-\s]+/, "")
    .replace(/[:\-\s]+$/, "")
    .trim();
  if (text.length < 2 || EMPTY.test(text)) return null;
  return text;
}

// Stations sometimes send just their genre as the title, like "COSMO - Afrobeats".
const GENRE_TITLES = new Set(["afrobeat", "afrobeats", "gospel", "smooth jazz", "jazz", "soul"]);
const GENERIC = new Set(["radio", "fm", "am", "the", "181.fm", "gospel", "smooth", "blues", "jazz", "afrobeat", "afrobeats", "pop", "city", "exclusively", "paradise", "mellow"]);

// The word that identifies a station, like "KSLO" or "Shonan". A title that mentions it is a station
// announcement ("The Home of Zydeco - KSLO"), not a song. Only the title is checked, because a
// one-artist station like "Sade Radio" names the artist on every song.
function stationWord(stationName: string) {
  return stationName
    .toLowerCase()
    .split(/\s+/)
    .find((word) => word.length >= 4 && !GENERIC.has(word) && !/^[\d.']+$/.test(word));
}

export function splitSong(clean: string | null, stationName = ""): Song | null {
  if (!clean) return null;
  const text = stationName ? clean.replace(new RegExp(`^${stationName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*`, "i"), "") : clean;
  const at = text.indexOf(" - ");
  const song = at === -1 ? { artist: null, title: text } : { artist: text.slice(0, at).trim() || null, title: text.slice(at + 3).trim() || text };
  const word = stationName && stationWord(stationName);
  const mentions = (part: string) => !!word && part.toLowerCase().split(/[^\p{L}\p{N}'.]+/u).includes(word);
  const noise = mentions(song.title) || /^(live|offline|on air)$/i.test(song.title) || GENRE_TITLES.has(song.title.toLowerCase());
  return noise ? null : song;
}
