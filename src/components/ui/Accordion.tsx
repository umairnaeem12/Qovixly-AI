"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

export type QA = { q: string; short: string; a: string };

// Answers stay in the HTML while closed, so search engines can read them.
export function Accordion({ items }: { items: readonly QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={`rounded-3xl border transition-colors duration-300 ${
              isOpen ? "border-azure/40 bg-ink-900 card-shadow" : "border-line bg-ink-900/60 hover:border-line-strong hover:bg-ink-900"
            }`}
          >
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                className="group flex w-full items-center justify-between gap-5 rounded-3xl px-5 py-5 text-left sm:px-7"
              >
                <span>
                  <span className="block text-lg font-semibold tracking-tight text-fg">{item.q}</span>
                  <span className="mt-1 block font-sans text-[15px] leading-relaxed text-fg-muted">{item.short}</span>
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ease-out-expo motion-reduce:transition-none ${
                    isOpen ? "rotate-45 bg-azure text-white" : "bg-fg/[0.06] text-fg-muted group-hover:text-fg"
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              className={`grid transition-[grid-template-rows,visibility] duration-400 ease-out-expo motion-reduce:transition-none ${
                isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="mx-5 border-t border-line pb-6 pt-4 leading-relaxed text-fg/85 sm:mx-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
