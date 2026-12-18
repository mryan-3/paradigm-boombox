# Paradigm Boombox

A hand-drawn 3D boombox in the browser that plays live online radio. You slide the dial to tune: on a station it colours in and plays, between stations it drains to pencil and hisses. The speakers boom on the kick drum, and the song card can open the song in YouTube Music.

## Folders

- `app/`: the Next.js app. See `app/README.md` for how to run and test it.
  - `src/lib/boombox/`: the 3D boombox, built from Three.js primitives with hand-drawn shaders. One file per part in `parts/`.
  - `src/lib/radio/`: stations, the dial, the audio receiver, beat detection and song titles.
  - `src/app/api/`: `stream` and `now-playing`. Both take a station `id`, never a URL.
  - `src/components/`: the page, grouped by feature.
- `screens/`: the Elyx designs. `home.elyx` (desktop) and `home-mobile.elyx`, each with a between-stations variant.
- `tokens/`: Elyx colour tokens. `sticker-colors.elyx` is the palette the app uses.
- `resources/`: fonts and SVGs used by the Elyx screens.
- `notes/radio-sources.md`: where the stations come from and which ones were swapped.

## Rules

- Explorations go on their own git branch. `main` holds the chosen direction. The first explorations (sleeve, listings, stickers, quiet stickers) are in commit `b7b51b2`.
- Light, paper-like look in the sticker palette. No purple gradients, emojis, Lucide icons, pill badges or decorative card borders.
- Two font families: Bagel Fat One for display, Bricolage Grotesque for body.
- Copy reads like a person wrote it, such as "slide along the dial to tune".
- Every station needs a hand-checked `city` and IANA `timeZone`. Real FM frequencies stay real; online-only and AM stations get a spot in the gaps.
