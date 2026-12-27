import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/home/CTA";
import { engagements } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Example engagements showing how Qovixly AI scopes and delivers sprints, integrations and AI features for B2B SaaS.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={["What an engagement", { text: "looks like.", className: accent }]}
        intro="We only publish client work we're authorised to share. Until those case studies are live, here are example engagements that show exactly how we scope, deliver and hand over."
      />

      <section className="pb-20">
        <div className="container-page space-y-6">
          {engagements.map((e, i) => (
            <Reveal key={e.title}>
              <article className="grid gap-10 rounded-[28px] border border-line bg-ink-900/60 p-7 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-cyan/10 px-3 py-1 font-mono text-[11px] text-cyan ring-1 ring-inset ring-cyan/20">{e.kind}</span>
                    <span className="rounded-full px-3 py-1 font-mono text-[11px] text-fg-dim ring-1 ring-inset ring-line-strong">Example engagement</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">{e.title}</h2>
                  <p className="mt-4 text-sm text-fg-dim">{e.context}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-fg-muted">{t}</span>
                    ))}
                  </div>
                  <span aria-hidden data-n={`0${i + 1}`} className="mt-8 hidden font-brand text-7xl text-fg/[0.05] before:content-[attr(data-n)] lg:block" />
                </div>
                <dl className="space-y-7">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Problem</dt>
                    <dd className="mt-2 leading-relaxed text-fg-muted">{e.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Approach</dt>
                    <dd className="mt-3">
                      <ul className="space-y-2.5">
                        {e.approach.map((a) => (
                          <li key={a} className="flex gap-3 text-fg-muted">
                            <Check className="mt-1 size-4 shrink-0 text-cyan" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-line bg-ink-950/50 p-5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Delivered</dt>
                    <dd className="mt-2 text-fg">{e.delivered}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <p className="pt-4 text-center text-sm text-fg-dim">
              Example engagements are illustrative scenarios, not client case studies. Real case studies are published only with client permission.
            </p>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
