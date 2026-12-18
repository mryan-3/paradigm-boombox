import type { PartOfDay } from "@/lib/radio/local-time";

export const SKY_SURFACE: Record<PartOfDay, string> = {
  morning: "bg-sky text-ink",
  afternoon: "bg-butter text-ink",
  evening: "bg-linear-to-b from-tangerine to-bubblegum text-ink",
  night: "bg-night text-paper",
};

const line = { stroke: "var(--ink)", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Rays({ cx, cy, inner, outer, count = 10 }: { cx: number; cy: number; inner: number; outer: number; count?: number }) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return <path key={i} d={`M${cx + Math.cos(a) * inner} ${cy + Math.sin(a) * inner}L${cx + Math.cos(a) * outer} ${cy + Math.sin(a) * outer}`} {...line} />;
  });
}

const STARS = [
  [112, 22, 0], [138, 58, 0.6], [92, 74, 1.2], [188, 72, 0.3], [126, 98, 1.6], [158, 12, 0.9], [196, 30, 1.9],
] as const;

function Star({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <path
      d={`M${x} ${y - 7}Q${x} ${y} ${x + 7} ${y}Q${x} ${y} ${x} ${y + 7}Q${x} ${y} ${x - 7} ${y}Q${x} ${y} ${x} ${y - 7}Z`}
      className="origin-center transform-fill fill-paper motion-safe:animate-twinkle"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

// The sky over the station right now, drawn behind the card's text, mostly in the right-hand corner.
export function SkyScene({ part }: { part: PartOfDay }) {
  return (
    <svg viewBox="0 0 200 120" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 size-full" aria-hidden focusable={false}>
      {part === "morning" && (
        <>
          <Rays cx={172} cy={118} inner={30} outer={42} count={12} />
          <circle cx={172} cy={118} r={24} className="fill-bus-yellow" {...line} />
          <path d="M112 40h34c6 0 8-8 2-10 0-8-10-10-14-4-5-4-12 0-11 6-7-1-11 8-11 8Z" className="fill-paper" {...line} />
        </>
      )}
      {part === "afternoon" && (
        <g className="origin-center transform-fill motion-safe:animate-spin-slow">
          <Rays cx={180} cy={20} inner={22} outer={34} count={12} />
          <circle cx={180} cy={20} r={16} className="fill-bus-yellow" {...line} />
        </g>
      )}
      {part === "evening" && (
        <>
          <circle cx={166} cy={104} r={28} className="fill-bus-yellow" {...line} />
          <rect x={0} y={104} width={200} height={16} className="fill-tangerine" />
          <path d="M0 104h200M120 112h80M150 118h50" {...line} fill="none" />
          <path d="M112 34l5 4 5-4M130 24l4 3 4-3" {...line} fill="none" />
        </>
      )}
      {part === "night" && (
        <>
          <path d="M176 14c-11 2-17 13-14 24 3 10 14 15 24 12-10-3-16-12-15-22 1-6 3-11 5-14Z" className="fill-paper" />
          {STARS.map(([x, y, delay]) => (
            <Star key={`${x}-${y}`} x={x} y={y} delay={delay} />
          ))}
        </>
      )}
    </svg>
  );
}
