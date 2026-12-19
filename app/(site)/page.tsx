import Link from "next/link";
import FeatureGrid from "@/components/FeatureGrid";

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
          <Link className="pill-btn pill-outline" href="/track">
            Track a parcel <span className="chev">»</span>
          </Link>
        </div>
      </section>

      <div className="bamdark">
        {/* ---------- Big stat ---------- */}
        <div className="bigstat">
          <div className="num">
            2M+
            <svg viewBox="0 0 460 220" fill="none" aria-hidden="true">
              <path
                d="M60 118 C46 70 152 46 236 46 C348 46 434 74 425 120 C417 172 316 188 216 185 C106 182 46 158 74 102"
                stroke="var(--lime)"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2>Senders trust us to deliver on time.</h2>
          <p>
            We've delivered over 2 million parcels across the network — book in minutes,
            track every step, and get it there on time.
          </p>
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
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1607130232670-52123ba5be5c?auto=format&fit=crop&w=800&q=70"
                    alt="Express courier on a motorcycle"
                    loading="lazy"
                  />
                </div>
                <h3>Express delivery</h3>
                <p>Time-critical parcels moved at top speed with priority handling.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
              </div>
              <div className="svc2 svc-navy">
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=800&q=70"
                    alt="Courier handing over a parcel"
                    loading="lazy"
                  />
                </div>
                <h3>Standard parcel</h3>
                <p>Reliable everyday delivery at a price that works for you.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
              </div>
              <div className="svc2 svc-teal">
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1590496793907-4d66e2994b4d?auto=format&fit=crop&w=800&q=70"
                    alt="Container ship loading at a port"
                    loading="lazy"
                  />
                </div>
                <h3>International</h3>
                <p>Send parcels across borders with customs guidance built in.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
              </div>
              <div className="svc2 svc-orange">
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1786081061970-a7b1f22b5e4b?auto=format&fit=crop&w=800&q=70"
                    alt="Freight truck carrying cargo containers"
                    loading="lazy"
                  />
                </div>
                <h3>Road freight</h3>
                <p>Bulk road freight that reaches its destination with precision.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
              </div>
              <div className="svc2 svc-purple">
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1773831045376-fda26aab8fbb?auto=format&fit=crop&w=800&q=70"
                    alt="Cargo being loaded onto an aircraft"
                    loading="lazy"
                  />
                </div>
                <h3>Air cargo</h3>
                <p>Fast international air freight for when time matters most.</p>
                <Link className="pill-btn pill-outline" href="/send">
                  Start shipping <span className="chev">»</span>
                </Link>
              </div>
              <div className="svc2 svc-green">
                <div className="svc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1645736315000-6f788915923b?auto=format&fit=crop&w=800&q=70"
                    alt="Forklift in a logistics warehouse"
                    loading="lazy"
                  />
                </div>
                <h3>Business shipping</h3>
                <p>Volume rates, scheduled pickups and fulfilment for growing teams.</p>
                <Link className="pill-btn pill-outline" href="/help">
                  Start shipping <span className="chev">»</span>
                </Link>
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

      {/* ---------- Cream panel: feature grid + closing CTA share one background ---------- */}
      <div className="creamblock">
        {/* Feature grid */}
        <section className="bamsec">
          <div className="wrap">
            <div className="whyhead">
              <h2>Why send with SwiftExpress</h2>
              <p>Everything your parcel needs — from pickup to doorstep.</p>
            </div>
            <FeatureGrid />
          </div>
        </section>

        {/* Closing CTA */}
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
      </div>
    </>
  );
}
