"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { apiLogin } from "@/lib/apiClient";

// Default demo credentials (overridable server-side via ADMIN_EMAIL / ADMIN_PASSWORD).
export const DEMO_EMAIL = "admin@swiftexpress-demo.com";
export const DEMO_PASSWORD = "Demo123!";
export const ADMIN_SESSION_KEY = "swiftexpress_admin";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await apiLogin(email, password);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } catch {
        /* sessionStorage may be unavailable; navigation still proceeds */
      }
      router.push("/admin/dashboard");
    } catch {
      setError("Invalid credentials. Please try the demo login shown below.");
      setBusy(false);
    }
  };

  return (
    <div className="loginpage">
      <div className="loginvisual">
        <Logo white asLink={false} height={32} />
        <div>
          <span className="loginbadge">STAFF ACCESS</span>
          <h1>Admin console</h1>
          <p>
            Manage portal activity, review sample delivery records and monitor service
            requests from one place.
          </p>
        </div>
        <small>Internal portal concept · Demo environment</small>
      </div>
      <div className="loginbox">
        <form className="loginform" onSubmit={submit}>
          <div className="eyebrow">Secure sign in</div>
          <h2>Welcome back</h2>
          <p>Sign in to access the admin dashboard.</p>
          <div className="field">
            <label>Email address</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="btn" disabled={busy}>
            {busy ? "Signing in…" : "Log in to admin"}
          </button>
          <div className={error ? "notice show" : "notice"}>{error}</div>
          <div className="hint">
            <b>Demo credentials</b>
            <br />
            Email: {DEMO_EMAIL}
            <br />
            Password: {DEMO_PASSWORD}
            <br />
            <br />
            This is a front-end demonstration only. Do not use real passwords or sensitive
            data.
          </div>
          <p style={{ marginTop: 22 }}>
            <Link href="/" style={{ color: "var(--red)", fontWeight: 700 }}>
              ← Back to public website
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
