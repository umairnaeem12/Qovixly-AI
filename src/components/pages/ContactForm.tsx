"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

const needs = ["Product Improvement Sprint", "Feature / Integration", "Ongoing engineering", "AI feature", "Technical audit", "Not sure yet"];
const budgets = ["< $1k", "$1k – $4k", "$4k – $10k", "$10k+", "Monthly retainer"];
const timelines = ["ASAP", "This month", "Next 1–3 months", "Exploring"];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [need, setNeed] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, need, budget, timeline }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please email us instead.");
      setStatus("sent");
      form.reset();
      setNeed([]);
      setBudget("");
      setTimeline("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-ink-900/60 p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[480px] flex-col items-center justify-center text-center"
          >
            <span className="grid size-16 place-items-center rounded-full bg-brand-gradient">
              <CheckCircle2 className="size-8 text-white" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Thanks, your brief is in.</h2>
            <p className="mt-2 max-w-sm text-fg-muted">We&apos;ll read it properly and reply within one business day.</p>
            <button onClick={() => setStatus("idle")} className="mt-8 text-sm text-cyan hover:underline">Send another</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" required autoComplete="name" />
              <Field label="Work email" name="email" type="email" required autoComplete="email" />
              <Field label="Company" name="company" autoComplete="organization" />
              <Field label="Product URL" name="url" type="url" placeholder="https://" />
            </div>

            <ChipGroup label="What do you need?" options={needs} value={need} multi onChange={(v) => setNeed(v as string[])} />
            <ChipGroup label="Budget range" options={budgets} value={budget} onChange={(v) => setBudget(v as string)} />
            <ChipGroup label="Timeline" options={timelines} value={timeline} onChange={(v) => setTimeline(v as string)} />

            <label className="block">
              <span className="text-sm text-fg-muted">What&apos;s the problem, and why does it matter now?</span>
              <textarea
                name="message"
                required
                rows={5}
                minLength={20}
                className="mt-2 w-full resize-y rounded-2xl border border-line-strong bg-ink-950/60 px-4 py-3 text-fg outline-none transition-colors placeholder:text-fg-dim focus:border-cyan/60"
                placeholder="E.g. a customer needs SSO before renewal in 6 weeks, and our only developer is busy with..."
              />
            </label>

            {/* Honeypot for bots */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fg-dim">We only use these details to reply to you.</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_30px_-8px_rgba(43,140,255,0.6)] transition-all hover:brightness-110 disabled:opacity-70"
              >
                {status === "sending" && <Loader2 className="size-4 animate-spin" />}
                {status === "sending" ? "Sending…" : "Send project brief"}
              </button>
            </div>
            {status === "error" && <p role="alert" className="text-sm text-red-400">{error}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm text-fg-muted">
        {label}
        {props.required && <span className="text-cyan"> *</span>}
      </span>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-line-strong bg-ink-950/60 px-4 py-3 text-fg outline-none transition-colors placeholder:text-fg-dim focus:border-cyan/60"
      />
    </label>
  );
}

function ChipGroup({
  label,
  options,
  value,
  onChange,
  multi,
}: {
  label: string;
  options: string[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  multi?: boolean;
}) {
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  const toggle = (o: string) => {
    if (multi && Array.isArray(value)) onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
    else onChange(value === o ? "" : o);
  };
  return (
    <fieldset>
      <legend className="text-sm text-fg-muted">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={selected(o)}
            onClick={() => toggle(o)}
            className={`rounded-full px-4 py-2 text-sm transition-all duration-200 ${
              selected(o)
                ? "bg-cyan/15 text-cyan ring-1 ring-inset ring-cyan/50"
                : "text-fg-muted ring-1 ring-inset ring-line-strong hover:text-fg hover:ring-fg-dim"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
