"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { CalendarCheck, Check, GitPullRequest, MessageSquareText, Rocket } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { TechIcon, brandColor } from "@/components/ui/TechIcon";

const ease = [0.22, 1, 0.36, 1] as const;
const once = { once: true } as const;

export function ServiceVisual({ kind }: { kind: "audit" | "sprint" | "integration" | "partner" }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-6 xl:p-8">
      <div className="absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="relative w-full max-w-[520px] space-y-3">
        {kind === "audit" && <AuditVisual />}
        {kind === "sprint" && <SprintVisual />}
        {kind === "integration" && <IntegrationVisual />}
        {kind === "partner" && <PartnerVisual />}
      </div>
    </div>
  );
}

function Tile({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={once}
      transition={{ duration: 0.6, delay, ease }}
      className={`card-shadow rounded-2xl border border-line-strong bg-ink-900 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[13px] font-medium text-fg">{children}</p>;
}

/* 01 Audit: a scored report and the fix list that comes out of it */

const SCORE = 72;
const areas = [
  { name: "Architecture", v: 78 },
  { name: "Performance", v: 58 },
  { name: "Security", v: 66 },
  { name: "Code quality", v: 84 },
];
const fixes = [
  { text: "N+1 queries on dashboard load", est: "1 day", dot: "bg-rose-500", sev: "High" },
  { text: "Missing rate limit on public API", est: "4 hours", dot: "bg-rose-500", sev: "High" },
  { text: "Unused bundles add 420 KB", est: "1 day", dot: "bg-amber-500", sev: "Medium" },
  { text: "Inconsistent error states", est: "2 days", dot: "bg-cyan", sev: "Low" },
];

function AuditVisual() {
  return (
    <>
      <Tile className="grid grid-cols-[auto_1fr] items-center gap-6 p-5">
        <div className="relative w-36">
          <svg viewBox="0 0 120 68" className="w-full" fill="none" aria-hidden>
            <defs>
              <linearGradient id="audit-g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#3157FF" />
              </linearGradient>
            </defs>
            <path d="M10,62 A50,50 0 0 1 110,62" className="stroke-fg/10" strokeWidth="9" strokeLinecap="round" />
            <motion.path
              d="M10,62 A50,50 0 0 1 110,62"
              stroke="url(#audit-g)"
              strokeWidth="9"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: SCORE / 100 }}
              viewport={once}
              transition={{ duration: 1.2, delay: 0.2, ease }}
            />
          </svg>
          <p className="absolute inset-x-0 bottom-0 text-center text-[2rem] font-semibold leading-none tracking-tight">{SCORE}</p>
          <p className="absolute inset-x-0 -bottom-5 text-center text-[11px] text-fg-muted">Health score</p>
        </div>
        <ul className="space-y-2.5">
          {areas.map((a, i) => (
            <li key={a.name} className="text-[12px]">
              <span className="flex justify-between">
                <span className="text-fg-muted">{a.name}</span>
                <span className="font-mono text-fg">{a.v}</span>
              </span>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-fg/10">
                <motion.span
                  className="block h-full rounded-full bg-brand-gradient"
                  initial={{ width: "2%" }}
                  whileInView={{ width: `${a.v}%` }}
                  viewport={once}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease }}
                />
              </span>
            </li>
          ))}
        </ul>
      </Tile>
      <Tile delay={0.12} className="p-5">
        <div className="flex items-center justify-between">
          <Label>What to fix first</Label>
          <span className="text-[11px] text-fg-muted">Estimate</span>
        </div>
        <ol className="mt-2 divide-y divide-line">
          {fixes.map((f, i) => (
            <motion.li
              key={f.text}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={once}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease }}
              className="flex items-center gap-3 py-2.5 text-[13px] last:pb-0"
            >
              <span className={`size-2 shrink-0 rounded-full ${f.dot}`} />
              <span className="flex-1 text-fg">{f.text}</span>
              <span className="hidden text-[11px] text-fg-dim xl:inline">{f.sev}</span>
              <span className="w-14 text-right font-mono text-[11px] text-fg-muted">{f.est}</span>
            </motion.li>
          ))}
        </ol>
      </Tile>
    </>
  );
}

/* 02 Sprint: the agreed scope on a two-week timeline, with a demo closing each week */

const DAYS = 10;
const tasks = [
  { name: "Invoice email fix", from: 0, len: 2 },
  { name: "Onboarding polish", from: 1, len: 4 },
  { name: "CSV export", from: 4, len: 3 },
  { name: "Dashboard speed", from: 6, len: 3 },
  { name: "Release & handover", from: 8, len: 2 },
];

function SprintVisual() {
  return (
    <>
      <Tile className="p-5">
        <div className="flex items-center justify-between">
          <Label>Two-week sprint</Label>
          <span className="rounded-full bg-cyan/10 px-2.5 py-1 text-[11px] text-cyan">Scope agreed</span>
        </div>
        <div className="mt-4 grid grid-cols-[8rem_1fr] gap-x-3">
          <span />
          <div className="grid grid-cols-2 pb-2 text-[11px] text-fg-muted">
            <span>Week 1</span>
            <span>Week 2</span>
          </div>
          <ul className="space-y-3 py-1">
            {tasks.map((t) => (
              <li key={t.name} className="flex h-7 items-center whitespace-nowrap text-[12.5px] text-fg">
                {t.name}
              </li>
            ))}
          </ul>
          <div className="relative py-1">
            {[50, 100].map((x) => (
              <span key={x} className="absolute inset-y-0 border-l border-dashed border-cyan/50" style={{ left: `${x}%` }} />
            ))}
            <ul className="relative space-y-3">
              {tasks.map((t, i) => (
                <li key={t.name} className="h-7 rounded-lg bg-fg/[0.04]">
                  <motion.div
                    className="flex h-full origin-left items-center justify-end rounded-lg bg-brand-gradient pr-1.5"
                    style={{ marginLeft: `${(t.from / DAYS) * 100}%`, width: `${(t.len / DAYS) * 100}%` }}
                    initial={{ clipPath: "inset(0 100% 0 0 round 8px)" }}
                    whileInView={{ clipPath: "inset(0 0% 0 0 round 8px)" }}
                    viewport={once}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.22, ease }}
                  >
                    <Check className="size-3.5 text-white" strokeWidth={3} />
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Tile>
      <div className="grid grid-cols-2 gap-3">
        {["Week 1 demo", "Week 2 demo"].map((d, i) => (
          <Tile key={d} delay={0.7 + i * 0.35} className="flex items-center gap-3 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
              {i === 0 ? <CalendarCheck className="size-4" /> : <Rocket className="size-4" />}
            </span>
            <span>
              <Label>{d}</Label>
              <span className="text-[11.5px] text-fg-muted">{i === 0 ? "Live on staging" : "Approved and released"}</span>
            </span>
          </Tile>
        ))}
      </div>
    </>
  );
}

/* 03 Integrations: tools wired to the product, with events arriving underneath */

// Positions are in a 200x100 viewBox inside a 2:1 box, so SVG units and percentages line up.
const tools = [
  { icon: "stripe", label: "Stripe", x: 22, y: 18 },
  { icon: "hubspot", label: "HubSpot", x: 22, y: 82 },
  { icon: "zapier", label: "Zapier", x: 178, y: 18 },
  { icon: "claude", label: "Claude", x: 178, y: 82 },
];
const events = [
  { icon: "stripe", text: "Payment received", result: "Plan upgraded" },
  { icon: "hubspot", text: "New contact", result: "Synced to CRM" },
  { icon: "claude", text: "Support question", result: "Reply drafted" },
];

function BrandIcon({ name, className }: { name: string; className: string }) {
  const color = brandColor(name);
  return (
    <span style={color ? { color } : undefined}>
      <TechIcon name={name} className={className} />
    </span>
  );
}

function IntegrationVisual() {
  return (
    <>
      <div className="relative aspect-[2/1]">
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full" fill="none" aria-hidden>
          {tools.map((t, i) => {
            const mid = (t.x + 100) / 2;
            const d = `M${t.x},${t.y} C${mid},${t.y} ${mid},50 100,50`;
            return (
              <g key={t.label}>
                <path d={d} className="stroke-line-strong" strokeWidth="0.8" />
                <motion.path
                  d={d}
                  className="stroke-cyan"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeDasharray="8 120"
                  animate={{ strokeDashoffset: [8, -120] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                />
              </g>
            );
          })}
        </svg>
        {tools.map((t, i) => (
          <motion.div
            key={t.label}
            className="absolute flex w-[4.5rem] flex-col items-center gap-1.5"
            style={{ left: `${t.x / 2}%`, top: `${t.y}%`, translate: "-50% -50%" }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={once}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease }}
          >
            <span className="card-shadow grid size-14 place-items-center rounded-2xl border border-line-strong bg-ink-900">
              <BrandIcon name={t.icon} className="size-6" />
            </span>
            <span className="text-[11.5px] text-fg-muted">{t.label}</span>
          </motion.div>
        ))}
        <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl border border-cyan/40 bg-ink-950 shadow-[0_0_60px_-10px_rgba(34,211,238,0.5)]">
          <LogoMark className="size-14 text-fg" />
        </div>
      </div>
      <Tile delay={0.25} className="!mt-6 divide-y divide-line px-4">
        {events.map((e, i) => (
          <motion.div
            key={e.text}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={once}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.25, ease }}
            className="flex items-center gap-3 py-3 text-[13px]"
          >
            <BrandIcon name={e.icon} className="size-4" />
            <span className="flex-1 text-fg">{e.text}</span>
            <span className="flex items-center gap-1.5 text-[12px] text-fg-muted">
              <Check className="size-3.5 text-cyan" />
              {e.result}
            </span>
          </motion.div>
        ))}
      </Tile>
    </>
  );
}

/* 04 Partner: steady work, week after week */

// One string per week, Monday to Friday, 0 (quiet) to 3 (busy).
const weeks = [
  "01210", "12101", "02312", "11021", "12213", "20121", "13212", "01122",
  "21310", "12232", "03121", "22113", "11322", "23210", "12323", "21232",
];
const levels = ["bg-fg/[0.06]", "bg-azure/30", "bg-azure/60", "bg-cyan"];
const rhythm = [
  { Icon: GitPullRequest, title: "Code reviews", when: "Every pull request" },
  { Icon: MessageSquareText, title: "Written update", when: "Every week" },
  { Icon: CalendarCheck, title: "Planning call", when: "Every month" },
];

function PartnerVisual() {
  return (
    <>
      <Tile className="p-5">
        <div className="flex items-center justify-between">
          <Label>Work on your product</Label>
          <span className="text-[11px] text-fg-muted">Last {weeks.length} weeks</span>
        </div>
        <div className="mt-4 flex gap-1.5">
          {weeks.map((days, w) => (
            <motion.div
              key={w}
              className="flex-1 space-y-1.5"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={once}
              transition={{ duration: 0.4, delay: 0.15 + w * 0.045, ease }}
            >
              {[...days].map((level, d) => (
                <span key={d} className={`block aspect-square rounded-[4px] ${levels[Number(level)]}`} />
              ))}
            </motion.div>
          ))}
        </div>
      </Tile>
      <Tile delay={0.2} className="divide-y divide-line px-5">
        {rhythm.map(({ Icon, title, when }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={once}
            transition={{ duration: 0.5, delay: 0.45 + i * 0.12, ease }}
            className="flex items-center gap-3 py-3"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-cyan/10 text-cyan">
              <Icon className="size-4" />
            </span>
            <span className="flex-1 text-[13px] font-medium text-fg">{title}</span>
            <span className="text-[12px] text-fg-muted">{when}</span>
          </motion.div>
        ))}
      </Tile>
    </>
  );
}
