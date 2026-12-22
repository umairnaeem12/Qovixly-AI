import { Eyebrow } from "./Eyebrow";
import { BlurIn } from "./BlurIn";

type Seg = string | { text: string; className?: string };

export function Segments({ segments }: { segments: Seg[] }) {
  return (
    <>
      {segments.map((seg, i) =>
        typeof seg === "string" ? <span key={i}>{seg} </span> : <span key={i} className={seg.className}>{seg.text} </span>,
      )}
    </>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: Seg[]; intro: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-40 sm:pb-24 sm:pt-52">
      <div className="pointer-events-none absolute left-[-10%] top-[-30%] h-[520px] w-[min(820px,120%)] rounded-full bg-[radial-gradient(closest-side,rgba(43,140,255,0.16),rgba(34,211,238,0.05),transparent)]" />
      <div className="container-page relative">
        <BlurIn>
          <Eyebrow>{eyebrow}</Eyebrow>
        </BlurIn>
        <BlurIn delay={0.08}>
          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <Segments segments={title} />
          </h1>
        </BlurIn>
        <BlurIn delay={0.18}>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">{intro}</p>
        </BlurIn>
        {children && <BlurIn delay={0.26}>{children}</BlurIn>}
      </div>
    </section>
  );
}
