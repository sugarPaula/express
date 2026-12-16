"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageHead from "@/components/PageHead";
import { loadShipments, findShipment } from "@/lib/shipmentsStore";
import {
  TRACKING_STAGES,
  statusTone,
  type Shipment,
  type StageKey,
} from "@/lib/sampleData";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function Journey({ shipment }: { shipment: Shipment }) {
  const byStage = (k: StageKey) => shipment.events.filter((e) => e.stage === k);
  const done = TRACKING_STAGES.map((s) => byStage(s.key).length > 0);

  return (
    <ol className="journey">
      {TRACKING_STAGES.map((stage, i) => {
        const evs = byStage(stage.key);
        const isDone = done[i];
        const delivered = stage.key === "delivered" && isDone;
        const lineOn = done[i + 1]; // segment leading to the next stage
        return (
          <li
            key={stage.key}
            className={`jstage${isDone ? " done" : ""}${delivered ? " delivered" : ""}${
              lineOn ? " line-on" : ""
            }`}
          >
            <span className="jnode">{delivered && <CheckIcon />}</span>
            <div className="jbody">
              <h3 className="jstage-title">{stage.label}</h3>
              {evs.length === 0 ? (
                <p className="jpending">Pending</p>
              ) : (
                evs.map((e) => (
                  <div className="jevent" key={e.id}>
                    <div className="jevent-title">{e.title}</div>
                    <div className="jevent-meta">
                      {e.location ? `${e.location} • ` : ""}
                      {e.timestamp}
                    </div>
                  </div>
                ))
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Overview({ shipment }: { shipment: Shipment }) {
  const ordered = TRACKING_STAGES.flatMap((s) =>
    shipment.events.filter((e) => e.stage === s.key),
  );
  const latest = ordered[ordered.length - 1];
  const done = TRACKING_STAGES.map(
    (s) => shipment.events.filter((e) => e.stage === s.key).length > 0,
  );

  return (
    <div className="ov">
      <span className={`status stone-${statusTone[shipment.status]} ov-status`}>
        {shipment.status}
      </span>

      {latest ? (
        <div className="ov-latest">
          <div className="ov-label">Latest update</div>
          <div className="jevent-title">{latest.title}</div>
          <div className="jevent-meta">
            {latest.location ? `${latest.location} • ` : ""}
            {latest.timestamp}
          </div>
        </div>
      ) : (
        <p className="jpending">No tracking updates yet.</p>
      )}

      <ol className="ministeps">
        {TRACKING_STAGES.map((s, i) => (
          <li key={s.key} className={done[i] ? "done" : ""}>
            <span className="mdot" />
            {s.label}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TrackExperience() {
  const params = useSearchParams();
  const initialCode = params.get("code") ?? "";

  const [query, setQuery] = useState(initialCode);
  const [submitted, setSubmitted] = useState<string>(initialCode.trim());
  const [list, setList] = useState<Shipment[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<"overview" | "journey">("journey");
  const [detailsOpen, setDetailsOpen] = useState(true);

  useEffect(() => {
    setList(loadShipments());
    setHydrated(true);
  }, []);

  const result = useMemo(
    () => (submitted ? findShipment(list, submitted) ?? null : null),
    [submitted, list],
  );

  const doSearch = (code: string) => {
    setSubmitted(code.trim());
    setView("journey");
  };

  const reset = () => {
    setSubmitted("");
    setQuery("");
  };

  // Result view
  if (hydrated && result) {
    return (
      <main className="wrap section trackwrap">
        <button className="backlink" onClick={reset}>
          ← Tracking
        </button>

        <div className="trackcard">
          <div className="trackcard-top">
            <div className="eyebrow">Tracking number</div>
            <div className="trackcard-id">{result.trackingId}</div>
          </div>
          <div className="trackcard-main">
            <div className="trackcard-row">
              <h2 style={{ margin: 0 }}>Tracking</h2>
              <div className="seg">
                <button
                  className={view === "overview" ? "seg-on" : ""}
                  onClick={() => setView("overview")}
                >
                  Overview
                </button>
                <button
                  className={view === "journey" ? "seg-on" : ""}
                  onClick={() => setView("journey")}
                >
                  Journey
                </button>
              </div>
            </div>
            {view === "journey" ? <Journey shipment={result} /> : <Overview shipment={result} />}
          </div>
        </div>

        <div className="detailblock">
          <button className="detailhead" onClick={() => setDetailsOpen((o) => !o)}>
            <span>Details</span>
            <Chevron open={detailsOpen} />
          </button>
          {detailsOpen && (
            <div className="detailbody">
              <div className="detailrow">
                <small>Tracking number</small>
                <b>{result.trackingId}</b>
              </div>
              <div className="detailrow">
                <small>Delivery destination</small>
                <b>{result.destination}</b>
              </div>
              <div className="detailrow">
                <small>Recipient</small>
                <b>{result.recipient || "—"}</b>
              </div>
              <div className="detailrow">
                <small>Service and features</small>
                <b>{result.service}</b>
              </div>
              <div className="detailrow">
                <small>Status</small>
                <b>{result.status}</b>
              </div>
            </div>
          )}
        </div>
      </main>
    );
  }

  // Search view
  return (
    <>
      <PageHead
        eyebrow="Track"
        title="Track your parcel"
        desc="Enter your tracking number to check its latest status."
      />
      <main className="wrap section">
        <div className="panel">
          <h2>Where is your item?</h2>
          <p className="sub">
            Your tracking number is on your lodgement receipt or sender confirmation email.
          </p>
          <div className="trackinput">
            <input
              placeholder="Enter tracking number"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") doSearch(query);
              }}
            />
            <button onClick={() => doSearch(query)}>Track item</button>
          </div>
          {hydrated && submitted && !result && (
            <div className="notice show">
              No shipment found for “{submitted}”. Check the number and try again.
            </div>
          )}
          <p className="trackhint">
            Demo tip: try{" "}
            <button
              type="button"
              className="linklike"
              onClick={() => {
                setQuery("SX100045674");
                doSearch("SX100045674");
              }}
            >
              SX100045674
            </button>
          </p>
        </div>
      </main>
    </>
  );
}
