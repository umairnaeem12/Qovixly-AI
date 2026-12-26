import Link from "next/link";
import { Wordmark } from "@/components/brand/LogoMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { nav, site } from "@/content/site";

export function Footer() {
  const links = [...nav, { href: "/contact", label: "Contact" }];
  return (
    <footer className="container-page text-sm text-fg-muted">
      {/* Phones and tablets. The copyright row is as tall as the BackToTop button that floats beside it. */}
      <div className="border-t border-line pb-5 pt-8 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <Wordmark className="text-[13px]" />
          <ThemeToggle />
        </div>
        <a href={`mailto:${site.email}`} className="mt-5 inline-block py-1 text-base text-fg hover:text-cyan">{site.email}</a>
        <ul className="mt-4 grid grid-cols-3 gap-x-4 gap-y-1 sm:grid-cols-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block py-2 hover:text-fg">{l.label}</Link>
            </li>
          ))}
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-fg">LinkedIn</a>
          </li>
        </ul>
        <p className="mt-5 flex h-11 items-center text-xs text-fg-dim">© 2026 {site.name}</p>
      </div>

      {/* The right padding keeps the theme toggle clear of the BackToTop button until the page margin is wide enough. */}
      <div className="hidden items-center justify-between gap-6 border-t border-line py-8 lg:flex lg:max-[88rem]:pr-14">
        <div className="flex items-center gap-x-6">
          <span>© 2026 {site.name}</span>
          <a href={`mailto:${site.email}`} className="hover:text-fg">{site.email}</a>
        </div>
        <div className="flex items-center gap-x-5">
          <ul className="flex items-center gap-x-4">
            {links.map((l, i) => (
              <li key={l.href} className="flex items-center gap-4">
                {i > 0 && <span className="size-1 rounded-full bg-fg-dim/50" aria-hidden />}
                <Link href={l.href} className="hover:text-fg">{l.label}</Link>
              </li>
            ))}
            <li className="flex items-center gap-4">
              <span className="size-1 rounded-full bg-fg-dim/50" aria-hidden />
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>
            </li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
