"use client";

import { useEffect, useRef } from "react";
import { createBoomboxScene, type BoomboxScene } from "@/lib/boombox/create-scene";
import type { DialState } from "@/lib/boombox/label-textures";
import type { Pulse } from "@/lib/radio/beat";

export type BoomboxStageProps = {
  // 0 is a pencil sketch, 1 is full colour. The boombox eases between them.
  colourIn: number;
  playing: boolean;
  dial: DialState;
  pulse?: () => Pulse;
  heartPresses?: number;
  className?: string;
};

export default function BoomboxStage({ colourIn, playing, dial, pulse, heartPresses = 0, className }: BoomboxStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<BoomboxScene | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const scene = createBoomboxScene(container);
    sceneRef.current = scene;
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => sceneRef.current?.setColourIn(colourIn), [colourIn]);
  useEffect(() => sceneRef.current?.setPlaying(playing), [playing]);
  useEffect(() => sceneRef.current?.setDial(dial), [dial]);
  useEffect(() => sceneRef.current?.setPulseSource(pulse ?? null), [pulse]);
  useEffect(() => {
    if (heartPresses > 0) sceneRef.current?.pressHeart();
  }, [heartPresses]);

  return <div ref={containerRef} className={className} />;
}
