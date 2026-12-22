import Link from "next/link";
import { ArrowRight, Code2, FileCheck2, Layers, MessagesSquare } from "lucide-react";
import { home } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScrollText } from "@/components/ui/ScrollText";
import { StudioCard } from "./StudioCard";

const factIcons = { engineer: Code2, saas: Layers, scope: FileCheck2, updates: MessagesSquare };

export function Intro() {
  return (
    <section id="intro" className="relative scroll-mt-0 py-20 sm:py-36">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32 lg:max-w-xs">
            <BlurIn>
              <Eyebrow>Who we are</Eyebrow>
            </BlurIn>
            <BlurIn delay={0.1} className="mt-10 hidden lg:block">
              <StudioCard />
            </BlurIn>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ScrollText
            text={home.intro.statement}
            className="text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.032em]"
          />

          <BlurIn delay={0.1} className="mt-16 sm:mt-20">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {home.intro.facts.map((f, i) => {
                const Icon = factIcons[f.icon];
                return (
                  <div key={f.title} className="group bg-ink-950 p-6 transition-colors duration-300 hover:bg-ink-900 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-inset ring-cyan/20">
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>
                    </div>
                    <dt className="mt-6 text-lg font-semibold tracking-tight">{f.title}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-fg-muted">{f.text}</dd>
                  </div>
                );
              })}
            </dl>
          </BlurIn>

          <BlurIn delay={0.15} className="mt-8">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              More about Qovixly
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </BlurIn>

          <BlurIn className="mt-12 lg:hidden">
            <StudioCard />
          </BlurIn>
        </div>
      </div>
    </section>
  );
}
