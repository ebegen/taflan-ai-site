"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle cursor-follow radial gradient on the hero. CSS variables
 * track pointer position so the gradient updates without re-rendering
 * any React tree. Pointer-fine media query gates this — touch devices
 * skip the listener (no cursor to follow).
 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia?.("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        background:
          "radial-gradient(600px circle at var(--mx, 50%) var(--my, 0%), rgba(139,92,246,0.18) 0%, rgba(6,182,212,0.10) 30%, transparent 70%)",
        transition: "background 0.05s linear",
      }}
    />
  );
}
