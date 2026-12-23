"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { heroCallouts, type Callout } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

type Trace = { d: string; t: [number, number]; a: [number, number] };
type Geo = { w: number; h: number; cx: number; cy: number; orbit: number; traces: (Trace | null)[] };

// Panels that branch out of the hero logo, wired to a ring around it by circuit-style traces. Desktop only.
export function HeroCallouts({ logoRef }: { logoRef: RefObject<HTMLDivElement | null> }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const logo = logoRef.current;
    if (!root || !logo) return;

    const measure = () => {
      const R = root.getBoundingClientRect();
      if (R.width < 1) return;
      // The intro scales from the centre, so the centre is stable while it plays.
      const L = logo.getBoundingClientRect();
      const cx = L.left + L.width / 2 - R.left;
      const cy = L.top + L.height / 2 - R.top;
      // offsetWidth ignores the logo's intro scale, so this is right from the first frame.
      const orbit = (logo.offsetWidth / 2) * 1.04;
      const traces = cardRefs.current.map((el, i): Trace | null => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        const left = i < 2;
        const ax = (left ? b.right : b.left) - R.left;
        const ay = b.top - R.top + Math.min(b.height / 2, 64);
        const dx = ax - cx;
        const dy = ay - cy;
        const len = Math.hypot(dx, dy) || 1;
        const tx = cx + (dx / len) * orbit;
        const ty = cy + (dy / len) * orbit;
        // 45° run out of the ring, then flat into the panel, like a PCB trace.
        const sx = Math.sign(ax - tx);
        const rise = Math.abs(ay - ty);
        let ex = tx + sx * rise;
        if (sx * (ex - ax) > -24) ex = ax - sx * 24;
        const diag = Math.hypot(ex - tx, ay - ty) || 1;
        const k = Math.min(14, diag / 2, Math.abs(ax - ex) / 2);
        const ux = (ex - tx) / diag;
        const uy = (ay - ty) / diag;
        const d = `M${tx},${ty} L${ex - ux * k},${ay - uy * k} Q${ex},${ay} ${ex + sx * k},${ay} L${ax},${ay}`;
        return { d, t: [tx, ty], a: [ax, ay] };
      });
      setGeo({ w: R.width, h: R.height, cx, cy, orbit, traces });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(logo);
    return () => ro.disconnect();
  }, [logoRef]);

  const panel = (c: Callout, i: number) => (
    <div
      key={c.index}
      ref={(el) => {
        cardRefs.current[i] = el;
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.72, x: i < 2 ? 110 : -110, y: i % 2 === 0 ? 60 : -60 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.9 + i * 0.1, ease }}
        onMouseEnter={() => setActive(i)}
        onMouseLeave={() => setActive(null)}
        className={`card-shadow pointer-events-auto overflow-hidden rounded-2xl border bg-ink-900 transition-colors duration-300 ${
          active === i ? "border-cyan/40" : "border-line"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">
          <span>
            <span className="text-cyan">{c.index}</span>
            <span className="mx-1.5 opacity-50">/</span>
            {c.label}
          </span>
          <span className={`size-1.5 rounded-full bg-cyan ${active === i ? "" : "opacity-60"}`} />
        </div>
        <div className="p-4">
          <p className="text-[15px] font-semibold leading-snug tracking-tight text-fg">{c.title}</p>
          {c.text && <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{c.text}</p>}
          <PanelBody c={c} />
        </div>
      </motion.div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 hidden xl:[@media(min-height:780px)]:block"
    >
      {geo && (
        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${geo.w} ${geo.h}`} fill="none" aria-hidden>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }}>
            <circle
              cx={geo.cx}
              cy={geo.cy}
              r={geo.orbit}
              className="stroke-fg/20"
              strokeWidth={1}
              strokeDasharray="2 7"
            />
            <circle
              cx={geo.cx}
              cy={geo.cy}
              r={geo.orbit + 12}
              className="stroke-fg/10"
              strokeWidth={5}
              strokeDasharray={`1 ${(2 * Math.PI * (geo.orbit + 12)) / 96 - 1}`}
            />
          </motion.g>

          {geo.traces.map((t, i) =>
            t ? (
              <g key={i}>
                <path d={t.d} className="stroke-fg/10" strokeWidth={3} strokeLinecap="round" opacity={0} >
                  <animate attributeName="opacity" to="1" begin={`${0.6 + i * 0.1}s`} dur="0.6s" fill="freeze" />
                </path>
                <motion.path
                  d={t.d}
                  className="stroke-cyan transition-[stroke-opacity] duration-300"
                  strokeWidth={1.25}
                  strokeLinecap="round"
                  strokeOpacity={active === i ? 1 : 0.55}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease }}
                />
                <motion.circle
                  cx={t.t[0]}
                  cy={t.t[1]}
                  r={4}
                  className="fill-ink-950 stroke-cyan"
                  strokeWidth={1.5}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.55 + i * 0.1 }}
                />
                <motion.rect
                  x={t.a[0] - 3}
                  y={t.a[1] - 3}
                  width={6}
                  height={6}
                  rx={1}
                  className="fill-cyan"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                />
                {!reduce && (
                  <circle r={2.5} className="fill-cyan" opacity={0}>
                    <animateMotion dur="2.8s" begin={`${2 + i * 0.7}s`} repeatCount="indefinite" path={t.d} />
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      keyTimes="0;0.12;0.82;1"
                      dur="2.8s"
                      begin={`${2 + i * 0.7}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            ) : null,
          )}
        </svg>
      )}

      <div className="container-page relative h-full">
        <div className="absolute inset-y-0 left-[clamp(1.25rem,4vw,2.5rem)] flex w-[18.5rem] flex-col justify-center gap-4">
          {heroCallouts.slice(0, 2).map((c, i) => panel(c, i))}
        </div>
        <div className="absolute inset-y-0 right-[clamp(1.25rem,4vw,2.5rem)] flex w-[18.5rem] flex-col justify-center gap-4">
          {heroCallouts.slice(2, 4).map((c, i) => panel(c, i + 2))}
        </div>
      </div>
    </div>
  );
}

function PanelBody({ c }: { c: Callout }) {
  switch (c.kind) {
    case "tags":
      return (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {c.tags.map((t) => (
            <span key={t} className="rounded-md border border-line bg-fg/[0.04] px-2 py-0.5 text-[11px] text-fg-muted">
              {t}
            </span>
          ))}
        </div>
      );
    case "rows":
      return (
        <ul className="mt-3 divide-y divide-line text-[13px]">
          {c.rows.map(([name, value]) => (
            <li key={name} className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0">
              <span className="text-fg">{name}</span>
              <span className="font-mono text-[11px] text-fg-dim">{value}</span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <div className="mt-4">
          <ol className="relative grid grid-cols-4">
            <span className="absolute left-[12.5%] right-[12.5%] top-[5px] h-px bg-line-strong" />
            <motion.span
              className="absolute left-[12.5%] top-[5px] h-px bg-brand-gradient"
              initial={{ width: 0 }}
              animate={{ width: `${(c.active / (c.steps.length - 1)) * 75}%` }}
              transition={{ duration: 1.2, delay: 1.6, ease }}
            />
            {c.steps.map((s, i) => (
              <li key={s} className="relative flex flex-col items-center gap-2">
                <span
                  className={`relative size-[11px] rounded-full border ${
                    i < c.active
                      ? "border-cyan bg-cyan"
                      : i === c.active
                        ? "border-cyan bg-ink-900"
                        : "border-line-strong bg-ink-900"
                  }`}
                >
                  {i === c.active && <span className="absolute inset-[2px] animate-pulse-node rounded-full bg-cyan" />}
                </span>
                <span className={`text-[11px] ${i <= c.active ? "text-fg" : "text-fg-dim"}`}>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-line pt-2.5 font-mono text-[10.5px] text-fg-dim">{c.caption}</p>
        </div>
      );
    case "checks":
      return (
        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[12.5px]">
          {c.items.map((it) => (
            <li key={it} className="flex items-center gap-1.5 text-fg">
              <Check className="size-3.5 shrink-0 text-cyan" />
              {it}
            </li>
          ))}
        </ul>
      );
  }
}
