"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { services } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ServiceVisual } from "./ServiceVisual";

const ease = [0.22, 1, 0.36, 1] as const;

// Matches the `pin` variant in globals.css.
const PIN_QUERY = "(min-width: 64rem) and (min-height: 760px) and (prefers-reduced-motion: no-preference)";
const n = services.length;

// Home page overview: one service open at a time, with its visual alongside. Full details live on /services.
// On large screens the section pins and scrolling steps through the services; elsewhere it is click only.
export function ServiceExplorer() {
  const trackRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const stepProgress = useTransform(scrollYProgress, (p) => (p >= 1 ? 1 : (p * n) % 1));

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (matchMedia(PIN_QUERY).matches) setActive(Math.min(n - 1, Math.floor(p * n)));
  });

  const select = (i: number) => {
    setActive(i);
    const track = trackRef.current;
    if (!track || !matchMedia(PIN_QUERY).matches) return;
    // Move the scroll position to that step too, or the next scroll would snap back.
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.1) / n) * (track.offsetHeight - window.innerHeight), behavior: "instant" });
  };

  return (
    <section ref={trackRef} className="relative pt-24 sm:pt-32 pin:h-[340svh] pin:pt-0">
      <div className="container-page pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:pt-16">
        <BlurIn className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              Four ways to work with us.
              <br />
              <span className="text-fg-dim">One clear scope each time.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            All services
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </BlurIn>

        <BlurIn
          delay={0.08}
          className="relative mt-10 grid overflow-hidden pin:mt-8 rounded-3xl border border-line bg-ink-900 lg:min-h-[500px] lg:grid-cols-[1.1fr_1fr]"
        >
          <ul className="flex flex-col divide-y divide-line px-6 py-1.5 sm:px-8">
            {services.map((s, i) => {
              const open = active === i;
              return (
                <li key={s.slug} className={`relative flex flex-col justify-center ${open ? "lg:grow" : ""}`}>
                  {open && (
                    <motion.span
                      aria-hidden
                      style={{ scaleX: stepProgress }}
                      className="absolute inset-x-0 -bottom-px z-10 hidden h-px origin-left bg-brand-gradient pin:block"
                    />
                  )}
                  <h3>
                    <button
                      type="button"
                      id={`service-${s.slug}`}
                      aria-expanded={open}
                      aria-controls={`service-${s.slug}-panel`}
                      onClick={() => select(i)}
                      className="group flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span className={`font-mono text-xs transition-colors ${open ? "text-cyan" : "text-fg-dim"}`}>{s.index}</span>
                      <span
                        className={`flex-1 text-[clamp(1.1rem,1.7vw,1.4rem)] font-semibold leading-tight tracking-[-0.025em] transition-colors duration-300 ${
                          open ? "text-fg" : "text-fg-muted group-hover:text-fg"
                        }`}
                      >
                        {s.name}
                      </span>
                      <span className="hidden whitespace-nowrap font-mono text-xs text-fg-dim sm:inline">{s.duration}</span>
                      <Plus
                        aria-hidden
                        className={`size-4 shrink-0 text-fg-dim transition-[rotate,opacity,color] duration-300 group-hover:text-fg ${open ? "rotate-90 opacity-0" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`service-${s.slug}-panel`}
                    role="region"
                    aria-labelledby={`service-${s.slug}`}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo motion-reduce:transition-none ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7 sm:pl-8">
                        <p className="max-w-lg text-[15px] leading-relaxed text-fg-muted">{s.summary}</p>
                        <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                          {s.includes.map((inc) => (
                            <li key={inc} className="flex gap-2.5 text-[13.5px] leading-snug text-fg">
                              <Check className="mt-0.5 size-3.5 shrink-0 text-cyan" />
                              {inc}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/services#${s.slug}`}
                          aria-label={`Explore ${s.name}`}
                          className="group/link mt-6 inline-flex items-center gap-2 rounded-xl bg-fg/[0.07] px-4 py-2.5 text-sm font-medium text-fg ring-1 ring-inset ring-line transition-colors hover:bg-fg/[0.12]"
                        >
                          Explore
                          <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div aria-hidden className="relative hidden overflow-hidden border-l border-line lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_30%,rgba(43,140,255,0.16),transparent)]" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={services[active].slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
                transition={{ duration: 0.45, ease }}
                className="absolute inset-0"
              >
                <ServiceVisual kind={services[active].icon} />
              </motion.div>
            </AnimatePresence>
          </div>
        </BlurIn>
      </div>
    </section>
  );
}
