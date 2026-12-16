"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomeTrackbar() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const submit = () => {
    const v = value.trim();
    if (v) router.push(`/track?code=${encodeURIComponent(v)}`);
    else router.push("/track");
  };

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
    </div>
  );
}
