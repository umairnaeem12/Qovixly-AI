"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/brand/LogoMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { nav, site } from "@/content/site";

const links = [{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }];
const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Solid bar once scrolled, so page content passes underneath instead of showing around the buttons */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          scrolled && !open ? "border-line bg-ink-950" : "border-transparent bg-transparent"
        }`}
      >
        <nav
          className={`container-page flex items-center justify-between transition-[height] duration-300 ${
            scrolled && !open ? "h-16" : "h-24"
          }`}
        >
          <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-3">
            <LogoMark className="size-8 text-fg" />
            <Wordmark className="text-[13px]" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="h-10 rounded-xl bg-ink-800 px-5 text-sm font-medium text-fg ring-1 ring-inset ring-line transition-colors hover:bg-ink-700"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink-950"
          >
            <div className="container-page grid min-h-full gap-14 pb-12 pt-32 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-40">
              <ul className="flex flex-col">
                {links.map((l, i) => {
                  const active = pathname === l.href;
                  return (
                    <li key={l.href}>
                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease }}
                      >
                        <Link
                          href={l.href}
                          className={`group flex items-baseline gap-5 py-1.5 text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] transition-colors ${
                            active ? "text-fg" : "text-fg-dim hover:text-fg"
                          }`}
                        >
                          <span className="font-mono text-xs font-normal tracking-normal text-fg-dim">0{i + 1}</span>
                          {l.label}
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease }}
                className="space-y-8 lg:pb-4"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-dim">Start a project</p>
                  <a href={`mailto:${site.email}`} className="mt-3 block text-2xl font-medium tracking-tight hover:text-cyan">
                    {site.email}
                  </a>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-fg-muted hover:text-fg"
                  >
                    Book a free call <ArrowUpRight className="size-4" />
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-dim">Based in</p>
                  <p className="mt-3 text-fg-muted">{site.location}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-dim">Theme</p>
                  <ThemeToggle />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
