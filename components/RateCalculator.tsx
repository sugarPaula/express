"use client";

import { useState } from "react";
import Link from "next/link";

type Band = "Local" | "National" | "International";
const RATES: Record<Band, { base: number; per: number }> = {
  Local: { base: 4, per: 0.8 },
  National: { base: 7, per: 1.4 },
  International: { base: 18, per: 3.2 },
};

export default function RateCalculator() {
  const [weight, setWeight] = useState("2");
  const [band, setBand] = useState<Band>("National");

  const w = Math.max(0, parseFloat(weight) || 0);
  const r = RATES[band];
  const price = r.base + w * r.per;

  return (
    <div className="calcwrap">
      <div className="calc-row">
        <div className="calc-field">
          <label>Parcel weight (kg)</label>
          <input
            type="number"
            min="0"
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>
        <div className="calc-field">
          <label>Destination</label>
          <select value={band} onChange={(e) => setBand(e.target.value as Band)}>
            {(Object.keys(RATES) as Band[]).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="calc-out">
        <b>${price.toFixed(2)}</b>
        <span>estimated · demo rate</span>
      </div>
      <Link
        className="pill-btn pill-dark"
        href="/send"
        style={{ width: "100%", justifyContent: "center" }}
      >
        Book this shipment <span className="chev">»</span>
      </Link>
    </div>
  );
}
