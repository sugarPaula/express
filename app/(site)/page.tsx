import Link from "next/link";
import RateCalculator from "@/components/RateCalculator";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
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

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="bamhero">
        <h1>
          Send it. Track it. <span className="lime">Delivered.</span>
        </h1>
        <p>
          Fast, tracked and insured parcel delivery — wherever life takes you. Book in
          minutes and follow every step to the doorstep.
        </p>
        <div className="cta-row">
          <Link className="pill-btn pill-lime" href="/send">
            Create a free account <span className="chev">»</span>
          </Link>
          <Link className="pill-btn pill-outline" href="/track">
            Track a parcel <span className="chev">»</span>
          </Link>
        </div>
      </section>

      <div className="bamdark">
        {/* ---------- Press strip ---------- */}
        <div className="wrap press">
          <div className="press-title">
            Trusted across <b>the network</b>
          </div>
          <div className="press-logos">
            <span>NorthHaul</span>
            <span>Parcelly</span>
            <span>CargoOne</span>
            <span>FleetCo</span>
            <span>ShipRight</span>
          </div>
        </div>

        {/* ---------- Big stat ---------- */}
        <div className="bigstat">
          <div className="num">
            2M+
            <svg viewBox="0 0 440 200" fill="none" aria-hidden="true">
              <path
                d="M70 112 C40 70 150 44 230 44 C330 44 410 70 405 112 C400 158 300 170 210 168 C110 166 58 150 78 104"
                stroke="var(--lime)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2>Senders trust us to deliver on time.</h2>
        </div>

        {/* ---------- Services grid ---------- */}
        <section className="bamsec bamservices">
          <div className="wrap">
            <h2>One platform for every shipment</h2>
            <p className="sub">
              From urgent documents to cross-border freight and business fulfilment — all in
              one place.
            </p>
            <div className="svcgrid">
              <div className="svc2 svc-red">
                <h3>Express delivery</h3>
                <p>Time-critical parcels moved at top speed with priority handling.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">⚡</span>
              </div>
              <div className="svc2 svc-navy">
                <h3>Standard parcel</h3>
                <p>Reliable everyday delivery at a price that works for you.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">▣</span>
              </div>
              <div className="svc2 svc-teal">
                <h3>International</h3>
                <p>Send parcels across borders with customs guidance built in.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">🌍</span>
              </div>
              <div className="svc2 svc-orange">
                <h3>Road freight</h3>
                <p>Bulk road freight that reaches its destination with precision.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">🚚</span>
              </div>
              <div className="svc2 svc-purple">
                <h3>Air cargo</h3>
                <p>Fast international air freight for when time matters most.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">✈</span>
              </div>
              <div className="svc2 svc-green">
                <h3>Business shipping</h3>
                <p>Volume rates, scheduled pickups and fulfilment for growing teams.</p>
                <Link className="pill-btn pill-outline" href="/help">
                  Start shipping <span className="chev">»</span>
                </Link>
                <span className="ico-xl" aria-hidden="true">▤</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Security ---------- */}
        <section className="bamsec">
          <div className="wrap secwrap">
            <span className="bam-eyebrow">Secure by design</span>
            <h2>
              Your <span className="lime">parcels</span> are safe with us.
            </h2>
            <p>
              Every eligible parcel is insured and handled with care, with proof of delivery
              on arrival and real-time tracking from pickup to doorstep.
            </p>
          </div>
        </section>
      </div>

      {/* ---------- Feature grid (cream) ---------- */}
      <section className="bamsec bamcream">
        <div className="wrap">
          <div className="whyhead">
            <h2>Why send with SwiftExpress</h2>
            <p>Everything your parcel needs — from pickup to doorstep.</p>
          </div>
          <div className="whybox">
            <div className="whybox-grid">
              {FEATURES.map((f, i) => (
                <div
                  className={i === FEATURES.length - 1 ? "whycell tint" : "whycell"}
                  key={f.title}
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
        </div>
      </section>

      {/* ---------- Calculator (cream) ---------- */}
      <section className="bamsec bamcream" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="howhead" style={{ marginBottom: 0 }}>
            <h2>Estimate your postage in seconds</h2>
            <p>No account needed — see a sample rate before you book.</p>
          </div>
          <RateCalculator />
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="bamcta">
        <h2>Ready to send your next parcel?</h2>
        <p>Delivery is more than a package — it's a promise kept. Let's get it there.</p>
        <div className="cta-row">
          <Link className="pill-btn pill-dark" href="/send">
            Create a free account <span className="chev">»</span>
          </Link>
          <Link
            className="pill-btn"
            href="/track"
            style={{ background: "#fff", color: "var(--navy2)", border: "1.5px solid #d8d2c4" }}
          >
            Track a parcel <span className="chev" style={{ color: "var(--red)" }}>»</span>
          </Link>
        </div>
      </section>
    </>
  );
}
