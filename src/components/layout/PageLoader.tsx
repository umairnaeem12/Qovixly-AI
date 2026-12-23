"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "@/components/brand/LogoMark";
import { pageReady } from "@/lib/pageReady";

// Shortest time on screen, counted from navigation start, so fast loads don't flash it.
const MIN_MS = 900;

// Ships in the server HTML and animates with CSS only, so it shows before any JS arrives. src/app/template.tsx signals when to leave.
export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    pageReady.then(() => {
      if (!cancelled) timer = setTimeout(() => setLoading(false), Math.max(0, MIN_MS - performance.now()));
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence initial={false}>
      {loading && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="page-loader fixed inset-0 z-[100] grid place-items-center bg-ink-950"
        >
          <div className="flex flex-col items-center gap-6">
            <LogoMark orbit className="qx-draw size-24 text-fg" />
            <Wordmark className="text-sm" />
            <span className="relative h-0.5 w-36 overflow-hidden rounded-full bg-line-strong">
              <span className="absolute inset-y-0 left-0 w-1/2 animate-loader-bar rounded-full bg-brand-gradient" />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
