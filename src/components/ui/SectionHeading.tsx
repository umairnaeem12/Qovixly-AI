import { Eyebrow } from "./Eyebrow";
import { BlurIn } from "./BlurIn";
import { Segments } from "./PageHero";

type Seg = string | { text: string; className?: string };

export { accent } from "./accent";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: Seg[];
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <BlurIn className={`${center ? "mx-auto items-center text-center" : ""} flex max-w-3xl flex-col gap-5 ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
        <Segments segments={title} />
      </h2>
      {intro && <p className="max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">{intro}</p>}
    </BlurIn>
  );
}
