import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import TerminalWindow from "@/components/TerminalWindow";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <TerminalWindow id="contact" path="~/contact" command="./contact.sh">
      <div className="space-y-6">
        <p className="leading-relaxed text-muted">
          <span className="font-mono text-accent">{">"} </span>
          I&apos;m looking for a{" "}
          <span className="text-soft">summer internship</span> in DevOps,
          Cloud, or Backend Engineering. Inbox is open — let&apos;s talk
          infrastructure.
        </p>

        <ul className="space-y-3 font-mono text-sm">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-soft transition-colors hover:text-accent"
            >
              <Mail size={16} className="text-accent" />
              {profile.email}
              <ArrowUpRight
                size={14}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </a>
          </li>
          <li className="inline-flex items-center gap-3 text-muted">
            <Phone size={16} className="text-accent" />
            {profile.phone}
          </li>
          <li className="inline-flex items-center gap-3 text-muted">
            <MapPin size={16} className="text-accent" />
            {profile.location}
          </li>
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-md border border-accent/60 px-5 py-2.5 font-mono text-sm text-accent transition-all duration-300 hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(100,255,218,0.25)]"
        >
          $ sudo hire nacef
        </a>

        <p className="border-t border-line pt-6 font-mono text-[11px] text-muted">
          Built with Next.js, Tailwind CSS &amp; Framer Motion · Deployed on
          Vercel · {new Date().getFullYear()}
        </p>
      </div>
    </TerminalWindow>
  );
}
