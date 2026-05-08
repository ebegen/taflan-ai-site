"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

/**
 * Contact form. Pure client-side state for the demo — submit is a
 * no-op that flips into a thank-you state. In a real engagement
 * we'd POST to a Resend / Postmark route. Track-style fields are
 * a chip group (multi-select) so a brief can hit more than one
 * practice without a long-form questionnaire.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [services, setServices] = useState<Set<string>>(new Set());
  const [budget, setBudget] = useState<string>("");

  function toggleService(s: string) {
    setServices((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <div className="card-lum p-10 md:p-14">
        <div className="grid place-items-center w-12 h-12 rounded-full bg-white/5 border border-[var(--rule)] mb-6">
          <Check size={20} className="text-[var(--cyan)]" />
        </div>
        <p className="font-display text-3xl md:text-4xl tracking-tight">
          Brief received. We&apos;ll write back within five working days.
        </p>
        <p className="mt-6 text-[15px] leading-relaxed text-[var(--ink-soft)] max-w-md">
          If your project is time-critical, email{" "}
          <a className="text-white underline underline-offset-4" href="mailto:hello@taflan.ai">
            hello@taflan.ai
          </a>{" "}
          and put the deadline in the subject line.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10" aria-label="Project brief">
      <Field id="name" label="Your name" required>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="w-full bg-transparent border-none outline-none px-0 py-2 text-[18px] text-white placeholder:text-[var(--ink-mute)]"
          placeholder="—"
        />
      </Field>

      <Field id="organisation" label="Organisation" required>
        <input
          id="organisation"
          name="organisation"
          type="text"
          required
          className="w-full bg-transparent border-none outline-none px-0 py-2 text-[18px] text-white placeholder:text-[var(--ink-mute)]"
          placeholder="—"
        />
      </Field>

      <Field id="email" label="Email" required>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full bg-transparent border-none outline-none px-0 py-2 text-[18px] text-white placeholder:text-[var(--ink-mute)]"
          placeholder="—"
        />
      </Field>

      <Field id="services" label="Practices needed">
        <div className="flex flex-wrap gap-2.5 pt-3">
          {["Mobile", "Web", "AI", "Games", "Strategy"].map((s) => {
            const active = services.has(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleService(s)}
                className={[
                  "px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] border transition-colors",
                  active
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-[var(--ink-soft)] border-[var(--rule)] hover:border-white/40 hover:text-white",
                ].join(" ")}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Field>

      <Field id="brief" label="Project brief" required>
        <textarea
          id="brief"
          name="brief"
          rows={5}
          required
          minLength={40}
          className="w-full bg-transparent border-none outline-none px-0 py-2 text-[18px] text-white placeholder:text-[var(--ink-mute)] resize-none"
          placeholder="What you're building, where, and on what timeline. Two paragraphs is plenty."
        />
      </Field>

      <Field id="budget" label="Budget range (USD)">
        <div className="flex flex-wrap gap-2.5 pt-3">
          {["<10K", "10–50K", "50–150K", "150K+", "Tell us"].map((b) => {
            const active = budget === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBudget(active ? "" : b)}
                className={[
                  "px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] border transition-colors",
                  active
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-[var(--ink-soft)] border-[var(--rule)] hover:border-white/40 hover:text-white",
                ].join(" ")}
              >
                {b}
              </button>
            );
          })}
        </div>
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="glow-ring inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-medium text-[15px] hover:bg-white/90 transition-colors disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send brief"}
        {!pending && <ArrowUpRight size={16} />}
      </button>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
        We never share briefs · GDPR-compliant retention 24 months
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[var(--rule)] focus-within:border-white transition-colors">
      <label
        htmlFor={id}
        className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]"
      >
        {label}
        {required && <span aria-hidden className="text-[var(--fuchsia)] ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
