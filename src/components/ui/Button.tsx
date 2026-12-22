import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  className?: string;
  external?: boolean;
  icon?: boolean;
};

export function Button({ href, children, variant = "primary", size = "md", className = "", external, icon = true }: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium tracking-tight transition-all duration-300";
  const sizes = size === "sm" ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-[15px]";
  const styles =
    variant === "primary"
      ? "bg-brand-gradient text-white shadow-[0_8px_30px_-8px_rgba(43,140,255,0.6)] hover:shadow-[0_10px_40px_-6px_rgba(34,211,238,0.6)] hover:brightness-110"
      : "bg-fg/[0.07] text-fg ring-1 ring-inset ring-line hover:bg-fg/[0.12]";

  const content = (
    <>
      {children}
      {icon && (
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </>
  );
  const cls = `${base} ${sizes} ${styles} ${className}`;

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
