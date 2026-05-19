import TerminalWindow from "@/components/TerminalWindow";
import { aboutText } from "@/lib/data";

export default function About() {
  return (
    <TerminalWindow id="about" path="~/about" command="cat about.txt">
      <div className="space-y-4 leading-relaxed text-muted">
        {aboutText.split("\n\n").map((para, i) => (
          <p key={i}>{para.replace(/\n/g, " ")}</p>
        ))}
      </div>
    </TerminalWindow>
  );
}
