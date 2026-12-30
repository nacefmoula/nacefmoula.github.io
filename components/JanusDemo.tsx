"use client";

import { useState } from "react";

type Card = "valid" | "expired" | "stolen";

const cards: { id: Card; label: string; image: string }[] = [
  { id: "valid", label: "Valid pass", image: "sco" },
  { id: "expired", label: "Expired pass", image: "uni" },
  { id: "stolen", label: "Stolen card", image: "civil" },
];

/** Real screens of the inspector app, and what they mean. */
const screens = {
  ready: "Ready. Pick a card to check it.",
  valid: "Valid. The office answered: the pass runs until 8 January.",
  expired: "Expired. The office answered: the pass ended on 20 December.",
  blocked: "Blocked. The office says that this card was lost or stolen.",
  "ready-offline": "No network. The phone keeps working with the last list it received.",
  later: "To be checked later. The passenger travels on, and the check waits on the phone.",
  "blocked-offline": "Blocked, without any network: this card is on the list kept by the phone.",
} as const;
type Screen = keyof typeof screens;

const answer = (card: Card, online: boolean): Screen => {
  if (online) return card === "stolen" ? "blocked" : card;
  return card === "stolen" ? "blocked-offline" : "later";
};

export default function JanusDemo() {
  const [online, setOnline] = useState(true);
  const [screen, setScreen] = useState<Screen>("ready");
  const [waiting, setWaiting] = useState(0);
  const [sent, setSent] = useState(0);

  const check = (card: Card) => {
    setScreen(answer(card, online));
    setSent(0);
    if (!online) setWaiting((count) => count + 1);
  };
  const flip = () => {
    setOnline(!online);
    setScreen(online ? "ready-offline" : "ready");
    setSent(online ? 0 : waiting);
    setWaiting(0);
  };

  return (
    <div className="demo janus-demo">
      <div className="controls">
        <button type="button" role="switch" aria-checked={online} className="switch" onClick={flip}>
          <span className="knob" />
          <span>{online ? "Network on" : "Network off"}</span>
        </button>
        <p className="hint">{online ? "Switch it off, then check a card." : "Now check a card."}</p>
        <div className="cards">
          {cards.map((card) => (
            <button type="button" key={card.id} onClick={() => check(card.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/janus/card-${card.image}.webp`} width={480} height={303} alt="" />
              {card.label}
            </button>
          ))}
        </div>
        <p className="result" aria-live="polite">
          <strong>{screens[screen]}</strong>
          {waiting > 0 && <span>Waiting on the phone: {waiting}</span>}
          {sent > 0 && <span>Network back: {sent === 1 ? "the check has" : `the ${sent} checks have`} reached the office.</span>}
        </p>
      </div>
      <div className="phone">
        {(Object.keys(screens) as Screen[]).map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={name} src={`/janus/${name}.webp`} width={618} height={1373} alt={name === screen ? `Janus on the phone. ${screens[name]}` : ""} data-shown={name === screen || undefined} />
        ))}
      </div>
    </div>
  );
}
