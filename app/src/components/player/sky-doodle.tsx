import type { PartOfDay } from "@/lib/radio/local-time";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Sun({ cx, cy }: { cx: number; cy: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      <circle cx={cx} cy={cy} r="7" fill="currentColor" />
      {rays.map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <path key={deg} d={`M${cx + Math.cos(a) * 11} ${cy + Math.sin(a) * 11}l${Math.cos(a) * 4} ${Math.sin(a) * 4}`} />;
      })}
    </g>
  );
}

export function SkyDoodle({ part, className }: { part: PartOfDay; className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden focusable={false} {...stroke}>
      {part === "night" && (
        <>
          <path fill="currentColor" d="M30 8c-10 2-15 12-12 22 3 9 13 13 22 10-9-2-15-10-14-19 1-6 3-10 4-13Z" />
          <path d="M50 10v8m-4-4h8M8 34v6m-3-3h6" />
          <circle cx="56" cy="34" r="1.5" fill="currentColor" />
          <circle cx="12" cy="10" r="1.5" fill="currentColor" />
        </>
      )}
      {part === "morning" && <Sun cx={24} cy={22} />}
      {part === "afternoon" && (
        <>
          <Sun cx={22} cy={18} />
          <path className="fill-paper" d="M26 40h28c5 0 7-7 2-9 0-7-9-9-12-4-4-3-10 0-9 5-6-1-9 8-9 8Z" />
        </>
      )}
      {part === "evening" && (
        <>
          <path d="M14 34a14 14 0 0 1 28 0M6 34h52M12 41h40" />
          <path d="M28 12v5M14 19l3 3M42 19l-3 3" />
        </>
      )}
    </svg>
  );
}
