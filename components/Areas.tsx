"use client";

import { useReveal, useStaggerReveal } from "../hooks/useReveal";

const areas = [
  { name: "Punta Gorda", primary: true },
  { name: "Port Charlotte", primary: false },
  { name: "Deep Creek", primary: false },
  { name: "El Jobean", primary: false },
  { name: "Rotonda West", primary: false },
  { name: "North Port", primary: false },
];

export default function Areas() {
  const { ref: headRef, on: headOn } = useReveal<HTMLDivElement>();
  const { ref: noteRef, on: noteOn } = useReveal<HTMLParagraphElement>();
  const { ref: cloudRef, onIndex } = useStaggerReveal<HTMLDivElement>(areas.length);

  return (
    <section id="areas">
      <div className="areas-wrap">
        <div className={`rv${headOn ? " on" : ""}`} ref={headRef}>
          <div className="eyebrow">Where We Serve</div>
          <div className="stitle">
            Service <span>Areas</span>
          </div>
        </div>
        <div className="tag-cloud" ref={cloudRef}>
          {areas.map((a, i) => (
            <span
              key={a.name}
              className={`atag${a.primary ? " primary" : ""}${i <= onIndex ? " on" : ""}`}
            >
              <span>📍</span>
              {a.name}
            </span>
          ))}
        </div>
        <p className={`areas-note rv${noteOn ? " on" : ""}`} ref={noteRef}>
          Don&apos;t see your city? Give us a call —{" "}
          <strong>we likely cover it!</strong>
        </p>
      </div>
    </section>
  );
}
