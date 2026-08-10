"use client";

import { useReveal } from "../hooks/useReveal";

const phoneNumber = "4108009940";
const emailAddress = "vansworld1987@gmail.com";

const cards = [
  { icon: "📞", label: "Phone / Text", value: <a href={`tel:${phoneNumber}`}>(410) 800-9940</a>, dir: "rvl" as const },
  { icon: "📧", label: "Email", value: <a href={`mailto:${emailAddress}`}>{emailAddress}</a>, dir: "rvr" as const },
  { icon: "📍", label: "Location", value: "Punta Gorda, FL", dir: "rvl" as const },
  { icon: "🕐", label: "Hours", value: "Mon–Sat: 7AM–7PM  |  Emergency: 24/7", dir: "rvr" as const },
];

function ContactCard({ c, delayClass }: { c: (typeof cards)[number]; delayClass: string }) {
  const { ref, on } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`c-card ${c.dir} ${delayClass}${on ? " on" : ""}`}>
      <div className="ci-wrap">{c.icon}</div>
      <div>
        <div className="ci-lbl">{c.label}</div>
        <div className="ci-val">{c.value}</div>
      </div>
    </div>
  );
}

export default function ContactForm() {
  const { ref: headRef, on: headOn } = useReveal<HTMLDivElement>();
  const delays = ["d1", "d2", "d3", "d4"];

  return (
    <section id="contact">
      <div className="contact-wrap">
        <div className={`rv${headOn ? " on" : ""}`} ref={headRef}>
          <div className="eyebrow">Reach Out</div>
          <div className="stitle" style={{ marginBottom: 56 }}>
            Contact <span>Us</span>
          </div>
        </div>
        <div className="c-cards">
          {cards.map((c, i) => (
            <ContactCard c={c} key={c.label} delayClass={delays[i] ?? "d4"} />
          ))}
        </div>
      </div>
    </section>
  );
}
