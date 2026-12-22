"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useId, useSyncExternalStore } from "react";
import { readPref, setPref, subscribe, type ThemePref } from "@/lib/theme";

const options: { value: ThemePref; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "system", label: "System theme", Icon: Monitor },
  { value: "dark", label: "Dark theme", Icon: Moon },
];

export function ThemeToggle({ className = "" }: { className?: string }) {
  // null on the server, so the first client render matches the static HTML.
  const pref = useSyncExternalStore(subscribe, readPref, () => null);
  const uid = useId();

  return (
    <div role="radiogroup" aria-label="Color theme" className={`flex items-center gap-0.5 rounded-full p-1 ring-1 ring-inset ring-line-strong ${className}`}>
      {options.map(({ value, label, Icon }) => {
        const active = pref === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setPref(value)}
            className={`relative grid size-7 place-items-center rounded-full transition-colors ${active ? "text-fg" : "text-fg-dim hover:text-fg"}`}
          >
            {active && (
              <motion.span
                layoutId={`theme-pill-${uid}`}
                className="absolute inset-0 rounded-full bg-fg/10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <Icon className="relative size-3.5" />
          </button>
        );
      })}
    </div>
  );
}
