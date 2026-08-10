"use client";

import { useReveal } from "../hooks/useReveal";
import { whyUs, serviceNotes } from "../lib/services";

function WhyItem({ w, delayClass }: { w: (typeof whyUs)[number]; delayClass: string }) {
  const { ref, on } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`why-item rv ${delayClass}${on ? " on" : ""}`}>
      <div className="w-icon">{w.icon}</div>
      <div>
        <div className="w-title">{w.title}</div>
        <div className="w-desc">{w.desc}</div>
      </div>
    </div>
  );
}

export default function WhyUs() {
  const { ref: headRef, on: headOn } = useReveal<HTMLDivElement>();
  const { ref: notesRef, on: notesOn } = useReveal<HTMLDivElement>();
  const delays = ["d1", "d2", "d3", "d4"];

  return (
    <section id="why">
      <div className="why-wrap">
        <div className={`why-head rv${headOn ? " on" : ""}`} ref={headRef}>
          <div className="eyebrow">Why Choose Us</div>
          <div className="stitle">
            The London Family <span>Difference</span>
          </div>
        </div>
        <div className="why-cols">
          <div className="why-grid">
            {whyUs.map((w, i) => (
              <WhyItem w={w} key={w.title} delayClass={delays[i] ?? "d4"} />
            ))}
          </div>
          <div className={`notes-card rv d3${notesOn ? " on" : ""}`} ref={notesRef}>
            <div className="notes-title">
              <span className="ic">📋</span>
              Service Notes
            </div>
            <ul className="notes-list">
              {serviceNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
