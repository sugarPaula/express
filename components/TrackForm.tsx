"use client";

import { useState } from "react";

type TrackFormProps = {
  placeholder?: string;
  buttonLabel?: string;
};

export function buildTrackMessage(value: string): string {
  const v = value.trim();
  return v
    ? `Demo lookup for ${v}: live tracking events are not connected in this prototype.`
    : "Please enter a tracking number.";
}

export default function TrackForm({
  placeholder = "Enter tracking number",
  buttonLabel = "Track item",
}: TrackFormProps) {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const submit = () => setMessage(buildTrackMessage(value));

  return (
    <>
      <div className="trackinput">
        <input
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
        />
        <button onClick={submit}>{buttonLabel}</button>
      </div>
      <div className={message ? "notice show" : "notice"}>{message}</div>
    </>
  );
}
