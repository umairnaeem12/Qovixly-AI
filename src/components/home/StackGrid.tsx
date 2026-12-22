import { aiShowcase, stackGroups } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { TechIcon, brandColor } from "@/components/ui/TechIcon";
import { AgentSystem } from "./AgentSystem";

// Bento: a multi-agent AI showcase beside tiles for the rest of the stack.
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

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <BlurIn className="lg:col-span-8 lg:row-span-2">
          <article className="relative h-full overflow-hidden rounded-3xl border border-cyan/25 bg-ink-900 p-6 sm:p-8">
            <span className="absolute inset-x-0 top-0 h-px bg-brand-gradient" />
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgba(43,140,255,0.18),transparent)]" />
            <div className="relative">
              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan">
                <span className="size-1.5 animate-pulse-node rounded-full bg-cyan" />
                AI & LLMs
              </p>
              <h4 className="mt-4 max-w-md text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-tight tracking-[-0.03em]">
                {aiShowcase.title}
              </h4>
              <p className="mt-2 max-w-lg text-[14.5px] leading-relaxed text-fg-muted">{aiShowcase.text}</p>

              <AgentSystem />

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                {aiShowcase.tools.map((t) => {
                  const color = brandColor(t.icon);
                  return (
                    <li
                      key={t.label}
                      className="flex items-center gap-2 rounded-lg border border-line bg-fg/[0.03] px-2.5 py-1.5 text-[12.5px] text-fg-muted"
                    >
                      <span style={color ? { color } : undefined} className={color ? "" : "text-cyan"}>
                        <TechIcon name={t.icon} className="size-3.5" />
                      </span>
                      {t.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </BlurIn>

        {stackGroups.map((g, i) => (
          <BlurIn key={g.name} delay={0.05 * (i + 1)} className={i < 2 ? "lg:col-span-4" : "lg:col-span-6"}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-ink-900/60 p-6 sm:p-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-fg-dim">{g.name}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">{g.text}</p>
              <ul className={`mt-auto grid grid-cols-4 gap-2.5 pt-6 ${i < 2 ? "lg:grid-cols-2" : ""}`}>
                {g.items.map((it) => {
                  const color = brandColor(it.icon);
                  return (
                    <li
                      key={it.label}
                      className="group flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-fg/[0.03] px-1 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-fg/[0.06]"
                    >
                      <span
                        style={color ? { color } : undefined}
                        className={`transition-transform duration-300 group-hover:scale-110 ${color ? "" : "text-fg"}`}
                      >
                        <TechIcon name={it.icon} className="size-7" />
                      </span>
                      <span className="text-center text-[11.5px] leading-tight text-fg-muted">{it.label}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          </BlurIn>
        ))}
      </div>
    </div>
  );
}
