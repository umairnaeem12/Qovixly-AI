"use client";

import Link from "next/link";
import { Fragment, useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { services, site, type Service } from "@/content/site";
import { ServiceVisual } from "./ServiceVisual";

// One family of tints on the card surface, so each card reads as a small step from the last.
const tones = [
  "bg-[radial-gradient(110%_90%_at_85%_15%,#dff6fc_0%,#f6fbfe_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_15%,#123a55_0%,#111d38_55%,#0e172c_100%)]",
  "bg-[radial-gradient(110%_90%_at_85%_15%,#e0f0fe_0%,#f6faff_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_15%,#143a66_0%,#121e3c_55%,#0e172e_100%)]",
  "bg-[radial-gradient(110%_90%_at_85%_15%,#e2ebff_0%,#f6f9ff_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_15%,#173a78_0%,#131f42_55%,#0f1831_100%)]",
  "bg-[radial-gradient(110%_90%_at_85%_15%,#e6e8ff_0%,#f8f8ff_50%,#ffffff_100%)] dark:bg-[radial-gradient(110%_90%_at_85%_15%,#20357f_0%,#152045_55%,#101934_100%)]",
];

const PEEK = 16; // px each card sits below the one before, so earlier cards peek out above it
const HOLD = 40; // svh each card rests in place before the next one starts to cover it

// Stacking cards on /services: each pins in place and the next slides over it while the ones underneath
// shrink and dim. All of it is tied to scroll position, so it stays smooth in both directions.
// Below lg the visual is hidden and a full-height card would be half empty, so the cards are a plain list there.
export function ServicePanels() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = services.length;

  return (
    <section className="relative">
      <div ref={ref} className="relative">
        {services.map((s, i) => (
          <Fragment key={s.slug}>
            {/* Link target. A pinned card has no fixed position to scroll to, so this marks where it starts. */}
            <span id={s.slug} aria-hidden className={`relative block lg:-scroll-mt-24 ${i > 0 ? "lg:top-(--hold)" : ""}`} style={vars(i)} />
            <Card service={s} i={i} n={n} progress={scrollYProgress} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

const vars = (i: number) => ({ "--hold": `${HOLD}svh`, "--peek": `${i * PEEK}px` }) as CSSProperties;

type CardProps = { service: Service; i: number; n: number; progress: MotionValue<number> };

function Card({ service, i, n, progress }: CardProps) {
  const last = i === n - 1;
  // Card i rests for HOLD, then card i + 1 takes one screen to cover it. Shrink and dim only while covered.
  const step = 100 + HOLD;
  const total = (n - 1) * step;
  const start = Math.min((i * step + HOLD) / total, 1);
  const end = Math.min(((i + 1) * step) / total, 1);
  const scale = useTransform(progress, [start, 1], [1, last ? 1 : 1 - (n - 1 - i) * 0.03]);
  const dim = useTransform(progress, [start, end], [0, last ? 0 : 0.5]);

  return (
    // Top margin, since a bottom margin would unpin the card early at the end of the stack.
    <div className={`pb-4 lg:sticky lg:top-0 lg:h-[100svh] lg:pb-6 lg:pt-24 ${i > 0 ? "lg:mt-(--hold)" : ""}`} style={vars(i)}>
      <div className="container-page h-full lg:pt-(--peek)">
        {/* will-change keeps each card on its own layer; without it every scroll frame repaints the whole card */}
        <motion.article
          style={{ scale, willChange: "transform" }}
          className={`relative h-full origin-top max-lg:transform-none! overflow-hidden rounded-[28px] border border-line-strong text-fg shadow-[0_-20px_50px_-30px_rgba(16,28,70,0.22)] dark:border-white/10 dark:shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.6)] sm:rounded-[36px] ${tones[i % tones.length]}`}
        >
          <div className="relative grid h-full gap-10 p-5 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:p-14">
            <div className="flex min-h-0 flex-col">
              <p className="font-mono text-sm text-fg/75">
                {service.index} <span className="text-fg/50">· {service.duration}</span>
              </p>
              <h3 className="mt-3 max-w-[18ch] text-balance text-[1.6rem] sm:mt-4 sm:max-w-[13ch] sm:text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                {service.name}
              </h3>

              <div className="mt-4 sm:mt-6">
                <p className="max-w-md text-[15px] sm:text-[17px] leading-relaxed text-fg/75">{service.summary}</p>

                <ul className="mt-4 grid max-w-lg gap-2 sm:mt-5 sm:grid-cols-2 sm:gap-2.5">
                  {service.includes.map((inc) => (
                    <li key={inc} className="flex gap-2.5 text-sm text-fg">
                      <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 grid max-w-lg grid-cols-2 gap-4 border-t sm:mt-5 border-line pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-fg/55">Best for</dt>
                    <dd className="mt-1 text-fg">{service.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-fg/55">Pricing</dt>
                    <dd className="mt-1 text-fg">{site.showPrices ? `From ${service.priceFrom}` : service.pricing}</dd>
                  </div>
                </dl>

                <Link
                  href="/contact"
                  className="group mt-5 inline-flex sm:mt-7 items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-medium text-ink-950 transition-colors hover:bg-fg/85 dark:bg-fg/[0.1] dark:text-fg dark:ring-1 dark:ring-inset dark:ring-line dark:hover:bg-fg/[0.16]"
                >
                  Discuss this service
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="relative hidden min-h-0 overflow-hidden rounded-3xl border border-line bg-ink-900/70 lg:block dark:bg-ink-950/40">
              <ServiceVisual kind={service.icon} />
            </div>
          </div>

          {/* Darkens as the next card slides over */}
          <motion.div aria-hidden style={{ opacity: dim, willChange: "opacity" }} className="pointer-events-none absolute inset-0 max-lg:hidden bg-[#0a1122]/25 dark:bg-black" />
        </motion.article>
      </div>
    </div>
  );
}
