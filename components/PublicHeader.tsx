"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/nav";
import Logo from "./Logo";

export default function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div className="top">
        <Link href="/help">Business</Link>
        <Link href="/help">Help &amp; support</Link>
      </div>
      <header className="header">
        <nav className="nav">
          <Logo />
          <div className="links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <Link href="/admin/login">Admin</Link>
            <Link className="btn" href="/send">
              Send a parcel
            </Link>
          </div>
          <button
            className="menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </nav>
        <div className={open ? "mobile open" : "mobile"}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/admin/login" onClick={() => setOpen(false)}>
            Admin console
          </Link>
        </div>
      </header>
    </>
  );
}
