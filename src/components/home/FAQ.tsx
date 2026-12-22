import { faqs, site } from "@/content/site";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ({ items = faqs }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="FAQ" title={["Questions founders", { text: "usually ask.", className: accent }]} />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-fg-muted">
              Something else on your mind? Email{" "}
              <a href={`mailto:${site.email}`} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-cyan">
                {site.email}
              </a>
              . We reply {site.responseTime}.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
