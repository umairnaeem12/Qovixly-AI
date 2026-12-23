"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Activity, Bug, CreditCard, Headset, Rocket, TrendingUp, type LucideIcon } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { aiShowcase } from "@/content/site";

const icons: Record<string, LucideIcon> = {
  support: Headset,
  sales: TrendingUp,
  onboarding: Rocket,
  billing: CreditCard,
  ops: Activity,
  qa: Bug,
};

// The diagram uses a 210×100 viewBox inside a 21:10 box, so SVG units and CSS percentages line up.
const ROWS = [18, 50, 82];
const slots = [
  ...ROWS.map((y) => ({ x: 16.5, y, side: "left" as const })),
  ...ROWS.map((y) => ({ x: 83.5, y, side: "right" as const })),
];
const ease = [0.22, 1, 0.36, 1] as const;

const wire = (side: "left" | "right", y: number) =>
  side === "left" ? `M82,50 C75,50 76,${y} 69.3,${y}` : `M128,50 C135,50 134,${y} 140.7,${y}`;

export function AgentSystem() {
  const reduce = useReducedMotion();
  const { agents, orchestrator } = aiShowcase;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  // The orchestrator hands work to one agent at a time; hovering an agent takes over.
  useEffect(() => {
    if (reduce || hovering) return;
    const id = setInterval(() => setActive((a) => (a + 1) % agents.length), 2400);
    return () => clearInterval(id);
  }, [reduce, hovering, agents.length]);

  return (
    <>
      <div className="relative hidden aspect-[21/10] md:block">
        <svg viewBox="0 0 210 100" className="absolute inset-0 size-full" fill="none" aria-hidden>
          {slots.map((s, i) => {
            const d = wire(s.side, s.y);
            return (
              <g key={i}>
                <motion.path
                  d={d}
                  className="stroke-cyan transition-[stroke-opacity] duration-500"
                  strokeOpacity={active === i ? 1 : 0.25}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease }}
                />
                {!reduce && (
                  <circle r={0.9} className="fill-cyan transition-opacity duration-300" opacity={active === i ? 1 : 0}>
                    <animateMotion
                      dur="1.2s"
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="absolute left-1/2 top-1/2 w-[22%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.22),transparent)]" />
          <div className="relative rounded-2xl border border-cyan/40 bg-ink-950 p-4 text-center shadow-[0_0_40px_-10px_rgba(34,211,238,0.5)]">
            <LogoMark className="mx-auto size-10 text-fg" />
            <p className="mt-2.5 text-[13px] font-semibold text-fg">{orchestrator.name}</p>
            <p className="mt-0.5 text-[10.5px] leading-snug text-fg-dim">{orchestrator.task}</p>
          </div>
        </motion.div>

        {agents.map((a, i) => {
          const s = slots[i];
          const Icon = icons[a.icon] ?? Activity;
          return (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, x: s.side === "left" ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.08, ease }}
              onMouseEnter={() => {
                setActive(i);
                setHovering(true);
              }}
              onMouseLeave={() => setHovering(false)}
              className="absolute w-[33%]"
              style={{ left: `${s.x}%`, top: `${s.y}%`, translate: "-50% -50%" }}
            >
              <AgentCard icon={Icon} name={a.name} task={a.task} active={active === i} />
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 md:hidden">
        {agents.map((a) => (
          <AgentCard key={a.name} icon={icons[a.icon] ?? Activity} name={a.name} task={a.task} />
        ))}
      </div>
    </>
  );
}

function AgentCard({ icon: Icon, name, task, active = false }: { icon: LucideIcon; name: string; task: string; active?: boolean }) {
  return (
    <div className={`rounded-xl border bg-ink-900 p-3 transition-colors duration-500 ${active ? "border-cyan/60" : "border-line"}`}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan">
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="whitespace-nowrap text-[13px] font-medium text-fg">{name}</p>
          <p className="text-[11px] leading-snug text-fg-muted">{task}</p>
        </div>
      </div>
    </div>
  );
}
