"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { routes } from "@/config/routes";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 36); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => setOpen(false), [pathname]);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <Logo />
    <nav className="desktop-nav" aria-label="Primary navigation">{routes.map((route) => <Link key={route.href} href={route.href} className={pathname === route.href ? "active" : ""}>{route.label}</Link>)}</nav>
    <Link className="button button-small header-book" href="/reservation">Book a table</Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
    <div id="mobile-navigation" className={`mobile-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Mobile navigation">{routes.map((route, index) => <Link key={route.href} href={route.href}><span>0{index + 1}</span>{route.label}</Link>)}<Link href="/contact"><span>07</span>Contact</Link></nav>
      <Link href="/reservation" className="button">Book a table</Link>
    </div>
  </header>;
}
