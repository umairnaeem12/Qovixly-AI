"use client";

import { motion } from "motion/react";
import { CheckCircle2, FileText, GitMerge, KeyRound, Lock, ShieldCheck, Undo2, Eye } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accent } from "@/components/ui/accent";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { weeklyUpdate } from "@/content/site";

export function HowWeWork() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="How we work"
          title={["The difference is", { text: "how", className: accent }, "we work, not which framework we use."]}
          intro="Anyone can list modern technologies. What founders actually need is a dependable way of working. Here is ours, in writing."
        />

        <div className="mt-14 grid auto-rows-[minmax(0,auto)] gap-4 lg:grid-cols-6">
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col p-7 sm:p-9">
                <CardHead icon={<FileText className="size-4" />} title="A written update, every week" body="Completed, in progress, next, risks and the decisions we need from you. No chasing, no guessing." />
                <div className="mt-8 grid flex-1 content-between gap-6 rounded-2xl border border-line bg-ink-950/60 p-5 sm:grid-cols-3 sm:p-6">
                  <UpdateCol label="Completed" color="bg-cyan" items={weeklyUpdate.completed} />
                  <UpdateCol label="In progress" color="bg-azure" items={weeklyUpdate.inProgress} />
                  <UpdateCol label="Next" color="bg-indigo" items={weeklyUpdate.next} />
                  <div className="grid gap-3 sm:col-span-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-line bg-fg/[0.02] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">Risk</p>
                      <p className="mt-1.5 text-sm text-fg-muted">{weeklyUpdate.risk}</p>
                    </div>
                    <div className="rounded-xl border border-cyan/20 bg-cyan/[0.05] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan/80">Client action · due Thu</p>
                      <p className="mt-1.5 text-sm text-fg">{weeklyUpdate.decision}</p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-2">
            <SpotlightCard className="h-full">
              <div className="p-7">
                <CardHead icon={<GitMerge className="size-4" />} title="Reviewed, tested PRs" body="Protected main branch, code review and incremental commits." />
                <div className="mt-6 space-y-2 rounded-2xl border border-line bg-ink-950/60 p-4 text-[13px]">
                  {["Tests passed", "Review approved", "Preview deployed"].map((c, i) => (
                    <motion.div
                      key={c}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.25 }}
                      className="flex items-center gap-2.5 text-fg-muted"
                    >
                      <CheckCircle2 className="size-4 text-cyan" />
                      {c}
                    </motion.div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-2">
            <SpotlightCard className="h-full">
              <div className="p-7">
                <CardHead icon={<Eye className="size-4" />} title="Staging before production" body="You see and approve every change before it ships." />
                <div className="mt-6 flex items-center gap-2 font-mono text-[11px]">
                  <Stage label="staging" active />
                  <motion.span
                    className="h-px flex-1 bg-brand-gradient"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    style={{ transformOrigin: "left" }}
                  />
                  <span className="rounded-full border border-line px-2 py-1 text-fg-dim">you approve</span>
                  <span className="h-px flex-1 bg-line-strong" />
                  <Stage label="prod" />
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-2">
            <SpotlightCard className="h-full">
              <div className="p-7">
                <CardHead icon={<ShieldCheck className="size-4" />} title="Safety by default" body="Least-privilege access, MFA, backups and a rollback plan for every release." />
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    [<Lock key="l" className="size-3" />, "Least privilege"],
                    [<KeyRound key="k" className="size-3" />, "MFA + vault"],
                    [<Undo2 key="u" className="size-3" />, "Rollback plan"],
                  ].map(([icon, label]) => (
                    <span key={label as string} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted">
                      {icon}
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <SpotlightCard className="h-full">
              <div className="p-7">
                <CardHead title="Preserve what works" body="We audit before we touch anything, and keep working components wherever practical. No vanity rewrites." />
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <SpotlightCard className="h-full">
              <div className="p-7">
                <CardHead title="Honest about limits" body="If something is outside our capability or needs a specialist, you'll hear it from us first, not after the deadline." />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CardHead({ icon, title, body }: { icon?: React.ReactNode; title: string; body: string }) {
  return (
    <div>
      {icon && <span className="grid size-9 place-items-center rounded-xl border border-line-strong bg-fg/[0.03] text-cyan">{icon}</span>}
      <h3 className={`${icon ? "mt-5" : ""} text-xl font-medium tracking-tight`}>{title}</h3>
      <p className="mt-2 leading-relaxed text-fg-muted">{body}</p>
    </div>
  );
}

function UpdateCol({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">{label}</p>
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <motion.li
            key={it}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12 }}
            className="flex gap-2.5 text-sm text-fg-muted"
          >
            <span className={`mt-2 size-1.5 shrink-0 rounded-full ${color}`} />
            {it}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Stage({ label, active }: { label: string; active?: boolean }) {
  return (
    <span className={`rounded-full px-2.5 py-1 ${active ? "bg-cyan/10 text-cyan ring-1 ring-inset ring-cyan/30" : "text-fg-muted ring-1 ring-inset ring-line-strong"}`}>
      {label}
    </span>
  );
}
