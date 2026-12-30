"use client";

import { useState } from "react";

const screens = [
  { id: "transports", label: "Transports", alt: "The list of transports, with the driver, the goods and the status of each one" },
  { id: "invoices", label: "Invoices", alt: "The invoices, with their due date and what remains to be paid" },
  { id: "result", label: "Result", alt: "Revenue, estimated costs and result for the month" },
  { id: "drivers", label: "Drivers", alt: "The drivers, with the documents that will soon expire" },
];

export default function Screens() {
  const [shown, setShown] = useState(screens[0]);
  return (
    <div className="screens">
      <div className="choices" role="group" aria-label="Screens of Convoi">
        {screens.map((screen) => (
          <button type="button" key={screen.id} aria-pressed={screen === shown} onClick={() => setShown(screen)}>{screen.label}</button>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={shown.id} src={`/convoi/${shown.id}.webp`} width={1600} height={1000} alt={shown.alt} loading="lazy" />
    </div>
  );
}
