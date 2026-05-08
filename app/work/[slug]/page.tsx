import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { projects, projectsBySlug } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projectsBySlug(slug);
  if (!p) return { title: "Project — TAFLAN" };
  return {
    title: `${p.name} — TAFLAN`,
    description: p.oneLiner,
    openGraph: { images: [p.cover] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projectsBySlug(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      {/* Cinematic cover */}
      <section className="relative h-[80svh] min-h-[520px] w-full overflow-hidden">
        <Image
          src={p.cover}
          alt={p.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[var(--bg)]/85" />
        <div className="relative h-full mx-auto max-w-[1440px] px-6 md:px-10 flex flex-col">
          <div className="pt-6">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 hover:text-white transition-colors"
            >
              <ArrowLeft size={12} /> All work
            </Link>
          </div>
          <div className="flex-1" />
          <div className="pb-16 text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 marker mb-4">
              {p.index} · {p.service} · {p.year}
            </p>
            <h1 className="font-display text-[44px] sm:text-[68px] md:text-[104px] leading-[0.94] tracking-tight max-w-5xl">
              {p.name}
            </h1>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.18em] text-white/70">
              {p.client}
            </p>
          </div>
        </div>
      </section>

      {/* Outcome strip — what we measure ourselves on for this engagement */}
      <section className="border-y border-[var(--rule)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-10 md:py-14">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-x-10">
            {p.outcome.map((o) => (
              <div key={o.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
                  {o.label}
                </dt>
                <dd className="mt-1 font-display text-3xl md:text-4xl tracking-tight">
                  {o.value}
                </dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
                Stack
              </dt>
              <dd className="mt-1 text-[14px] text-[var(--ink-soft)] leading-snug">
                {p.stack.slice(0, 3).join(" · ")}
                {p.stack.length > 3 && " · …"}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Description */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
              Brief
            </p>
          </div>
          <Reveal as="div" className="col-span-12 md:col-span-9 md:col-start-3">
            <p className="font-display text-[24px] md:text-[32px] leading-[1.25] tracking-tight">
              {p.oneLiner}
            </p>
            <div className="mt-10 space-y-6 text-[17px] leading-[1.75] text-[var(--ink-soft)] max-w-3xl">
              {p.description.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stack */}
      <section className="border-y border-[var(--rule)] bg-[var(--bg-alt)] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
                Stack
              </p>
              <p className="mt-4 font-display text-2xl md:text-3xl leading-[1.1] tracking-tight">
                The technology we leaned on.
              </p>
            </div>
            <ul className="col-span-12 md:col-span-8 md:col-start-5 flex flex-wrap gap-2.5">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="px-4 py-2 rounded-full border border-[var(--rule)] bg-white/5 text-[14px] text-[var(--ink-soft)] hover:border-white/30 hover:text-white transition-colors"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recognitions */}
      {p.recognitions && p.recognitions.length > 0 && (
        <section className="border-b border-[var(--rule)] py-20 md:py-28">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="grid grid-cols-12 gap-y-6 md:gap-x-10">
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
                  Recognition
                </p>
              </div>
              <ul className="col-span-12 md:col-span-9 space-y-3">
                {p.recognitions.map((r) => (
                  <li
                    key={r}
                    className="font-display text-2xl md:text-3xl leading-snug tracking-tight"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Next */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Link href={`/work/${next.slug}`} className="block group">
            <div className="grid grid-cols-12 gap-y-6 md:gap-x-10 items-center">
              <div className="col-span-12 md:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] marker">
                  Next project
                </p>
                <h3 className="mt-4 font-display text-[36px] md:text-[64px] leading-[0.96] tracking-tight">
                  {next.name}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                  {next.client} · {next.year}
                </p>
              </div>
              <div className="col-span-12 md:col-span-5 self-end">
                <span className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink)] group-hover:text-[var(--cyan)] transition-colors">
                  Continue
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
