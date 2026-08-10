"use client";

import { useReveal } from "../hooks/useReveal";
import { useMagnetic } from "../hooks/useMagnetic";

export default function CTABand() {
  const { ref, on } = useReveal<HTMLDivElement>();
  const magRef = useMagnetic<HTMLAnchorElement>();

  return (
    <div className="cta-band">
      <div className="cta-band-tl" />
      <div className="cta-band-bl" />
      <div className={`cta-band-inner rv${on ? " on" : ""}`} ref={ref}>
        <h2>Need A Quote?</h2>
        <p>
          Contact Van London — affordable help for your yard, home, and
          property. Fast, friendly, and honest service guaranteed.
        </p>
        <a href="tel:4108009940" className="btn-phone" ref={magRef}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 14 19.79 19.79 0 0 1 1.61 5.53 2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          (410) 800-9940
        </a>
      </div>
    </div>
  );
}
