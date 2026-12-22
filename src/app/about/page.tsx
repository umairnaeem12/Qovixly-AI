import type { Metadata } from "next";
import { Clock, Globe2, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LogoMark } from "@/components/brand/LogoMark";
import { CTA } from "@/components/home/CTA";
import { founder, notList, site, team } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Qovixly AI is a founder-led SaaS product engineering partner based in Pakistan, working with early-stage B2B SaaS teams worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={["Founder-led.", { text: "Focused on SaaS.", className: accent }, "Honest by default."]}
        intro="SaaS founders don't need another agency that does everything. They need a dependable engineering partner who understands the product, communicates clearly and ships what was agreed."
      />

      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative overflow-hidden rounded-[28px] border border-line bg-ink-900/60 p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgba(43,140,255,0.18),transparent)]" />
            <div className="relative grid size-20 place-items-center rounded-3xl border border-line-strong bg-ink-950">
              <LogoMark className="size-12" />
            </div>
            <p className="relative mt-8 text-2xl font-semibold tracking-tight">{founder.name}</p>
            <p className="text-fg-muted">{founder.role}</p>
            <p className="relative mt-6 leading-relaxed text-fg-muted">{founder.bio}</p>
            <div className="relative mt-8 flex flex-wrap gap-2">
              {founder.skills.map((s) => (
                <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-fg-muted">{s}</span>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.08} className="rounded-[28px] border border-line bg-ink-900/60 p-8 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Who we work with</p>
              <p className="mt-4 text-xl leading-relaxed tracking-tight text-fg">
                Founder-led B2B SaaS companies with a <span className="text-cyan">live product</span>, early customers, and a
                clear engineering bottleneck: a backlog, an integration, bugs, or simply not enough developers.
              </p>
            </Reveal>
            <Reveal delay={0.14} className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: MapPin, label: "Based in", value: site.location },
                { icon: Clock, label: "Time zone", value: "PKT (UTC+5)" },
                { icon: Globe2, label: "Overlap", value: "EU hours · US mornings" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-3xl border border-line bg-ink-900/60 p-6">
                  <Icon className="size-5 text-cyan" />
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">{label}</p>
                  <p className="mt-1 text-sm text-fg">{value}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we grow"
            title={["A team built from", { text: "real demand.", className: accent }]}
            intro="We grow the team only when contracted work supports it. You always know who is working on your product."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {team.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08} className="rounded-3xl border border-line bg-ink-900/60 p-7">
                <span className="rounded-full bg-cyan/10 px-3 py-1 font-mono text-[11px] text-cyan">{t.stage}</span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{t.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Boundaries" title={["What we", { text: "won't", className: accent }, "pretend to be."]} />
          <Reveal>
            <ul className="divide-y divide-line border-y border-line">
              {notList.map((n) => (
                <li key={n} className="flex gap-4 py-5 text-fg-muted">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-cyan" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
