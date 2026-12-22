import { ScrollText } from "@/components/ui/ScrollText";
import { home } from "@/content/site";

export function Statement({ text = home.statement, id }: { text?: string; id?: string }) {
  return (
    <section id={id} className="relative scroll-mt-0 py-28 sm:py-40">
      <div className="container-page">
        <ScrollText
          text={text}
          className="max-w-5xl text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.035em]"
        />
      </div>
    </section>
  );
}
