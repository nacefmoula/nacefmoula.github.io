/** Metro lines followed on the view of Tunis by night (1600 x 900), so that trains can run on them. */
const lines = [
  { color: "#ff7ccb", seconds: 26, d: "M760 452L690 440L641 473L612 495L590 517L584 552L575 583L546 616L522 649L514 675L541 700L571 740L566 782L543 810L524 846L528 883" },
  { color: "#7dffb5", seconds: 30, d: "M271 239L300 266L348 296L378 320L433 334L486 341L564 352L640 370L694 376L742 400" },
  { color: "#7df6f2", seconds: 34, d: "M762 446L800 464L900 482L1100 517L1240 543L1340 559L1433 559L1501 525L1565 484L1600 474" },
  { color: "#ff9d95", seconds: 20, d: "M951 281L931 292L901 307L853 304L817 332L839 353L775 368L763 385L746 398" },
  { color: "#86ccff", seconds: 24, d: "M686 440L655 468L626 492L600 516L594 551L587 598L579 630L607 641L625 666L630 690L686 685L732 685" },
];

export default function Night() {
  return (
    <div className="night" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/janus/city-night.webp" width={1600} height={900} alt="" fetchPriority="high" />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        {lines.map((line) =>
          [0, 1].map((train) => (
            <path key={line.d + train} d={line.d} pathLength={100} stroke={line.color}
              style={{ animationDuration: `${line.seconds}s`, animationDelay: `${(-line.seconds * (train * 2 + 1)) / 4}s` }} />
          )),
        )}
      </svg>
    </div>
  );
}
