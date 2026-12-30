import { projects } from "@/lib/data";

/** Tangent of 22.5 degrees: keeps the lines evenly spaced when they turn at 45 degrees. */
const TURN = Math.tan(Math.PI / 8);
const n = (value: number) => value.toFixed(1);

/** Wide screens: the lines arrive from the left, climb and spread out. */
const wide = projects.map((project, i) => {
  const from = 706 + i * 17;
  const to = 262 + i * 80;
  const start = 610 + i * 17 * TURN;
  const end = start + from - to;
  const r = 26;
  const q = r * Math.SQRT1_2;
  return {
    project,
    x: 1108,
    y: to,
    path: `M-1000 ${from}H${n(start - r)}Q${n(start)} ${from} ${n(start + q)} ${n(from - q)}L${n(end - q)} ${n(to + q)}Q${n(end)} ${to} ${n(end + r)} ${to}H1108`,
  };
});

/** Phones: the lines come down from the name and turn right one after the other. */
const narrow = projects.map((project, i) => {
  const x = 12 + (projects.length - 1 - i) * 13;
  const y = 96 + i * 58;
  return { project, x: 132, y, path: `M${x} -400V${y - 16}Q${x} ${y} ${x + 16} ${y}H132` };
});

function Lines({ stops, className, viewBox, size }: { stops: typeof wide; className: string; viewBox: string; size: number }) {
  return (
    <svg className={className} viewBox={viewBox} role="group" aria-label="Map of my projects">
      {stops.map(({ project, path }, i) => (
        <g key={project.id} data-line={i}>
          <path d={path} stroke={project.line} strokeWidth={size * 0.44} fill="none" />
          <path className="train" d={path} pathLength={100} style={{ animationDelay: `${-i * 2.7}s` }} strokeWidth={size * 0.17} fill="none" />
        </g>
      ))}
      {stops.map(({ project, x, y }, i) => (
        <a key={project.id} href={`#${project.id}`} data-line={i} className="stop">
          <rect x={x - size} y={y - size * 1.2} width={size * 14} height={size * 2.4} fill="transparent" />
          <circle cx={x} cy={y} r={size * 0.48} strokeWidth={size * 0.22} />
          <text x={x + size * 1.15} y={y + size * 0.36} fontSize={size}>{project.name}</text>
        </a>
      ))}
    </svg>
  );
}

export default function NetworkMap() {
  return (
    <>
      <Lines stops={wide} className="map map-wide" viewBox="0 0 1440 860" size={29} />
      <Lines stops={narrow} className="map map-narrow" viewBox="0 0 350 420" size={20} />
    </>
  );
}
