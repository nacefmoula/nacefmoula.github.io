"use client";

import { useEffect, useState } from "react";

/** What happens to each send on a bad network, in order. */
const trips = [
  { fate: "lost", text: "Send 1 got lost on the way. The phone keeps the call and tries again." },
  { fate: "unanswered", text: "Send 2 arrived, but the answer got lost. The phone cannot know, so it tries again." },
  { fate: "answered", text: "Send 3 carries the same number. The office already has it, and says so." },
] as const;
const TRIP = 2100;
/** Part of the trip after which the second send reaches the office. */
const ARRIVAL = 0.42;

export default function RetryDemo() {
  const [trip, setTrip] = useState(-1);
  const [presses, setPresses] = useState(0);
  const [received, setReceived] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (trip < 0 || done) return;
    const next = setTimeout(() => (trip < trips.length - 1 ? setTrip(trip + 1) : setDone(true)), TRIP);
    const arrival = trips[trip].fate === "unanswered" ? setTimeout(() => setReceived(1), TRIP * ARRIVAL) : undefined;
    return () => { clearTimeout(next); clearTimeout(arrival); };
  }, [trip, done]);

  const press = () => {
    if (done) return;
    setPresses(presses + 1);
    if (trip < 0) setTrip(0);
  };
  const restart = () => { setTrip(-1); setPresses(0); setReceived(0); setDone(false); };

  let message = "Press as many times as you like. The network is very bad.";
  if (trip >= 0) message = trips[trip].text;
  if (done) message = `You pressed ${presses === 1 ? "once" : `${presses} times`}, the phone sent it 3 times, and the office has exactly one call.`;

  return (
    <div className="demo retry-demo">
      <div className="retry-stage">
        <button type="button" className="sos" onClick={press} aria-label="SOS, send an emergency call">SOS</button>
        <div className="wire" aria-hidden="true">
          {trip >= 0 && !done && <span key={trip} className={trips[trip].fate} style={{ animationDuration: `${TRIP}ms` }}>7F3A</span>}
        </div>
        <div className="office">
          <span>Office</span>
          <strong>{received}</strong>
          <span>{received === 1 ? "call received" : "calls received"}</span>
        </div>
      </div>
      <p className="result" aria-live="polite"><strong>{message}</strong></p>
      {done && <button type="button" className="again" onClick={restart}>Start again</button>}
    </div>
  );
}
