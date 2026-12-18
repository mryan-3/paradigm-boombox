import type { ReactNode } from "react";

type StickerCardProps = {
  tilt: "left" | "right";
  label: string;
  children: ReactNode;
  className?: string;
};

export function StickerCard({ tilt, label, children, className = "" }: StickerCardProps) {
  const rotate = tilt === "left" ? "-rotate-2 md:-rotate-4" : "rotate-2 md:rotate-4";
  return (
    <section
      aria-label={label}
      aria-live="polite"
      className={`beat-lift flex min-h-30 flex-col justify-center gap-1 rounded-card border-3 border-ink bg-paper px-4 py-3 shadow-card md:min-h-32 md:px-6 md:py-5 ${rotate} ${className}`}
    >
      {children}
    </section>
  );
}
