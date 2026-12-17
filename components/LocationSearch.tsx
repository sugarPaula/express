"use client";

import { useState } from "react";

export default function LocationSearch() {
  const [value, setValue] = useState("");
  const [searched, setSearched] = useState(false);

  const submit = () => setSearched(true);

  return (
    <div className="panel">
      <h2>Search locations</h2>
      <p className="sub">Enter a suburb or postcode to find a nearby service point.</p>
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
      {searched && (
        <div className="maint-notice">
          <span className="maint-ico" aria-hidden="true">⚙</span>
          <div>
            <b>Service location search is currently undergoing maintenance.</b>
            <p>We’re improving this feature — please check back soon.</p>
          </div>
        </div>
      )}
    </div>
  );
}
