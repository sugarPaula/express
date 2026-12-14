import Link from "next/link";
import Logo from "./Logo";
import { SITE } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footrow">
        <div style={{ maxWidth: 280 }}>
          <Logo white asLink={false} height={44} />
          <p style={{ marginTop: 10 }}>
            Fast, tracked and insured parcel delivery. {SITE.tagline}
          </p>
          <p style={{ marginTop: 10 }}>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}>{SITE.phone}</a>
          </p>
        </div>
        <div>
          <b>Services</b>
          <p>
            <Link href="/send">Express delivery</Link>
            <br />
            <Link href="/send">Standard parcel</Link>
            <br />
            <Link href="/send">International</Link>
            <br />
            <Link href="/help">Business shipping</Link>
          </p>
        </div>
        <div>
          <b>Company</b>
          <p>
            <Link href="/">Home</Link>
            <br />
            <Link href="/track">Track a parcel</Link>
            <br />
            <Link href="/locations">Locations</Link>
            <br />
            <Link href="/help">Help centre</Link>
          </p>
        </div>
        <div>
          <b>For staff</b>
          <p>
            <Link href="/admin/login">Admin console →</Link>
          </p>
        </div>
      </div>
      <div
        className="wrap"
        style={{
          marginTop: 28,
          paddingTop: 18,
          borderTop: "1px solid #ffffff1f",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
          fontSize: 12,
          color: "#9aa6b4",
        }}
      >
        <span>
          © {year} {SITE.name}. All rights reserved.
        </span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}
