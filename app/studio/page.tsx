import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Studio — TAFLAN",
  description:
    "TAFLAN is a small, opinionated software studio. Mobile, web, AI, games. Honest about scope, honest about budget.",
};

const PRINCIPLES = [
  {
    title: "Disclose the misses.",
    body: "Every quarterly review names the projects that ran over budget or over schedule, and by how much. Trust is built on the line items most studios hide.",
  },
  {
    title: "One engineering lead per track.",
    body: "Mobile, web, AI, games each have a single named owner. Cross-track work is normal — the lead is still on the call.",
  },
  {
    title: "Cost-aware AI.",
    body: "Every AI feature ships with per-call cost in the spec doc. We benchmark Haiku vs Sonnet vs GPT-4o and pick the boring answer most days.",
  },
  {
    title: "Ship-shaped specs.",
    body: "If a feature can't be sketched on a single A4, it's two features. We chase clarity before we chase complexity.",
  },
  {
    title: "Aftercare on the contract.",
    body: "Twelve months post-launch, quarterly reviews, escalation paths. The metric we care about isn't ship date — it's still-running-in-three-years rate.",
  },
];

const PEOPLE = [
  { name: "Engineering · Mobile", initials: "EM", note: "iOS / Android, StoreKit, Supabase, Deepgram, RevenueCat. 12+ TestFlight ships in the last year." },
  { name: "Engineering · Web", initials: "EW", note: "Next.js, Vercel, Tailwind, Edge runtimes. Headless CMS, e-commerce, marketing sites." },
  { name: "Engineering · AI", initials: "EA", note: "OpenAI, Anthropic, RAG, voice-to-voice. We make the boring stable production calls." },
  { name: "Engineering · Games", initials: "EG", note: "SpriteKit, Unity, GameplayKit. Casual + arcade, monetization-aware design." },
];

const OFFICES = [
  { city: "Istanbul", since: 2024, note: "HQ. Engineering + design. Karaköy." },
  { city: "Remote", since: 2024, note: "Across TR + EU. Async-first, 4h overlap window." },
];

export default function StudioPage() {
  return (
    <>
      {/* Hero */}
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
                The studio
              </p>
              <h1 className="font-display text-[44px] sm:text-[68px] md:text-[96px] leading-[0.95] tracking-tight">
                Small.<br />
                <span className="gradient-text">On purpose.</span>
              </h1>
            </div>
            <div className="col-span-12 md:col-span-4">
              <p className="text-[15px] leading-[1.7] text-[var(--ink-soft)] max-w-sm">
                We&apos;re a tight team. Every project has an engineering
                lead who answers their own phone. The economics work
                because we don&apos;t leak margin into layers of management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
                Principles
              </p>
              <p className="mt-4 font-display text-3xl md:text-4xl leading-[1.05] tracking-tight">
                Five lines we don&apos;t cross.
              </p>
            </div>
            <ul className="col-span-12 md:col-span-9 divide-y divide-[var(--rule)]">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <li className="py-8 grid grid-cols-12 gap-x-6 items-baseline">
                    <p className="col-span-12 md:col-span-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
                      0{i + 1}
                    </p>
                    <p className="col-span-12 md:col-span-4 font-display text-[24px] md:text-[28px] tracking-tight">
                      {p.title}
                    </p>
                    <p className="col-span-12 md:col-span-7 text-[15px] leading-[1.65] text-[var(--ink-soft)]">
                      {p.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="border-y border-[var(--rule)] bg-[var(--bg-alt)] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-12 marker">
            Practices
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PEOPLE.map((person) => (
              <li key={person.name} className="card-lum p-7">
                <div
                  className="grid place-items-center w-14 h-14 rounded-2xl text-[14px] font-mono font-semibold tracking-wider text-white"
                  style={{ background: "var(--grad)" }}
                >
                  {person.initials}
                </div>
                <p className="mt-6 font-display text-xl tracking-tight">
                  {person.name}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                  {person.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offices */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
                Where
              </p>
            </div>
            <ul className="col-span-12 md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-y-10 md:gap-x-10">
              {OFFICES.map((o) => (
                <li key={o.city}>
                  <p className="font-display text-3xl md:text-4xl tracking-tight">{o.city}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                    Est. {o.since}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                    {o.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--rule)] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal as="div" className="grid grid-cols-12 gap-y-10 md:gap-x-10 items-end">
            <div className="col-span-12 md:col-span-9">
              <p className="font-display text-[36px] sm:text-[56px] md:text-[80px] leading-[1] tracking-tight">
                Want to see how a<br />
                <span className="gradient-text">building actually gets made?</span>
              </p>
            </div>
            <div className="col-span-12 md:col-span-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-medium text-[15px] hover:bg-white/90 transition-colors"
              >
                Recent work
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
