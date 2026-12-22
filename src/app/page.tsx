import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Intro } from "@/components/home/Intro";
import { Capabilities } from "@/components/home/Capabilities";
import { StackGrid } from "@/components/home/StackGrid";
import { ServicePanels } from "@/components/home/ServicePanels";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";
import { home } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Capabilities>
        <StackGrid />
      </Capabilities>
      <ServicePanels />
      <ProcessStrip />
      <Statement text={home.closing} />
      <Testimonials />
      <CTA />
    </>
  );
}
