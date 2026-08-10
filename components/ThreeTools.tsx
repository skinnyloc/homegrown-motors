"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ToolMesh = THREE.Mesh & {
  userData: {
    rotSpeed: number;
    floatSpeed: number;
    floatAmp: number;
    startY: number;
    phase: number;
  };
};

export default function ThreeTools() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cnv = canvasRef.current;
    if (!cnv) return;

    const scene = new THREE.Scene();
    const w = cnv.clientWidth || window.innerWidth;
    const h = cnv.clientHeight || window.innerHeight;
    const cam = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
    cam.position.set(0, 0, 18);
    const renderer = new THREE.WebGLRenderer({
      canvas: cnv,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambient);
    const point = new THREE.PointLight(0x2f9e63, 0.6, 20);
    point.position.set(4, 2, 10);
    scene.add(point);

    const matGreen = new THREE.MeshPhongMaterial({ color: 0x2f9e63, specular: 0x113322, shininess: 80, emissive: 0x0a2015 });
    const matSilver = new THREE.MeshPhongMaterial({ color: 0xaaaaaa, specular: 0x333333, shininess: 90 });
    const matGold = new THREE.MeshPhongMaterial({ color: 0xd4af37, specular: 0x442f00, shininess: 100, emissive: 0x332400, transparent: true, opacity: 0.75 });
    const matWire = new THREE.MeshBasicMaterial({ color: 0xd4af37, wireframe: true, transparent: true, opacity: 0.08 });

    const tools: ToolMesh[] = [];
    const group = new THREE.Group();
    scene.add(group);

    for (let i = 0; i < 4; i++) {
      const r = 1.0 + Math.random() * 1.4;
      const geo = new THREE.TorusGeometry(r * 0.35, r * 0.08, 12, 6 + Math.floor(Math.random() * 6));
      const mesh = new THREE.Mesh(geo, i % 2 === 0 ? matSilver : matGreen) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8 - 2);
      mesh.rotation.set(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2);
      mesh.userData = { rotSpeed: (Math.random() - 0.5) * 0.006, floatSpeed: 0.2 + Math.random() * 0.4, floatAmp: 0.3 + Math.random() * 0.6, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);

      const ringGeo = new THREE.TorusGeometry(r * 0.35, r * 0.025, 6, 16);
      const ring = new THREE.Mesh(ringGeo, matWire);
      mesh.add(ring);
    }

    for (let i = 0; i < 5; i++) {
      const size = 0.2 + Math.random() * 0.4;
      const geo = new THREE.OctahedronGeometry(size, 0);
      const mesh = new THREE.Mesh(geo, i % 2 === 0 ? matGold : matSilver) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 13, (Math.random() - 0.5) * 10 - 3);
      mesh.userData = { rotSpeed: 0.008 + Math.random() * 0.02, floatSpeed: 0.3 + Math.random() * 0.5, floatAmp: 0.2 + Math.random() * 0.5, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);
    }

    for (let i = 0; i < 3; i++) {
      const plugHeight = 0.6 + Math.random() * 0.6;
      const geo = new THREE.CylinderGeometry(0.1, 0.1, plugHeight, 6);
      const mesh = new THREE.Mesh(geo, i % 2 === 0 ? matSilver : matGreen) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 9 - 2);
      mesh.userData = { rotSpeed: 0.01 + Math.random() * 0.02, floatSpeed: 0.25 + Math.random() * 0.45, floatAmp: 0.2 + Math.random() * 0.45, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);

      const capGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 6);
      const cap = new THREE.Mesh(capGeo, matGreen);
      cap.position.y = plugHeight / 2 + 0.06;
      mesh.add(cap);
    }

    for (let i = 0; i < 2; i++) {
      const geo = new THREE.TorusKnotGeometry(0.2 + Math.random() * 0.12, 0.05, 32, 8, 2, 3);
      const mesh = new THREE.Mesh(geo, i % 2 === 0 ? matGold : matSilver) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8 - 2);
      mesh.userData = { rotSpeed: 0.004 + Math.random() * 0.008, floatSpeed: 0.3 + Math.random() * 0.4, floatAmp: 0.2 + Math.random() * 0.4, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);
    }

    for (let i = 0; i < 8; i++) {
      const size = 0.04 + Math.random() * 0.1;
      const geo = new THREE.SphereGeometry(size, 6, 6);
      const mesh = new THREE.Mesh(geo, matGold) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 17, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 12 - 2);
      mesh.userData = { rotSpeed: 0.002, floatSpeed: 0.4 + Math.random() * 0.8, floatAmp: 0.4 + Math.random() * 1, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);
    }

    for (let i = 0; i < 3; i++) {
      const shaftHeight = 0.5 + Math.random() * 0.3;
      const geo = new THREE.BoxGeometry(0.12, shaftHeight, 0.12);
      const mesh = new THREE.Mesh(geo, matSilver) as unknown as ToolMesh;
      mesh.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 9 - 1);
      mesh.userData = { rotSpeed: 0.008 + Math.random() * 0.02, floatSpeed: 0.25 + Math.random() * 0.4, floatAmp: 0.2 + Math.random() * 0.4, startY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      group.add(mesh);
      tools.push(mesh);

      const headGeo = new THREE.BoxGeometry(0.28, 0.12, 0.28);
      const head = new THREE.Mesh(headGeo, matGreen);
      head.position.y = shaftHeight / 2 + 0.06;
      mesh.add(head);
    }

    let mx = 0, my = 0, tx = 0, ty = 0, lastMouse = 0;
    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMouse < 32) return;
      lastMouse = now;
      tx = (e.clientX / w - 0.5) * 3;
      ty = (e.clientY / h - 0.5) * 2;
    };
    document.addEventListener("mousemove", onMouseMove, { passive: true });

    let time = 0;
    let raf = 0;
    function animate() {
      raf = requestAnimationFrame(animate);
      time += 0.016;
      mx += (tx - mx) * 0.03;
      my += (ty - my) * 0.03;

      group.rotation.y = mx * 0.1;
      group.rotation.x = -my * 0.07;

      tools.forEach((t) => {
        const d = t.userData;
        t.rotation.x += d.rotSpeed * 0.4;
        t.rotation.y += d.rotSpeed;
        t.rotation.z += d.rotSpeed * 0.3;
        t.position.y = d.startY + Math.sin(time * d.floatSpeed + d.phase) * d.floatAmp;
      });

      renderer.render(scene, cam);
    }
    animate();

    const onResize = () => {
      const w2 = cnv.clientWidth || window.innerWidth;
      const h2 = cnv.clientHeight || window.innerHeight;
      renderer.setSize(w2, h2);
      cam.aspect = w2 / h2;
      cam.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      matGreen.dispose();
      matSilver.dispose();
      matGold.dispose();
      matWire.dispose();
    };
  }, []);

  return <canvas id="three-canvas" ref={canvasRef} />;
}
