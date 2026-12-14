"use client";

import { useState } from "react";
import Link from "next/link";
import { navItems } from "@/lib/nav";
import Logo from "./Logo";

export default function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="annbar">
        Send your first parcel and <b>save 10%</b> with code SWIFT10 →
      </div>
      <header className="site-header">
        <nav className="navbar">
          <Logo height={38} />
          <div className="nlinks">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <Link className="navpill" href="/send">
            Get started <span className="chev">»</span>
          </Link>
          <button
            className="nav-menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </nav>
        <div className={open ? "nav-mobile open" : "nav-mobile"}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/admin/login" onClick={() => setOpen(false)}>
            Admin
          </Link>
          <Link href="/send" onClick={() => setOpen(false)}>
            Get started →
          </Link>
        </div>
      </header>
    </>
  );
}
