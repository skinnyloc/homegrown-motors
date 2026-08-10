"use client";

import { useEffect, useRef, useState } from "react";

export default function SiteChrome() {
  const curRef = useRef<HTMLDivElement | null>(null);
  const curRingRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 500);
    const onLoad = () => setTimeout(() => setLoaded(true), 300);
    window.addEventListener("load", onLoad);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    const cur = curRef.current;
    const curRing = curRingRef.current;
    if (!cur || !curRing) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cur.style.left = mx + "px";
      cur.style.top = my + "px";
    };
    document.addEventListener("mousemove", onMove, { passive: true });

    const hoverables = document.querySelectorAll(
      "a,button,[data-cursor-hov]"
    );
    const onEnter = () => {
      cur.classList.add("hov");
      curRing.classList.add("hov");
    };
    const onLeave = () => {
      cur.classList.remove("hov");
      curRing.classList.remove("hov");
    };
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    let raf = 0;
    const tick = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      curRing.style.left = rx + "px";
      curRing.style.top = ry + "px";
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      document.removeEventListener("mousemove", onMove);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      cancelAnimationFrame(raf);
    };
  }, [loaded]);

  return (
    <>
      <div className={`loader${loaded ? " hidden" : ""}`}>
        <div className="loader-ring" />
      </div>
      <div className="cur" ref={curRef} />
      <div className="cur-ring" ref={curRingRef} />
      <div className="grain" />
    </>
  );
}
