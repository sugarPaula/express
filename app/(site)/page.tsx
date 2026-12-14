import Link from "next/link";
import Card from "@/components/Card";
import HomeTrackbar from "@/components/HomeTrackbar";
import {
  trustBadges,
  stats,
  steps,
  services,
  whyUs,
  testimonials,
  faqs,
} from "@/lib/content";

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
              Fast, tracked and insured parcel delivery — wherever life takes you. Book in
              minutes and follow every step to the doorstep.
            </p>
            <div className="hero-cta">
              <Link className="btn" href="/send">
                Send a parcel
              </Link>
              <Link className="btn ghost" href="/track">
                Track a delivery
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <b>✓</b> Real-time tracking
              </span>
              <span>
                <b>✓</b> Insured parcels
              </span>
              <span>
                <b>✓</b> Nationwide coverage
              </span>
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

      {/* ---------- Track bar ---------- */}
      <div className="wrap">
        <HomeTrackbar />
      </div>

      {/* ---------- Trust strip ---------- */}
      <div className="wrap" style={{ paddingTop: 44 }}>
        <div className="trust-strip">
          {trustBadges.map((b) => (
            <div className="trust-item" key={b.title}>
              <div className="ti-ico">{b.icon}</div>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- How it works ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps from booking to doorstep</h2>
            <p>Sending a parcel with SwiftExpress is simple, transparent and quick.</p>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="band alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Our services</span>
            <h2>A delivery option for every parcel</h2>
            <p>From urgent documents to cross-border freight and business fulfilment.</p>
          </div>
          <div className="cards">
            {services.map((s) => (
              <Card key={s.title} icon={s.icon} title={s.title} desc={s.text} href={s.href} />
            ))}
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

      {/* ---------- Why us ---------- */}
      <section className="band alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Why SwiftExpress</span>
            <h2>Delivery you can count on</h2>
            <p>Built around speed, visibility and genuine support at every step.</p>
          </div>
          <div className="cards three">
            {whyUs.map((f) => (
              <div className="card" key={f.title}>
                <div className="ico">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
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
