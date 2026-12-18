# Paradigm Boombox: design

A 3D boombox in the browser that plays live online radio. You tune it to a station and press play. The disc spins, the speakers pump to the music, and the little screen shows the station and the song that's on. It looks hand-drawn: ink and pencil hatching on paper, which colours in like a marker drawing while music plays.

This project holds the design work in Elyx. The 3D boombox itself is built in code with Three.js, in `app/` (not created yet). The stations and the now-playing lookup come from the earlier paradigm-radio app; see `notes/radio-sources.md`.

## Folders

- `controls/`: small pieces, such as buttons, knobs, the station dial and the volume slider.
- `blocks/`: larger pieces, such as the station picker, the now-playing card and the genre disc row.
- `screens/`: full page compositions, one screen per file.
- `explorations.elyx`: open `explorations.elyx` to see every direction side by side.
- `tokens/`: colours, sizes and type, in separate token files.
- `resources/assets`: SVG doodles, arrows and textures. `resources/fonts`: font files.

## Rules

- Explorations go on their own git branch. `main` holds the direction that was chosen.
- Light, paper-like look. No purple gradients, no emojis, no Lucide icons, no pill badges or eyebrow labels over headings, no decorative card borders.
- At most two font families, a hand-written display face and a readable body face. Never use Inter, Space Grotesk, Open Sans, Fraunces, Syne, Plus Jakarta Sans, Geist, Outfit, DM Sans, Satoshi, Roboto, Montserrat, Poppins, Lato, Oswald, Nunito or Raleway.
- Copy reads like a person wrote it, such as "pick a station and turn it up", never "Stream status" or "Latency".
- The 3D boombox can't be drawn as Elyx layers. In screens, show it as a placeholder frame or a reference image, and design the page around it.
