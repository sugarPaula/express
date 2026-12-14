"use client";

import { useState } from "react";
import Link from "next/link";
import { buildTrackMessage } from "./TrackForm";

export default function HomeTrackbar() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const submit = () => setMessage(buildTrackMessage(value));

  return (
    <div className="trackbar">
      <div>
        <h2>Track your delivery</h2>
        <p>Enter your tracking number to see the latest updates.</p>
      </div>
      <div className="trackinput">
        <input
          placeholder="Enter tracking number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button onClick={submit}>Track</button>
      </div>
      <div>
        <Link className="btn secondary" href="/track">
          Tracking help
        </Link>
      </div>
      <div
        className={message ? "notice show" : "notice"}
        style={{ gridColumn: "1/-1" }}
      >
        {message}
      </div>
    </div>
  );
}
