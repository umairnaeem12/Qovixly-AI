import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { BlurIn } from "@/components/ui/BlurIn";
import { ServicePanels } from "@/components/home/ServicePanels";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";
import { faqs, terms } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Technical audits, Product Improvement Sprints, feature & integration development, and ongoing engineering for B2B SaaS.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={["Four services.", { text: "One focus: your SaaS product.", className: accent }]}
        intro="Start small with an audit or a sprint, then scale up when it makes sense. Every engagement has a written scope and a clear price."
      />

      <ServicePanels detailed />

      <section className="pt-24 sm:pt-32">
        <div className="container-page grid gap-10 sm:grid-cols-3">
          {terms.map((t, i) => (
            <BlurIn key={t.label} delay={i * 0.08} className="border-t border-line-strong pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">{t.label}</p>
              <p className="mt-3 leading-relaxed text-fg-muted">{t.value}</p>
            </BlurIn>
          ))}
        </div>
      </section>

      <FAQ items={faqs.slice(1, 5)} />
      <CTA />
    </>
  );
}
