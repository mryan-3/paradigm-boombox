import { Color } from "three";

// Same colours as the Elyx design and globals.css.
export const palette = {
  paper: new Color("#fffdf6"),
  ink: new Color("#111111"),
  bubblegum: new Color("#ff66c8"),
  cobalt: new Color("#2340ff"),
  tangerine: new Color("#ff5a1f"),
  mint: new Color("#3ddc97"),
  busYellow: new Color("#ffd600"),
} as const;

export const hex = {
  paper: "#fffdf6",
  ink: "#111111",
  bubblegum: "#ff66c8",
  cobalt: "#2340ff",
  mint: "#3ddc97",
  tangerine: "#ff5a1f",
  busYellow: "#ffd600",
} as const;
