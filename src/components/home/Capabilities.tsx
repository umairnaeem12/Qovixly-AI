import { home } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { AiPreview, IntegrationsPreview, ProductPreview, ReliabilityPreview } from "./CapabilityPreviews";

const previews = {
  product: ProductPreview,
  integrations: IntegrationsPreview,
  ai: AiPreview,
  reliability: ReliabilityPreview,
};

// Four cards, each pairing a capability with an example screen.
export function Capabilities({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative pb-20 pt-8 sm:py-36">
      <div className="container-page">
        <BlurIn className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              What we build.
              <br />
              <span className="text-fg-dim">Inside the product you already have.</span>
            </h2>
          </div>
          <p className="text-sm text-fg-muted">Example screens with sample data.</p>
        </BlurIn>

        <ul className="mt-10 grid gap-4 lg:grid-cols-2">
          {home.capabilities.map((c, i) => {
            const Preview = previews[c.preview];
            return (
              <li key={c.name} className="min-w-0">
                <Reveal
                  delay={(i % 2) * 0.08}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-900 card-shadow transition-colors duration-300 hover:border-line-strong"
                >
                  <div className="flex-1 p-6 sm:p-8">
                    <h3 className="text-[clamp(1.4rem,2vw,1.75rem)] font-semibold leading-tight tracking-[-0.03em]">{c.name}</h3>
                    <p className="mt-2.5 max-w-md leading-relaxed text-fg-muted">{c.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <li key={t} className="whitespace-nowrap rounded-lg bg-fg/[0.05] px-2.5 py-1 text-[13px] text-fg-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    aria-hidden
                    className="bg-[radial-gradient(80%_90%_at_50%_100%,rgba(43,140,255,0.16),transparent)] px-4 pb-4 sm:px-8 sm:pb-8"
                  >
                    <div className="grid min-h-[322px] overflow-hidden rounded-2xl border border-line-strong bg-ink-950 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 motion-reduce:transition-none">
                      <Preview />
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {children}
      </div>
    </section>
  );
}
