import Link from "next/link";
import HeroTrackWidget from "@/components/HeroTrackWidget";
import { stats, testimonials, faqs } from "@/lib/content";

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero2">
        <div className="wrap">
          <div className="hero2-media">
            <HeroTrackWidget />
            <div className="hero2-heading">
              <h1>Navigating your parcels with a focus on timely delivery</h1>
              <p>
                Fast, tracked and insured shipping tailored to you. Book in minutes and
                follow every step to the doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Customer-centric + bento ---------- */}
      <section className="band">
        <div className="wrap">
          <span className="pill">Customer-centric approach</span>
          <div className="cc-head">
            <h2>Experience excellence with SwiftExpress Delivery</h2>
            <p>
              We prioritise precision, reliability and a customer-first approach, making
              your satisfaction our top priority. Experience the difference of a delivery
              partner committed to getting every parcel there — on time, every time.
            </p>
          </div>
          <div className="bento">
            <div className="bento-dark">
              <div className="b-ico">◴</div>
              <h3>Innovative solutions for the future</h3>
              <p>
                Choose SwiftExpress for commitment, reliability and seamless service. We
                understand your shipments are more than packages.
              </p>
            </div>
            <div className="bento-cell">
              <div className="b-ico">✈</div>
              <h3>Comprehensive range of services</h3>
            </div>
            <div className="bento-cell">
              <div className="b-ico">✦</div>
              <h3>Trust at the core of our operations</h3>
            </div>
            <div className="bento-cell">
              <div className="b-ico">◎</div>
              <h3>Unparalleled expertise in logistics</h3>
            </div>
            <div className="bento-cell">
              <div className="b-ico">☎</div>
              <h3>Dedicated customer support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="services2-bg">
            <div className="services2-panel">
              <span className="pill">Services</span>
              <h2
                style={{
                  fontSize: "clamp(26px,3.2vw,38px)",
                  letterSpacing: "-.8px",
                  margin: "16px 0 0",
                  color: "var(--ink2)",
                }}
              >
                Comprehensive logistics solutions
              </h2>
              <div className="svc-cards">
                <div className="svc-card road">
                  <div className="svc-ov" />
                  <span className="svc-icon" aria-hidden="true">🚚</span>
                  <h3>On the road to reliability — the power of road freight</h3>
                  <p className="svc-sub">
                    Reliable road freight that gets your goods to their destination with
                    precision.
                  </p>
                  <div className="svc-pills">
                    <Link className="svc-pill" href="/send">
                      International freight →
                    </Link>
                    <Link className="svc-pill" href="/send">
                      Domestic freight →
                    </Link>
                  </div>
                </div>
                <div className="svc-card ocean">
                  <div className="svc-ov" />
                  <span className="svc-icon" aria-hidden="true">🚢</span>
                  <h3>Seamlessly across the seas with ocean freight</h3>
                  <p className="svc-sub">Cost-effective shipping for larger loads worldwide.</p>
                </div>
                <div className="svc-card air">
                  <div className="svc-ov" />
                  <span className="svc-icon" aria-hidden="true">✈</span>
                  <h3>Elevate your shipments with air cargo</h3>
                  <p className="svc-sub">Fast international delivery when time matters most.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="stats-band">
            {stats.map((s) => (
              <div className="stat-big" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Customer stories</span>
            <h2>Senders who switched and stayed</h2>
          </div>
          <div className="testimonials">
            {testimonials.map((t) => (
              <figure className="quote-card" key={t.name}>
                <div className="stars" aria-label="5 out of 5">
                  ★★★★★
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption className="who">
                  <div className="avatar">{t.name.charAt(0)}</div>
                  <div>
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="band alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="cta-band">
            <h2>Ready to send your next parcel?</h2>
            <p>Get an instant estimate and book in minutes — no account required to start.</p>
            <div className="cta-row">
              <Link className="btn" href="/send">
                Send a parcel
              </Link>
              <Link className="btn ghost" href="/track">
                Track a delivery
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
