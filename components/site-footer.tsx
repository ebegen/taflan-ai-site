import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const COLUMNS = [
  {
    title: "Studio",
    links: [
      { href: "/work", label: "Selected Work" },
      { href: "/studio", label: "Studio" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/work?service=mobile", label: "Mobile" },
      { href: "/work?service=web", label: "Web" },
      { href: "/work?service=ai", label: "AI" },
      { href: "/work?service=games", label: "Games" },
    ],
  },
  {
    title: "Reach",
    links: [
      { href: "mailto:hello@taflan.ai", label: "hello@taflan.ai" },
      { href: "mailto:press@taflan.ai", label: "press@taflan.ai" },
      { href: "mailto:careers@taflan.ai", label: "careers@taflan.ai" },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="rule-t bg-[var(--bg)] mt-32 relative overflow-hidden">
      {/* Soft gradient bloom at the top so the footer doesn't snap-cut from
          the page above. Echoes the hero's grad-soft. */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-64 opacity-30 pointer-events-none"
        style={{ background: "var(--grad-soft)" }}
      />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-16 md:py-24 relative">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10 mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="font-display text-[40px] sm:text-[56px] md:text-[80px] leading-[0.95] tracking-tight">
              Got something <span className="gradient-text">ambitious</span>?
            </p>
            <p className="mt-4 text-[var(--ink-soft)] max-w-md">
              We answer every serious brief within five working days, with a
              one-page yes / no / question response.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 self-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-black font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-white/90 transition-colors"
            >
              Start a project
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <hr className="border-[var(--rule)] my-12" />

        <div className="grid grid-cols-12 gap-y-10 md:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="flex items-center gap-3">
              <span aria-hidden className="grid place-items-center w-7 h-7 rounded-md text-[10px] font-mono font-semibold text-white"
                    style={{ background: "var(--grad)" }}>
                T
              </span>
              <span className="font-display text-xl font-semibold">TAFLAN</span>
            </div>
            <p className="mt-4 text-sm text-[var(--ink-soft)] max-w-xs leading-relaxed">
              An independent studio engineering mobile, web, AI, and game
              products for ambitious teams.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="col-span-6 md:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-12 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] mb-4">
              HQ
            </p>
            <p className="text-[15px] text-[var(--ink-soft)] leading-relaxed">
              Taflan AI LLC<br />
              Istanbul · Türkiye
            </p>
          </div>
        </div>

        <div className="rule-t mt-12 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)]">
          <span>© {year} Taflan AI LLC — All rights reserved.</span>
          <span>This is a brand demo · Sample portfolio.</span>
        </div>
      </div>
    </footer>
  );
}
