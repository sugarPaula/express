"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import {
  sampleShipments,
  sampleStats,
  adminTabCopy,
  type AdminTab,
} from "@/lib/sampleData";
import { ADMIN_SESSION_KEY } from "./LoginForm";

const SIDEBAR: { tab: AdminTab; icon: string; label: string }[] = [
  { tab: "overview", icon: "▦", label: "Overview" },
  { tab: "shipments", icon: "▣", label: "Shipments" },
  { tab: "customers", icon: "♙", label: "Customers" },
  { tab: "reports", icon: "▤", label: "Reports" },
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

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <Logo white asLink={false} height={34} />
          <span className="adminbadge">ADMIN</span>
        </span>
        <div>
          <span style={{ fontSize: 13, marginRight: 14 }}>Signed in as Demo Admin</span>
          <button className="btn secondary" onClick={logout}>
            Log out
          </button>
        </div>
      </div>
      <div className="admin-layout">
        <aside className="sidebar">
          {SIDEBAR.map((item) => (
            <a
              key={item.tab}
              className={tab === item.tab ? "active" : ""}
              onClick={() => setTab(item.tab)}
            >
              {item.icon} &nbsp; {item.label}
            </a>
          ))}
          <Link href="/">↗ &nbsp; Public website</Link>
        </aside>
        <main className="adminmain">
          <TabContent tab={tab} />
        </main>
      </div>
    </div>
  );
}
