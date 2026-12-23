import { aiShowcase, stackGroups } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { TechIcon, brandColor } from "@/components/ui/TechIcon";
import { AgentSystem } from "./AgentSystem";

// A wide multi-agent AI panel, with the rest of the stack in one strip below it.
export function StackGrid() {
  return (
    <div className="mt-24 sm:mt-32">
      <BlurIn className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          The stack we ship with.
          <br />
          <span className="text-fg-dim">AI built in, not bolted on.</span>
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-fg-muted">
          Modern, proven tools. We work inside your existing stack and recommend changes only when they pay off.
        </p>
      </BlurIn>

      <BlurIn className="mt-10">
        <article className="relative overflow-hidden rounded-3xl border border-cyan/25 bg-ink-900 p-6 sm:p-8">
          <span className="absolute inset-x-0 top-0 h-px bg-brand-gradient" />
          <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgba(43,140,255,0.18),transparent)]" />
          <div className="relative grid items-center gap-8 xl:grid-cols-[5fr_8fr] xl:gap-12">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan">
                <span className="size-1.5 animate-pulse-node rounded-full bg-cyan" />
                AI & LLMs
              </p>
              <h4 className="mt-4 max-w-md text-balance text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-tight tracking-[-0.03em]">
                {aiShowcase.title}
              </h4>
              <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-fg-muted">{aiShowcase.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {aiShowcase.tools.map((t) => (
                  <li
                    key={t.label}
                    className="flex items-center gap-2 rounded-lg border border-line bg-fg/[0.03] px-2.5 py-1.5 text-[12.5px] text-fg-muted"
                  >
                    <ToolIcon name={t.icon} fallback="text-cyan" className="size-3.5" />
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
            <AgentSystem />
          </div>
        </article>
      </BlurIn>

      {/* The 1px gaps show the line colour through as dividers */}
      <BlurIn delay={0.08} className="mt-4 overflow-hidden rounded-3xl border border-line bg-line">
        <div className="grid gap-px sm:grid-cols-2 xl:grid-cols-4">
          {stackGroups.map((g) => (
            <article key={g.name} className="flex flex-col bg-ink-900 p-6">
              <h4 className="text-[15px] font-semibold tracking-tight">{g.name}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{g.text}</p>
              <ul className="mt-auto grid grid-cols-2 gap-x-2 gap-y-3 pt-5">
                {g.items.map((it) => (
                  <li key={it.label} className="flex items-center gap-2.5 whitespace-nowrap text-[12.5px] text-fg">
                    <ToolIcon name={it.icon} fallback="text-fg" className="size-[18px] shrink-0" />
                    {it.label}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </BlurIn>
    </div>
  );
}

function ToolIcon({ name, fallback, className }: { name: string; fallback: string; className: string }) {
  const color = brandColor(name);
  return (
    <span style={color ? { color } : undefined} className={color ? "" : fallback}>
      <TechIcon name={name} className={className} />
    </span>
  );
}
