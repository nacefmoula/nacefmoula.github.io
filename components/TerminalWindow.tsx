"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

interface Props {
  id: string;
  /** the path shown in the window title bar, e.g. "~/about" */
  path: string;
  /** the command a recruiter can "run", e.g. "cat about.txt" */
  command: string;
  children: React.ReactNode;
}

/**
 * An IDE/terminal-style window. The command line is a real button — recruiters
 * who don't want to type can click it to (re)play the typing animation. The
 * section content fades up once the command finishes typing.
 */
export default function TerminalWindow({
  id,
  path,
  command,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [triggered, setTriggered] = useState(false);

  const { output, typing, done, restart } = useTypewriter(command, {
    autoStart: false,
    speed: 34,
  });

  // Auto-run the command the first time the section scrolls into view.
  useEffect(() => {
    if (inView && !triggered) {
      setTriggered(true);
      restart();
    }
  }, [inView, triggered, restart]);

  return (
    <section id={id} ref={ref} className="scroll-mt-24">
      <div className="terminal-card shadow-2xl shadow-black/40">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-line bg-elevated px-4 py-3">
          <span className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </span>
          <span className="ml-2 font-mono text-xs text-muted">
            nacef@ubuntu: <span className="text-term-path">{path}</span>
          </span>
        </div>

        {/* Body */}
        <div className="px-5 py-6 sm:px-7 sm:py-8">
          <button
            type="button"
            onClick={restart}
            title="Click to re-run this command"
            className="group mb-6 flex w-full items-center gap-2 text-left font-mono text-sm"
          >
            <span className="text-term-user">nacef@ubuntu</span>
            <span className="text-term-sym">:</span>
            <span className="text-term-path">{path}</span>
            <span className="text-term-sym">$</span>
            <span className="text-soft transition-colors group-hover:text-accent">
              {triggered ? output : command}
            </span>
            {typing && (
              <span className="inline-block h-4 w-2 animate-blink bg-accent align-middle" />
            )}
          </button>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={
              done || !triggered
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
