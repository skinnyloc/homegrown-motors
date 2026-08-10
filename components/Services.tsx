"use client";

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { serviceCategories, type ServiceCategory } from "../lib/services";

function ServiceCard({ cat, delayClass }: { cat: ServiceCategory; delayClass: string }) {
  const { ref, on } = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      ref={ref}
      className={`svc-card rv ${delayClass}${on ? " on" : ""}${open ? " open" : ""}`}
      style={{ "--cc": cat.color } as React.CSSProperties}
      onClick={() => setOpen((o) => !o)}
      onMouseMove={onMouseMove}
    >
      <div className="card-top">
        <div className="c-icon">{cat.icon}</div>
        <div>
          <div className="c-name">{cat.num}. {cat.name}</div>
          <div className="c-sub">{cat.sub}</div>
        </div>
      </div>
      <p className="c-desc">{cat.desc}</p>
      <p className="svc-note" style={{ marginTop: -14, marginBottom: 14, fontSize: 12 }}>
        {cat.note}
      </p>

      {cat.kind === "twocol" && (
        <div className="price-cols-head">
          <span>Item</span>
          <span className="ph-right"><span>Small / Simple</span><span>Large / More</span></span>
        </div>
      )}

      <div className="price-list">
        {cat.kind === "simple"
          ? (cat.items as { name: string; price: string }[]).map((it) => (
              <div className="price-row" key={it.name}>
                <span className="price-name">{it.name}</span>
                <span className="price-val">{it.price}</span>
              </div>
            ))
          : (cat.items as { name: string; small: string; large: string }[]).map((it) => (
              <div className="price-row" key={it.name}>
                <span className="price-name">{it.name}</span>
                <span className="price-vals">
                  <span className="price-val">{it.small}</span>
                  <span className="price-val">{it.large}</span>
                </span>
              </div>
            ))}
      </div>

      <div className="c-toggle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
        <span>{open ? "Hide Pricing" : "See Pricing"}</span>
      </div>
    </div>
  );
}

export default function Services() {
  const { ref: headRef, on: headOn } = useReveal<HTMLDivElement>();
  const delays = ["d1", "d2", "d3"];

  return (
    <section id="services">
      <div className={`svc-head rv${headOn ? " on" : ""}`} ref={headRef}>
        <div className="eyebrow">What We Do</div>
        <div className="stitle">
          Our <span>Services</span>
        </div>
        <p className="svc-note">Tap a card to see full pricing.</p>
      </div>
      <div className="svc-grid">
        {serviceCategories.map((cat, i) => (
          <ServiceCard cat={cat} key={cat.id} delayClass={delays[i] ?? "d3"} />
        ))}
      </div>
    </section>
  );
}
