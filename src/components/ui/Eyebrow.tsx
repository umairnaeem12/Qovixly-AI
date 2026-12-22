export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted ${className}`}>
      <span className="size-1.5 rounded-full bg-cyan" />
      {children}
    </span>
  );
}
