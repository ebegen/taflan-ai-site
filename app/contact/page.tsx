import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact — TAFLAN",
  description:
    "Brief a project. Get a one-page response within five working days.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative border-b border-[var(--rule)] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-72 opacity-60 pointer-events-none"
          style={{ background: "var(--grad-soft)" }}
        />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 items-end">
            <div className="col-span-12 md:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)] mb-6 marker">
                Brief
              </p>
              <h1 className="font-display text-[44px] sm:text-[68px] md:text-[96px] leading-[0.95] tracking-tight">
                Tell us what<br />
                <span className="gradient-text">you&apos;re building.</span>
              </h1>
            </div>
            <div className="col-span-12 md:col-span-4">
              <p className="text-[15px] leading-[1.7] text-[var(--ink-soft)] max-w-sm">
                We answer every serious brief within five working days,
                with a one-page response — yes, no, or with a question.
                No marketing reply, no &ldquo;getting back to you,&rdquo;
                no proposal generator.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <Reveal as="div" className="col-span-12 md:col-span-7">
            <ContactForm />
          </Reveal>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4 marker">
              Or skip the form
            </p>
            <ul className="space-y-5 text-[15px] text-[var(--ink-soft)]">
              <li>
                <p className="text-white">Email</p>
                <a className="hover:text-white transition-colors" href="mailto:hello@taflan.ai">
                  hello@taflan.ai
                </a>
              </li>
              <li>
                <p className="text-white">Press</p>
                <a className="hover:text-white transition-colors" href="mailto:press@taflan.ai">
                  press@taflan.ai
                </a>
              </li>
              <li>
                <p className="text-white">Careers</p>
                <a className="hover:text-white transition-colors" href="mailto:careers@taflan.ai">
                  careers@taflan.ai
                </a>
              </li>
              <li>
                <p className="text-white">Hours</p>
                <p>Mon — Fri · 09:00 — 18:00 TRT</p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
