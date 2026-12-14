import Link from "next/link";
import { SITE } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bamfoot">
      <div className="wrap">
        <div className="bamfoot-cols">
          <div>
            <b>SwiftExpress Delivery</b>
            <p>Fast, tracked and insured parcel delivery. {SITE.tagline}</p>
            <p style={{ marginTop: 12 }}>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <br />
              <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}>{SITE.phone}</a>
            </p>
          </div>
          <div>
            <b>Services</b>
            <Link href="/send">Express delivery</Link>
            <Link href="/send">Standard parcel</Link>
            <Link href="/send">International</Link>
            <Link href="/help">Business shipping</Link>
          </div>
          <div>
            <b>Company</b>
            <Link href="/">Home</Link>
            <Link href="/track">Track a parcel</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/help">Help centre</Link>
          </div>
          <div>
            <b>For staff</b>
            <Link href="/admin/login">Admin console →</Link>
          </div>
        </div>

        <div className="bamfoot-word">
          <span className="wm">SwiftExpress</span>
          <div className="bamfoot-socials">
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Facebook">f</a>
          </div>
        </div>

        <div className="bamfoot-bottom">
          <span>© {year} {SITE.name}. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}
