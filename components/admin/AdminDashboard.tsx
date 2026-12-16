"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import {
  sampleShipments,
  sampleStats,
  adminTabCopy,
  statusTone,
  SHIPMENT_STATUSES,
  type AdminTab,
  type Shipment,
  type ShipmentStatus,
} from "@/lib/sampleData";
import { ADMIN_SESSION_KEY } from "./LoginForm";

function genTrackingId() {
  const n = Math.floor(100000000 + Math.random() * 900000000);
  return `SX${n}`;
}

function nowLabel() {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const NAV_TABS: { tab: AdminTab; label: string }[] = [
  { tab: "overview", label: "Overview" },
  { tab: "shipments", label: "Shipments" },
];

function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

const PROGRESS: ShipmentStatus[] = [
  "Awaiting pickup",
  "In transit",
  "Out for delivery",
  "Delivered",
];

function ShipmentTable({
  shipments,
  onStatusChange,
  onView,
}: {
  shipments: Shipment[];
  onStatusChange?: (trackingId: string, status: ShipmentStatus) => void;
  onView?: (trackingId: string) => void;
}) {
  if (shipments.length === 0) {
    return (
      <div className="panel" style={{ marginTop: 4, textAlign: "center" }}>
        <b>No shipments yet</b>
        <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>
          Create your first shipment to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="tablewrap">
      <table>
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Destination</th>
            <th>Service</th>
            <th>Status</th>
            <th>Last update</th>
            {onView && <th aria-label="Actions" />}
          </tr>
        </thead>
        <tbody>
          {shipments.map((s) => (
            <tr key={s.trackingId}>
              <td style={{ fontWeight: 700 }}>{s.trackingId}</td>
              <td>
                <div style={{ fontWeight: 600 }}>{s.destination}</div>
                {s.recipient && (
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{s.recipient}</div>
                )}
              </td>
              <td>{s.service}</td>
              <td>
                {onStatusChange ? (
                  <select
                    className={`status-select stone-${statusTone[s.status]}`}
                    value={s.status}
                    onChange={(e) =>
                      onStatusChange(s.trackingId, e.target.value as ShipmentStatus)
                    }
                    aria-label={`Status for ${s.trackingId}`}
                  >
                    {SHIPMENT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`status stone-${statusTone[s.status]}`}>{s.status}</span>
                )}
              </td>
              <td style={{ whiteSpace: "nowrap", color: "var(--muted)" }}>{s.lastUpdate}</td>
              {onView && (
                <td style={{ textAlign: "right" }}>
                  <button className="rowbtn" onClick={() => onView(s.trackingId)}>
                    View
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CreateShipmentModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (data: Omit<Shipment, "trackingId" | "lastUpdate">) => void;
}) {
  const [recipient, setRecipient] = useState("");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState("Standard");
  const [status, setStatus] = useState<ShipmentStatus>("Awaiting pickup");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onCreate({
      recipient: recipient.trim(),
      destination: destination.trim(),
      service,
      status,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Create shipment</h3>
          <button className="modal-x" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form onSubmit={submit}>
          <div className="modal-body">
            <div className="field">
              <label>Recipient name</label>
              <input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="e.g. Adaeze Okoro"
              />
            </div>
            <div className="field">
              <label>Destination *</label>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Lagos, NG"
                required
              />
            </div>
            <div className="field">
              <label>Service</label>
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option>Standard</option>
                <option>Express</option>
                <option>Same-day</option>
              </select>
            </div>
            <div className="field">
              <label>Initial status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ShipmentStatus)}
              >
                {SHIPMENT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <p style={{ fontSize: 12, color: "var(--muted)", margin: "4px 0 0" }}>
              A tracking ID is generated automatically.
            </p>
          </div>
          <div className="modal-foot">
            <button type="button" className="btn ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn">
              Create shipment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ViewShipmentModal({
  shipment,
  onClose,
  onStatusChange,
}: {
  shipment: Shipment;
  onClose: () => void;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
}) {
  const isDelayed = shipment.status === "Delayed";
  const currentIndex = PROGRESS.indexOf(shipment.status);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3 style={{ marginBottom: 7 }}>{shipment.trackingId}</h3>
            <span className={`status stone-${statusTone[shipment.status]}`}>
              {shipment.status}
            </span>
          </div>
          <button className="modal-x" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="detail-grid">
            <div>
              <small>Recipient</small>
              <b>{shipment.recipient || "—"}</b>
            </div>
            <div>
              <small>Destination</small>
              <b>{shipment.destination}</b>
            </div>
            <div>
              <small>Service</small>
              <b>{shipment.service}</b>
            </div>
            <div>
              <small>Last update</small>
              <b>{shipment.lastUpdate}</b>
            </div>
          </div>

          <div className="detail-sub">Delivery progress</div>
          {isDelayed ? (
            <div className="delay-banner">
              This shipment is currently marked as <b>Delayed</b>.
            </div>
          ) : (
            <ol className="timeline">
              {PROGRESS.map((st, i) => (
                <li key={st} className={i <= currentIndex ? "done" : ""}>
                  <span className="dot" />
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          )}

          <div className="field" style={{ marginTop: 20 }}>
            <label>Update status</label>
            <select
              value={shipment.status}
              onChange={(e) =>
                onStatusChange(shipment.trackingId, e.target.value as ShipmentStatus)
              }
            >
              {SHIPMENT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function TabContent({
  tab,
  shipments,
  onStatusChange,
  onNewShipment,
  onView,
}: {
  tab: AdminTab;
  shipments: Shipment[];
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
  onNewShipment: () => void;
  onView: (trackingId: string) => void;
}) {
  if (tab === "overview") {
    return (
      <>
        <div className="eyebrow">Dashboard</div>
        <h1 style={{ margin: "5px 0" }}>Overview</h1>
        <p style={{ color: "var(--muted)" }}>A snapshot of activity in this demo portal.</p>
        <div className="stats">
          {sampleStats.map((stat) => (
            <div className="stat" key={stat.label}>
              <small>{stat.label}</small>
              <strong>{stat.value}</strong>
              {stat.noteIsStatus ? (
                <span className="status">{stat.note}</span>
              ) : (
                <span style={{ color: "var(--muted)", fontSize: 12 }}>{stat.note}</span>
              )}
            </div>
          ))}
        </div>
        <h2 style={{ fontSize: 20, margin: "25px 0 12px" }}>Recent shipments</h2>
        <ShipmentTable shipments={shipments.slice(0, 5)} onView={onView} />
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 15 }}>
          Headline figures are illustrative sample data.
        </p>
      </>
    );
  }

  const copy = adminTabCopy[tab];
  return (
    <>
      <div className="tab-head">
        <div>
          <div className="eyebrow">Admin console</div>
          <h1 style={{ margin: "5px 0" }}>{copy.title}</h1>
          <p style={{ color: "var(--muted)", margin: 0 }}>
            Create shipments and update their status in real time.
          </p>
        </div>
        <button className="btn" onClick={onNewShipment}>
          + New shipment
        </button>
      </div>
      <ShipmentTable
        shipments={shipments}
        onStatusChange={onStatusChange}
        onView={onView}
      />
    </>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [shipments, setShipments] = useState<Shipment[]>(sampleShipments);
  const [showCreate, setShowCreate] = useState(false);
  const [viewId, setViewId] = useState<string | null>(null);
  const viewing = shipments.find((s) => s.trackingId === viewId) ?? null;

  const addShipment = (data: Omit<Shipment, "trackingId" | "lastUpdate">) => {
    setShipments((prev) => [
      { ...data, trackingId: genTrackingId(), lastUpdate: nowLabel() },
      ...prev,
    ]);
    setShowCreate(false);
  };

  const updateStatus = (trackingId: string, status: ShipmentStatus) => {
    setShipments((prev) =>
      prev.map((s) =>
        s.trackingId === trackingId ? { ...s, status, lastUpdate: nowLabel() } : s,
      ),
    );
  };

  useEffect(() => {
    let ok = false;
    try {
      ok = sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch {
      ok = false;
    }
    if (ok) {
      setAuthed(true);
    } else {
      router.replace("/admin/login");
    }
  }, [router]);

  const logout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      /* ignore */
    }
    router.push("/admin/login");
  };

  // Until the session check resolves, render nothing to avoid a flash of admin UI.
  if (!authed) return null;

  const selectTab = (next: AdminTab) => {
    setTab(next);
    setMenuOpen(false);
  };

  return (
    <div className="admin-shell">
      <header className="admin-nav">
        <div className="admin-nav-inner">
          <div className="admin-brand">
            <Logo white asLink={false} height={30} />
          </div>

          <nav className="admin-tabs">
            {NAV_TABS.map((item) => (
              <button
                key={item.tab}
                className={`admin-tab${tab === item.tab ? " active" : ""}`}
                onClick={() => selectTab(item.tab)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="admin-actions">
            <button className="admin-logout" onClick={logout}>
              <LogoutIcon />
              Log out
            </button>
          </div>

          <button
            className="admin-burger"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <nav className="admin-tabs-mobile">
            {NAV_TABS.map((item) => (
              <button
                key={item.tab}
                className={`admin-tab${tab === item.tab ? " active" : ""}`}
                onClick={() => selectTab(item.tab)}
              >
                {item.label}
              </button>
            ))}
            <div className="admin-mobile-foot">
              <button className="admin-logout" onClick={logout}>
                <LogoutIcon />
                Log out
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="adminmain">
        <TabContent
          tab={tab}
          shipments={shipments}
          onStatusChange={updateStatus}
          onNewShipment={() => setShowCreate(true)}
          onView={setViewId}
        />
      </main>

      {showCreate && (
        <CreateShipmentModal onClose={() => setShowCreate(false)} onCreate={addShipment} />
      )}

      {viewing && (
        <ViewShipmentModal
          shipment={viewing}
          onClose={() => setViewId(null)}
          onStatusChange={updateStatus}
        />
      )}
    </div>
  );
}
