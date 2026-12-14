import Link from "next/link";
import RateCalculator from "@/components/RateCalculator";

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

      {/* ---------- How it works (cream) ---------- */}
      <section className="bamsec bamcream">
        <div className="wrap">
          <div className="howhead">
            <h2>How delivery works with SwiftExpress</h2>
            <p>It's simple — book in minutes, hand it over, and track it all the way.</p>
            <Link className="pill-btn pill-dark" href="/send">
              Get started <span className="chev">»</span>
            </Link>
          </div>
          <div className="howgrid">
            <div className="howstep">
              <div className="hs-ico" aria-hidden="true">📦</div>
              <h3>Book online</h3>
              <p>Create a shipment in minutes and get an instant postage estimate.</p>
            </div>
            <div className="howstep">
              <div className="hs-ico" aria-hidden="true">🚚</div>
              <h3>We pick up</h3>
              <p>Drop at a nearby location or schedule a doorstep pickup.</p>
            </div>
            <div className="howstep">
              <div className="hs-ico" aria-hidden="true">⌖</div>
              <h3>In transit</h3>
              <p>Track live scans at every stage along the route.</p>
            </div>
            <div className="howstep">
              <div className="hs-ico" aria-hidden="true">✓</div>
              <h3>Delivered</h3>
              <p>Your parcel arrives safely — with proof of delivery.</p>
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
