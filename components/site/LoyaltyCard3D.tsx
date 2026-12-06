"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

type Props = { front: StaticImageData; back: StaticImageData };

export default function LoyaltyCard3D({ front, back }: Props) {
  const card = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const glareFront = useRef<HTMLDivElement>(null);
  const glareBack = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 6, y: -16, vx: 0, vy: 0, px: 0, py: 0, drag: false, raf: 0 });
  const ratio = front.width / front.height;

  function paint() {
    const { x, y } = s.current;
    const rad = Math.PI / 180;
    const sx = Math.sin(x * rad);
    const sy = Math.sin(y * rad);
    if (card.current) card.current.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
    const gy = 50 + sx * 70;
    const power = 0.2 + 0.4 * Math.max(Math.abs(sx), Math.abs(sy));
    const glare = (gx: number) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,${power}), transparent 55%), ` +
      `linear-gradient(115deg, transparent ${gx - 25}%, rgba(255,255,255,0.28) ${gx}%, transparent ${gx + 25}%)`;
    if (glareFront.current) glareFront.current.style.background = glare(50 - sy * 70);
    if (glareBack.current) glareBack.current.style.background = glare(50 + sy * 70);
    if (shadow.current) {
      shadow.current.style.transform = `translateX(${sy * 24}px) scaleX(${0.35 + 0.65 * Math.abs(Math.cos(y * rad))})`;
      shadow.current.style.opacity = String(0.25 + 0.2 * Math.abs(Math.cos(x * rad)));
    }
  }

  const stop = () => cancelAnimationFrame(s.current.raf);
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function spin() {
    const c = s.current;
    c.x += c.vx;
    c.y += c.vy;
    c.vx *= 0.93;
    c.vy *= 0.93;
    paint();
    if (Math.abs(c.vx) + Math.abs(c.vy) > 0.1) c.raf = requestAnimationFrame(spin);
  }

  function glideTo(tx: number, ty: number) {
    stop();
    const c = s.current;
    const step = () => {
      const done = calm() || Math.abs(tx - c.x) + Math.abs(ty - c.y) < 0.3;
      c.x = done ? tx : c.x + (tx - c.x) * 0.14;
      c.y = done ? ty : c.y + (ty - c.y) * 0.14;
      paint();
      if (!done) c.raf = requestAnimationFrame(step);
    };
    step();
  }

  const level = () => Math.round(s.current.x / 360) * 360;
  const flip = () => glideTo(level(), (Math.round(s.current.y / 180) + 1) * 180);
  const reset = () => glideTo(level(), Math.round(s.current.y / 360) * 360);

  function down(e: PointerEvent<HTMLDivElement>) {
    stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(s.current, { drag: true, px: e.clientX, py: e.clientY, vx: 0, vy: 0 });
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const c = s.current;
    if (!c.drag) return;
    // Keep left/right dragging natural when the card is upside down.
    const upright = Math.cos((c.x * Math.PI) / 180) >= 0 ? 1 : -1;
    c.vy = (e.clientX - c.px) * 0.5 * upright;
    c.vx = -(e.clientY - c.py) * 0.5;
    c.x += c.vx;
    c.y += c.vy;
    c.px = e.clientX;
    c.py = e.clientY;
    paint();
  }

  function up() {
    if (!s.current.drag) return;
    s.current.drag = false;
    if (!calm()) spin();
  }

  function key(e: KeyboardEvent) {
    const turns: Record<string, [number, number]> = {
      ArrowUp: [20, 0], ArrowDown: [-20, 0], ArrowLeft: [0, -20], ArrowRight: [0, 20],
    };
    const turn = turns[e.key];
    if (!turn) return;
    e.preventDefault();
    glideTo(s.current.x + turn[0], s.current.y + turn[1]);
  }

  useEffect(() => {
    paint();
    return stop;
  }, []);

  const face = "absolute inset-0 overflow-hidden rounded-xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <div className="flex w-full flex-col items-center">
      <div
        role="group"
        aria-label="SamgyupBob loyalty card. Drag or use arrow keys to rotate."
        tabIndex={0}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        className="cursor-grab touch-none select-none [perspective:1200px] active:cursor-grabbing"
        style={{ width: `min(100%, 28rem, ${65 * ratio}vh)`, aspectRatio: ratio }}
      >
        <div ref={card} className="relative h-full w-full [transform-style:preserve-3d]">
          <div className={face} style={{ transform: "translateZ(1px)" }}>
            <Image src={front} alt="Loyalty card, front" fill sizes="448px" draggable={false} className="object-cover" />
            <div ref={glareFront} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
          </div>
          <div className={face} style={{ transform: "rotateY(180deg) translateZ(1px)" }}>
            <Image src={back} alt="Loyalty card, back" fill sizes="448px" draggable={false} className="object-cover" />
            <div ref={glareBack} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
          </div>
        </div>
      </div>
      <div ref={shadow} aria-hidden="true" className="mt-8 h-5 w-3/5 max-w-xs rounded-[50%] bg-black blur-xl" />
      <p className="mt-4 text-xs text-charcoal-muted">Drag the card to rotate it</p>
      <div className="mt-3 flex gap-3">
        <button type="button" onClick={flip} className="btn-primary">Flip</button>
        <button type="button" onClick={reset} className="btn-primary">Reset</button>
      </div>
    </div>
  );
}