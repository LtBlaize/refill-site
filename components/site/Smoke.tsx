"use client";

import { useEffect, useRef } from "react";

type Puff = { x: number; y: number; r: number; vy: number; vx: number; a: number; t: number };

export default function Smoke() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 1;
    let h = 1;
    let raf = 0;
    let visible = true;
    const puffs: Puff[] = [];

    const spawn = (anywhere: boolean): Puff => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 60,
      r: 50 + Math.random() * 90,
      vy: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.3,
      a: 0.12 + Math.random() * 0.13,
      t: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.floor(box.width));
      h = canvas.height = Math.max(1, Math.floor(box.height));
    };
    resize();
    const count = w < 640 ? 12 : 24;
    for (let i = 0; i < count; i++) puffs.push(spawn(true));

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.y -= p.vy;
        p.t += 0.01;
        p.x += p.vx + Math.sin(p.t) * 0.25;
        p.r += 0.06;
        const fade = Math.max(0, Math.min(1, p.y / h));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(245,239,230,${p.a * fade})`);
        g.addColorStop(1, "rgba(245,239,230,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -p.r) puffs[i] = spawn(false);
      }
    };
    frame();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}