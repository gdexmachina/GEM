"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
          <span className="wordmark-mark">GD<span>×</span></span>
          <span className="wordmark-name">EX MACHINA</span>
        </Link>
        <button
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`menu-toggle${open ? " is-open" : ""}`}
          onClick={() => setOpen(!open)}
          type="button"
        >
          <span />
          <span />
        </button>
        <div className={`nav-content${open ? " nav-content--open" : ""}`}>
          <div className="nav-links">
            {links.map((link) => (
              <Link
                aria-current={pathname === link.href ? "page" : undefined}
                className={pathname === link.href ? "active" : ""}
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link className="button button--small button--outline" href="/contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
