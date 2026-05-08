import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Work — TAFLAN",
  description:
    "Selected projects from TAFLAN. Mobile, web, AI, and game work for ambitious teams.",
};

export default function WorkPage() {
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
                Selected work · 2024 — present
              </p>
              <h1 className="font-display text-[44px] sm:text-[68px] md:text-[96px] leading-[0.95] tracking-tight">
                Work, with the<br />
                <span className="gradient-text">numbers attached.</span>
              </h1>
            </div>
            <div className="col-span-12 md:col-span-4">
              <p className="text-[15px] leading-[1.7] text-[var(--ink-soft)] max-w-sm">
                Each project lists its stack, its outcome metric, and an
                honest one-liner. Click any card for the case study.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.04}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="card-lum overflow-hidden">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={p.cover}
                        alt={p.name}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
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
                        {p.index} · {p.year}
                      </span>
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-2xl tracking-tight">
                        {p.name}
                      </h2>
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
    </>
  );
}
