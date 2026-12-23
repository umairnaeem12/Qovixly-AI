"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Check, FileText, LifeBuoy, Rocket, Video } from "lucide-react";
import { steps } from "@/content/site";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";

// What the client has in hand at each step, in the order of `steps`.
const previews = [TalkPreview, ScopePreview, ShipPreview, SupportPreview];

// A line that fills as you scroll and lights each step as it arrives. Vertical on small screens.
export function ProcessStrip() {
  const listRef = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.65"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setReached(p <= 0 ? -1 : Math.min(steps.length - 1, Math.floor(p * steps.length)));
  });

  return (
    <section className="relative py-24 pin:pt-14">
      <div className="container-page">
        <BlurIn className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <Eyebrow>Process</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              Simple process. <span className="text-fg-dim">No surprises.</span>
            </h2>
          </div>
          <Link href="/process" className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg">
            How we deliver
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </BlurIn>

        <ol ref={listRef} className="relative mt-12 grid gap-12 lg:grid-cols-4 lg:gap-6">
          <li aria-hidden className="absolute inset-y-0 left-[13px] w-0.5 bg-line-strong lg:inset-x-0 lg:bottom-auto lg:top-[13px] lg:h-0.5 lg:w-auto">
            <motion.span style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-cyan lg:hidden" />
            <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-0 hidden origin-left bg-brand-gradient lg:block" />
          </li>

          {steps.map((s, i) => {
            const lit = i <= reached;
            const Preview = previews[i];
            return (
              <li key={s.title} className="relative flex flex-col pl-12 lg:pl-0">
                <span
                  className={`absolute left-0 top-0 grid size-7 place-items-center rounded-full border bg-ink-950 font-mono text-[11px] transition-[color,border-color,box-shadow] duration-500 lg:static ${
                    lit ? "border-cyan text-cyan shadow-[0_0_20px_-4px_var(--cyan)]" : "border-line-strong text-fg-dim"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="text-2xl font-semibold leading-7 tracking-tight lg:mt-6">{s.title}</h3>
                <p className="mb-6 mt-2 max-w-sm text-[15px] leading-relaxed text-fg-muted">{s.body}</p>
                <div
                  aria-hidden
                  className={`h-[188px] max-w-sm rounded-2xl border bg-ink-900 p-5 transition-[opacity,translate,border-color] duration-700 ease-out-expo lg:mt-auto lg:max-w-none ${
                    lit ? "border-line-strong opacity-100" : "translate-y-3 border-line opacity-40"
                  }`}
                >
                  {Preview && <Preview />}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Head({ icon, title, note }: { icon: ReactNode; title: string; note: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">{icon}</span>
      <div>
        <p className="text-[13px] font-medium text-fg">{title}</p>
        <p className="text-[11.5px] text-fg-muted">{note}</p>
      </div>
    </div>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5 text-[12.5px] text-fg">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2.5">
          <Check className="size-3.5 shrink-0 text-cyan" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function TalkPreview() {
  return (
    <>
      <Head icon={<Video className="size-4" />} title="Discovery call" note="30 minutes, free" />
      <p className="mt-4 text-[11.5px] text-fg-muted">Pick a time</p>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center font-mono text-[11.5px]">
        {["10:00", "11:30", "14:00", "15:30", "16:00", "17:30"].map((t) => (
          <span key={t} className={`rounded-lg border py-1.5 ${t === "14:00" ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-fg-muted"}`}>
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

function ScopePreview() {
  return (
    <>
      <Head icon={<FileText className="size-4" />} title="Project scope" note="Agreed before we start" />
      <Checks items={["Deliverables listed", "Milestones dated", "Price fixed"]} />
    </>
  );
}

function ShipPreview() {
  const rows = [
    { label: "Done", count: 5, cls: "bg-cyan" },
    { label: "In progress", count: 2, cls: "bg-azure" },
    { label: "Next", count: 3, cls: "bg-fg/20" },
  ];
  return (
    <>
      <Head icon={<Rocket className="size-4" />} title="Weekly update" note="With a staging demo" />
      <ul className="mt-4 space-y-2.5">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[5rem_1fr] items-center text-[12px] text-fg-muted">
            {r.label}
            <span className="flex min-w-0 gap-1.5">
              {Array.from({ length: r.count }, (_, i) => (
                <span key={i} className={`h-2 max-w-5 flex-1 rounded-full ${r.cls}`} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function SupportPreview() {
  return (
    <>
      <Head icon={<LifeBuoy className="size-4" />} title="Handover" note="Everything stays yours" />
      <Checks items={["Docs written", "Access transferred", "Support if you need it"]} />
    </>
  );
}
