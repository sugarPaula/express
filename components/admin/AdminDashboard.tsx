"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import {
  sampleShipments,
  sampleStats,
  adminTabCopy,
  type AdminTab,
} from "@/lib/sampleData";
import { ADMIN_SESSION_KEY } from "./LoginForm";

const NAV_TABS: { tab: AdminTab; label: string }[] = [
  { tab: "overview", label: "Overview" },
  { tab: "shipments", label: "Shipments" },
];

function ShipmentTable() {
  return (
    <div className="tablewrap">
      <table>
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Destination</th>
            <th>Last update</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sampleShipments.map((s) => (
            <tr key={s.trackingId}>
              <td>{s.trackingId}</td>
              <td>{s.destination}</td>
              <td>{s.lastUpdate}</td>
              <td>
                <span className="status">{s.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TabContent({ tab }: { tab: AdminTab }) {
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
        <ShipmentTable />
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 15 }}>
          All dashboard figures and records are illustrative sample data.
        </p>
      </>
    );
  }

  const copy = adminTabCopy[tab];
  return (
    <>
      <div className="eyebrow">Admin console</div>
      <h1 style={{ margin: "5px 0" }}>{copy.title}</h1>
      <p style={{ color: "var(--muted)" }}>{copy.desc}</p>
      {tab === "shipments" ? (
        <ShipmentTable />
      ) : (
        <div className="panel" style={{ marginTop: 20 }}>
          <b>{copy.title} module</b>
          <p style={{ color: "var(--muted)" }}>
            This section is a UI placeholder ready for backend integration.
          </p>
        </div>
      )}
    </>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [menuOpen, setMenuOpen] = useState(false);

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
            <span className="adminbadge">ADMIN</span>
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
            <span className="admin-who">Signed in as Demo Admin</span>
            <button className="admin-logout" onClick={logout}>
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
              <span className="admin-who">Signed in as Demo Admin</span>
              <button className="admin-logout" onClick={logout}>
                Log out
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="adminmain">
        <TabContent tab={tab} />
      </main>
    </div>
  );
}
