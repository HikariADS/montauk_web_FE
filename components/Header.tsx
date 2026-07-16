"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = ["Home", "About", "Drinks", "Vinyl", "Gallery", "Location"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Montauk home">
        <span>MontaUK</span>
        <small>by LP Club</small>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
        ))}
      </nav>

      <a className="outline-button header-cta" href="#location">Reserve a table</a>

      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="mobile-nav">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
          <a className="outline-button" href="#location" onClick={() => setOpen(false)}>Reserve a table</a>
        </div>
      )}
    </header>
  );
}
