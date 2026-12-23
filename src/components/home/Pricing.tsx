import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurIn } from "@/components/ui/BlurIn";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { services, site } from "@/content/site";

// Shows "From $X" when site.showPrices is on, and how each service is billed when it is off.
export function Pricing() {
  return (
    <section id="pricing" className="pt-24 sm:pt-32">
      <div className="container-page">
        <BlurIn className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
              Know the price <span className="whitespace-nowrap text-fg-dim">before we start.</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-fg-muted">
            {site.showPrices
              ? "These are starting prices. Your final price depends on the scope and is agreed in writing."
              : "The price depends on the scope. You get it in writing before any work begins."}
          </p>
        </BlurIn>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => {
            const [amount, per] = s.priceFrom.split("/");
            return (
              <li key={s.slug}>
                <Reveal
                  delay={i * 0.06}
                  className="flex h-full flex-col rounded-3xl border border-line bg-ink-900 p-6 card-shadow transition-colors duration-300 hover:border-line-strong"
                >
                  <h3 className="text-lg font-semibold leading-snug tracking-tight xl:min-h-[2lh]">{s.name}</h3>
                  {site.showPrices ? (
                    <p className="mt-5">
                      <span className="block text-sm text-fg-muted">From</span>
                      <span className="text-4xl font-semibold tracking-[-0.04em] text-fg">{amount}</span>
                      {per && <span className="ml-1.5 text-fg-muted">/ month</span>}
                      <span className="mt-2 block text-sm text-fg-muted">{s.pricing}</span>
                    </p>
                  ) : (
                    <p className="mt-4 text-xl font-semibold leading-snug tracking-tight text-azure xl:min-h-[2lh]">{s.pricing}</p>
                  )}
                  <dl className="mt-6 flex-1 space-y-4 border-t border-line pt-5 text-[15px]">
                    <div>
                      <dt className="text-sm text-fg-muted">Timeline</dt>
                      <dd className="mt-0.5 text-fg">{s.duration}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-fg-muted">Best for</dt>
                      <dd className="mt-0.5 text-fg">{s.bestFor}</dd>
                    </div>
                  </dl>
                  <Link
                    href="/contact"
                    aria-label={`Get a quote for ${s.name}`}
                    className="group mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-fg/[0.07] px-4 py-3 text-sm font-medium text-fg ring-1 ring-inset ring-line transition-colors hover:bg-fg/[0.12]"
                  >
                    Get a quote
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-4 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-ink-900 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold tracking-tight text-fg">Not sure which one fits?</p>
            <p className="mt-1 text-[15px] text-fg-muted">Book a free 30-minute call and we&apos;ll suggest the smallest useful first step.</p>
          </div>
          <Button href={site.bookingUrl} external size="sm">
            Book a call
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
