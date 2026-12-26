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
    <section className="relative flex min-h-[max(100svh,600px)] flex-col overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="container-page relative z-10 flex flex-col items-center pt-24 text-center"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-900 px-3 py-1 font-mono text-[11px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative size-1.5 rounded-full bg-cyan" />
          </span>
          {site.availability}
        </p>
        <h1 className="mt-3 text-balance text-[min(6.6vw,1.75rem)] sm:text-[clamp(1.75rem,min(3.4vw,5.6svh),3.25rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {home.heroLine[0]}
          <br />
          <span className="text-fg-dim">{home.heroLine[1]}</span>
        </h1>
        <p className="mt-3 max-w-4xl text-balance text-[15px] leading-relaxed text-fg-muted">{home.heroSub}</p>
        <div className="mt-5 flex items-center gap-2">
          <Button href="/contact" size="sm">
            Book a discovery call
          </Button>
          <a
            href="#intro"
            aria-label="Scroll to content"
            className="grid size-10 place-items-center rounded-xl text-fg-muted ring-1 ring-inset ring-line transition-colors hover:text-fg"
          >
            <ArrowDown className="size-4 animate-nudge" />
          </a>
        </div>
      </motion.div>

      {/* The logo scales to whatever height the copy leaves free */}
      <div className="relative min-h-[260px] flex-1">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            ref={logoRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
            className="relative aspect-square h-[80%] max-h-[440px] max-w-[72vw]"
          >
            <div className="absolute inset-[-25%] animate-glow rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.32),rgba(49,87,255,0.16)_55%,transparent)]" />
            {/* Sits on the dotted ring drawn by HeroCallouts (1.04 x the logo radius) */}
            <div className="absolute inset-[-2%] animate-comet motion-reduce:hidden" aria-hidden>
              <div className="qx-comets size-full rounded-full" />
              <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure shadow-[0_0_14px_3px_var(--color-azure)]" />
              <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan shadow-[0_0_14px_3px_var(--color-cyan)]" />
            </div>
            <LogoMark animate orbit flow className="relative size-full text-fg" />
          </motion.div>
        </div>
        <HeroCallouts logoRef={logoRef} />
      </div>
    </section>
  );
}
