import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessGrid } from "@/components/home/ProcessGrid";
import { HowWeWork } from "@/components/home/HowWeWork";
import { CTA } from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Process",
  description: "How Qovixly AI delivers: discovery, written scope, reviewed pull requests, staging demos, documented handover and weekly written updates.",
};

const tools = [
  { area: "Project management", value: "Linear, ClickUp or Trello. One shared board." },
  { area: "Communication", value: "Email plus Slack or Teams; scheduled calls for decisions." },
  { area: "Code", value: "GitHub with a protected main branch and pull-request reviews." },
  { area: "Design & requirements", value: "Figma and a shared document space." },
  { area: "QA", value: "Browser testing, Postman, automated tests where they pay off, and a release checklist." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title={["A delivery process you can", { text: "actually see.", className: accent }]}
        intro="Small deliverables, clear acceptance criteria, demos on staging and a written update every week. Here is exactly what happens from the first call to ongoing support."
      />

      <ProcessGrid showLink={false} />

      <HowWeWork />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Toolset"
            title={["Tools that fit", { text: "your team.", className: accent }]}
            intro="We adapt to how you already work. If you don't have a setup yet, this is our default."
          />
          <Reveal>
            <dl className="divide-y divide-line border-y border-line">
              {tools.map((t) => (
                <div key={t.area} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr]">
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-fg-dim sm:pt-0.5">{t.area}</dt>
                  <dd className="text-fg-muted">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
