"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { useTypewriter } from "@/hooks/useTypewriter";
import Nav from "./Nav";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  const { output, typing, done } = useTypewriter(profile.name, {
    speed: 70,
    startDelay: 250,
  });

  return (
    <header className="flex min-h-screen flex-col justify-between py-16 lg:max-h-screen lg:py-24">
      <div>
        {/* Boot prompt */}
        <p className="mb-5 font-mono text-xs text-muted">
          <span className="text-term-user">nacef@portfolio</span>
          <span className="text-term-sym">:</span>
          <span className="text-term-path">~</span>
          <span className="text-term-sym">$ </span>
          <span className="text-soft">whoami</span>
        </p>

        {/* Name — fast terminal type, then settles into the polished font */}
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          <span className={done ? "glow-accent" : ""}>
            {output || " "}
          </span>
          {typing && (
            <span className="ml-1 inline-block h-9 w-2.5 animate-blink bg-accent align-middle sm:h-11" />
          )}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="mt-3 text-lg font-medium text-soft sm:text-xl">
            {profile.title}
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            {profile.bio}
          </p>

          <div className="mt-12">
            <Nav />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12 lg:mt-0"
      >
        <SocialLinks />
      </motion.div>
    </header>
  );
}
