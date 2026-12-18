import { CanvasTexture, SRGBColorSpace } from "three";
import { hex } from "./palette";

export type KeyGlyph = "rewind" | "play" | "forward" | "favourite";

function canvas(width: number, height: number) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  const texture = new CanvasTexture(element);
  texture.colorSpace = SRGBColorSpace;
  return { texture, ctx: element.getContext("2d")! };
}

function triangle(ctx: CanvasRenderingContext2D, x: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(x, 64 - size);
  ctx.lineTo(x + size * 1.3, 64);
  ctx.lineTo(x, 64 + size);
  ctx.closePath();
  ctx.fill();
}

function heart(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(64, 104);
  ctx.bezierCurveTo(20, 74, 14, 44, 34, 30);
  ctx.bezierCurveTo(48, 20, 60, 28, 64, 40);
  ctx.bezierCurveTo(68, 28, 80, 20, 94, 30);
  ctx.bezierCurveTo(114, 44, 108, 74, 64, 104);
  ctx.closePath();
  ctx.fillStyle = hex.bubblegum;
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.lineJoin = "round";
  ctx.strokeStyle = hex.ink;
  ctx.stroke();
}

// The little ink symbol printed on top of each piano key.
export function createKeyTexture(glyph: KeyGlyph, colour: string = hex.ink) {
  const { texture, ctx } = canvas(128, 128);
  ctx.fillStyle = colour;
  ctx.translate(glyph === "rewind" ? 128 : 0, 0);
  ctx.scale(glyph === "rewind" ? -1 : 1, 1);
  if (glyph === "play") triangle(ctx, 42, 34);
  if (glyph === "rewind" || glyph === "forward") {
    triangle(ctx, 18, 28);
    triangle(ctx, 56, 28);
  }
  if (glyph === "favourite") heart(ctx);
  texture.needsUpdate = true;
  return texture;
}

// Pencil hatching in a soft oval, for the shadow the boombox throws on the paper.
export function createShadowTexture() {
  const { texture, ctx } = canvas(512, 256);
  const fade = ctx.createRadialGradient(256, 128, 20, 256, 128, 250);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(0.75, "rgba(0,0,0,0.6)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.scale(1, 0.5);
  ctx.beginPath();
  ctx.arc(256, 256, 250, 0, Math.PI * 2);
  ctx.restore();
  ctx.clip();
  ctx.strokeStyle = hex.ink;
  ctx.lineWidth = 2.2;
  for (let x = -256; x < 768; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, 256);
    ctx.lineTo(x + 140, 0);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 512, 256);
  texture.needsUpdate = true;
  return texture;
}
