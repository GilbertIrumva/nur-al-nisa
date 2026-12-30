"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Programs", "/programs"],
  ["Our Impact", "/impact"],
  ["News & Updates", "/news"],
  ["Get Involved", "/get-involved"],
  ["Contact Us", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand" aria-label="Nur Al Nisa home">
          <span className="brand-mark">N</span>
          <span className="brand-copy">
            <strong>NUR AL NISA</strong>
            <small>LIGHT OF THE WOMEN</small>
          </span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="nav-cta" href="/get-involved" onClick={() => setOpen(false)}>
            Partner With Us
          </Link>
        </nav>
      </div>
      <style jsx>{`
        .site-header { position: relative; z-index: 50; background: rgba(255,255,255,.96); border-bottom: 1px solid rgba(168,136,120,.22); }
        .header-inner { height: 88px; display: flex; align-items: center; justify-content: space-between; }
        .brand { display: flex; align-items: center; gap: 10px; color: var(--forest); }
        .brand-mark { width: 44px; height: 44px; border: 1px solid var(--taupe); border-radius: 50%; display: grid; place-items: center; font-family: var(--font-display); font-size: 29px; line-height: 1; }
        .brand-copy { display: grid; line-height: 1.05; }
        .brand-copy strong { font-family: var(--font-display); font-size: 17px; letter-spacing: .06em; }
        .brand-copy small { color: var(--taupe); font-size: 8px; font-weight: 800; letter-spacing: .16em; margin-top: 5px; }
        .nav { display: flex; align-items: center; gap: 22px; color: var(--forest); font-size: 12px; font-weight: 750; }
        .nav a:not(.nav-cta) { position: relative; }
        .nav a:not(.nav-cta)::after { content: ""; position: absolute; left: 0; right: 100%; bottom: -8px; height: 1px; background: var(--taupe); transition: 180ms ease; }
        .nav a:not(.nav-cta):hover::after { right: 0; }
        .nav-cta { background: var(--forest); color: white; padding: 14px 16px; }
        .menu-button { display: none; border: 0; background: transparent; color: var(--forest); }
        @media (max-width: 1050px) {
          .menu-button { display: grid; place-items: center; width: 44px; height: 44px; }
          .nav { position: absolute; left: 20px; right: 20px; top: 78px; display: none; align-items: stretch; flex-direction: column; gap: 0; padding: 12px; background: white; border: 1px solid var(--blush); box-shadow: 0 16px 40px rgba(32,48,24,.12); }
          .nav-open { display: flex; }
          .nav a { padding: 12px 10px; }
          .nav-cta { margin-top: 8px; text-align: center; }
        }
        @media (max-width: 720px) { .header-inner { height: 78px; } .brand-mark { width: 40px; height: 40px; } .nav { top: 68px; } }
      `}</style>
    </header>
  );
}
