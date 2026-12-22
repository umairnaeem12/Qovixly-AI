import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80dvh] place-items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <div className="container-page relative text-center">
        <LogoMark animate className="mx-auto size-16" />
        <p className="mt-8 font-mono text-sm text-cyan">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">This route isn&apos;t in scope.</h1>
        <p className="mx-auto mt-4 max-w-md text-fg-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
