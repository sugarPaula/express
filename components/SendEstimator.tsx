"use client";

import { useState } from "react";

const SIZES = ["Small satchel", "Medium parcel", "Large parcel"];
const DESTINATIONS = ["Within the country", "International"];

export default function SendEstimator() {
  const [size, setSize] = useState(SIZES[0]);
  const [message, setMessage] = useState<string | null>(null);

  const calculate = () =>
    setMessage(
      `Your ${size} quote request is ready. Connect a pricing API to return live rates.`
    );

  return (
    <div className="panel">
      <h2>Get a postage estimate</h2>
      <p className="sub">
        Choose parcel details to view a sample estimate. Demo only — not a live quote.
      </p>
      <div className="formgrid">
        <div className="field">
          <label>Parcel size</label>
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            {SIZES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Destination</label>
          <select>
            {DESTINATIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>From postcode</label>
          <input placeholder="e.g. 100001" />
        </div>
        <div className="field">
          <label>To postcode</label>
          <input placeholder="e.g. 900001" />
        </div>
      </div>
      <button className="btn" style={{ marginTop: 18 }} onClick={calculate}>
        Calculate postage
      </button>
      <div className={message ? "notice show" : "notice"}>{message}</div>
    </div>
  );
}
