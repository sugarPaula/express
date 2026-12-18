"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageHead from "@/components/PageHead";
import { apiTrack } from "@/lib/apiClient";
import {
  stageTone,
  orderedStages,
  isDeliveredStatus,
  formatWeight,
  type Shipment,
} from "@/lib/types";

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

function journeyGroups(shipment: Shipment) {
  // Use the shipment's ordered status groups, plus any stray group a step may
  // reference that isn't registered (shouldn't normally happen).
  const extra = orderedStages(shipment.events).filter((g) => !shipment.statuses.includes(g));
  return [...shipment.statuses, ...extra];
}

function Journey({ shipment }: { shipment: Shipment }) {
  const groups = journeyGroups(shipment);
  const currentIndex = groups.indexOf(shipment.status);
  // A status is "reached" if it has steps, or it's at/before the current status.
  const reached = groups.map(
    (g, i) => shipment.events.some((e) => e.stage === g) || (currentIndex >= 0 && i <= currentIndex),
  );

  return (
    <ol className="journey">
      {groups.map((group, i) => {
        const evs = shipment.events.filter((e) => e.stage === group);
        const isCurrent = i === currentIndex;
        const delivered =
          reached[i] && (isDeliveredStatus(group) || (isCurrent && isDeliveredStatus(shipment.status)));
        const lineOn = reached[i + 1]; // segment leading into the next reached group
        return (
          <li
            key={group}
            className={`jstage${reached[i] ? " done" : ""}${isCurrent ? " current" : ""}${
              delivered ? " delivered" : ""
            }${lineOn ? " line-on" : ""}`}
          >
            <span className="jnode">{delivered && <CheckIcon />}</span>
            <div className="jbody">
              <h3 className="jstage-title">{group}</h3>
              {evs.length > 0 ? (
                evs.map((e) => (
                  <div className="jevent" key={e.id}>
                    <div className="jevent-title">{e.title}</div>
                    <div className="jevent-meta">
                      {e.location ? `${e.location} • ` : ""}
                      {e.timestamp}
                    </div>
                  </div>
                ))
              ) : (
                <p className="jpending">
                  {isCurrent ? "Current status" : reached[i] ? "Completed" : "Pending"}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Overview({ shipment }: { shipment: Shipment }) {
  const groups = journeyGroups(shipment);
  const currentIndex = groups.indexOf(shipment.status);
  const reached = (g: string, i: number) =>
    shipment.events.some((e) => e.stage === g) || (currentIndex >= 0 && i <= currentIndex);
  const latest = shipment.events[shipment.events.length - 1];

  return (
    <div className="ov">
      <span
        className={`status stone-${stageTone(shipment.status, shipment.statuses)} ov-status`}
      >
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

      {groups.length > 0 && (
        <ol className="ministeps">
          {groups.map((g, i) => (
            <li key={g} className={reached(g, i) ? "done" : ""}>
              <span className="mdot" />
              {g}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default function TrackExperience() {
  const params = useSearchParams();
  const initialCode = params.get("code") ?? "";

  const [query, setQuery] = useState(initialCode);
  const [submitted, setSubmitted] = useState<string>(initialCode.trim());
  const [result, setResult] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<"overview" | "journey">("journey");
  const [detailsOpen, setDetailsOpen] = useState(true);

  const lookup = useCallback(async (code: string) => {
    const c = code.trim();
    if (!c) return;
    setLoading(true);
    setError(null);
    setView("journey");
    try {
      const shipment = await apiTrack(c);
      setResult(shipment);
    } catch (e) {
      setResult(null);
      setError((e as Error).message || "Something went wrong. Please try again.");
    } finally {
      setSearched(true);
      setLoading(false);
    }
  }, []);

  // Deep link: /track?code=...
  useEffect(() => {
    if (submitted) lookup(submitted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doSearch = (code: string) => {
    setSubmitted(code.trim());
    lookup(code);
  };

  const reset = () => {
    setSubmitted("");
    setQuery("");
    setResult(null);
    setSearched(false);
    setError(null);
  };

  // Result view
  if (result) {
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
                <small>Size and weight</small>
                <b>{formatWeight(result.weight) || "Not provided"}</b>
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
            <button onClick={() => doSearch(query)} disabled={loading}>
              {loading ? "Tracking…" : "Track item"}
            </button>
          </div>
          {!loading && searched && error && (
            <div className="notice show">{error}</div>
          )}
          {!loading && searched && !error && !result && (
            <div className="notice show">
              No shipment found for “{submitted}”. Check the number and try again.
            </div>
          )}
        </div>
      </main>
    </>
  );
}
