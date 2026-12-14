"use client";

import { useState } from "react";

type Tab = "track" | "rates";

export default function HeroTrackWidget() {
  const [tab, setTab] = useState<Tab>("track");
  const [numbers, setNumbers] = useState<string[]>([""]);
  const [note, setNote] = useState<string | null>(null);

  const setNumber = (i: number, v: string) =>
    setNumbers((arr) => arr.map((n, idx) => (idx === i ? v : n)));
  const addInput = () =>
    setNumbers((arr) => (arr.length >= 10 ? arr : [...arr, ""]));

  const trackOrder = () => {
    const filled = numbers.map((n) => n.trim()).filter(Boolean);
    setNote(
      filled.length
        ? `Demo lookup for ${filled.length} tracking number${filled.length > 1 ? "s" : ""} — live tracking connects in the API phase.`
        : "Enter at least one tracking number."
    );
  };

  const getRates = () =>
    setNote("Demo estimate — connect a pricing API to return live shipping rates.");

  return (
    <div className="hero2-widget">
      <div className="tw-tabs">
        <button
          className={tab === "track" ? "tw-tab active" : "tw-tab"}
          onClick={() => { setTab("track"); setNote(null); }}
        >
          ▦ Track package
        </button>
        <button
          className={tab === "rates" ? "tw-tab active" : "tw-tab"}
          onClick={() => { setTab("rates"); setNote(null); }}
        >
          ⌲ Shipping rates
        </button>
      </div>

      {tab === "track" ? (
        <>
          {numbers.map((n, i) => (
            <input
              key={i}
              className="tw-field"
              placeholder="Tracking number"
              value={n}
              onChange={(e) => setNumber(i, e.target.value)}
            />
          ))}
          <div className="tw-meta">
            Available up to 10 tracking numbers.{" "}
            <span className="tw-add" role="button" onClick={addInput}>
              Add new input
            </span>
          </div>
          <button className="tw-btn" onClick={trackOrder}>
            Track order
          </button>
        </>
      ) : (
        <>
          <input className="tw-field" placeholder="From postcode" />
          <input className="tw-field" placeholder="To postcode" />
          <div className="tw-meta">Estimate postage before you book.</div>
          <button className="tw-btn" onClick={getRates}>
            Get rates
          </button>
        </>
      )}

      {note && <div className="tw-note">{note}</div>}
    </div>
  );
}
