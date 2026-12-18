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

const GENERIC = new Set(["radio", "fm", "am", "the", "181.fm", "gospel", "country", "blues", "jazz", "afrobeat", "afrobeats", "pop", "city", "highway"]);

// The word that identifies a station, like "KSLO" or "Shonan". Songs that mention it are station
// announcements ("The Home of Zydeco - KSLO", "Shonan Beach FM - offline"), not music.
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
  const noise = [song.artist, song.title].some((part) => part && (mentions(part) || /^(live|offline|on air)$/i.test(part)));
  return noise ? null : song;
}
