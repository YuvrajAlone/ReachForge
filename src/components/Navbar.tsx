"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/src/components/brandmark";
import { Icon } from "@/src/components/icons";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <BrandMark />
        <nav
          className={`desktop-nav${open ? " nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mobile-book">
            <Link href="/book-call" className="button button-lime button-full">
              Book a Call
            </Link>
          </div>
        </nav>
        <div className="nav-actions">
          <Link href="/book-call" className="button button-lime button-full">
            Book a Call
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <div
        className={`mobile-nav-panel${open ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <span>↗</span>
            </Link>
          ))}
          <Link href="/book-call" className="button button-lime button-full">
            Book a Call
          </Link>
        </nav>
      </div>
    </header>
  );
}
