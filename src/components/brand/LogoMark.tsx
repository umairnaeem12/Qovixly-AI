"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

type Props = {
  className?: string;
  animate?: boolean;
  glow?: boolean;
  // Ring and inner arcs sway gently in opposite directions; the </> core stays still.
  orbit?: boolean;
  // Pulses of light run along the slash, brackets and tail.
  flow?: boolean;
};

// Vector redraw of the Qovixly mark: a circuit ring around a "</>" with a Q tail.
const ring = [
  "M7.8 38.9 A55 55 0 0 1 70 5.6",
  "M88.9 11.1 A55 55 0 0 1 112.2 38.4",
  "M111.5 78 A55 55 0 0 1 105.5 89.6",
  "M8.9 76.7 A55 55 0 0 0 33.3 108.9",
  "M49 113.4 A55 55 0 0 0 72 112.4",
];
const inner = ["M38.9 27.8 A39 39 0 0 1 68.9 20", "M52 104.2 A46 46 0 0 0 70 104.6"];
const hairline = ["M91.1 25.6 A46 46 0 0 1 100 34.4", "M20 82.2 A46 46 0 0 0 30 88.9"];
const brackets = [
  "M35.6 32.2 L3 57 L35.6 81.6 L35.6 70 L17 57 L35.6 45.6 Z",
  "M86.7 33.3 L118.9 57 L86.7 80.8 L86.7 69 L102 57 L86.7 45.6 Z",
];
const tail = ["M79.5 77.5 L117.5 112.5 L100.5 112.5 L71 85.5 Z", "M95.5 84 L85 94.5"];
const slash = "M78.8 9.4 L41.2 107.2";

// Pulses leave the slash first, then run through the brackets and out of the tail.
const flows = [
  { d: slash, delay: 1.8 },
  { d: brackets[0], delay: 2.5 },
  { d: brackets[1], delay: 2.5 },
  { d: tail[0], delay: 3.2 },
];

const nodes = [
  { cx: 7.8, cy: 38.9, r: 2.6 },
  { cx: 112.2, cy: 38.4, r: 2.6 },
  { cx: 111.5, cy: 78, r: 2.6 },
  { cx: 8.9, cy: 76.7, r: 2.6 },
  { cx: 70, cy: 18.8, r: 2 },
  { cx: 73.5, cy: 107, r: 2 },
];

export function LogoMark({ className, animate = false, glow = false, orbit = false, flow = false }: Props) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const draw = animate && !reduce;

  const path = (d: string, i: number, extra: Record<string, unknown> = {}) =>
    draw ? (
      <motion.path
        key={d}
        d={d}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
        {...extra}
      />
    ) : (
      <path key={d} d={d} {...extra} />
    );

  return (
    <svg viewBox="-3 -1 126 121" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="120" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="0.5" stopColor="#2B8CFF" />
          <stop offset="1" stopColor="#3157FF" />
        </linearGradient>
        {glow && (
          <filter id={`f-${id}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <g
        stroke={`url(#g-${id})`}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={glow ? `url(#f-${id})` : undefined}
      >
        <g className={orbit ? "qx-orbit animate-sway" : undefined}>
          {ring.map((d, i) => path(d, i, { strokeWidth: 3.6 }))}
          {nodes.slice(0, 4).map((n, i) => (
            <circle key={i} {...n} fill={`url(#g-${id})`} stroke="none" className={animate ? "animate-pulse-node" : undefined} style={animate ? { animationDelay: `${i * 0.4}s` } : undefined} />
          ))}
        </g>
        <g className={orbit ? "qx-orbit animate-sway-rev" : undefined}>
          {inner.map((d, i) => path(d, i + 2, { strokeWidth: 2.6, stroke: "#2B8CFF" }))}
          {hairline.map((d, i) => path(d, i + 3, { strokeWidth: 1.4, stroke: "currentColor", opacity: 0.55 }))}
          {nodes.slice(4).map((n, i) => (
            <circle key={i} {...n} fill={`url(#g-${id})`} stroke="none" />
          ))}
        </g>
        {brackets.map((d, i) => path(d, i + 1, { strokeWidth: 3 }))}
        {tail.map((d, i) => path(d, i + 3, { strokeWidth: 3.4 }))}
        {path(slash, 0, { strokeWidth: 4 })}
        {flow &&
          flows.map((f) => (
            <g key={f.d}>
              <path d={f.d} pathLength={1} className="qx-flow" style={{ animationDelay: `${f.delay}s` }} stroke="#22D3EE" strokeWidth={4} />
              <path d={f.d} pathLength={1} className="qx-flow" style={{ animationDelay: `${f.delay}s` }} stroke="#CFF7FF" strokeWidth={1.6} />
            </g>
          ))}
        <circle cx="81.1" cy="3.3" r="3.2" strokeWidth="2.4" />
        <circle cx="38.9" cy="113.3" r="3.2" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-brand tracking-[0.08em] ${className}`}>
      <span className="text-fg">QOVIXLY</span>
      <span className="rounded-[4px] border border-cyan/70 px-[0.35em] py-[0.1em] text-[0.68em] leading-none text-cyan">AI</span>
    </span>
  );
}
