import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { ServicePanels } from "@/components/home/ServicePanels";
import { Pricing } from "@/components/home/Pricing";
import { Terms } from "@/components/home/Terms";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";
import { faqs } from "@/content/site";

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

      <ServicePanels />

      <Pricing />

      <Terms />

      <FAQ items={faqs.slice(1, 5)} />
      <CTA />
    </>
  );
}
