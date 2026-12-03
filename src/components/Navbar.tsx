"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Looks", href: "#demos" },
  { label: "Formats", href: "#formats" },
];

type Props = { brand: string; brandSub: string; cta: { label: string; href: string } };

/** Fixed navbar over the hero: transparent at the top, a dark pill once you scroll. */
export function Navbar({ brand, brandSub, cta }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " nav-scrolled" : ""}${open ? " nav-open" : ""}`}>
      <a className="mark" href="#top" onClick={() => setOpen(false)}>
        <span className="dot" aria-hidden="true" />
        <span>{brand}</span>
        {brandSub ? <b>{brandSub}</b> : null}
      </a>
      <nav className="nav-links" aria-label="Sections">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <a className="talk" href={cta.href}>{cta.label}</a>
      <button className="burger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {open ? (
        <nav className="nav-mobile" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="talk" href={cta.href}>{cta.label}</a>
        </nav>
      ) : null}
    </header>
  );
}
