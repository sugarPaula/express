"use client";

import { useState } from "react";

const SIZES = ["Small satchel", "Medium parcel", "Large parcel"];
const DESTINATIONS = ["Within the country", "International"];

export default function SendEstimator() {
  const [size, setSize] = useState(SIZES[0]);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [fromPostcode, setFromPostcode] = useState("");
  const [toPostcode, setToPostcode] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const canCalculate =
    size.trim() !== "" &&
    destination.trim() !== "" &&
    fromPostcode.trim() !== "" &&
    toPostcode.trim() !== "";

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  const closeModal = () => {
    setShowModal(false);
    // reset after the close animation so reopening is clean
    setTimeout(() => {
      setSent(false);
      setEmail("");
    }, 150);
  };

  return (
    <div className="panel">
      <h2>Get a postage estimate</h2>
      <p className="sub">Enter your parcel details and we’ll email your estimate.</p>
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
          <select value={destination} onChange={(e) => setDestination(e.target.value)}>
            {DESTINATIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>From postcode</label>
          <input
            value={fromPostcode}
            onChange={(e) => setFromPostcode(e.target.value)}
            placeholder="e.g. 100001"
          />
        </div>
        <div className="field">
          <label>To postcode</label>
          <input
            value={toPostcode}
            onChange={(e) => setToPostcode(e.target.value)}
            placeholder="e.g. 900001"
          />
        </div>
      </div>
      <button
        className="btn"
        style={{ marginTop: 18 }}
        onClick={() => setShowModal(true)}
        disabled={!canCalculate}
      >
        Calculate postage
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{sent ? "Estimate on the way" : "Where should we send it?"}</h3>
              <button className="modal-x" onClick={closeModal} aria-label="Close">
                ×
              </button>
            </div>
            {sent ? (
              <>
                <div className="modal-body">
                  <p style={{ margin: 0, color: "var(--muted)" }}>
                    Thanks! We’ll send your <b>{size}</b> postage estimate to{" "}
                    <b>{email}</b> shortly.
                  </p>
                </div>
                <div className="modal-foot">
                  <button className="btn" onClick={closeModal}>
                    Done
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={submitEmail}>
                <div className="modal-body">
                  <p style={{ margin: "0 0 16px", color: "var(--muted)" }}>
                    Enter your email and we’ll send your {size.toLowerCase()} estimate to
                    your inbox.
                  </p>
                  <div className="field">
                    <label>Email address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      autoFocus
                    />
                  </div>
                </div>
                <div className="modal-foot">
                  <button type="button" className="btn ghost" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn">
                    Send my estimate
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
