import TerminalWindow from "@/components/TerminalWindow";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <TerminalWindow
      id="skills"
      path="~/skills"
      command="env | grep SKILLS"
    >
      <div className="grid gap-7 sm:grid-cols-2">
        {skillGroups.map(({ label, command, icon: Icon, skills }) => (
          <div key={label}>
            <div className="mb-3 flex items-center gap-2">
              <Icon size={16} className="text-accent" strokeWidth={1.8} />
              <h3 className="font-mono text-xs uppercase tracking-wider text-soft">
                SKILLS_{command}
              </h3>
            </div>
            <p className="mb-3 font-mono text-[11px] text-muted">
              <span className="text-term-flag"># </span>
              {label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s} className="pill cursor-default">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </TerminalWindow>
  );
}
