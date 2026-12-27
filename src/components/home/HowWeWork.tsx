"use client";

import { motion, type Variants } from "motion/react";
import {
  Check,
  Circle,
  CircleCheck,
  CircleDashed,
  Eye,
  FlaskConical,
  Globe,
  MessageCircleWarning,
  Rocket,
  ShieldCheck,
  Sprout,
  TriangleAlert,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { weeklyUpdate } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

const tasks: { text: string; status: string; Icon: LucideIcon; cls: string }[] = [
  ...weeklyUpdate.completed.map((text) => ({ text, status: "Completed", Icon: CircleCheck, cls: "text-cyan" })),
  ...weeklyUpdate.inProgress.map((text) => ({ text, status: "In progress", Icon: CircleDashed, cls: "text-azure" })),
  ...weeklyUpdate.next.map((text) => ({ text, status: "Next", Icon: Circle, cls: "text-fg-dim" })),
];

type Stop = { label: string; Icon: LucideIcon; you?: boolean };
const route: { title: string; body: string; stops: Stop[] }[] = [
  {
    title: "Reviewed, tested PRs",
    body: "Protected main branch, code review and incremental commits.",
    stops: [
      { label: "Tests passed", Icon: FlaskConical },
      { label: "Review approved", Icon: Check },
      { label: "Preview deployed", Icon: Globe },
    ],
  },
  {
    title: "Staging before production",
    body: "You see and approve every change before it ships.",
    stops: [
      { label: "On staging", Icon: Eye },
      { label: "You approve", Icon: UserCheck, you: true },
      { label: "In production", Icon: Rocket },
    ],
  },
];

const principles = [
  {
    Icon: ShieldCheck,
    title: "Safety by default",
    body: "Least-privilege access, MFA, backups and a rollback plan for every release.",
  },
  {
    Icon: Sprout,
    title: "Preserve what works",
    body: "We audit before we touch anything, and keep working components wherever practical. No vanity rewrites.",
  },
  {
    Icon: MessageCircleWarning,
    title: "Honest about limits",
    body: "If something is outside our capability or needs a specialist, you'll hear it from us first, not after the deadline.",
  },
];

export function HowWeWork() {
  return (
    <section className="relative pb-20 pt-8 sm:pb-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <Reveal className="flex flex-col">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 text-balance text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
              The difference is how we work, <span className="text-fg-dim">not which framework we use.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-fg-muted">
              Anyone can list modern technologies. What founders actually need is a dependable way of working. Here is ours, in writing.
            </p>
            <div className="mt-8 max-w-md border-l-2 border-cyan pl-5 lg:mt-auto">
              <h3 className="text-lg font-semibold tracking-tight">A written update, every week</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-fg-muted">
                Completed, in progress, next, risks and the decisions we need from you. No chasing, no guessing.
              </p>
            </div>
          </Reveal>
          <WeeklyUpdate />
        </div>

        <ReleaseRoute />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <Icon className="size-5 text-cyan" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-fg-muted">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Laid out like the message a client receives.
function WeeklyUpdate() {
  return (
    <Reveal delay={0.1} className="card-shadow overflow-hidden rounded-3xl border border-line-strong bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4 sm:px-6">
        <p className="text-[15px] font-semibold tracking-tight">{weeklyUpdate.sprint}</p>
        <p className="text-[13px] text-fg-muted">{weeklyUpdate.week}</p>
      </div>
      <ul className="px-5 py-2 sm:px-6">
        {tasks.map(({ text, status, Icon, cls }, i) => (
          <motion.li
            key={text}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.07, ease }}
            className="flex items-center gap-3 py-2 text-sm"
          >
            <Icon className={`size-4 shrink-0 ${cls}`} />
            <span className={`flex-1 ${status === "Next" ? "text-fg-muted" : "text-fg"}`}>{text}</span>
            <span className="shrink-0 text-xs text-fg-muted">{status}</span>
          </motion.li>
        ))}
      </ul>
      <div className="grid border-t border-line sm:grid-cols-2">
        <Note icon={<TriangleAlert className="size-4 text-amber-500" />} label="Risk" text={weeklyUpdate.risk} />
        <Note
          icon={<UserCheck className="size-4 text-cyan" />}
          label="We need you"
          text={weeklyUpdate.decision}
          className="border-t border-line bg-cyan/[0.07] sm:border-l sm:border-t-0"
        />
      </div>
    </Reveal>
  );
}

function Note({ icon, label, text, className = "" }: { icon: React.ReactNode; label: string; text: string; className?: string }) {
  return (
    <div className={`px-5 py-4 sm:px-6 ${className}`}>
      <p className="flex items-center gap-2 text-[13px] font-medium text-fg">
        {icon}
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{text}</p>
    </div>
  );
}

const STEP = 0.28;
const line: Variants = {
  off: { scaleX: 0 },
  on: (half: number) => ({ scaleX: 1, transition: { duration: STEP * 3, delay: 0.2 + half * STEP * 3, ease: "linear" } }),
};
const stop: Variants = {
  off: { opacity: 0.35, scale: 0.88 },
  on: (n: number) => ({ opacity: 1, scale: 1, transition: { duration: 0.45, delay: 0.2 + n * STEP, ease } }),
};

// One path from pull request to production. The two halves join into a single line on large screens.
function ReleaseRoute() {
  return (
    <motion.div
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.4 }}
      className="mt-12 grid gap-y-10 rounded-3xl border border-line bg-ink-900/60 py-7 lg:grid-cols-2"
    >
      {route.map((r, half) => (
        <div key={r.title} className="flex flex-col">
          <div className="mb-7 px-6 sm:px-8">
            <h3 className="text-lg font-semibold tracking-tight">{r.title}</h3>
            <p className="mt-1 text-[15px] text-fg-muted">{r.body}</p>
          </div>
          <ol className="relative mt-auto grid grid-cols-3">
            <li aria-hidden className={`absolute top-[23px] h-0.5 bg-line-strong ${half === 0 ? "left-[16.67%] right-0" : "left-0 right-[16.67%]"}`}>
              <motion.span
                variants={line}
                custom={half}
                className={`absolute inset-0 origin-left bg-linear-to-r ${half === 0 ? "from-cyan to-azure" : "from-azure to-indigo"}`}
              />
            </li>
            {r.stops.map(({ label, Icon, you }, i) => (
              <li key={label} className="relative flex flex-col items-center gap-3 px-1 text-center">
                {/* Only the icon fades in, so the label is readable from the start */}
                <motion.span
                  variants={stop}
                  custom={half * 3 + i}
                  className={`grid size-12 place-items-center rounded-full border ${
                    you ? "border-transparent bg-brand-gradient text-white shadow-[0_0_28px_-4px_var(--azure)]" : "border-line-strong bg-ink-950 text-cyan"
                  }`}
                >
                  <Icon className="size-5" />
                </motion.span>
                <span className={`text-[13px] leading-snug ${you ? "font-medium text-fg" : "text-fg-muted"}`}>{label}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </motion.div>
  );
}
