"use client";

import Image from "next/image";
import { MouseEvent, useState } from "react";

const navigation = [
  ["Ausbildung", "#ausbildung"],
  ["Termine", "#termine"],
  ["Retreats", "#retreat"],
  ["Online & Privat", "#praxis"],
  ["Beate", "#beate"],
  ["Bali erleben", "#bali"],
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      });
    });
  };

  return (
    <header className="site-header">
      <div className="header-main shell">
        <a className="brand" href="#home" aria-label="Yoga Bali – Startseite" onClick={(event) => navigate(event, "#home")}>
          <Image src="/images/logo.webp" alt="" width={58} height={58} priority unoptimized />
          <span>Yoga Bali</span>
        </a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={(event) => navigate(event, href)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-small header-cta" href="#kontakt" onClick={(event) => navigate(event, "#kontakt")}>
          Anmelden
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span>{open ? "Schließen" : "Menü"}</span>
          <span className={`menu-symbol${open ? " is-open" : ""}`} aria-hidden="true" />
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-label="Mobile Navigation" hidden={!open}>
        <div className="shell">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={(event) => navigate(event, href)}>
              {label}
            </a>
          ))}
          <a href="#kontakt" onClick={(event) => navigate(event, "#kontakt")}>Anmelden</a>
        </div>
      </nav>
    </header>
  );
}
