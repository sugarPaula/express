"use client";

import { useEffect, useRef, useState } from "react";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FEATURES: { title: string; desc: string; icon: React.ReactNode }[] = [
  {
    title: "Real-time tracking",
    desc: "Live updates from drop-off to delivery — refresh as often as your auntie does.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
      </svg>
    ),
  },
  {
    title: "High-value insurance",
    desc: "Phones, laptops, jewellery — all covered, no awkward conversations.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "WhatsApp support",
    desc: "A real person on the other end — morning, noon, and weekend.",
    icon: (
      <svg {...svgProps}>
        <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
        <path d="M8.8 9.2c0 3.3 2.7 6 6 6" />
      </svg>
    ),
  },
  {
    title: "Stockpile & ship later",
    desc: "Hold multiple orders at our hub and ship them as one — save on fees.",
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="4" width="18" height="4" rx="1" />
        <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </svg>
    ),
  },
  {
    title: "Pickup from you",
    desc: "Home, office, or anywhere in between — we come to you.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    ),
  },
  {
    title: "NG ↔ UK corridor",
    desc: "One route, all the expertise. No hand-offs, no confusion, no middlemen.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    ),
  },
];

export default function FeatureGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="whybox">
      <div className="whybox-grid" ref={ref}>
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className={`whycell reveal${shown ? " in" : ""}`}
            style={{ transitionDelay: `${(0.05 + i * 0.08).toFixed(2)}s` }}
          >
            <div className="why-ico" aria-hidden="true">
              {f.icon}
            </div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
