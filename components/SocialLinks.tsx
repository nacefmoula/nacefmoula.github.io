"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

export default function SocialLinks() {
  return (
    <ul className="flex items-center gap-5">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer noopener"
            aria-label={label}
            className="block text-muted transition-all duration-300 hover:-translate-y-1 hover:text-accent"
          >
            <Icon size={22} strokeWidth={1.6} />
          </a>
        </li>
      ))}
    </ul>
  );
}
