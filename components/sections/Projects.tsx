"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import TerminalWindow from "@/components/TerminalWindow";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <TerminalWindow
      id="projects"
      path="~/projects"
      command="cd ./projects && ls -la"
    >
      <div className="space-y-6">
        {projects.map((p, i) => (
          <motion.a
            key={p.name}
            {...(p.repo && { href: p.repo, target: "_blank", rel: "noreferrer noopener" })}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group block rounded-lg border border-line bg-elevated/60 p-6 transition-all duration-300 hover:border-accent/50 hover:bg-elevated"
          >
            {/* The card repeats the text below: hidden from screen readers */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/projects/${p.image}`}
              alt=""
              width={410}
              height={226}
              loading="lazy"
              className="mb-5 w-full max-w-[410px] rounded-lg"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 font-mono text-[11px] text-muted">
                  <span className="text-term-flag">drwxr-xr-x</span>{" "}
                  nacef nacef{" "}
                  <span className="text-term-path">{p.year}</span>
                </p>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-soft transition-colors group-hover:text-accent">
                  {p.name}
                  {p.featured && (
                    <Star
                      size={14}
                      className="fill-accent text-accent"
                      aria-label="Featured project"
                    />
                  )}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {p.tag}
                </p>
              </div>
              {p.repo && (
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {p.description}
            </p>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="shrink-0 font-mono text-xs text-term-flag">
                  challenge:
                </dt>
                <dd className="leading-relaxed text-muted">{p.challenge}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0 font-mono text-xs text-accent">
                  solution:
                </dt>
                <dd className="leading-relaxed text-soft">{p.solution}</dd>
              </div>
            </dl>

            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li
                  key={t}
                  className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </motion.a>
        ))}

        <a
          href="https://github.com/nacefmoula"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:underline"
        >
          $ git remote -v <span className="text-muted">→ view all repos</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </TerminalWindow>
  );
}
