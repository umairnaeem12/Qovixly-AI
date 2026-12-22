import type { Metadata } from "next";
import { CalendarDays, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { accent } from "@/components/ui/accent";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/pages/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free discovery call or send a project brief to Qovixly AI.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={["Tell us what's", { text: "stuck.", className: accent }]}
        intro="Share a little about your product and what you need. We'll reply with honest feedback and, if it's a fit, a suggested first step."
      />
      <section className="pb-24">
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_380px]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1} className="space-y-4">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl border border-line bg-gradient-to-b from-azure/[0.12] to-ink-900 p-7 transition-colors hover:border-cyan/40"
            >
              <CalendarDays className="size-6 text-cyan" />
              <p className="mt-5 text-lg font-semibold tracking-tight">Prefer to talk?</p>
              <p className="mt-1 text-sm text-fg-muted">Book a free 30-minute discovery call.</p>
              <p className="mt-5 text-sm font-medium text-cyan group-hover:underline">Pick a time →</p>
            </a>
            <a href={`mailto:${site.email}`} className="block rounded-3xl border border-line bg-ink-900/60 p-7 transition-colors hover:border-line-strong">
              <Mail className="size-6 text-cyan" />
              <p className="mt-5 text-sm text-fg-muted">Email us directly</p>
              <p className="mt-1 break-all font-medium">{site.email}</p>
            </a>
            <div className="rounded-3xl border border-line bg-ink-900/60 p-7">
              <Clock className="size-6 text-cyan" />
              <p className="mt-5 text-sm text-fg-muted">Response time</p>
              <p className="mt-1 font-medium">We reply {site.responseTime}.</p>
              <p className="mt-3 text-sm text-fg-dim">{site.timezone}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
