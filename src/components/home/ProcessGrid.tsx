import { processStages } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ProcessGrid({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="relative py-20 sm:py-28" aria-label="Delivery process">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Delivery process"
            title={["Eight stages.", { text: "Zero guesswork.", className: accent }]}
            intro="Every stage produces something you can see: a document, a build or a checklist. You always know where things stand."
          />
          {showLink && (
            <Reveal className="shrink-0">
              <Button href="/process" variant="ghost">Full process</Button>
            </Reveal>
          )}
        </div>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processStages.map((s, i) => (
            <li key={s.n} className="h-full">
              <Reveal delay={(i % 4) * 0.06} className="group relative flex h-full flex-col rounded-3xl border border-line bg-ink-900/60 p-6 transition-colors duration-300 hover:border-cyan/30">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full border border-cyan/30 bg-cyan/[0.06] font-mono text-xs text-cyan">{s.n}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.activity}</p>
                <div className="mt-auto pt-6">
                  <p className="border-t border-line pt-4 text-xs text-fg-dim">
                    <span className="font-mono uppercase tracking-[0.16em]">Output · </span>
                    <span className="text-fg-muted">{s.output}</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
