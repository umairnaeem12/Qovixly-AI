import { Check, CircleCheck, CornerDownRight, FileText, Loader2, Sparkles } from "lucide-react";
import { TechIcon } from "@/components/ui/TechIcon";

// Illustrative product UI for the capability hover previews. Figures are sample data, not client results.

export function PreviewFrame({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-fg/15" />
            <span className="size-2 rounded-full bg-fg/15" />
            <span className="size-2 rounded-full bg-fg/15" />
          </span>
          <span className="text-[12.5px] font-medium text-fg">{title}</span>
        </div>
        <span className="rounded-md bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan">{tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">{children}</div>
    </div>
  );
}

const bars = [38, 52, 44, 61, 57, 70, 66, 78, 74, 86, 82, 95];

export function ProductPreview() {
  const kpis = [
    { k: "MRR", v: "$48.2k", d: "+12.4%" },
    { k: "Active accounts", v: "1,284", d: "+86" },
    { k: "Churn", v: "1.9%", d: "-0.4%" },
  ];
  return (
    <PreviewFrame title="Revenue dashboard" tag="new module">
      <div className="grid grid-cols-3 gap-2">
        {kpis.map((x) => (
          <div key={x.k} className="rounded-lg border border-line bg-fg/[0.03] p-2.5">
            <p className="text-[10px] text-fg-dim">{x.k}</p>
            <p className="mt-1 text-[15px] font-semibold tracking-tight text-fg">{x.v}</p>
            <p className="mt-0.5 font-mono text-[10px] text-cyan">{x.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line bg-fg/[0.03] p-3">
        <div className="flex items-center justify-between text-[10px] text-fg-dim">
          <span>Monthly recurring revenue</span>
          <span className="font-mono">12 mo</span>
        </div>
        <div className="mt-3 flex h-[86px] items-end gap-1.5">
          {bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-brand-gradient" : "bg-azure/35"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}

export function IntegrationsPreview() {
  const apps = [
    { icon: "stripe", name: "Stripe", note: "Billing · synced 2m ago", ok: true },
    { icon: "hubspot", name: "HubSpot", note: "CRM · synced 5m ago", ok: true },
    { icon: "zapier", name: "Zapier", note: "Workflows · connecting", ok: false },
  ];
  const events = [
    ["200", "invoice.paid", "84ms"],
    ["200", "customer.updated", "61ms"],
  ];
  return (
    <PreviewFrame title="Integrations" tag="3 connected">
      <ul className="space-y-1.5">
        {apps.map((a) => (
          <li key={a.name} className="flex items-center justify-between rounded-lg border border-line bg-fg/[0.03] px-3 py-1.5">
            <span className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-md bg-fg/[0.06] text-fg">
                <TechIcon name={a.icon} className="size-3.5" />
              </span>
              <span>
                <span className="block text-[12px] font-medium text-fg">{a.name}</span>
                <span className="block text-[10px] text-fg-dim">{a.note}</span>
              </span>
            </span>
            {a.ok ? (
              <span className="flex items-center gap-1 text-[10.5px] text-cyan">
                <CircleCheck className="size-3.5" /> Live
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10.5px] text-fg-dim">
                <Loader2 className="size-3.5 animate-spin" /> Setup
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-3 rounded-lg bg-ink-950/60 p-2.5 font-mono text-[10.5px] ring-1 ring-inset ring-line">
        <p className="text-fg-dim">webhook events</p>
        {events.map(([code, ev, ms]) => (
          <p key={ev} className="mt-1 flex justify-between">
            <span>
              <span className="text-cyan">{code}</span> <span className="text-fg-muted">{ev}</span>
            </span>
            <span className="text-fg-dim">{ms}</span>
          </p>
        ))}
      </div>
    </PreviewFrame>
  );
}

export function AiPreview() {
  return (
    <PreviewFrame title="Support copilot" tag="RAG · agent">
      <div className="flex justify-end">
        <p className="max-w-[78%] rounded-xl rounded-br-sm bg-fg/[0.07] px-3 py-2 text-[12px] text-fg">
          Can I export my reports to CSV?
        </p>
      </div>
      <div className="mt-2.5 rounded-xl rounded-bl-sm border border-cyan/25 bg-cyan/[0.05] p-3">
        <p className="flex items-center gap-1.5 text-[10.5px] font-medium text-cyan">
          <Sparkles className="size-3" /> Suggested reply
        </p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-fg-muted">
          Yes. Go to <span className="text-fg">Settings → Exports</span> and pick CSV. Scheduled exports are included on
          the Pro plan.
        </p>
        <div className="mt-2 flex gap-1.5">
          {["exports.md", "pricing.md"].map((d) => (
            <span key={d} className="flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-fg-dim">
              <FileText className="size-2.5" /> {d}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 font-mono text-[9.5px] text-fg-dim">
        {["search_docs", "draft_reply", "policy_check"].map((step, i) => (
          <span key={step} className="flex items-center gap-1">
            {i > 0 && <span className="text-fg-dim/60">→</span>}
            <span className="flex items-center gap-1 rounded-md bg-fg/[0.05] px-1.5 py-0.5">
              <Check className="size-2.5 text-cyan" />
              {step}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between pt-3 text-[10.5px]">
        <span className="flex items-center gap-3 font-mono text-fg-dim">
          <span>grounded ✓</span>
          <span>$0.002</span>
          <span>1.2s</span>
        </span>
        <span className="flex items-center gap-1 rounded-md bg-brand-gradient px-2.5 py-1 font-medium text-white">
          <CornerDownRight className="size-3" /> Approve
        </span>
      </div>
    </PreviewFrame>
  );
}

const spark = "M0 22 L14 20 L28 21 L42 16 L56 18 L70 12 L84 14 L98 9 L112 11 L126 6 L140 8 L154 4 L168 5";

export function ReliabilityPreview() {
  const stats = [
    { k: "Uptime", v: "99.98%" },
    { k: "p95 latency", v: "182ms" },
    { k: "Error rate", v: "0.02%" },
  ];
  const pipeline = ["Build", "Tests", "Staging", "Production"];
  return (
    <PreviewFrame title="Release v2.4.0" tag="monitoring">
      <div className="grid grid-cols-3 gap-2">
        {stats.map((x) => (
          <div key={x.k} className="rounded-lg border border-line bg-fg/[0.03] p-2.5">
            <p className="text-[10px] text-fg-dim">{x.k}</p>
            <p className="mt-1 text-[15px] font-semibold tracking-tight text-fg">{x.v}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line bg-fg/[0.03] p-3">
        <p className="text-[10px] text-fg-dim">Response time · 24h</p>
        <svg viewBox="0 0 168 26" className="mt-2 h-[68px] w-full" preserveAspectRatio="none" aria-hidden>
          <path d={`${spark} L168 26 L0 26 Z`} className="fill-cyan/10" />
          <path d={spark} className="stroke-cyan" fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <ol className="mt-auto flex items-center gap-1.5 pt-3">
        {pipeline.map((p, i) => (
          <li key={p} className="flex flex-1 items-center gap-1.5">
            <span
              className={`flex flex-1 items-center justify-center gap-1 rounded-md px-1.5 py-1 text-[10px] ${
                i < pipeline.length - 1 ? "bg-fg/[0.05] text-fg-muted" : "bg-cyan/12 text-cyan"
              }`}
            >
              {i < pipeline.length - 1 ? <Check className="size-3" /> : <span className="size-1.5 animate-pulse-node rounded-full bg-cyan" />}
              {p}
            </span>
          </li>
        ))}
      </ol>
    </PreviewFrame>
  );
}
