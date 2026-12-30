"use client";

import { useEffect, useState } from "react";

const controls = ["Control 1", "Control 2", "Control 3"];
const workers = ["Worker 1", "Worker 2"];
const apps = ["Website", "API", "Accounts", "Files"];
/** Two control machines out of three must agree before anything moves. */
const MAJORITY = 2;
const MOVE = 900;

/** Worker of each application, or null while it waits for one. */
type Places = (string | null)[];

export default function ClusterDemo() {
  const [down, setDown] = useState<string[]>([]);
  const [places, setPlaces] = useState<Places>(["Worker 1", "Worker 2", "Worker 1", "Worker 2"]);

  const alive = workers.filter((name) => !down.includes(name));
  const decides = controls.filter((name) => !down.includes(name)).length >= MAJORITY;
  const stuck = places.some((place) => place === null);

  useEffect(() => {
    if (!stuck || !decides || !alive.length) return;
    const timer = setTimeout(() => setPlaces((current) => {
      const next = [...current];
      next.forEach((place, i) => {
        if (place) return;
        const load = (name: string) => next.filter((other) => other === name).length;
        next[i] = [...alive].sort((a, b) => load(a) - load(b))[0];
      });
      return next;
    }), MOVE);
    return () => clearTimeout(timer);
  }, [stuck, decides, alive]);

  const flip = (name: string) => {
    const off = !down.includes(name);
    setDown(off ? [...down, name] : down.filter((other) => other !== name));
    if (off) setPlaces(places.map((place) => (place === name ? null : place)));
  };

  let message = "Everything runs. Click a machine to switch it off.";
  if (down.length) message = "One machine less, and every application still runs.";
  if (stuck) message = "Nomad saw it. The applications are moving to a machine that works.";
  if (!decides) message = stuck
    ? "Without two control machines nobody can decide, so these applications wait. Switch one back on."
    : "Without two control machines nothing new can start, but what runs keeps running.";
  if (!alive.length) message = "No worker is left. The applications wait for a machine to come back.";

  const machine = (name: string) => (
    <button type="button" key={name} className="machine" aria-pressed={!down.includes(name)} onClick={() => flip(name)}>
      <span className="light" />{name}
      <span className="state">{down.includes(name) ? "off" : "on"}</span>
    </button>
  );

  return (
    <div className="demo cluster-demo">
      <div className="cluster">
        <div className="control-row">{controls.map(machine)}</div>
        <div className="worker-row">
          {workers.map((name) => (
            <div key={name} className="worker" data-off={down.includes(name) || undefined}>
              {machine(name)}
              <ul>{apps.filter((_, i) => places[i] === name).map((app) => <li key={app}>{app}</li>)}</ul>
            </div>
          ))}
        </div>
        <ul className="queue" aria-label="Applications waiting for a machine">
          {apps.filter((_, i) => places[i] === null).map((app) => <li key={app}>{app}</li>)}
        </ul>
      </div>
      <p className="result" aria-live="polite"><strong>{message}</strong><span>Simplified model of the lab, which also has an entry machine and an admin machine.</span></p>
    </div>
  );
}
