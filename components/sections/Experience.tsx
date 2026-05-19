import TerminalWindow from "@/components/TerminalWindow";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <TerminalWindow
      id="experience"
      path="~/experience"
      command="cat experience.log"
    >
      <ol className="relative space-y-8 border-l border-line pl-6">
        {experience.map((item) => (
          <li key={item.org} className="relative">
            <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-base" />
            <p className="font-mono text-xs text-muted">{item.period}</p>
            <h3 className="mt-1 font-semibold text-soft">
              {item.role}
            </h3>
            <p className="font-mono text-sm text-accent">{item.org}</p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
              {item.points.map((pt, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent">▸</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.tech.map((t) => (
                <li
                  key={t}
                  className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </TerminalWindow>
  );
}
