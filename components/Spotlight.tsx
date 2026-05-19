"use client";

import { useEffect, useState } from "react";

/**
 * Premium radial-gradient glow that tracks the cursor — Brittany Chiang style.
 * Pointer-events are disabled so it never blocks interaction. Hidden on touch
 * devices and for users who prefer reduced motion.
 */
export default function Spotlight() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 transition duration-300"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(100, 255, 218, 0.07), transparent 80%)`,
      }}
    />
  );
}
