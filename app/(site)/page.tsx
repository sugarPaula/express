import Link from "next/link";
import Card from "@/components/Card";
import HomeTrackbar from "@/components/HomeTrackbar";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Delivering more, everywhere</div>
            <h1>
              Send it, track it,
              <br />
              get it there.
            </h1>
            <p>
              From parcels to letters, we make sending and receiving simpler — wherever
              life takes you.
            </p>
            <div className="hero-cta">
              <Link className="btn" href="/send">
                Send a parcel
              </Link>
              <Link className="btn ghost" href="/track">
                Track a delivery
              </Link>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-glow" />
            <div className="hero-ring" />
            <span className="dot d1" />
            <span className="dot d2" />
            <span className="dot d3" />
            <div className="speedlines">
              <span className="speedline" />
              <span className="speedline" />
              <span className="speedline" />
              <span className="speedline" />
              <span className="speedline" />
            </div>
            <div className="parcel-wrap">
              <div className="parcel" />
            </div>
            <div className="tag-wrap">
              <div className="tag">
                ✦ Packed with care
                <br />
                <span style={{ fontWeight: 400, color: "#777" }}>Ready for delivery</span>
              </div>
            </div>
          </div>
        </div>
        <div className="scrollcue" aria-hidden="true">
          <span />
        </div>
      </section>

      <div className="wrap">
        <HomeTrackbar />

        <section className="section">
          <h2>What would you like to do?</h2>
          <p className="sub">Quick access to the services you use most.</p>
          <div className="cards">
            <Card
              icon="✉"
              title="Send a parcel"
              desc="Choose a delivery speed and estimate postage."
              href="/send"
            />
            <Card
              icon="⌖"
              title="Track a delivery"
              desc="Follow your parcel from send to arrival."
              href="/track"
            />
            <Card
              icon="⌂"
              title="Find a location"
              desc="Explore service points and parcel lockers."
              href="/locations"
            />
            <Card
              icon="?"
              title="Get help"
              desc="Find answers to common delivery questions."
              href="/help"
            />
          </div>
        </section>

        <section className="feature">
          <div>
            <div className="eyebrow" style={{ color: "#ffb5ba" }}>
              For your deliveries
            </div>
            <h2>Your deliveries, all in one place.</h2>
            <p>
              Explore delivery updates, sending services and support in one convenient
              portal.
            </p>
          </div>
          <Link className="btn" href="/track">
            Track a parcel
          </Link>
        </section>
      </div>
    </>
  );
}
