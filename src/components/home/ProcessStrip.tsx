import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { steps } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Segments } from "@/components/ui/PageHero";

export function ProcessStrip() {
  return (
    <section className="relative py-28 sm:py-40">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <BlurIn>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              <Segments segments={["Simple process.", { text: "No surprises.", className: "text-fg-dim" }]} />
            </h2>
          </BlurIn>
          <BlurIn delay={0.1}>
            <Link href="/process" className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted hover:text-fg">
              How we deliver
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </BlurIn>
        </div>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <BlurIn delay={i * 0.08} className="border-t border-line-strong pt-6">
                <span className="font-mono text-sm text-cyan">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-fg-muted">{s.body}</p>
              </BlurIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
