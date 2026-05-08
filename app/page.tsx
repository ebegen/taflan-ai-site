import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Smartphone, Globe2, Sparkles, Gamepad2 } from "lucide-react";
import { projects, featuredProjects, SERVICES } from "@/lib/projects";
import { Reveal } from "@/components/reveal";
import { AnimatedNumber } from "@/components/animated-number";
import { CursorSpotlight } from "@/components/cursor-spotlight";

const ICON_MAP = {
  phone: Smartphone,
  globe: Globe2,
  sparkles: Sparkles,
  gamepad: Gamepad2,
} as const;

export default function Home() {
  const featured = featuredProjects();
  const allCount = projects.length;

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────
       *  Dot grid + animated grid + cursor-follow gradient. The
       *  hero is THE moment the visitor decides if we're "yet
       *  another agency" or something they'd hire — every
       *  ornament earns its place. */}
      <section className="relative min-h-[100svh] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="grid-bg" />
        <div
          aria-hidden
          className="absolute inset-x-0 -top-32 h-[600px] mx-auto max-w-[900px] opacity-90 pointer-events-none"
          style={{ background: "var(--grad-soft)" }}
        />
        <CursorSpotlight />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 w-full pt-24 pb-20">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 items-end">
            <div className="col-span-12 md:col-span-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)] mb-8 marker">
                Software studio · Mobile · Web · AI · Games
              </p>
              <h1 className="font-display text-[44px] sm:text-[68px] md:text-[104px] lg:text-[128px] leading-[0.92] tracking-tight">
                We build software that <span className="gradient-text">thinks</span>.
              </h1>
              <p className="mt-8 max-w-2xl text-[17px] md:text-[19px] leading-[1.65] text-[var(--ink-soft)]">
                TAFLAN is a small, opinionated studio that ships{" "}
                <span className="text-white">production</span>-grade products —
                not prototypes. Mobile apps, web platforms, AI features, and
                games, with budgets and timelines we keep.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="glow-ring inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-medium text-[15px] hover:bg-white/90 transition-colors"
                >
                  Start a project
                  <ArrowUpRight size={16} />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--rule)] text-white text-[15px] hover:border-white/40 hover:bg-white/5 transition-colors"
                >
                  Selected work
                </Link>
              </div>
            </div>

            <div className="col-span-12 md:col-span-3 self-end">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-3">
                Trusted across
              </div>
              <p className="text-[var(--ink-soft)] text-[14px] leading-relaxed">
                Voxia · Plantora · LegalLens · Divo · Meridian · and a quiet roster of teams who don&apos;t want their name on this page yet.
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
          ↓  Scroll
        </div>
      </section>

      {/* ─── SERVICES BENTO ───────────────────────────────────
       *  Four cards, asymmetric layout. Mobile + AI get the wider
       *  tiles because they're our highest-leverage work. */}
      <section id="services" className="border-t border-[var(--rule)] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4 marker">
                What we build
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
                Four practices.<br />
                <span className="text-[var(--ink-soft)]">One studio.</span>
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[var(--ink-soft)] max-w-md">
              Each track has its own engineering lead. Cross-track projects
              (an AI feature inside a mobile app, a web companion to a game)
              are normal — not a coordination tax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5">
            {SERVICES.map((svc, i) => {
              const Icon = ICON_MAP[svc.icon as keyof typeof ICON_MAP] ?? Sparkles;
              const span = i === 0 || i === 2 ? "md:col-span-4" : "md:col-span-2";
              return (
                <Reveal
                  key={svc.id}
                  delay={i * 0.05}
                  className={`card-lum p-7 md:p-9 ${span}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid place-items-center w-12 h-12 rounded-xl bg-white/5 border border-[var(--rule)]">
                      <Icon size={20} className="text-white" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl md:text-3xl tracking-tight">
                    {svc.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                    {svc.tag}
                  </p>
                  <p className="mt-5 text-[15px] leading-[1.65] text-[var(--ink-soft)] max-w-md">
                    {svc.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── BY THE NUMBERS ───────────────────────────────── */}
      <section className="border-y border-[var(--rule)] bg-[var(--bg-alt)] py-24 md:py-32 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "var(--grad)", opacity: 0.5 }}
        />
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-12 marker">
            By the numbers
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-x-10">
            <Metric label="Apps & sites shipped" value={32} />
            <Metric label="App Store releases / yr" value={48} />
            <Metric label="Languages we ship in" value={11} />
            <Metric label="On-budget delivery" value={96} suffix="%" />
          </div>
          <p className="mt-12 max-w-2xl text-[14px] leading-relaxed text-[var(--ink-mute)]">
            Figures audited annually. Budget metric is{" "}
            <span className="text-[var(--ink-soft)]">delivered ÷ contracted</span>{" "}
            — over-runs are disclosed line-by-line on every project page.
          </p>
        </div>
      </section>

      {/* ─── RECENT SHIPS ─────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4 marker">
                Recent ships
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Three of the last <span className="gradient-text">{allCount}</span>.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink)] hover:text-[var(--cyan)] transition-colors group"
            >
              View all <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="card-lum overflow-hidden">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={p.cover}
                        alt={p.name}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-[var(--bg-alt)]/95 via-transparent to-transparent"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full backdrop-blur bg-black/40 border border-white/10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                        {p.service}
                      </span>
                      <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                        {p.year}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl tracking-tight">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)] line-clamp-3">
                        {p.oneLiner}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--cyan)]">
                        Case study <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── PROCESS ─────────────────────────────────────── */}
      <section className="border-t border-[var(--rule)] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
            <div className="col-span-12 md:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4 marker">
                How we work
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Five phases.<br />
                <span className="text-[var(--ink-soft)]">Each measurable.</span>
              </h2>
              <p className="mt-6 text-[15px] leading-[1.7] text-[var(--ink-soft)] max-w-md">
                Most studios treat their process as IP. We publish ours
                because the value isn&apos;t the steps — it&apos;s our
                willingness to be measured against them.
              </p>
            </div>

            <ul className="col-span-12 md:col-span-8 divide-y divide-[var(--rule)]">
              {PHASES.map((phase, i) => (
                <Reveal key={phase.no} delay={i * 0.04}>
                  <li className="py-7 grid grid-cols-12 gap-x-6 items-baseline">
                    <span className="col-span-2 md:col-span-1 font-mono text-[11px] tracking-[0.18em] text-[var(--ink-mute)]">
                      {phase.no}
                    </span>
                    <p className="col-span-10 md:col-span-3 font-display text-2xl md:text-[28px] tracking-tight">
                      {phase.title}
                    </p>
                    <p className="col-span-12 md:col-span-8 text-[15px] leading-[1.7] text-[var(--ink-soft)]">
                      {phase.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─────────────────────────────────── */}
      <section className="border-t border-[var(--rule)] py-28 md:py-40 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[400px] mx-auto max-w-[700px] opacity-60 pointer-events-none"
          style={{ background: "var(--grad-soft)" }}
        />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal as="div" className="grid grid-cols-12 gap-y-10 md:gap-x-10 items-end">
            <div className="col-span-12 md:col-span-9">
              <p className="font-display text-[40px] sm:text-[64px] md:text-[88px] leading-[0.98] tracking-tight">
                Got a roadmap that<br />
                <span className="gradient-text">needs an engine room?</span>
              </p>
              <p className="mt-6 max-w-xl text-[var(--ink-soft)]">
                One-page brief, five working days, honest answer.
              </p>
            </div>
            <div className="col-span-12 md:col-span-3">
              <Link
                href="/contact"
                className="glow-ring inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white text-black font-medium text-[15px] hover:bg-white/90 transition-colors"
              >
                Start a project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Metric({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div>
      <AnimatedNumber
        value={value}
        suffix={suffix}
        className="font-display text-6xl md:text-7xl leading-[0.95] tracking-tight"
      />
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
        {label}
      </p>
    </div>
  );
}

const PHASES = [
  { no: "01", title: "Brief", body: "One-page charter the client signs. Scope, success metric, kill condition." },
  { no: "02", title: "Spec", body: "Architecture + cost envelope + risks. Reviewed before a single feature ticket opens." },
  { no: "03", title: "Build", body: "Weekly demos. Public Linear board. Variance reported every Friday — including the times we missed." },
  { no: "04", title: "Ship", body: "TestFlight, staging, and prod cuts in one continuous flow. Every release has a rollback path." },
  { no: "05", title: "Aftercare", body: "Twelve months post-ship. Quarterly review with metrics. We come back, every time." },
];
