"use client";

import { useRef, type ReactNode } from "react";

// Cursor-following glow. Uses CSS variables so it never re-renders React on mousemove.
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group/spot relative overflow-hidden rounded-3xl border border-line bg-ink-900/60 transition-colors duration-500 hover:border-line-strong ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(34,211,238,0.10), rgba(49,87,255,0.06) 40%, transparent 70%)",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
