"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Particles from "./Particles";
import { useStatCounter } from "../hooks/useMagnetic";
import { useMagnetic } from "../hooks/useMagnetic";
import { totalServiceCount, serviceCategories } from "../lib/services";

const ThreeTools = dynamic(() => import("./ThreeTools"), { ssr: false });

export default function Hero() {
  const phoneNumber = "4108009940";
  const heroInnerRef = useRef<HTMLDivElement | null>(null);
  const magRef = useMagnetic<HTMLAnchorElement>();

  const svcCount = useStatCounter(totalServiceCount, "+");
  const catCount = useStatCounter(serviceCategories.length, "");

  useEffect(() => {
    const hi = heroInnerRef.current;
    if (!hi) return;
    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 50) return;
      last = now;
      const dx = (e.clientX - window.innerWidth / 2) / window.innerWidth;
      const dy = (e.clientY - window.innerHeight / 2) / window.innerHeight;
      hi.style.transform = `translate(${dx * 10}px,${dy * 7}px)`;
    };
    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="aurora">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="blob b4" />
        <div className="blob b5" />
      </div>
      <Particles />
      <ThreeTools />

      <div className="float-tools">
        <span className="ftool">🌿</span>
        <span className="ftool">🔧</span>
        <span className="ftool">💦</span>
        <span className="ftool">🏡</span>
        <span className="ftool">🍂</span>
        <span className="ftool">🪟</span>
      </div>

      <div className="hero-inner" ref={heroInnerRef}>
        <div className="badge">
          <div className="badge-dot" />
          Punta Gorda&apos;s Home &amp; Yard Solution
        </div>
        <br />
        <a
          href="https://hgediscord.com"
          target="_blank"
          rel="noopener noreferrer"
          className="sponsor-badge"
        >
          ⭐ Sponsored by HGE Discord
        </a>
        <h1>
          <span className="h1-w">Your Home &amp;</span>
          <span className="h1-g">Yard, Handled.</span>
        </h1>
        <p className="hero-sub">
          Affordable lawn care, handyman &amp; exterior services in{" "}
          <strong>Punta Gorda, FL</strong>. Budget-friendly pricing for
          everyday homeowners and rental properties — one company for the
          yard, the repairs, and the cleanup.
        </p>
        <div className="cta-row">
          <a href={`tel:${phoneNumber}`} className="btn-primary" ref={magRef}>
            <span className="btn-icon-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 14 19.79 19.79 0 0 1 1.61 5.53 2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            Get a Free Quote
          </a>
          <a
            href="mailto:vansworld1987@gmail.com?subject=Quote Request – London Family Solutions LLC"
            className="btn-ghost"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect width="20" height="16" x="2" y="4" rx="2" strokeLinecap="round" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeLinecap="round" />
            </svg>
            Send a Message
          </a>
        </div>
        <div className="stats">
          <div className="stat">
            <div className="stat-n" ref={svcCount}>0+</div>
            <div className="stat-l">Services Offered</div>
          </div>
          <div className="stat">
            <div className="stat-n">Custom</div>
            <div className="stat-l">Quotes Available</div>
          </div>
          <div className="stat">
            <div className="stat-n">Local</div>
            <div className="stat-l">Punta Gorda Owned</div>
          </div>
          <div className="stat">
            <div className="stat-n" ref={catCount}>0</div>
            <div className="stat-l">Service Categories</div>
          </div>
        </div>
      </div>
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
