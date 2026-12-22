"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";

export function ServiceVisual({ kind }: { kind: "audit" | "sprint" | "integration" | "partner" }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      {kind === "audit" && <AuditVisual />}
      {kind === "sprint" && <SprintVisual />}
      {kind === "integration" && <IntegrationVisual />}
      {kind === "partner" && <PartnerVisual />}
    </div>
  );
}

const findings = [
  { sev: "High", text: "N+1 queries on dashboard load", cls: "bg-indigo/15 text-indigo" },
  { sev: "High", text: "Missing rate limit on public API", cls: "bg-indigo/15 text-indigo" },
  { sev: "Med", text: "Unused bundles add 420 KB", cls: "bg-azure/15 text-azure" },
  { sev: "Low", text: "Inconsistent error states", cls: "bg-cyan/15 text-cyan" },
];

function AuditVisual() {
  const score = 72;
  const c = 2 * Math.PI * 34;
  return (
    <div className="relative w-[80%] max-w-sm rounded-2xl border border-line-strong bg-ink-900 p-5">
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <defs>
            <linearGradient id="audit-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22D3EE" />
              <stop offset="1" stopColor="#3157FF" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="url(#audit-g)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - score / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">Health score</p>
          <p className="text-3xl font-semibold tracking-tight">{score}<span className="text-base text-fg-dim">/100</span></p>
        </div>
      </div>
      <ul className="mt-5 space-y-2">
        {findings.map((f, i) => (
          <motion.li
            key={f.text}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-[13px]"
          >
            <span className={`w-10 rounded px-1.5 py-0.5 text-center font-mono text-[10px] ${f.cls}`}>{f.sev}</span>
            <span className="text-fg-muted">{f.text}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const items = ["Fix duplicate invoice emails", "Polish onboarding empty states", "Add CSV export to reports", "Speed up dashboard query", "Release + handover notes"];

function SprintVisual() {
  return (
    <div className="relative w-[78%] max-w-sm rounded-2xl border border-line-strong bg-ink-900 p-5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-[0.2em] text-fg-dim">Sprint scope</span>
        <span className="rounded-full bg-cyan/10 px-2 py-0.5 font-mono text-cyan">2 weeks</span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-3 text-sm">
            <motion.span
              className="grid size-5 shrink-0 place-items-center rounded-md border border-line-strong"
              initial={{ backgroundColor: "rgba(34,211,238,0)" }}
              whileInView={{ backgroundColor: "rgba(34,211,238,1)", borderColor: "rgba(34,211,238,1)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.35, duration: 0.3 }}
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.35, type: "spring", stiffness: 400, damping: 20 }}
              >
                <Check className="size-3.5 text-ink-950" strokeWidth={3} />
              </motion.span>
            </motion.span>
            <span className="text-fg-muted">{t}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-1.5">
        {["W1", "W2"].map((w, i) => (
          <div key={w} className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-fg/[0.06]">
              <motion.div
                className="h-full bg-brand-gradient"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.9, duration: 0.9, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-fg-dim">{w} · demo</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const nodes = [
  { label: "Stripe", x: 18, y: 20 },
  { label: "HubSpot", x: 82, y: 18 },
  { label: "Analytics", x: 90, y: 58 },
  { label: "Slack", x: 72, y: 86 },
  { label: "LLM API", x: 22, y: 82 },
  { label: "Webhooks", x: 8, y: 52 },
];

function IntegrationVisual() {
  return (
    <div className="relative aspect-square w-[82%] max-w-[440px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="int-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#3157FF" />
          </linearGradient>
        </defs>
        {nodes.map((n, i) => (
          <g key={n.label}>
            <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="rgba(148,163,255,0.14)" strokeWidth="0.3" />
            <motion.line
              x1="50"
              y1="50"
              x2={n.x}
              y2={n.y}
              stroke="url(#int-g)"
              strokeWidth="0.6"
              strokeLinecap="round"
              strokeDasharray="3 60"
              animate={{ strokeDashoffset: [63, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear", delay: i * 0.35 }}
            />
          </g>
        ))}
      </svg>
      {nodes.map((n, i) => (
        <motion.div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line-strong bg-ink-900 px-3 py-1.5 text-xs text-fg-muted"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
        >
          {n.label}
        </motion.div>
      ))}
      <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl border border-line-strong bg-ink-900 shadow-[0_0_60px_-10px_rgba(34,211,238,0.5)]">
        <LogoMark className="size-14" glow />
      </div>
    </div>
  );
}

const bars = [38, 52, 46, 64, 58, 72, 66, 80, 74, 86, 78, 92];

function PartnerVisual() {
  return (
    <div className="relative w-[82%] max-w-md rounded-2xl border border-line-strong bg-ink-900 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">Monthly engineering</p>
          <p className="mt-1 text-sm text-fg">Capacity used vs. agreed</p>
        </div>
        <span className="rounded-full bg-cyan/10 px-2.5 py-1 font-mono text-[10px] text-cyan">On track</span>
      </div>
      <div className="mt-6 flex h-36 items-end gap-1.5">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-azure/40 to-cyan"
            initial={{ height: "6%" }}
            whileInView={{ height: `${b}%` }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ opacity: 0.35 + (i / bars.length) * 0.65 }}
          />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 text-center">
        {[
          ["1 day", "Response window"],
          ["Weekly", "Written update"],
          ["Monthly", "Planning call"],
        ].map(([v, l]) => (
          <div key={l}>
            <p className="text-sm font-medium text-fg">{v}</p>
            <p className="mt-0.5 text-[11px] text-fg-dim">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
