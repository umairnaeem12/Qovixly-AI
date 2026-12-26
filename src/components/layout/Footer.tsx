import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { nav, site } from "@/content/site";

export function Footer() {
  const links = [...nav, { href: "/contact", label: "Contact" }];
  return (
    <footer className="container-page">
      {/* The right padding keeps the theme toggle clear of the BackToTop button until the page margin is wide enough. */}
      <div className="flex flex-col gap-6 border-t border-line py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:max-[88rem]:pr-14">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-fg-muted">
          <span>© 2026 {site.name}</span>
          <a href={`mailto:${site.email}`} className="hover:text-fg">{site.email}</a>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-fg-muted">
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
