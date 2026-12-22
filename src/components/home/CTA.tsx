import { Button } from "@/components/ui/Button";
import { BlurIn } from "@/components/ui/BlurIn";
import { site } from "@/content/site";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(43,140,255,0.14),transparent)]" />
      <div className="container-page relative">
        <BlurIn>
          <h2 className="max-w-3xl text-balance text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.045em]">
            Let&apos;s talk. <span className="text-fg-dim">Tell us what&apos;s stuck.</span>
          </h2>
        </BlurIn>
        <BlurIn delay={0.1}>
          <p className="mt-6 max-w-md text-lg text-fg-muted">
            A free 30-minute call. We&apos;ll tell you honestly whether we can help, and what the smallest useful first step is.
          </p>
        </BlurIn>
        <BlurIn delay={0.18} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact">Contact</Button>
          <Button href={site.bookingUrl} external variant="ghost">Book a call</Button>
        </BlurIn>
      </div>
    </section>
  );
}
