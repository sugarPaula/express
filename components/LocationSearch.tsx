"use client";

import { useState } from "react";

export default function LocationSearch() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const submit = () =>
    setMessage(
      `Location search for “${value}” is a demo. Connect the official location service for live results.`
    );

  return (
    <div className="panel">
      <h2>Search locations</h2>
      <p className="sub">Enter a suburb or postcode to start a demo search.</p>
      <div className="trackinput">
        <input
          placeholder="Suburb or postcode"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button onClick={submit}>Search</button>
      </div>
      <div className={message ? "notice show" : "notice"}>{message}</div>
    </div>
  );
}
