import { CanvasTexture, SRGBColorSpace } from "three";
import { hex } from "./palette";

export type DialState = { stations: number[]; needle: number };

const DIAL_LOW = 88;
const DIAL_HIGH = 108;

function canvasTexture(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return { canvas, texture, ctx: canvas.getContext("2d")! };
}

/** The tuning window: marks every 1 MHz, numbers every 4, pink dots for stations, the orange needle. */
export function createDialTexture(bodyFont: string) {
  const { canvas, texture, ctx } = canvasTexture(1300, 100);
  const pad = 46;
  const xFor = (mhz: number) => pad + ((mhz - DIAL_LOW) / (DIAL_HIGH - DIAL_LOW)) * (canvas.width - pad * 2);

  function draw({ stations, needle }: DialState) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = hex.ink;
    ctx.font = `600 26px ${bodyFont}`;
    ctx.textAlign = "center";
    for (let mhz = DIAL_LOW; mhz <= DIAL_HIGH; mhz++) {
      const major = mhz % 4 === 0;
      ctx.fillRect(xFor(mhz) - 2, major ? 52 : 64, 4, major ? 34 : 22);
      if (major) ctx.fillText(String(mhz), xFor(mhz), 34);
    }
    for (const mhz of stations) {
      ctx.beginPath();
      ctx.arc(xFor(mhz), 46, 9, 0, Math.PI * 2);
      ctx.fillStyle = hex.bubblegum;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = hex.ink;
      ctx.stroke();
    }
    ctx.fillStyle = hex.tangerine;
    ctx.fillRect(xFor(needle) - 5, 0, 10, canvas.height);
    texture.needsUpdate = true;
  }

  return { texture, draw };
}

// The record in the disc slot: grooves, a yellow label and an orange stripe, so you can see it spin.
export function createDiscTexture(bodyFont: string) {
  const { texture, ctx } = canvasTexture(512, 512);

  function draw() {
    ctx.clearRect(0, 0, 512, 512);
    ctx.fillStyle = hex.busYellow;
    ctx.beginPath();
    ctx.arc(256, 256, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hex.tangerine;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.arc(256, 256, 120, -0.5, 0.5);
    ctx.fill();
    ctx.fillStyle = hex.ink;
    ctx.font = `700 30px ${bodyFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("side A", 230, 186);
    ctx.strokeStyle = hex.paper;
    for (const [radius, width] of [[236, 6], [214, 1.5], [190, 1.5], [166, 1.5], [142, 3]]) {
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(256, 256, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    texture.needsUpdate = true;
  }

  return { texture, draw };
}
