"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/brand/LogoMark";
import { site, studio } from "@/content/site";

const formatters = studio.locations.map(
  (l) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: l.tz }),
);

// Studio profile with live local clocks. Times are set after mount so server and client markup match.
export function StudioCard() {
  const [times, setTimes] = useState<string[] | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimes(formatters.map((f) => f.format(now)));
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card-shadow overflow-hidden rounded-2xl border border-line bg-ink-900">
      <div className="flex items-center gap-3 border-b border-line p-5">
        <LogoMark className="size-10 shrink-0 text-fg" />
        <div className="min-w-0">
          <Wordmark className="text-[12px]" />
          <p className="mt-1 text-[12px] text-fg-dim">{studio.type}</p>
        </div>
      </div>

      <div className="border-b border-line px-5 pb-2 pt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">Locations</p>
        <ul className="mt-2">
          {studio.locations.map((l, i) => (
            <li key={l.name} className="flex items-center justify-between gap-3 py-2">
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`size-1.5 shrink-0 rounded-full ${l.status === "active" ? "bg-cyan" : "border border-fg-dim"}`}
                />
                <span className="min-w-0">
                  <span className="block text-sm text-fg">{l.name}</span>
                  <span className="block text-[11.5px] text-fg-dim">
                    {l.role}
                    {l.status === "planned" && " · Planned"}
                  </span>
                </span>
              </span>
              <span
                className={`font-mono text-[12px] tabular-nums ${l.status === "active" ? "text-fg" : "text-fg-dim"}`}
              >
                {times?.[i] ?? "--:--"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <dl className="divide-y divide-line border-b border-line text-[13px]">
        {studio.details.map((d) => (
          <div key={d.k} className="flex items-center justify-between gap-4 px-5 py-2.5">
            <dt className="text-fg-dim">{d.k}</dt>
            <dd className="text-right text-fg">{d.v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-center justify-between gap-3 bg-fg/[0.03] px-5 py-3.5">
        <span className="flex items-center gap-2 text-[12.5px] text-fg">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative size-1.5 rounded-full bg-cyan" />
          </span>
          {site.availability}
        </span>
        <a
          href={`mailto:${site.email}`}
          aria-label={`Email ${site.email}`}
          className="grid size-8 place-items-center rounded-lg text-fg-muted ring-1 ring-inset ring-line transition-colors hover:bg-fg/[0.06] hover:text-fg"
        >
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
