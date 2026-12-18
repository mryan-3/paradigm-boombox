import type { ReactNode } from "react";

type StickerCardProps = {
  tilt: "left" | "right";
  label: string;
  surface?: string;
  children: ReactNode;
  className?: string;
};

export function StickerCard({ tilt, label, surface = "bg-paper", children, className = "" }: StickerCardProps) {
  const rotate = tilt === "left" ? "-rotate-2 md:-rotate-4" : "rotate-2 md:rotate-4";
  return (
    <section
      aria-label={label}
      aria-live="polite"
      className={`beat-lift relative flex min-h-24 flex-col justify-center gap-0.5 rounded-card border-3 border-ink px-3 py-2 shadow-card md:gap-1 md:min-h-32 md:px-6 md:py-5 ${surface} ${rotate} ${className}`}
    >
      {children}
    </section>
  );
}
