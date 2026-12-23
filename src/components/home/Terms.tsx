import { Check, FileSignature, KeyRound, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { BlurIn } from "@/components/ui/BlurIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { terms } from "@/content/site";

const shades = ["bg-cyan", "bg-azure", "bg-indigo"];

function Card({ icon, label, title, note, children }: { icon: ReactNode; label: string; title: string; note: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-ink-900 p-6 card-shadow sm:p-7">
      <div className="flex items-center gap-3 text-sm font-medium text-fg-muted">
        <span className="grid size-9 place-items-center rounded-xl bg-azure/10 text-azure">{icon}</span>
        {label}
      </div>
      <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">{title}</h3>
      <div className="mt-6 flex-1">{children}</div>
      <p className="mt-6 border-t border-line pt-4 text-[14.5px] leading-relaxed text-fg-muted">{note}</p>
    </div>
  );
}

export function Terms() {
  const { payment, ownership, agreement } = terms;
  return (
    <section className="pt-24 sm:pt-32">
      <div className="container-page">
        <BlurIn>
          <Eyebrow>Terms</Eyebrow>
          <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
            Simple terms, <span className="whitespace-nowrap text-fg-dim">in writing.</span>
          </h2>
        </BlurIn>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <BlurIn>
            <Card icon={<Wallet className="size-[18px]" />} label={payment.label} title={payment.title} note={payment.note}>
              <ol className="flex gap-1.5">
                {payment.split.map((p, i) => (
                  <li key={p.when} style={{ flexGrow: p.share }} className="min-w-0 basis-0">
                    <span className={`block h-2 rounded-full ${shades[i]}`} />
                    <span className="mt-3 block text-2xl font-semibold tracking-tight text-fg">{p.share}%</span>
                    <span className="mt-0.5 block text-sm leading-snug text-fg-muted">{p.when}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </BlurIn>

          <BlurIn delay={0.08}>
            <Card icon={<KeyRound className="size-[18px]" />} label={ownership.label} title={ownership.title} note={ownership.note}>
              <CheckList items={ownership.items} />
            </Card>
          </BlurIn>

          <BlurIn delay={0.16}>
            <Card icon={<FileSignature className="size-[18px]" />} label={agreement.label} title={agreement.title} note={agreement.note}>
              <CheckList items={agreement.items} />
            </Card>
          </BlurIn>
        </div>
      </div>
    </section>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 text-[15px] text-fg">
          <Check className="size-4 shrink-0 text-cyan" />
          {t}
        </li>
      ))}
    </ul>
  );
}
