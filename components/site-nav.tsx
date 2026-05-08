"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const NAV = [
  { href: "/work",    label: "Work" },
  { href: "/studio",  label: "Studio" },
  { href: "/contact", label: "Contact" },
];

/**
 * Sticky top nav with scroll-triggered backdrop. Stays transparent
 * over the hero and gains a frosted background once the user scrolls
 * past 8px — gives the hero room to breathe but keeps the nav
 * legible against any section underneath.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-[backdrop-filter,background-color,border-color] duration-300",
        scrolled
          ? "backdrop-blur-xl bg-[var(--bg)]/75 border-b border-[var(--rule)]"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Taflan — home" className="group flex items-center gap-3">
          <span aria-hidden className="grid place-items-center w-7 h-7 rounded-md text-[10px] font-mono font-semibold tracking-wider text-white"
                style={{ background: "var(--grad)" }}>
            T
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">TAFLAN</span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-mute)] group-hover:text-[var(--ink-soft)] transition-colors">
            AI · LLC
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9 font-mono text-[11px] uppercase tracking-[0.18em]">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                {item.label}
                <span
                  aria-hidden
                  className={[
                    "absolute -bottom-1 left-0 right-0 h-px transition-transform duration-300 origin-left",
                    active ? "scale-x-100" : "scale-x-0",
                  ].join(" ")}
                  style={{ background: "var(--grad)" }}
                />
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-white/90 transition-colors"
        >
          Start a project
          <ArrowUpRight size={14} />
        </Link>

        <Link
          href="/contact"
          className="md:hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink)]"
        >
          Brief
        </Link>
      </div>
    </header>
  );
}
