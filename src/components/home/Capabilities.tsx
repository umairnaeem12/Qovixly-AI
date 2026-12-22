"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { home } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AiPreview, IntegrationsPreview, ProductPreview, ReliabilityPreview } from "./CapabilityPreviews";

const previews = {
  product: ProductPreview,
  integrations: IntegrationsPreview,
  ai: AiPreview,
  reliability: ReliabilityPreview,
};
const PREVIEW_W = 420;
const PREVIEW_H = 322;

// Big hover list: the hovered row stays bright, the rest dim, and a product preview follows the cursor.
export function Capabilities({ children }: { children?: React.ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    const r = listRef.current?.getBoundingClientRect();
    if (!r) return;
    const px = e.clientX - r.left + 40;
    x.set(Math.min(px, r.width - PREVIEW_W));
    y.set(e.clientY - r.top - PREVIEW_H / 2);
  };

  return (
    <section className="relative pb-20 pt-8 sm:py-36">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12">
          <BlurIn className="lg:col-span-4">
            <Eyebrow>Capabilities</Eyebrow>
          </BlurIn>
          <BlurIn delay={0.08} className="lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              What we build.
              <br />
              <span className="text-fg-dim">
                Inside the product you already have.
              </span>
            </h2>
          </BlurIn>
        </div>

        <div
          ref={listRef}
          onMouseMove={onMove}
          onMouseLeave={() => setActive(null)}
          className="relative mt-16 sm:mt-20"
        >
          <ul className="border-t border-line">
            {home.capabilities.map((c, i) => (
              <motion.li
                key={c.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActive(i)}
                className="border-b border-line"
              >
                <Link
                  href="/services"
                  className={`group grid items-center gap-x-8 gap-y-3 py-8 transition-opacity duration-500 sm:py-10 lg:grid-cols-12 ${
                    active !== null && active !== i ? "lg:opacity-30" : ""
                  }`}
                >
                  <span className="font-mono text-sm text-fg-dim lg:col-span-1">
                    0{i + 1}
                  </span>
                  <span className="text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-2 lg:col-span-6">
                    {c.name}
                  </span>
                  <span className="lg:col-span-4">
                    <span className="block max-w-sm text-[15px] leading-relaxed text-fg-muted">{c.text}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <span
                          key={t}
                          className="whitespace-nowrap rounded-md border border-line px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="hidden justify-end lg:col-span-1 lg:flex">
                    <span className="grid size-11 place-items-center rounded-full border border-line text-fg-dim transition-all duration-300 group-hover:border-cyan/50 group-hover:bg-cyan/10 group-hover:text-cyan">
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>

          <motion.div
            aria-hidden
            style={{ x: sx, y: sy, width: PREVIEW_W, height: PREVIEW_H }}
            animate={{
              opacity: active === null ? 0 : 1,
              scale: active === null ? 0.85 : 1,
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)]:lg:block"
          >
            <div className="relative h-full overflow-hidden rounded-2xl border border-line-strong bg-ink-900 shadow-[0_40px_100px_-24px_rgba(4,8,20,0.6)]">
              <span className="absolute inset-x-0 top-0 z-10 h-px bg-brand-gradient opacity-70" />
              {home.capabilities.map((c, i) => {
                const Preview = previews[c.preview];
                return (
                  <div
                    key={c.name}
                    className={`absolute inset-0 transition-all duration-300 ${active === i ? "opacity-100" : "translate-y-2 opacity-0"}`}
                  >
                    <Preview />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {children}
      </div>
    </section>
  );
}
