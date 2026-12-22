import { testimonials } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";

// Renders nothing until genuine, permitted testimonials are added in content/site.ts.
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Client words" title={["In their", { text: "own words.", className: accent }]} />
        <div className="mt-16 columns-1 gap-4 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid">
              <figure className="rounded-3xl border border-line bg-ink-900/60 p-8">
                <blockquote className="text-lg leading-relaxed text-fg">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium text-fg">{t.name}</span>
                  <span className="text-fg-dim"> · {t.role}, {t.company}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
