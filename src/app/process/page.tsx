import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { ProcessGrid } from "@/components/home/ProcessGrid";
import { HowWeWork } from "@/components/home/HowWeWork";
import { Toolset } from "@/components/home/Toolset";
import { CTA } from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Process",
  description: "How Qovixly AI delivers: discovery, written scope, reviewed pull requests, staging demos, documented handover and weekly written updates.",
};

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

      <Toolset />

      <CTA />
    </>
  );
}
