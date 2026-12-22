"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { services, site, type Service } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ServiceVisual } from "./ServiceVisual";

// Light: white cards with a soft brand tint. Dark: depths of the brand navy.
const tones = [
  "bg-[radial-gradient(110%_90%_at_85%_15%,#dff6fc_0%,#f6fbfe_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_15%,#0c3550_0%,#071222_55%,#04070f_100%)]",
  "bg-[radial-gradient(110%_90%_at_85%_25%,#e2ebff_0%,#f6f9ff_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_25%,#123d8f_0%,#0a1a3d_55%,#050a18_100%)]",
  "bg-[linear-gradient(160deg,#eef4ff_0%,#f7faff_50%,#ffffff_100%)] dark:bg-[linear-gradient(160deg,#1f55e0_0%,#153690_45%,#0a1838_100%)]",
  "bg-[radial-gradient(110%_90%_at_80%_75%,#e0f4fb_0%,#f5f9fe_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_80%_75%,#1d2c80_0%,#0a1028_55%,#04060d_100%)]",
];

const PEEK = 16; // px each card sits below the one before, so earlier cards peek out above it

// Stacking cards: each pins in place and the next slides over it while the ones underneath shrink
// and dim. All of it is tied to scroll position, so it stays smooth in both directions.
export function ServicePanels({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = services.length;

  return (
    <section className={detailed ? "relative" : "relative pt-24 sm:pt-32"}>
      {!detailed && (
        <div className="container-page mb-4 grid gap-8 lg:grid-cols-12">
          <BlurIn className="lg:col-span-4">
            <Eyebrow>Services</Eyebrow>
          </BlurIn>
          <BlurIn delay={0.08} className="flex flex-wrap items-end justify-between gap-6 lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Four ways to work with us.
              <br />
              <span className="text-fg-dim">One clear scope each time.</span>
            </h2>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              All services
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </BlurIn>
        </div>
      )}

      <div ref={ref} className="relative">
        {detailed &&
          services.map((s, i) => (
            <span
              key={s.slug}
              id={s.slug}
              aria-hidden
              className="absolute left-0 -scroll-mt-24"
              style={{ top: `calc(${i} * 100svh)` }}
            />
          ))}
        {services.map((s, i) => (
          <Card key={s.slug} service={s} i={i} n={n} progress={scrollYProgress} detailed={detailed} />
        ))}
      </div>
    </section>
  );
}

type CardProps = { service: Service; i: number; n: number; progress: MotionValue<number>; detailed: boolean };

function Card({ service, i, n, progress, detailed }: CardProps) {
  const last = i === n - 1;
  // Shrink from when this card lands until the stack ends; dim while the next card covers it.
  // The stack scrolls n - 1 screens; card i + 1 covers card i during step i.
  const steps = n - 1;
  const scale = useTransform(progress, [i / steps, 1], [1, last ? 1 : 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [i / steps, Math.min((i + 1) / steps, 1)], [0, last ? 0 : 0.5]);

  return (
    <div className="sticky top-0 h-[100svh] pb-6 pt-24">
      <div className="container-page h-full" style={{ paddingTop: i * PEEK }}>
        <motion.article
          style={{ scale }}
          className={`relative h-full origin-top overflow-hidden rounded-[28px] border border-line-strong text-fg shadow-[0_-20px_50px_-30px_rgba(16,28,70,0.22)] dark:border-white/10 dark:shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.6)] sm:rounded-[36px] ${tones[i % tones.length]}`}
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-60 dark:opacity-40 [mask-image:radial-gradient(ellipse_at_80%_50%,#000,transparent_70%)]" />

          <div className="relative grid h-full gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:p-14">
            <div className="flex min-h-0 flex-col">
              <p className="font-mono text-sm text-fg/75">
                {service.index} <span className="text-fg/50">· {service.duration}</span>
              </p>
              <h3
                className={`mt-4 max-w-[13ch] text-balance font-semibold leading-[0.98] tracking-[-0.045em] ${
                  detailed ? "text-[clamp(2rem,3.6vw,3.4rem)]" : "text-[clamp(2.3rem,5vw,4.6rem)]"
                }`}
              >
                {service.name}
              </h3>

              <div className={detailed ? "mt-6" : "mt-auto pt-8"}>
                <p className="max-w-md text-[17px] leading-relaxed text-fg/75">{service.summary}</p>

                {detailed && (
                  <>
                    <ul className="mt-5 grid max-w-lg gap-2.5 sm:grid-cols-2">
                      {service.includes.map((inc) => (
                        <li key={inc} className="flex gap-2.5 text-sm text-fg">
                          <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 grid max-w-lg grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
                      <div>
                        <dt className="text-xs text-fg/55">Best for</dt>
                        <dd className="mt-1 text-fg">{service.bestFor}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-fg/55">Pricing</dt>
                        <dd className="mt-1 text-fg">{site.showPrices ? `From ${service.priceFrom}` : service.pricing}</dd>
                      </div>
                    </dl>
                  </>
                )}

                <Link
                  href={detailed ? "/contact" : `/services#${service.slug}`}
                  className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-medium text-ink-950 transition-colors hover:bg-fg/85 dark:bg-fg/[0.1] dark:text-fg dark:ring-1 dark:ring-inset dark:ring-line dark:hover:bg-fg/[0.16]"
                >
                  {detailed ? "Discuss this service" : "Explore"}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="relative hidden min-h-0 overflow-hidden rounded-3xl border border-line bg-ink-900/70 lg:block dark:bg-ink-950/40">
              <ServiceVisual kind={service.icon} />
            </div>
          </div>

          {/* Darkens as the next card slides over */}
          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#0a1122]/25 dark:bg-black" />
        </motion.article>
      </div>
    </div>
  );
}
