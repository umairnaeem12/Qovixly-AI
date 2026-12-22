"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { home, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroCallouts } from "./HeroCallouts";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const logoRef = useRef<HTMLDivElement>(null);
  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0 grid place-items-center pb-[330px] pt-24 sm:pb-[250px] xl:p-0">
        <motion.div
          ref={logoRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease }}
          className="relative"
        >
          <div className="absolute inset-[-25%] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.32),rgba(49,87,255,0.16)_55%,transparent)]" />
          <LogoMark animate orbit className="relative size-[min(42svh,72vw,440px)] text-fg sm:size-[min(48svh,72vw,440px)] xl:size-[min(52svh,440px)]" />
        </motion.div>
      </div>

      <HeroCallouts logoRef={logoRef} />

      <div className="container-page absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-900 px-3 py-1 font-mono text-[11px] text-fg-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative size-1.5 rounded-full bg-cyan" />
            </span>
            {site.availability}
          </p>
          <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {home.heroLine[0]}
            <br />
            <span className="text-fg-dim">{home.heroLine[1]}</span>
          </h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-fg-muted">{home.heroSub}</p>
          <div className="mt-6 sm:hidden">
            <Button href="/contact" size="sm">
              Book a discovery call
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease }}
          className="hidden shrink-0 items-center gap-2 sm:flex"
        >
          <Button href="/contact">Book a discovery call</Button>
          <a
            href="#intro"
            aria-label="Scroll to content"
            className="grid size-12 place-items-center rounded-xl text-fg-muted ring-1 ring-inset ring-line transition-colors hover:text-fg"
          >
            <ArrowDown className="size-5 animate-nudge" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
