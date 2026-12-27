import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { accent } from "@/components/ui/accent";
import { founder } from "@/content/site";
import photo from "@/content/founder.jpg";

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_1fr] lg:gap-16">
        <Reveal className="w-full max-w-lg overflow-hidden rounded-[28px] border border-line bg-ink-900/60 max-lg:mx-auto">
          <Image
            src={photo}
            alt={`Portrait of ${founder.name}, ${founder.role} of Qovixly AI`}
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, (min-width: 512px) 512px, 100vw"
            className="aspect-square w-full object-cover"
          />
          <div className="border-t border-line px-6 py-5 sm:px-8">
            <p className="font-display text-xl font-semibold tracking-tight">{founder.name}</p>
            <p className="mt-1 text-sm text-cyan">{founder.role}</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="Meet the founder" title={["Technical founder.", { text: "Hands-on with AI.", className: accent }]} />
          <Reveal delay={0.08}>
            <div className="mt-6 max-w-xl space-y-4 text-pretty leading-relaxed text-fg-muted sm:text-lg sm:leading-relaxed">
              {founder.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {founder.focus.map((f) => (
                <div key={f.title} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-medium tracking-tight">{f.title}</dt>
                  <dd className="text-fg-muted">{f.text}</dd>
                </div>
              ))}
            </dl>

            <ul aria-label="Skills" className="mt-6 flex flex-wrap gap-2">
              {founder.skills.map((s) => (
                <li key={s.label} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-fg-muted">
                  <TechIcon name={s.icon} className="size-3.5" />
                  {s.label}
                </li>
              ))}
            </ul>

            <Button href="/contact" className="mt-8">
              Start a conversation
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
