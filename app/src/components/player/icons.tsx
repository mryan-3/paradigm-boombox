type IconProps = { className?: string };

const svg = (viewBox: string, className?: string) => ({
  viewBox,
  className,
  "aria-hidden": true as const,
  focusable: false as const,
});

export function PlayIcon({ className }: IconProps) {
  return (
    <svg {...svg("0 0 24 24", className)} fill="currentColor">
      <path d="M6 3.5C6 2.7 6.9 2.2 7.6 2.7L20 11.1c.6.4.6 1.4 0 1.8L7.6 21.3c-.7.5-1.6 0-1.6-.8Z" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg {...svg("0 0 24 24", className)} fill="currentColor">
      <rect x="5" y="3.5" width="5" height="17" rx="1.5" />
      <rect x="14" y="3.5" width="5" height="17" rx="1.5" />
    </svg>
  );
}

export function PreviousIcon({ className }: IconProps) {
  return (
    <svg {...svg("0 0 24 24", className)} fill="currentColor">
      <path d="M20 4.5 9 12l11 7.5ZM5 4h3v16H5Z" />
    </svg>
  );
}

export function NextIcon({ className }: IconProps) {
  return (
    <svg {...svg("0 0 24 24", className)} fill="currentColor">
      <path d="M4 4.5 15 12 4 19.5ZM16 4h3v16h-3Z" />
    </svg>
  );
}

export function SoundIcon({ on, className }: IconProps & { on: boolean }) {
  return (
    <svg {...svg("0 0 24 24", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path fill="currentColor" d="M4 9.5h3.5l5-4v13l-5-4H4Z" />
      {on ? (
        <path d="M15.5 9c1.1 1.4 1.1 4.6 0 6M18.2 6.8c2.4 2.8 2.4 7.6 0 10.4" />
      ) : (
        <path d="m16 9.5 5 5m0-5-5 5" />
      )}
    </svg>
  );
}

export function CurlArrow({ className, back = false }: IconProps & { back?: boolean }) {
  return (
    <svg {...svg("0 0 120 60", className)} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <g transform={back ? "translate(120 0) scale(-1 1)" : undefined}>
        <path d="M4 50c26 2 42-10 48-26 4-12-8-18-14-8-6 12 14 24 38 18 16-4 28-12 36-22" />
        <path d="m98 10 15 1-5 14" />
      </g>
    </svg>
  );
}

export function Starburst({ className }: IconProps) {
  return (
    <svg {...svg("0 0 200 200", className)} fill="currentColor">
      <path d="m100 4 16 58 52-32-28 54 56 12-54 20 30 52-54-28-16 56-16-56-54 30 28-52-56-14 54-20-30-52 54 30Z" />
    </svg>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg {...svg("0 0 24 24", className)} strokeWidth="2" strokeLinejoin="round">
      <path className="fill-bubblegum stroke-ink" d="M12 20.5c-5-3.4-8.5-6.6-8.5-10.6 0-2.6 2-4.6 4.5-4.6 1.7 0 3.1.9 4 2.3.9-1.4 2.3-2.3 4-2.3 2.5 0 4.5 2 4.5 4.6 0 4-3.5 7.2-8.5 10.6Z" />
    </svg>
  );
}
