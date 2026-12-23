import { ArrowUpRight, Mail } from "lucide-react";
import { faqs, site } from "@/content/site";
import { Accordion, type QA } from "@/components/ui/Accordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ({ items = faqs }: { items?: readonly QA[] }) {
  return (
    <section className="relative pt-20 sm:pt-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Questions founders <span className="text-fg-dim lg:block">usually ask.</span>
          </h2>
          <a
            href={`mailto:${site.email}`}
            className="group mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-line bg-ink-900 p-4 transition-colors hover:border-line-strong"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-azure/10 text-azure">
              <Mail className="size-[18px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-fg">{site.email}</span>
              <span className="mt-0.5 block text-sm text-fg-muted">We reply {site.responseTime}.</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-fg-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
