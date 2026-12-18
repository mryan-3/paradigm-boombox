import { cleanStreamTitle } from "./song-title";

const USER_AGENT = "Mozilla/5.0 (compatible; ParadigmBoombox/1.0)";

function joinChunks(chunks: Uint8Array[], length: number) {
  const buffer = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.length;
  }
  return buffer;
}

// Asks the stream for ICY metadata, reads up to the first metadata block, then hangs up.
export async function readIcyTitle(streamUrl: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(streamUrl, {
      headers: { "Icy-MetaData": "1", "User-Agent": USER_AGENT },
      signal: controller.signal,
      cache: "no-store",
    });
    const metaInt = Number(response.headers.get("icy-metaint"));
    if (!response.body || !Number.isInteger(metaInt) || metaInt <= 0 || metaInt > 65536) return null;

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let length = 0;
    let need = metaInt + 1;
    while (length < need) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      length += value.length;
      if (need === metaInt + 1 && length > metaInt) need += joinChunks(chunks, length)[metaInt] * 16;
    }
    reader.cancel().catch(() => undefined);

    const buffer = joinChunks(chunks, length);
    const metaLength = (buffer[metaInt] ?? 0) * 16;
    if (!metaLength || buffer.length < metaInt + 1 + metaLength) return null;
    const meta = new TextDecoder("utf-8", { fatal: false }).decode(buffer.slice(metaInt + 1, metaInt + 1 + metaLength));
    return cleanStreamTitle(meta.match(/StreamTitle='([^;]*?)';/)?.[1] ?? meta.match(/StreamTitle='([^';]*)/)?.[1]);
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

// WXPN doesn't put songs in its stream, but publishes its playlist for the day.
export async function readWxpnTitle(now = new Date()): Promise<string | null> {
  try {
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
    const response = await fetch(`https://origin.xpn.org/utils/playlist/json/${day}.json`, {
      headers: { "User-Agent": USER_AGENT },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const [latest] = (await response.json()) as { artist?: string; song?: string }[];
    const artist = (latest?.artist ?? "").replace(/\|/g, "").trim();
    const song = (latest?.song ?? "").trim();
    return cleanStreamTitle(artist && song ? `${artist} - ${song}` : song);
  } catch {
    return null;
  }
}
