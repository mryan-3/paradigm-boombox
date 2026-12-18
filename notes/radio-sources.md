# Radio sources

How paradigm-radio (`~/Documents/projects/work/learn-things/paradigm-radio`) gets its stations, so the boombox can reuse the same approach.

## Stations

- A hand-picked list lives in `src/data/*-stations.ts`: 34 stations across five genres (country, gospel, blues, fusion, afrobeats).
- Each station has a `name`, `genre`, `subGenre`, `city`, `state` and `streamUrl`, plus optional `backupStreamUrl`, `bitrate` and `format` (`mp3`, `aac` or `hls`). The full type is in `src/types/station.ts`.
- Search uses the free Radio Browser API, with no key:
  `https://de1.api.radio-browser.info/json/stations/search?name=…&tag=<genre>&countrycode=US&order=votes&reverse=true&hidebroken=true&limit=25`
  Each result's `url_resolved` is the stream, `stationuuid` the id and `tags` the genre text.

## Playback

- An `<audio>` element plays the stream URL directly.
- A browser on `https` blocks `http` streams, so those go through a proxy route, `GET /api/stream?url=…`, which fetches the stream on the server and passes the audio on (`src/lib/audio-stream-utils.ts`, `resolveStreamUrl`).
- The app adds `_t=<timestamp>` to the URL on reconnect so the browser doesn't reuse a stale stream.

## Now playing

- `GET /api/metadata?url=…` returns `{ title, stationName }`. The client polls it every 20 seconds while a station plays.
- It sends the `Icy-MetaData: 1` header, reads the `icy-metaint` byte offset, then pulls `StreamTitle='Artist - Song'` from the stream (`src/lib/icy-metadata-reader.ts`).
- WXPN has its own now-playing API (`src/lib/wxpn-metadata.ts`).
- `sanitizeStreamTitle` (`src/lib/metadata-cleaner.ts`) cleans the junk some stations put in their titles.

## For the boombox

- Both routes need a server, because of CORS and the http-on-https problem. The boombox needs the same two small routes, whatever framework it ends up using.
- Speakers that pump to the beat need an analyser (Web Audio `AnalyserNode`) on the stream. That only works when the audio comes through our own proxy, because the browser won't let a page read the sound of a cross-origin stream.

## In the boombox (December 2026)

- `app/src/app/api/stream` and `app/src/app/api/now-playing` take a station `id`, not a URL, so they only ever fetch stations from `app/src/lib/radio/stations.ts`.
- Six paradigm-radio streams were dead when checked, so they were swapped using Radio Browser:
  - WNCW and Ashiya Radio: same stations, new stream URLs. Gospel 108: new URL, and it's in Pennsylvania, not Georgia.
  - Praise 102.5 (404) became WFCA 107.9, French Camp, Mississippi.
  - All Blues Radio (refused) became KSLO 105.3, zydeco and blues from Opelousas, Louisiana.
- Some streams send the station's own name instead of a song ("The Home of Zydeco - KSLO"). `splitSong` drops those.

## Smooth replaced country (December 2026)

The country stations are gone. "smooth" took their sticker, built around Sade and John Mayer:

- Exclusively Sade and Sade Radio (PCRadio) play only Sade. Exclusively Sade is where the radio starts.
- Radio Paradise Mellow, The Peak 107.1 and WLGE The Lodge 106.9 are adult album alternative, the format that plays John Mayer. No John Mayer-only stream exists in Radio Browser.
- WHUR 96.3 (Quiet Storm, Washington) and Jazz Crusader (smooth jazz and soul, Mallorca) fill out the dial. WHUR sends no song titles.
