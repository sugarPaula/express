"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { adminTabCopy, type AdminTab } from "@/lib/sampleData";
import {
  statusTone,
  stageTone,
  orderedStages,
  DEFAULT_STAGES,
  SHIPMENT_STATUSES,
  type Shipment,
  type ShipmentStatus,
  type NewEventInput,
} from "@/lib/types";
import { fmtDateTime, toInputValue } from "@/lib/datetime";
import {
  apiListShipments,
  apiCreateShipment,
  apiUpdateStatus,
  apiAddEvent,
  apiUpdateEvent,
  apiDeleteEvent,
  apiReorderEvents,
  apiDeleteShipment,
  apiLogout,
} from "@/lib/apiClient";
import { ADMIN_SESSION_KEY } from "./LoginForm";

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
  onCreate: (data: Omit<Shipment, "trackingId" | "lastUpdate" | "events">) => void;
}) {
  const [recipient, setRecipient] = useState("");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState("Standard");
  const [weight, setWeight] = useState("");
  const [status, setStatus] = useState<ShipmentStatus>("Awaiting pickup");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onCreate({
      recipient: recipient.trim(),
      destination: destination.trim(),
      service,
      weight: weight.trim(),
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
              <label>Weight</label>
              <input
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 2.5 kg"
              />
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

type StepDraft = { stage: string; title: string; location: string; at: string };

function StepEditor({
  initial,
  groups,
  onSave,
  onCancel,
}: {
  initial: StepDraft;
  groups: string[];
  onSave: (ev: NewEventInput) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<StepDraft>(initial);
  const set = (k: keyof StepDraft, v: string) => setDraft((d) => ({ ...d, [k]: v }));
  const options = Array.from(new Set([...groups, ...DEFAULT_STAGES]));

  return (
    <form
      className="step-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!draft.title.trim() || !draft.stage.trim()) return;
        const at = draft.at || toInputValue();
        onSave({
          stage: draft.stage.trim(),
          title: draft.title.trim(),
          location: draft.location.trim(),
          at,
          timestamp: fmtDateTime(new Date(at)),
        });
      }}
    >
      <div className="field">
        <label>Status group *</label>
        <input
          list="stage-options"
          value={draft.stage}
          onChange={(e) => set("stage", e.target.value)}
          placeholder="Pick one or type a new status"
          required
        />
        <datalist id="stage-options">
          {options.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>
      <div className="field">
        <label>Step title *</label>
        <input
          value={draft.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="e.g. Item processed at sorting facility"
          required
        />
      </div>
      <div className="field">
        <label>Location</label>
        <input
          value={draft.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="e.g. LAGOS (NG)"
        />
      </div>
      <div className="field">
        <label>Date / time</label>
        <input
          type="datetime-local"
          value={draft.at}
          onChange={(e) => set("at", e.target.value)}
        />
      </div>
      <div className="step-form-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn">
          Save step
        </button>
      </div>
    </form>
  );
}

function ViewShipmentModal({
  shipment,
  onClose,
  onStatusChange,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  onMoveEvent,
  onDeleteShipment,
}: {
  shipment: Shipment;
  onClose: () => void;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
  onAddEvent: (trackingId: string, ev: NewEventInput) => void;
  onUpdateEvent: (trackingId: string, id: string, patch: NewEventInput) => void;
  onDeleteEvent: (trackingId: string, id: string) => void;
  onMoveEvent: (trackingId: string, id: string, dir: "up" | "down") => void;
  onDeleteShipment: (trackingId: string) => void;
}) {
  const [adding, setAdding] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const events = shipment.events;
  const groups = orderedStages(events);

  const startAdd = () => {
    setEditId(null);
    setAdding(true);
  };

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
        <div className="modal-body modal-scroll">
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
              <small>Weight</small>
              <b>{shipment.weight || "—"}</b>
            </div>
            <div>
              <small>Last update</small>
              <b>{shipment.lastUpdate}</b>
            </div>
          </div>

          <div className="field" style={{ marginTop: 18 }}>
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

          <div className="steps-head">
            <div className="detail-sub" style={{ margin: 0 }}>
              Tracking steps
            </div>
            {!adding && editId === null && (
              <button className="rowbtn" onClick={startAdd}>
                + Add step
              </button>
            )}
          </div>

          {adding && (
            <StepEditor
              groups={groups}
              initial={{
                stage: groups[groups.length - 1] ?? "It's on its way",
                title: "",
                location: "",
                at: toInputValue(),
              }}
              onSave={(ev) => {
                onAddEvent(shipment.trackingId, ev);
                setAdding(false);
              }}
              onCancel={() => setAdding(false)}
            />
          )}

          {events.length === 0 && !adding ? (
            <p style={{ color: "var(--muted)", fontSize: 13 }}>
              No tracking steps yet. Add the first step customers will see.
            </p>
          ) : (
            <ul className="steplist">
              {events.map((e, i) =>
                editId === e.id ? (
                  <li key={e.id}>
                    <StepEditor
                      groups={groups}
                      initial={{
                        stage: e.stage,
                        title: e.title,
                        location: e.location,
                        at: e.at ?? toInputValue(),
                      }}
                      onSave={(ev) => {
                        onUpdateEvent(shipment.trackingId, e.id, ev);
                        setEditId(null);
                      }}
                      onCancel={() => setEditId(null)}
                    />
                  </li>
                ) : (
                  <li key={e.id} className="step">
                    <div className="step-main">
                      <span className={`stagetag stone-${stageTone(e.stage, groups)}`}>
                        {e.stage}
                      </span>
                      <div>
                        <div className="step-title">{e.title}</div>
                        <div className="step-meta">
                          {e.location ? `${e.location} • ` : ""}
                          {e.timestamp}
                        </div>
                      </div>
                    </div>
                    <div className="step-ctrls">
                      <button
                        title="Move up"
                        onClick={() => onMoveEvent(shipment.trackingId, e.id, "up")}
                        disabled={i === 0}
                      >
                        ↑
                      </button>
                      <button
                        title="Move down"
                        onClick={() => onMoveEvent(shipment.trackingId, e.id, "down")}
                        disabled={i === events.length - 1}
                      >
                        ↓
                      </button>
                      <button title="Edit" onClick={() => { setAdding(false); setEditId(e.id); }}>
                        Edit
                      </button>
                      <button
                        title="Delete"
                        className="danger"
                        onClick={() => onDeleteEvent(shipment.trackingId, e.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ),
              )}
            </ul>
          )}
        </div>
        <div className="modal-foot modal-foot-split">
          {confirmDelete ? (
            <div className="confirm-del">
              <span>Delete this shipment? This can’t be undone.</span>
              <div className="confirm-del-actions">
                <button className="btn ghost" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </button>
                <button
                  className="btn danger"
                  onClick={() => onDeleteShipment(shipment.trackingId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <>
              <button className="btn-text-danger" onClick={() => setConfirmDelete(true)}>
                Delete shipment
              </button>
              <button className="btn" onClick={onClose}>
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TabContent({
  tab,
  shipments,
  loading,
  onStatusChange,
  onNewShipment,
  onView,
}: {
  tab: AdminTab;
  shipments: Shipment[];
  loading: boolean;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
  onNewShipment: () => void;
  onView: (trackingId: string) => void;
}) {
  const count = (status: ShipmentStatus) => shipments.filter((s) => s.status === status).length;
  const stats = [
    { label: "Total shipments", value: shipments.length },
    { label: "In transit", value: count("In transit") },
    { label: "Out for delivery", value: count("Out for delivery") },
    { label: "Delivered", value: count("Delivered") },
  ];

  if (tab === "overview") {
    return (
      <>
        <div className="eyebrow">Dashboard</div>
        <h1 style={{ margin: "5px 0" }}>Overview</h1>
        <p style={{ color: "var(--muted)" }}>A snapshot of live activity in this portal.</p>
        <div className="stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <small>{stat.label}</small>
              <strong>{loading ? "—" : stat.value}</strong>
            </div>
          ))}
        </div>
        <h2 style={{ fontSize: 20, margin: "25px 0 12px" }}>Recent shipments</h2>
        {loading ? (
          <p style={{ color: "var(--muted)" }}>Loading…</p>
        ) : (
          <ShipmentTable shipments={shipments.slice(0, 5)} onView={onView} />
        )}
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
      {loading ? (
        <p style={{ color: "var(--muted)" }}>Loading shipments…</p>
      ) : (
        <ShipmentTable shipments={shipments} onStatusChange={onStatusChange} onView={onView} />
      )}
    </>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [viewId, setViewId] = useState<string | null>(null);
  const viewing = shipments.find((s) => s.trackingId === viewId) ?? null;

  const replace = (updated: Shipment) =>
    setShipments((prev) => prev.map((s) => (s.trackingId === updated.trackingId ? updated : s)));

  // Load live shipments once authenticated.
  useEffect(() => {
    if (!authed) return;
    (async () => {
      setLoading(true);
      try {
        setShipments(await apiListShipments());
        setError(null);
      } catch (e) {
        setError((e as Error).message || "Failed to load shipments.");
      } finally {
        setLoading(false);
      }
    })();
  }, [authed]);

  const addShipment = async (data: {
    recipient: string;
    destination: string;
    service: string;
    weight: string;
    status: ShipmentStatus;
  }) => {
    try {
      const created = await apiCreateShipment(data);
      setShipments((prev) => [created, ...prev]);
      setShowCreate(false);
    } catch (e) {
      setError((e as Error).message || "Failed to create shipment.");
    }
  };

  const updateStatus = async (trackingId: string, status: ShipmentStatus) => {
    try {
      replace(await apiUpdateStatus(trackingId, status));
    } catch (e) {
      setError((e as Error).message || "Failed to update status.");
    }
  };

  const addEvent = async (trackingId: string, ev: NewEventInput) => {
    try {
      replace(await apiAddEvent(trackingId, ev));
    } catch (e) {
      setError((e as Error).message || "Failed to add step.");
    }
  };

  const updateEvent = async (trackingId: string, id: string, patch: NewEventInput) => {
    try {
      replace(await apiUpdateEvent(trackingId, id, patch));
    } catch (e) {
      setError((e as Error).message || "Failed to update step.");
    }
  };

  const deleteEvent = async (trackingId: string, id: string) => {
    try {
      replace(await apiDeleteEvent(trackingId, id));
    } catch (e) {
      setError((e as Error).message || "Failed to delete step.");
    }
  };

  const moveEvent = async (trackingId: string, id: string, dir: "up" | "down") => {
    const s = shipments.find((x) => x.trackingId === trackingId);
    if (!s) return;
    const i = s.events.findIndex((e) => e.id === id);
    const j = dir === "up" ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= s.events.length) return;
    const ids = s.events.map((e) => e.id);
    [ids[i], ids[j]] = [ids[j], ids[i]];
    try {
      replace(await apiReorderEvents(trackingId, ids));
    } catch (e) {
      setError((e as Error).message || "Failed to reorder steps.");
    }
  };

  const removeShipment = async (trackingId: string) => {
    try {
      await apiDeleteShipment(trackingId);
      setShipments((prev) => prev.filter((s) => s.trackingId !== trackingId));
      setViewId(null);
    } catch (e) {
      setError((e as Error).message || "Failed to delete shipment.");
    }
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
    apiLogout();
    router.push("/");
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
        {error && (
          <div className="admin-error" role="alert">
            <span>{error}</span>
            <button onClick={() => setError(null)} aria-label="Dismiss">
              ×
            </button>
          </div>
        )}
        <TabContent
          tab={tab}
          shipments={shipments}
          loading={loading}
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
          onAddEvent={addEvent}
          onUpdateEvent={updateEvent}
          onDeleteEvent={deleteEvent}
          onMoveEvent={moveEvent}
          onDeleteShipment={removeShipment}
        />
      )}
    </div>
  );
}
