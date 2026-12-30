import type { ReactNode } from "react";

/** One drawing per project, made of lines and stations like the map. Colors come from the panel. */
const Station = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill="var(--panel)" strokeWidth={6} />
);

const janus = (
  <>
    <g transform="rotate(-10 130 110)" className="art-tap">
      <rect x={30} y={52} width={190} height={120} rx={16} fill="var(--panel-ink)" stroke="none" />
      <rect x={52} y={80} width={36} height={28} rx={5} fill="var(--panel)" stroke="none" />
      <path d="M56 146h78" stroke="var(--panel)" strokeWidth={9} />
    </g>
    {[0, 1, 2].map((i) => (
      <path key={i} className="art-wave" style={{ animationDelay: `${i * 0.18}s` }} strokeWidth={12} d={`M${246 + i * 28} ${88 - i * 15}a${36 + i * 22} ${36 + i * 22} 0 0 1 0 ${46 + i * 30}`} />
    ))}
  </>
);

const workers = [[250, 52], [312, 52], [250, 168], [312, 168]];
const nomad = (
  <>
    <path d="M62 60H158L110 146Z" strokeWidth={10} />
    <path d="M158 60H206V52H312M206 60V168H312" strokeWidth={6} opacity={0.55} />
    {[[62, 60], [158, 60], [110, 146]].map(([x, y]) => <Station key={`${x}-${y}`} x={x} y={y} r={19} />)}
    {workers.map(([x, y], i) => (
      <rect key={i} className="art-blink" style={{ animationDelay: `${i * 0.7}s` }} x={x - 18} y={y - 18} width={36} height={36} rx={6} fill="var(--panel)" strokeWidth={7} />
    ))}
  </>
);

const bars = [24, 58, 88, 44, 104, 66, 30, 74, 40];
const interview = (
  <>
    <path d="M44 22H316a24 24 0 0 1 24 24V152a24 24 0 0 1-24 24H146L98 212V176H44a24 24 0 0 1-24-24V46a24 24 0 0 1 24-24z" fill="var(--panel-ink)" stroke="none" />
    {bars.map((height, i) => (
      <path key={i} className="art-voice" style={{ animationDelay: `${i * -0.23}s` }} stroke="var(--panel)" strokeWidth={11} d={`M${64 + i * 29} ${99 - height / 2}v${height}`} />
    ))}
  </>
);

const players = [[62, 110], [130, 52], [130, 110], [130, 168], [212, 78], [212, 142], [284, 110]];
const takwira = (
  <>
    <path d="M20 18H340V202H20zM180 18V202M20 68H58V152H20M340 68H302V152H340" strokeWidth={5} opacity={0.55} strokeLinejoin="miter" />
    <path className="art-pass" pathLength={100} d="M62 110L130 52L212 78L284 110L212 142L130 168Z" strokeWidth={7} />
    {players.map(([x, y]) => <Station key={`${x}-${y}`} x={x} y={y} r={13} />)}
  </>
);

const hunter = (
  <>
    {Array.from({ length: 8 }, (_, i) => {
      const y = 26 + i * 24;
      return (
        <g key={i}>
          <path strokeWidth={6} d={`M28 ${y}H96L${96 + Math.abs(110 - y)} 110H262`} />
          <circle cx={28} cy={y} r={8} fill="var(--panel-ink)" stroke="none" />
        </g>
      );
    })}
    <path d="M200 110H280" strokeWidth={15} />
    <circle cx={304} cy={110} r={30} fill="var(--panel-ink)" stroke="none" />
    <path d="M291 111l9 10l18-21" stroke="var(--panel)" strokeWidth={8} />
  </>
);

const drawings: Record<string, ReactNode> = { janus, "nomad-lab": nomad, interviewprep: interview, takwira, "internship-hunter": hunter };

export default function Art({ id }: { id: string }) {
  if (id === "convoi") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="screenshot" src="/projects/convoi.webp" width={1600} height={1000} loading="lazy" alt="Convoi: the list of transports, with the driver, the goods and the status of each one" />;
  }
  return (
    <svg className="art" viewBox="0 0 360 224" aria-hidden="true" fill="none" stroke="var(--panel-ink)" strokeLinecap="round" strokeLinejoin="round">
      {drawings[id]}
    </svg>
  );
}
