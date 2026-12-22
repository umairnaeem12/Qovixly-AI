import { CheckCircle2, GitMerge, Rocket, MessageSquareText, Sparkles } from "lucide-react";
import { weeklyUpdate } from "@/content/site";

export function Tile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`card-shadow relative overflow-hidden rounded-3xl border border-line bg-ink-900 p-5 ${className}`}>
      {children}
    </div>
  );
}

const code: [string, string][][] = [
  [["text-indigo", "export async function "], ["text-cyan", "handleInvoice"], ["text-fg-muted", "(event) {"]],
  [["text-fg-dim", "  // idempotent: Stripe retries webhooks"]],
  [["text-indigo", "  if "], ["text-fg-muted", "(await seen(event.id)) "], ["text-indigo", "return"], ["text-fg-muted", ";"]],
  [["text-indigo", "  const "], ["text-fg", "usage "], ["text-fg-muted", "= "], ["text-indigo", "await "], ["text-cyan", "meter"], ["text-fg-muted", "(event.customer);"]],
  [["text-indigo", "  await "], ["text-cyan", "billing.record"], ["text-fg-muted", "(usage);"]],
  [["text-fg-muted", "}"]],
];

export function CodeMock() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-fg/10" />
          <span className="size-2.5 rounded-full bg-fg/10" />
          <span className="size-2.5 rounded-full bg-fg/10" />
        </div>
        <span className="font-mono text-[10px] text-fg-dim">webhooks/invoice.ts</span>
      </div>
      <pre className="mt-4 overflow-hidden font-mono text-[11.5px] leading-[1.75]">
        {code.map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-4 select-none text-right text-fg-dim/60">{i + 1}</span>
            <span className="whitespace-pre">
              {line.map(([cls, t], j) => (
                <span key={j} className={cls}>{t}</span>
              ))}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
}

export function PullRequestMock() {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium leading-snug">Usage-based pricing webhook</p>
          <p className="mt-1 font-mono text-[11px] text-fg-dim">#214 · feature/metered-billing</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-md bg-indigo/15 px-2 py-1 text-[11px] font-medium text-indigo">
          <GitMerge className="size-3" /> Merged
        </span>
      </div>
      <ul className="mt-4 space-y-2 text-[13px] text-fg-muted">
        {["14 tests passed", "Review approved", "Preview deployed"].map((c) => (
          <li key={c} className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-cyan" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WeeklyMock() {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-medium">
        <MessageSquareText className="size-4 text-cyan" />
        Weekly update · {weeklyUpdate.week}
      </div>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">Completed</p>
      <ul className="mt-2 space-y-1.5 text-[13px] text-fg-muted">
        {weeklyUpdate.completed.map((c) => (
          <li key={c} className="flex gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" />
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl bg-fg/[0.05] p-3 text-[12px]">
        <span className="text-fg-dim">Decision needed · </span>
        <span className="text-fg">{weeklyUpdate.decision}</span>
      </div>
    </div>
  );
}

export function DeployMock() {
  const steps = ["Backup taken", "Migrations run", "Deployed", "Smoke tests"];
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Rocket className="size-4 text-cyan" />
          Release v2.4.0
        </div>
        <span className="rounded-md bg-cyan/10 px-2 py-1 font-mono text-[10px] text-cyan">production</span>
      </div>
      <ol className="mt-4 space-y-2.5">
        {steps.map((s) => (
          <li key={s} className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-fg-muted">
              <CheckCircle2 className="size-4 text-cyan" />
              {s}
            </span>
            <span className="h-px flex-1 translate-y-px bg-line mx-3" />
            <span className="font-mono text-[11px] text-fg-dim">ok</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[12px] text-fg-dim">Rollback plan ready · release notes sent</p>
    </div>
  );
}

export function AiMock() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Sparkles className="size-4 text-cyan" />
          Suggested reply
        </div>
        <span className="rounded-md bg-cyan/10 px-2 py-1 font-mono text-[10px] text-cyan">draft</span>
      </div>
      <p className="mt-4 rounded-xl bg-fg/[0.05] p-3 text-[12.5px] leading-relaxed text-fg-muted">
        You can export any report as CSV from <span className="text-fg">Settings → Exports</span>. Scheduled exports
        are included on the Pro plan.
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-fg-dim">
        <span className="rounded-md border border-line px-2 py-0.5">docs/exports.md</span>
        <span className="rounded-md border border-line px-2 py-0.5">pricing.md</span>
      </div>
      <div className="mt-4 flex items-center justify-between text-[12px]">
        <span className="text-fg-dim">Waiting for agent approval</span>
        <span className="flex gap-1.5">
          <span className="rounded-md bg-fg/[0.07] px-2.5 py-1 text-fg-muted">Edit</span>
          <span className="rounded-md bg-brand-gradient px-2.5 py-1 font-medium text-white">Approve</span>
        </span>
      </div>
    </div>
  );
}
