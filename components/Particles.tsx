"use client";

import { useEffect, useRef } from "react";

type Pt = { x: number; y: number; r: number; vx: number; vy: number; op: number; ph: number; s: number };

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    let pts: Pt[] = [];
    let raf = 0;

    function resize() {
      if (!cv) return;
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      makePoints();
    }

    function makePoints() {
      if (!cv) return;
      pts = [];
      const n = Math.min(60, Math.floor(window.innerWidth / 16));
      for (let i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * cv.width,
          y: Math.random() * cv.height,
          r: Math.random() * 0.9 + 0.1,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          op: Math.random() * 0.35 + 0.06,
          ph: Math.random() * Math.PI * 2,
          s: Math.random() * 0.7 + 0.3,
        });
      }
    }

    function draw() {
      if (!cv || !cx) return;
      cx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach((p) => {
        p.x += p.vx * (0.5 + 0.5 * p.s);
        p.y += p.vy * (0.5 + 0.5 * p.s);
        p.ph += 0.005 * p.s;
        if (p.x < 0) p.x = cv.width;
        if (p.x > cv.width) p.x = 0;
        if (p.y < 0) p.y = cv.height;
        if (p.y > cv.height) p.y = 0;
        cx.beginPath();
        cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cx.fillStyle = `rgba(255,255,255,${p.op * (0.5 + 0.5 * Math.sin(p.ph))})`;
        cx.fill();
      });
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="pcv" ref={canvasRef} />;
}
