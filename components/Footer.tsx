import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footrow">
        <div>
          <Logo white asLink={false} height={44} />
          <p style={{ marginTop: 10 }}>Delivering more, everywhere.</p>
        </div>
        <div>
          <b>Explore</b>
          <p>Send · Receive · Track · Locations</p>
        </div>
        <div>
          <b>Support</b>
          <p>Help centre · Contact · Privacy</p>
        </div>
        <div>
          <b>For staff</b>
          <p>
            <Link href="/admin/login">Admin console →</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
