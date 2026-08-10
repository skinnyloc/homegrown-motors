"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <a
          href="#top"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="logo-box">🏡</div>
          <div>
            <div className="logo-name">London Family Solutions</div>
            <div className="logo-sub">LLC — Van London, Punta Gorda</div>
          </div>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#areas">Areas</a>
            <a href="#contact">Contact</a>
          </div>
          <a
            href="mailto:vansworld1987@gmail.com?subject=Quote Request – London Family Solutions LLC"
            className="book-btn"
          >
            GET A QUOTE
          </a>
        </div>
      </div>
    </nav>
  );
}
