"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
// Demo-only, front-end credentials. Replaced by real auth in the API phase.
export const DEMO_EMAIL = "admin@swiftexpress-demo.com";
export const DEMO_PASSWORD = "Demo123!";
export const ADMIN_SESSION_KEY = "swiftexpress_admin";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } catch {
        /* sessionStorage may be unavailable; navigation still proceeds */
      }
      router.push("/admin/dashboard");
    } else {
      setError("Invalid demo credentials. Please try the demo login shown below.");
    }
  };

  return (
    <div className="loginpage">
      <div className="loginvisual">
        <div
          style={{
            fontSize: 26,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.5px",
            color: "#fff",
          }}
        >
          SwiftExpress <span style={{ fontWeight: 700 }}>Delivery</span>
        </div>
        <div>
          <div className="adminbadge">STAFF ACCESS</div>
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
          <button className="btn">Log in to admin</button>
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
