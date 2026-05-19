"use client";

import { navItems } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";

const ids = navItems.map((n) => n.id);

export default function Nav() {
  const active = useActiveSection(ids);

  return (
    <nav aria-label="Section navigation" className="hidden lg:block">
      <ul className="space-y-4">
        {navItems.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className="group flex items-center py-1"
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`mr-4 h-px bg-muted transition-all duration-300 ${
                    isActive
                      ? "w-16 bg-accent"
                      : "w-8 group-hover:w-12 group-hover:bg-soft"
                  }`}
                />
                <span
                  className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                    isActive
                      ? "text-accent"
                      : "text-muted group-hover:text-soft"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
